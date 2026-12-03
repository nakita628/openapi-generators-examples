import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const bulkjobsRouter = t.router({
  getBulkjobsV4DeviceUploads: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        type: v.optional(
          v.pipe(
            v.picklist(['create', 'delete']),
            v.description('Type of bulk job (either `create` or `delete`)'),
          ),
        ),
        status: v.optional(
          v.union([
            v.pipe(
              v.picklist([
                'pending',
                'ongoing',
                'completed',
                'failed',
                'cancelled',
                'acknowledged',
              ]),
              v.description('Status of the bulk upload.'),
            ),
            v.array(
              v.pipe(
                v.picklist([
                  'pending',
                  'ongoing',
                  'completed',
                  'failed',
                  'cancelled',
                  'acknowledged',
                ]),
                v.description('Status of the bulk upload.'),
              ),
            ),
          ]),
        ),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.strictObject({
            jobId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Bulk upload job ID'),
            ),
            status: v.pipe(
              v.picklist([
                'pending',
                'ongoing',
                'completed',
                'failed',
                'cancelled',
                'acknowledged',
              ]),
              v.description('Status of the bulk upload.'),
            ),
            type: v.optional(
              v.pipe(
                v.picklist(['create', 'delete']),
                v.description('Type of bulk job (either `create` or `delete`)'),
              ),
            ),
          }),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkjobsV4DeviceUploads: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        fileName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The name of the upload file.'),
          ),
        ),
        body: v.union([
          v.array(
            v.union([
              v.strictObject({
                areaBased: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  ),
                ),
                distanceM: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      'Send an update if the device has moved farther than the specified distance in meters',
                    ),
                  ),
                ),
                geofences: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Geofence ID'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Geofence IDs to be associated with the device'),
                  ),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('The name of the device. Must be unique within a project.'),
                ),
                rules: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('An ID of a rule or a sensor rule'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Rule or sensor rule IDs to be associated with the device'),
                  ),
                ),
                sampleMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to sample signals in milliseconds'),
                  ),
                ),
                sendMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to send sample results in milliseconds'),
                  ),
                ),
                tags: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Arbitrary tag to be assigned to the device'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Arbitrary tags to be assigned to the device'),
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    ),
                  ),
                ),
              }),
              v.strictObject({
                areaBased: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  ),
                ),
                deviceId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Device ID of a provisioned device'),
                ),
                distanceM: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      'Send an update if the device has moved farther than the specified distance in meters',
                    ),
                  ),
                ),
                geofences: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Geofence ID'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Geofence IDs to be associated with the device'),
                  ),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('The name of the device. Must be unique within a project.'),
                ),
                rules: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('An ID of a rule or a sensor rule'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Rule or sensor rule IDs to be associated with the device'),
                  ),
                ),
                sampleMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to sample signals in milliseconds'),
                  ),
                ),
                sendMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to send sample results in milliseconds'),
                  ),
                ),
                tags: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Arbitrary tag to be assigned to the device'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Arbitrary tags to be assigned to the device'),
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    ),
                  ),
                ),
              }),
              v.strictObject({
                areaBased: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  ),
                ),
                distanceM: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      'Send an update if the device has moved farther than the specified distance in meters',
                    ),
                  ),
                ),
                externalId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'Virtual device external ID, only present when the device is virtual',
                  ),
                ),
                geofences: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Geofence ID'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Geofence IDs to be associated with the device'),
                  ),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('The name of the device. Must be unique within a project.'),
                ),
                rules: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('An ID of a rule or a sensor rule'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Rule or sensor rule IDs to be associated with the device'),
                  ),
                ),
                sampleMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to sample signals in milliseconds'),
                  ),
                ),
                sendMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to send sample results in milliseconds'),
                  ),
                ),
                tags: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Arbitrary tag to be assigned to the device'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Arbitrary tags to be assigned to the device'),
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    ),
                  ),
                ),
              }),
              v.strictObject({
                areaBased: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  ),
                ),
                connectorId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Identifier of the connector.'),
                ),
                distanceM: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      'Send an update if the device has moved farther than the specified distance in meters',
                    ),
                  ),
                ),
                externalDeviceId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Identifier of the device on the external cloud.'),
                ),
                geofences: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('Geofence ID'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Geofence IDs to be associated with the device'),
                  ),
                ),
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('The name of the device. Must be unique within a project.'),
                ),
                rules: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('An ID of a rule or a sensor rule'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Rule or sensor rule IDs to be associated with the device'),
                  ),
                ),
                sampleMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to sample signals in milliseconds'),
                  ),
                ),
                sendMs: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('The rate at which to send sample results in milliseconds'),
                  ),
                ),
                tags: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Arbitrary tag to be assigned to the device'),
                        ),
                      ),
                      v.maxLength(10),
                    ),
                    v.description('Arbitrary tags to be assigned to the device'),
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                    ),
                  ),
                ),
              }),
            ]),
          ),
          v.array(
            v.union([
              v.strictObject({
                trackingId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'This is a unique ID associated with the device data in HERE Tracking.',
                  ),
                ),
                unclaimOnly: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  ),
                ),
              }),
              v.strictObject({
                externalId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'Virtual device external ID, only present when the device is virtual',
                  ),
                ),
                unclaimOnly: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  ),
                ),
              }),
              v.strictObject({
                connectorId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Identifier of the connector.'),
                ),
                externalDeviceId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Identifier of the device on the external cloud.'),
                ),
                removeFromConnectorOnly: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                  ),
                ),
                unclaimOnly: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  ),
                ),
              }),
            ]),
          ),
        ]),
      }),
    )
    .output(
      v.strictObject({
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBulkjobsV4DeviceUploadsJobId: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
        action: v.picklist(['cancel', 'acknowledge']),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          status: v.pipe(
            v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
            v.description('Status of the bulk upload.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdResults: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.partial(
            v.strictObject({
              connectorId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the connector.'),
              ),
              deviceId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Device ID of a provisioned device'),
              ),
              deviceSecret: v.pipe(
                v.string(),
                v.description(
                  'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                ),
              ),
              errors: v.array(
                v.partial(
                  v.strictObject({
                    code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
                    details: v.pipe(v.string(), v.description('Error details')),
                    message: v.pipe(v.string(), v.description('Error description')),
                  }),
                ),
              ),
              externalDeviceId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('Identifier of the device on the external cloud.'),
              ),
              externalId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Virtual device external ID, only present when the device is virtual',
                ),
              ),
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('The name of the device. Must be unique within a project.'),
              ),
              trackingId: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
              ),
            }),
          ),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
          v.description('Status of the bulk upload.'),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['create', 'delete']),
            v.description('Type of bulk job (either `create` or `delete`)'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdStatus: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        jobId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Bulk upload job ID'),
        ),
      }),
    )
    .output(
      v.strictObject({
        failed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of devices for which all planned upload operations failed.'),
        ),
        fileName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The name of the upload file.'),
          ),
        ),
        partiallySucceeded: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of devices for which some upload operations succeeded.'),
        ),
        pending: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of devices that are still waiting upload operations to be done.',
          ),
        ),
        progress: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('The percentage of the job that was completed at the time of the request.'),
        ),
        status: v.pipe(
          v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
          v.description('Status of the bulk upload.'),
        ),
        succeeded: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of devices for which all planned upload operations succeeded.'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of devices to be uploaded in this job.'),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['create', 'delete']),
            v.description('Type of bulk job (either `create` or `delete`)'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

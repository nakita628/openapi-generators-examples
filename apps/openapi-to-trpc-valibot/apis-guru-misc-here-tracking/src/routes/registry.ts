import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const registryRouter = t.router({
  getRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      v.object({
        deviceOrExternalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      v.object({
        deviceOrExternalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        ownerAppId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description(
              "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          trackingId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          ),
        }),
        v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      v.object({
        deviceOrExternalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Licenses: t.procedure
    .input(
      v.object({
        startIndex: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Start of returned block from a list. Default 0.'),
        ),
        endIndex: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
          v.description('End of returned block from a list. Default 100.'),
        ),
        projectIds: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              ),
            ),
            v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                    ),
                  ),
                ),
                v.minLength(1),
                v.maxLength(20),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Project id list'),
            ),
          ]),
        ),
        projectTypes: v.optional(
          v.union([
            v.pipe(
              v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
              v.description('Project type'),
            ),
            v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
                    v.description('Project type'),
                  ),
                ),
                v.minLength(1),
                v.maxLength(4),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Project types array'),
            ),
          ]),
        ),
      }),
    )
    .output(
      v.object({
        end: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 100),
          v.description('End of returned block from a list. Default 100.'),
        ),
        licenses: v.pipe(
          v.array(
            v.partial(
              v.object({
                appId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(8)),
                  v.description('A project application id.'),
                ),
                expired: v.pipe(v.boolean(), v.description('True if a license has expired.')),
                expiryDate: v.pipe(v.string(), v.description('A license expiration date.')),
                features: v.pipe(
                  v.array(v.string()),
                  v.description('Features supported by the license plan.'),
                ),
                projectDescription: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
                  v.description('Project description'),
                ),
                projectHrn: v.pipe(
                  v.pipe(v.string(), v.regex(/^hrn:here.*$/)),
                  v.description('Project HRN'),
                ),
                projectId: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description(
                    'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                  ),
                ),
                projectName: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('Project name'),
                ),
                quota: v.partial(
                  v.object({
                    provisioning: v.pipe(
                      v.number(),
                      v.description('The number of devices that can still be provisioned.'),
                    ),
                  }),
                ),
                realm: v.pipe(v.string(), v.description('Platform application realm.')),
                type: v.pipe(
                  v.picklist(['evaluation', 'commercial', 'platformApp', 'platform']),
                  v.description('A license type.'),
                ),
              }),
            ),
          ),
          v.description('Developer plan licenses for HERE Tracking'),
        ),
        start: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Start of returned block from a list. Default 0.'),
        ),
        total: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Total number of elements that can be received with current query.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Version: t.procedure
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
  getRegistryV2AppIdDevices: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.string(), v.minCodePoints(8)),
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
              v.description('The number of items in the response.'),
            ),
            pageToken: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A token that can be used to retrieve the next page of the response.',
                ),
              ),
            ),
          }),
          v.object({
            data: v.array(
              v.strictObject({
                appId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Virtual device application ID, only present when the device is virtual',
                    ),
                  ),
                ),
                deviceId: v.pipe(v.string(), v.description('The provisioned device ID')),
                externalId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Virtual device external ID, only present when the device is virtual',
                    ),
                  ),
                ),
                timestamp: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                  ),
                ),
              }),
            ),
          }),
        ]),
        v.metadata({
          examples: [
            {
              count: 2,
              data: [
                { deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456', timestamp: 1548143359339 },
                {
                  appId: 'jJHUjhytyGJHJFtftgHG',
                  deviceId: 'VRDE-40e87f34-59b9-4bd9-827f-f8ff5a8210e8',
                  externalId: 'my-device-1',
                  timestamp: 1548143359340,
                },
              ],
              pageToken: '027ffffea253d79fc',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdDevices: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.string(), v.minCodePoints(8)),
        autoclaim: v.optional(v.boolean(), false),
        body: v.union([
          v.pipe(
            v.object({
              count: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
                v.description('Number of device credentials requested'),
              ),
            }),
            v.metadata({ examples: [{ count: 10 }] }),
          ),
          v.pipe(
            v.object({
              devices: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                        v.description('The external ID for the device'),
                      ),
                    }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(100),
              ),
            }),
            v.metadata({
              examples: [{ devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] }],
            }),
          ),
        ]),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          jobId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The batch job ID, needed for subsequent requests. Valid for 24 hours.'),
          ),
        }),
        v.metadata({ examples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2AppIdLicenseCount: t.procedure
    .input(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))
    .output(
      v.pipe(
        v.strictObject({
          count: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description('The number of created device licenses for given `appId`'),
          ),
          updatedAt: v.pipe(v.string(), v.description('Timestamp of the last `count` update')),
        }),
        v.metadata({ examples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdOneDevice: t.procedure
    .input(
      v.object({
        appId: v.pipe(v.string(), v.minCodePoints(8)),
        autoclaim: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          deviceId: v.pipe(v.string(), v.description('A newly created device ID.')),
          deviceSecret: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              ),
            ),
          ),
          trackingId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          ),
        }),
        v.description('A JSON object containing the newly created device credentials'),
        v.metadata({
          examples: [
            {
              deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
              deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
              trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdResults: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
      }),
    )
    .output(
      v.pipe(
        v.intersect([
          v.object({
            count: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
              v.description('The number of items in the response.'),
            ),
            pageToken: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A token that can be used to retrieve the next page of the response.',
                ),
              ),
            ),
          }),
          v.partial(
            v.object({
              data: v.array(
                v.pipe(
                  v.strictObject({
                    deviceId: v.pipe(
                      v.string(),
                      v.description(
                        'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                      ),
                    ),
                    deviceSecret: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                        ),
                      ),
                    ),
                    externalId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Virtual device external ID, only present when provisioning virtual devices.',
                        ),
                      ),
                    ),
                    trackingId: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                        v.description(
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                        ),
                      ),
                    ),
                  }),
                  v.description('A JSON object containing the newly created device credentials'),
                  v.metadata({
                    examples: [
                      {
                        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                      },
                    ],
                  }),
                ),
              ),
              errors: v.array(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.object({
                        code: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('An HTTP status code'),
                        ),
                        details: v.optional(
                          v.pipe(
                            v.any(),
                            v.description(
                              'An optional object containing more information about the error',
                            ),
                          ),
                        ),
                        error: v.pipe(v.string(), v.description('An HTTP error description')),
                        id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description('An error ID that allows you to trace the error details'),
                        ),
                        message: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Descriptive text that explains the error'),
                          ),
                        ),
                      }),
                      v.metadata({
                        examples: [
                          [
                            {
                              code: 401,
                              details: { hereErrorCode: 401306 },
                              error: 'Unauthorized',
                              id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                              message:
                                'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                            },
                          ],
                        ],
                      }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('ID for the device to which error occurred'),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ]),
        v.metadata({
          examples: [
            {
              count: 3,
              data: [
                {
                  deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456',
                  deviceSecret: 'qerjpsdujnewppqnqefvli',
                },
                {
                  deviceId: 'c6a22c91-c185-474c-9970-5eea445d92ac',
                  deviceSecret: 'xvbnm,do0e,md;ffgdsle,d',
                },
              ],
              errors: [
                {
                  error: {
                    code: 500,
                    error: 'Internal Server Error',
                    id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                  },
                  id: 'my-device',
                },
              ],
              pageToken: '027ffffea253d79fc',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdStatus: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          percent: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
            v.description(
              'The percentage of the job that was completed at the time of the request.',
            ),
          ),
          status: v.pipe(
            v.picklist(['started', 'complete']),
            v.description(
              'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
            ),
          ),
        }),
        v.metadata({ examples: [{ percent: 10, status: 'started' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2TrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .output(
      v.partial(
        v.object({
          deviceId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Device ID of a provisioned device'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2TrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV4ResourcesResourceTypeFind: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        filters: v.pipe(
          v.array(
            v.union([
              v.strictObject({ key: v.picklist(['onlyShipments', 'onlyShipmentPlans']) }),
              v.strictObject({
                key: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('aliasType|labelKey'),
                ),
                storage: v.picklist(['aliases', 'labels']),
                value: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('value with wildcards'),
                ),
              }),
            ]),
          ),
          v.minLength(1),
          v.maxLength(10),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of items returned in the response'),
          ),
          items: v.pipe(
            v.array(
              v.pipe(v.object({ resourceId: v.string() }), v.description('matching resource id')),
            ),
            v.description('Array of matching resource ids'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of items as specified in request'),
          ),
          nextPageToken: v.optional(
            v.pipe(v.string(), v.description('token to fetch the next page')),
          ),
          total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('total number of items at the moment when the first page was requested'),
          ),
        }),
        v.metadata({
          examples: [
            {
              count: 3,
              items: [
                { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943de9' },
                { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df0' },
                { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df1' },
              ],
              limit: 3,
              nextPageToken: 'skjfgWOF7162712JHAIW8FYBCASK!/EUQHSDkuhedf',
              total: 10,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

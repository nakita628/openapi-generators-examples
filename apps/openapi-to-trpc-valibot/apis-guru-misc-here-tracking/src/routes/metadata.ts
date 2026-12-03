import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const metadataRouter = t.router({
  postMetadataV2DevicesBatch: t.procedure
    .input(
      v.object({
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        body: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              ),
            ),
          ),
          v.metadata({
            examples: [
              [
                'HERE-d0c29690-5d26-4cf1-a37e-b7816e72cb99',
                'SHP-ff92eda0-3114-4640-b7e6-4ba641ae1124',
              ],
            ],
          }),
        ),
      }),
    )
    .output(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.object({
          data: v.array(
            v.strictObject({
              data: v.pipe(
                v.object({}),
                v.description('Metadata JSON object\n'),
                v.metadata({ examples: [{ priority: 'high' }] }),
              ),
              id: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                ),
              ),
            }),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2DevicesTrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .output(
      v.strictObject({
        data: v.pipe(
          v.object({}),
          v.description('Metadata JSON object\n'),
          v.metadata({ examples: [{ priority: 'high' }] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2DevicesTrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        body: v.object({}),
      }),
    )
    .output(
      v.strictObject({
        data: v.pipe(
          v.object({}),
          v.description('Metadata JSON object\n'),
          v.metadata({ examples: [{ priority: 'high' }] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2DevicesTrackingId: t.procedure
    .input(
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataV2GeofencesBatch: t.procedure
    .input(
      v.object({
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        body: v.pipe(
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
          v.metadata({
            examples: [
              ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
            ],
          }),
        ),
      }),
    )
    .output(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.object({
          data: v.array(
            v.strictObject({
              data: v.pipe(
                v.object({}),
                v.description('Metadata JSON object\n'),
                v.metadata({ examples: [{ priority: 'high' }] }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Geofence ID'),
              ),
            }),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2GeofencesGeofenceId: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        data: v.pipe(
          v.object({}),
          v.description('Metadata JSON object\n'),
          v.metadata({ examples: [{ priority: 'high' }] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Geofence ID'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2GeofencesGeofenceId: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.object({}),
      }),
    )
    .output(
      v.strictObject({
        data: v.pipe(
          v.object({}),
          v.description('Metadata JSON object\n'),
          v.metadata({ examples: [{ priority: 'high' }] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Geofence ID'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2GeofencesGeofenceId: t.procedure
    .input(
      v.object({
        geofenceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataV2SensorRulesBatch: t.procedure
    .input(
      v.object({
        pageToken: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        body: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Sensor rule ID'),
            ),
          ),
          v.metadata({
            examples: [
              ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
            ],
          }),
        ),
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
                data: v.pipe(
                  v.object({}),
                  v.description('Metadata JSON object\n'),
                  v.metadata({ examples: [{ priority: 'high' }] }),
                ),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Sensor rule ID'),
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
                {
                  data: { blob: 'SEVSRSBUcmFja2luZw==' },
                  id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3',
                },
                { data: { externalId: 'EXT-1234' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
              ],
              pageToken: '018ffffea253d64ba',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    )
    .output(
      v.strictObject({
        data: v.pipe(
          v.object({}),
          v.description('Metadata JSON object\n'),
          v.metadata({ examples: [{ priority: 'high' }] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Sensor rule ID'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
        body: v.object({}),
      }),
    )
    .output(
      v.strictObject({
        data: v.pipe(
          v.object({}),
          v.description('Metadata JSON object\n'),
          v.metadata({ examples: [{ priority: 'high' }] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Sensor rule ID'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2Version: t.procedure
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

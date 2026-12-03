import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const metadataRouter = t.router({
  postMetadataV2DevicesBatch: t.procedure
    .input(
      z.object({
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        body: z
          .array(
            z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
          )
          .meta({
            examples: [
              [
                'HERE-d0c29690-5d26-4cf1-a37e-b7816e72cb99',
                'SHP-ff92eda0-3114-4640-b7e6-4ba641ae1124',
              ],
            ],
          }),
      }),
    )
    .output(
      z.intersection(
        z.object({
          count: z
            .int()
            .min(0)
            .max(100)
            .default(100)
            .meta({ description: 'The number of items in the response.' })
            .exactOptional(),
          pageToken: z
            .string()
            .meta({
              description: 'A token that can be used to retrieve the next page of the response.',
            })
            .exactOptional(),
        }),
        z.object({
          data: z.array(
            z.strictObject({
              data: z
                .object({})
                .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
              id: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2DevicesTrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        data: z
          .object({})
          .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
        id: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2DevicesTrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
        body: z.object({}),
      }),
    )
    .output(
      z.strictObject({
        data: z
          .object({})
          .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
        id: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2DevicesTrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataV2GeofencesBatch: t.procedure
    .input(
      z.object({
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        body: z
          .array(z.uuid().meta({ description: 'Geofence ID' }))
          .meta({
            examples: [
              ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
            ],
          }),
      }),
    )
    .output(
      z.intersection(
        z.object({
          count: z
            .int()
            .min(0)
            .max(100)
            .default(100)
            .meta({ description: 'The number of items in the response.' })
            .exactOptional(),
          pageToken: z
            .string()
            .meta({
              description: 'A token that can be used to retrieve the next page of the response.',
            })
            .exactOptional(),
        }),
        z.object({
          data: z.array(
            z.strictObject({
              data: z
                .object({})
                .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
              id: z.uuid().meta({ description: 'Geofence ID' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2GeofencesGeofenceId: t.procedure
    .input(z.object({ geofenceId: z.uuid() }))
    .output(
      z.strictObject({
        data: z
          .object({})
          .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
        id: z.uuid().meta({ description: 'Geofence ID' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2GeofencesGeofenceId: t.procedure
    .input(z.object({ geofenceId: z.uuid(), body: z.object({}) }))
    .output(
      z.strictObject({
        data: z
          .object({})
          .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
        id: z.uuid().meta({ description: 'Geofence ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2GeofencesGeofenceId: t.procedure
    .input(z.object({ geofenceId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataV2SensorRulesBatch: t.procedure
    .input(
      z.object({
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        body: z
          .array(z.uuid().meta({ description: 'Sensor rule ID' }))
          .meta({
            examples: [
              ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
            ],
          }),
      }),
    )
    .output(
      z
        .intersection(
          z.object({
            count: z
              .int()
              .min(0)
              .max(100)
              .default(100)
              .meta({ description: 'The number of items in the response.' })
              .exactOptional(),
            pageToken: z
              .string()
              .meta({
                description: 'A token that can be used to retrieve the next page of the response.',
              })
              .exactOptional(),
          }),
          z.object({
            data: z.array(
              z.strictObject({
                data: z
                  .object({})
                  .meta({
                    description: 'Metadata JSON object\n',
                    examples: [{ priority: 'high' }],
                  }),
                id: z.uuid().meta({ description: 'Sensor rule ID' }),
              }),
            ),
          }),
        )
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
    .output(
      z.strictObject({
        data: z
          .object({})
          .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
        id: z.uuid().meta({ description: 'Sensor rule ID' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(
      z.object({
        sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }),
        body: z.object({}),
      }),
    )
    .output(
      z.strictObject({
        data: z
          .object({})
          .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
        id: z.uuid().meta({ description: 'Sensor rule ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataV2SensorRulesSensorRuleId: t.procedure
    .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataV2Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

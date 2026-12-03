import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const bulkjobsRouter = t.router({
  getBulkjobsV4DeviceUploads: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        type: z
          .enum(['create', 'delete'])
          .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
          .exactOptional(),
        status: z
          .xor([
            z
              .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
              .meta({ description: 'Status of the bulk upload.' }),
            z.array(
              z
                .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
                .meta({ description: 'Status of the bulk upload.' }),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z.strictObject({
            jobId: z
              .string()
              .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Bulk upload job ID' }),
            status: z
              .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
              .meta({ description: 'Status of the bulk upload.' }),
            type: z
              .enum(['create', 'delete'])
              .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
              .exactOptional(),
          }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkjobsV4DeviceUploads: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        fileName: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the upload file.' })
          .exactOptional(),
        body: z.xor([
          z.array(
            z.xor([
              z.strictObject({
                areaBased: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  })
                  .exactOptional(),
                distanceM: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  })
                  .exactOptional(),
                geofences: z
                  .array(z.uuid().meta({ description: 'Geofence ID' }))
                  .max(10)
                  .meta({ description: 'Geofence IDs to be associated with the device' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                rules: z
                  .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                  .max(10)
                  .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                  .exactOptional(),
                sampleMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to sample signals in milliseconds' })
                  .exactOptional(),
                sendMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to send sample results in milliseconds' })
                  .exactOptional(),
                tags: z
                  .array(
                    z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                  )
                  .max(10)
                  .meta({ description: 'Arbitrary tags to be assigned to the device' })
                  .exactOptional(),
                type: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                areaBased: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  })
                  .exactOptional(),
                deviceId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Device ID of a provisioned device' }),
                distanceM: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  })
                  .exactOptional(),
                geofences: z
                  .array(z.uuid().meta({ description: 'Geofence ID' }))
                  .max(10)
                  .meta({ description: 'Geofence IDs to be associated with the device' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                rules: z
                  .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                  .max(10)
                  .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                  .exactOptional(),
                sampleMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to sample signals in milliseconds' })
                  .exactOptional(),
                sendMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to send sample results in milliseconds' })
                  .exactOptional(),
                tags: z
                  .array(
                    z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                  )
                  .max(10)
                  .meta({ description: 'Arbitrary tags to be assigned to the device' })
                  .exactOptional(),
                type: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                areaBased: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  })
                  .exactOptional(),
                distanceM: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  })
                  .exactOptional(),
                externalId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                geofences: z
                  .array(z.uuid().meta({ description: 'Geofence ID' }))
                  .max(10)
                  .meta({ description: 'Geofence IDs to be associated with the device' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                rules: z
                  .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                  .max(10)
                  .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                  .exactOptional(),
                sampleMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to sample signals in milliseconds' })
                  .exactOptional(),
                sendMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to send sample results in milliseconds' })
                  .exactOptional(),
                tags: z
                  .array(
                    z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                  )
                  .max(10)
                  .meta({ description: 'Arbitrary tags to be assigned to the device' })
                  .exactOptional(),
                type: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                areaBased: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                  })
                  .exactOptional(),
                connectorId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the connector.' }),
                distanceM: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Send an update if the device has moved farther than the specified distance in meters',
                  })
                  .exactOptional(),
                externalDeviceId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the device on the external cloud.' }),
                geofences: z
                  .array(z.uuid().meta({ description: 'Geofence ID' }))
                  .max(10)
                  .meta({ description: 'Geofence IDs to be associated with the device' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description: 'The name of the device. Must be unique within a project.',
                  }),
                rules: z
                  .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                  .max(10)
                  .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                  .exactOptional(),
                sampleMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to sample signals in milliseconds' })
                  .exactOptional(),
                sendMs: z
                  .number()
                  .min(0)
                  .meta({ description: 'The rate at which to send sample results in milliseconds' })
                  .exactOptional(),
                tags: z
                  .array(
                    z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                  )
                  .max(10)
                  .meta({ description: 'Arbitrary tags to be assigned to the device' })
                  .exactOptional(),
                type: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                  })
                  .exactOptional(),
              }),
            ]),
          ),
          z.array(
            z.xor([
              z.strictObject({
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking.',
                  }),
                unclaimOnly: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                externalId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                unclaimOnly: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  })
                  .exactOptional(),
              }),
              z.strictObject({
                connectorId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the connector.' }),
                externalDeviceId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({ description: 'Identifier of the device on the external cloud.' }),
                removeFromConnectorOnly: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                  })
                  .exactOptional(),
                unclaimOnly: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                  })
                  .exactOptional(),
              }),
            ]),
          ),
        ]),
      }),
    )
    .output(
      z.strictObject({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBulkjobsV4DeviceUploadsJobId: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
        action: z.enum(['cancel', 'acknowledge']),
      }),
    )
    .output(
      z.strictObject({
        status: z
          .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
          .meta({ description: 'Status of the bulk upload.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdResults: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z.strictObject({
            connectorId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the connector.' })
              .exactOptional(),
            deviceId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Device ID of a provisioned device' })
              .exactOptional(),
            deviceSecret: z
              .string()
              .meta({
                description:
                  'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              })
              .exactOptional(),
            errors: z
              .array(
                z.strictObject({
                  code: z.int().meta({ description: 'Error code' }).exactOptional(),
                  details: z.string().meta({ description: 'Error details' }).exactOptional(),
                  message: z.string().meta({ description: 'Error description' }).exactOptional(),
                }),
              )
              .exactOptional(),
            externalDeviceId: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the device on the external cloud.' })
              .exactOptional(),
            externalId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'Virtual device external ID, only present when the device is virtual',
              })
              .exactOptional(),
            name: z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'The name of the device. Must be unique within a project.' })
              .exactOptional(),
            trackingId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              })
              .exactOptional(),
          }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
        status: z
          .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
          .meta({ description: 'Status of the bulk upload.' }),
        type: z
          .enum(['create', 'delete'])
          .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdStatus: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    )
    .output(
      z.strictObject({
        failed: z
          .int()
          .meta({
            description: 'The number of devices for which all planned upload operations failed.',
          }),
        fileName: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the upload file.' })
          .exactOptional(),
        partiallySucceeded: z
          .int()
          .meta({
            description: 'The number of devices for which some upload operations succeeded.',
          }),
        pending: z
          .int()
          .meta({
            description:
              'The number of devices that are still waiting upload operations to be done.',
          }),
        progress: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description: 'The percentage of the job that was completed at the time of the request.',
          }),
        status: z
          .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
          .meta({ description: 'Status of the bulk upload.' }),
        succeeded: z
          .int()
          .meta({
            description: 'The number of devices for which all planned upload operations succeeded.',
          }),
        total: z
          .int()
          .meta({ description: 'The total number of devices to be uploaded in this job.' }),
        type: z
          .enum(['create', 'delete'])
          .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Version: t.procedure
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

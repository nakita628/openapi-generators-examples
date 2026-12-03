import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const registryRouter = t.router({
  getRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      z.object({
        deviceOrExternalId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        })
        .meta({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      z.object({
        deviceOrExternalId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
        appId: z.string().min(8).exactOptional(),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        ownerAppId: z
          .string()
          .min(8)
          .meta({
            description:
              "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        })
        .meta({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      z.object({
        deviceOrExternalId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Licenses: t.procedure
    .input(
      z.object({
        startIndex: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Start of returned block from a list. Default 0.' })
          .exactOptional(),
        endIndex: z
          .int()
          .min(0)
          .default(100)
          .meta({ description: 'End of returned block from a list. Default 100.' })
          .exactOptional(),
        projectIds: z
          .xor([
            z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              }),
            z
              .array(
                z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                  }),
              )
              .min(1)
              .max(20)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Project id list' }),
          ])
          .exactOptional(),
        projectTypes: z
          .xor([
            z
              .enum(['indoor', 'tracking', 'trackingAzure', 'lastmile'])
              .meta({ description: 'Project type' }),
            z
              .array(
                z
                  .enum(['indoor', 'tracking', 'trackingAzure', 'lastmile'])
                  .meta({ description: 'Project type' }),
              )
              .min(1)
              .max(4)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Project types array' }),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        end: z
          .int()
          .min(0)
          .default(100)
          .meta({ description: 'End of returned block from a list. Default 100.' }),
        licenses: z
          .array(
            z.object({
              appId: z
                .string()
                .min(8)
                .meta({ description: 'A project application id.' })
                .exactOptional(),
              expired: z
                .boolean()
                .meta({ description: 'True if a license has expired.' })
                .exactOptional(),
              expiryDate: z
                .string()
                .meta({ description: 'A license expiration date.' })
                .exactOptional(),
              features: z
                .array(z.string())
                .meta({ description: 'Features supported by the license plan.' })
                .exactOptional(),
              projectDescription: z
                .string()
                .min(1)
                .max(250)
                .meta({ description: 'Project description' })
                .exactOptional(),
              projectHrn: z
                .string()
                .regex(/^hrn:here.*$/)
                .meta({ description: 'Project HRN' })
                .exactOptional(),
              projectId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                })
                .exactOptional(),
              projectName: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Project name' })
                .exactOptional(),
              quota: z
                .object({
                  provisioning: z
                    .number()
                    .meta({ description: 'The number of devices that can still be provisioned.' })
                    .exactOptional(),
                })
                .exactOptional(),
              realm: z
                .string()
                .meta({ description: 'Platform application realm.' })
                .exactOptional(),
              type: z
                .enum(['evaluation', 'commercial', 'platformApp', 'platform'])
                .meta({ description: 'A license type.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Developer plan licenses for HERE Tracking' }),
        start: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Start of returned block from a list. Default 0.' }),
        total: z
          .int()
          .min(0)
          .default(0)
          .meta({
            description: 'Total number of elements that can be received with current query.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Version: t.procedure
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
  getRegistryV2AppIdDevices: t.procedure
    .input(
      z.object({
        appId: z.string().min(8),
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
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
                appId: z
                  .string()
                  .meta({
                    description:
                      'Virtual device application ID, only present when the device is virtual',
                  })
                  .exactOptional(),
                deviceId: z.string().meta({ description: 'The provisioned device ID' }),
                externalId: z
                  .string()
                  .meta({
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  })
                  .exactOptional(),
                timestamp: z
                  .int()
                  .meta({
                    description:
                      'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                  }),
              }),
            ),
          }),
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdDevices: t.procedure
    .input(
      z.object({
        appId: z.string().min(8),
        autoclaim: z.boolean().default(false).exactOptional(),
        body: z.xor([
          z
            .object({
              count: z
                .int()
                .min(1)
                .max(1000)
                .meta({ description: 'Number of device credentials requested' }),
            })
            .meta({ examples: [{ count: 10 }] }),
          z
            .object({
              devices: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({ description: 'The external ID for the device' })
                      .exactOptional(),
                  }),
                )
                .min(1)
                .max(100),
            })
            .meta({
              examples: [{ devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] }],
            }),
        ]),
      }),
    )
    .output(
      z
        .strictObject({
          jobId: z
            .uuid()
            .meta({
              description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
            }),
        })
        .meta({ examples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2AppIdLicenseCount: t.procedure
    .input(z.object({ appId: z.string().min(8) }))
    .output(
      z
        .strictObject({
          count: z
            .number()
            .min(0)
            .meta({ description: 'The number of created device licenses for given `appId`' }),
          updatedAt: z.string().meta({ description: 'Timestamp of the last `count` update' }),
        })
        .meta({ examples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdOneDevice: t.procedure
    .input(
      z.object({ appId: z.string().min(8), autoclaim: z.boolean().default(false).exactOptional() }),
    )
    .output(
      z
        .strictObject({
          deviceId: z.string().meta({ description: 'A newly created device ID.' }),
          deviceSecret: z
            .string()
            .meta({
              description:
                'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
            })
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
        })
        .meta({
          description: 'A JSON object containing the newly created device credentials',
          examples: [
            {
              deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
              deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
              trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdResults: t.procedure
    .input(
      z.object({
        jobId: z.uuid(),
        pageToken: z.string().exactOptional(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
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
            data: z
              .array(
                z
                  .strictObject({
                    deviceId: z
                      .string()
                      .meta({
                        description:
                          'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                      }),
                    deviceSecret: z
                      .string()
                      .meta({
                        description:
                          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                      })
                      .exactOptional(),
                    externalId: z
                      .string()
                      .meta({
                        description:
                          'Virtual device external ID, only present when provisioning virtual devices.',
                      })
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
                  })
                  .meta({
                    description: 'A JSON object containing the newly created device credentials',
                    examples: [
                      {
                        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                      },
                    ],
                  }),
              )
              .exactOptional(),
            errors: z
              .array(
                z.object({
                  error: z
                    .object({
                      code: z.int().meta({ description: 'An HTTP status code' }),
                      details: z
                        .any()
                        .meta({
                          description:
                            'An optional object containing more information about the error',
                        })
                        .exactOptional(),
                      error: z.string().meta({ description: 'An HTTP error description' }),
                      id: z
                        .uuid()
                        .meta({
                          description: 'An error ID that allows you to trace the error details',
                        }),
                      message: z
                        .string()
                        .meta({ description: 'Descriptive text that explains the error' })
                        .exactOptional(),
                    })
                    .meta({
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
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'ID for the device to which error occurred' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdStatus: t.procedure
    .input(z.object({ jobId: z.uuid() }))
    .output(
      z
        .strictObject({
          percent: z
            .number()
            .min(0)
            .max(100)
            .meta({
              description:
                'The percentage of the job that was completed at the time of the request.',
            }),
          status: z
            .enum(['started', 'complete'])
            .meta({
              description:
                'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
            }),
        })
        .meta({ examples: [{ percent: 10, status: 'started' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2TrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .output(
      z.object({
        deviceId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2TrackingId: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV4ResourcesResourceTypeFind: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        filters: z
          .array(
            z.xor([
              z.strictObject({ key: z.enum(['onlyShipments', 'onlyShipmentPlans']) }),
              z.strictObject({
                key: z.string().min(1).meta({ description: 'aliasType|labelKey' }),
                storage: z.enum(['aliases', 'labels']),
                value: z.string().min(1).meta({ description: 'value with wildcards' }),
              }),
            ]),
          )
          .min(1)
          .max(10),
      }),
    )
    .output(
      z
        .strictObject({
          count: z.int().meta({ description: 'number of items returned in the response' }),
          items: z
            .array(
              z.object({ resourceId: z.string() }).meta({ description: 'matching resource id' }),
            )
            .meta({ description: 'Array of matching resource ids' }),
          limit: z.int().meta({ description: 'number of items as specified in request' }),
          nextPageToken: z
            .string()
            .meta({ description: 'token to fetch the next page' })
            .exactOptional(),
          total: z
            .int()
            .meta({
              description: 'total number of items at the moment when the first page was requested',
            }),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

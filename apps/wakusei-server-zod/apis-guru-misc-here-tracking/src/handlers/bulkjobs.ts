import { os } from '@orpc/server'
import * as z from 'zod'

export const getBulkjobsV4DeviceUploads = os
  .route({
    method: 'GET',
    path: '/bulkjobs/v4/deviceUploads',
    tags: ['Bulk jobs'],
    summary: 'Gets the bulk upload job IDs for a project',
    description:
      'Gets the bulk upload job IDs for a project. The jobs and their results are available for one week.\n',
    successDescription: 'Success\n',
  })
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      type: z
        .enum(['create', 'delete'])
        .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
        .exactOptional(),
      status: z
        .union([
          z
            .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
            .meta({ description: 'Status of the bulk upload.' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
                .meta({ description: 'Status of the bulk upload.' }),
            ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkjobsV4DeviceUploads = os
  .route({
    method: 'POST',
    path: '/bulkjobs/v4/deviceUploads',
    tags: ['Bulk jobs'],
    summary: 'Starts bulk upload',
    description: 'Starts bulk upload process\n',
    successStatus: 202,
    successDescription: 'Accepted\n\nThe bulk upload job has been started successfully.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBulkjobsV4DeviceUploadsJobId = os
  .route({
    method: 'PATCH',
    path: '/bulkjobs/v4/deviceUploads/{jobId}',
    tags: ['Bulk jobs'],
    summary: 'Updates bulk upload job status',
    description:
      'Updates bulk upload status. In case current status is pending or ongoing, user can perform action `cancel`,\nwhich cancels the bulk upload processes of the job that are still in the pending state.\nIn case current status is completed, failed or cancelled, user can perform action `acknowledged`\nwhich can be used to mark the job acknowledged.\n',
    successDescription: 'Successful\n',
  })
  .input(
    z.object({
      jobId: z
        .string()
        .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Bulk upload job ID' }),
      projectId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        })
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkjobsV4DeviceUploadsJobIdResults = os
  .route({
    method: 'GET',
    path: '/bulkjobs/v4/deviceUploads/{jobId}/results',
    tags: ['Bulk jobs'],
    summary: 'Gets bulk upload results',
    description: 'Gets bulk upload results\n',
    successDescription: 'Successful\n',
  })
  .input(
    z.object({
      jobId: z
        .string()
        .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Bulk upload job ID' }),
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkjobsV4DeviceUploadsJobIdStatus = os
  .route({
    method: 'GET',
    path: '/bulkjobs/v4/deviceUploads/{jobId}/status',
    tags: ['Bulk jobs'],
    summary: 'Gets bulk upload status',
    description: 'Gets bulk upload status and progress\n',
    successDescription: 'Successful\n',
  })
  .input(
    z.object({
      jobId: z
        .string()
        .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Bulk upload job ID' }),
      projectId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        })
        .exactOptional(),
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
        .meta({ description: 'The number of devices for which some upload operations succeeded.' }),
      pending: z
        .int()
        .meta({
          description: 'The number of devices that are still waiting upload operations to be done.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkjobsV4Health = os
  .route({
    method: 'GET',
    path: '/bulkjobs/v4/health',
    tags: ['Bulk jobs'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkjobsV4Version = os
  .route({
    method: 'GET',
    path: '/bulkjobs/v4/version',
    tags: ['Bulk jobs'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

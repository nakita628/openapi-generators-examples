import { os } from '@orpc/server'
import * as v from 'valibot'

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
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['create', 'delete']),
          v.description('Type of bulk job (either `create` or `delete`)'),
        ),
      ),
      status: v.optional(
        v.union([
          v.pipe(
            v.picklist(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged']),
            v.description('Status of the bulk upload.'),
          ),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
              v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Bulk upload job ID'),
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
    v.object({
      jobId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Bulk upload job ID'),
      ),
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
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
    v.object({
      jobId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Bulk upload job ID'),
      ),
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
      ),
      pageToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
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
              v.description('Virtual device external ID, only present when the device is virtual'),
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
    v.object({
      jobId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        v.description('Bulk upload job ID'),
      ),
      projectId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        ),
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
        v.description('The number of devices that are still waiting upload operations to be done.'),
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
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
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
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

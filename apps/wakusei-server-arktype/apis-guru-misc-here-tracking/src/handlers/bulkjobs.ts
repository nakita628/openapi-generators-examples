import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'type?': type("'create' | 'delete'").describe(
        'Type of bulk job (either `create` or `delete`)',
      ),
      'status?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
          ).describe('Status of the bulk upload.'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
              ).describe('Status of the bulk upload.'),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          jobId: type('string')
            .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Bulk upload job ID'),
          status: type(
            "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
          ).describe('Status of the bulk upload.'),
          'type?': type("'create' | 'delete'").describe(
            'Type of bulk job (either `create` or `delete`)',
          ),
          '+': 'reject',
        }),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      '+': 'reject',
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
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'fileName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the upload file.'),
    }),
  )
  .output(
    type({
      jobId: type('string')
        .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Bulk upload job ID'),
      '+': 'reject',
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
    type({
      jobId: type('string')
        .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Bulk upload job ID'),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      action: type("'cancel' | 'acknowledge'"),
    }),
  )
  .output(
    type({
      'status?': type(
        "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
      ).describe('Status of the bulk upload.'),
      '+': 'reject',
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
    type({
      jobId: type('string')
        .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Bulk upload job ID'),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          'connectorId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Identifier of the connector.'),
          'deviceId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Device ID of a provisioned device'),
          'deviceSecret?': type('string').describe(
            'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
          ),
          'errors?': type(
            type({
              'code?': type('number.integer').describe('Error code'),
              'details?': type('string').describe('Error details'),
              'message?': type('string').describe('Error description'),
              '+': 'reject',
            }),
          ).array(),
          'externalDeviceId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Identifier of the device on the external cloud.'),
          'externalId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Virtual device external ID, only present when the device is virtual'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The name of the device. Must be unique within a project.'),
          'trackingId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
          '+': 'reject',
        }),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      status: type(
        "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
      ).describe('Status of the bulk upload.'),
      'type?': type("'create' | 'delete'").describe(
        'Type of bulk job (either `create` or `delete`)',
      ),
      '+': 'reject',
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
    type({
      jobId: type('string')
        .and(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Bulk upload job ID'),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(
    type({
      failed: type('number.integer').describe(
        'The number of devices for which all planned upload operations failed.',
      ),
      'fileName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the upload file.'),
      partiallySucceeded: type('number.integer').describe(
        'The number of devices for which some upload operations succeeded.',
      ),
      pending: type('number.integer').describe(
        'The number of devices that are still waiting upload operations to be done.',
      ),
      progress: type('number >= 0 & number <= 100').describe(
        'The percentage of the job that was completed at the time of the request.',
      ),
      status: type(
        "'pending' | 'ongoing' | 'completed' | 'failed' | 'cancelled' | 'acknowledged'",
      ).describe('Status of the bulk upload.'),
      succeeded: type('number.integer').describe(
        'The number of devices for which all planned upload operations succeeded.',
      ),
      total: type('number.integer').describe(
        'The total number of devices to be uploaded in this job.',
      ),
      'type?': type("'create' | 'delete'").describe(
        'Type of bulk job (either `create` or `delete`)',
      ),
      '+': 'reject',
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
  .output(type({ 'message?': type('string').describe('Health status') }))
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
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

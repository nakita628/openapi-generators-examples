import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  GdataMediaSchema,
  JobSchema,
  ListJobsResponseSchema,
  ListReportTypesResponseSchema,
  ListReportsResponseSchema,
  ReportSchema,
} from '../components'

export const getV1Jobs = os
  .route({
    method: 'GET',
    path: '/v1/jobs',
    tags: ['jobs'],
    description: 'Lists jobs.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeSystemManaged?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'onBehalfOfContentOwner?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Jobs = os
  .route({
    method: 'POST',
    path: '/v1/jobs',
    tags: ['jobs'],
    description: 'Creates a job and returns it.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'onBehalfOfContentOwner?': type('string'),
      'createTime?': type('string').describe('The creation date/time of the job.'),
      'expireTime?': type('string').describe(
        'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
      ),
      'id?': type('string').describe('The server-generated ID of the job (max. 40 characters).'),
      'name?': type('string').describe('The name of the job (max. 100 characters).'),
      'reportTypeId?': type('string').describe(
        'The type of reports this job creates. Corresponds to the ID of a ReportType.',
      ),
      'systemManaged?': type('boolean').describe(
        'True if this a system-managed job that cannot be modified by the user; otherwise false.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1JobsJobId = os
  .route({
    method: 'GET',
    path: '/v1/jobs/{jobId}',
    tags: ['jobs'],
    description: 'Gets a job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'onBehalfOfContentOwner?': type('string'),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1JobsJobId = os
  .route({
    method: 'DELETE',
    path: '/v1/jobs/{jobId}',
    tags: ['jobs'],
    description: 'Deletes a job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'onBehalfOfContentOwner?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1JobsJobIdReports = os
  .route({
    method: 'GET',
    path: '/v1/jobs/{jobId}/reports',
    tags: ['jobs'],
    description:
      'Lists reports created by a specific job. Returns NOT_FOUND if the job does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createdAfter?': type('string'),
      'onBehalfOfContentOwner?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startTimeAtOrAfter?': type('string'),
      'startTimeBefore?': type('string'),
    }),
  )
  .output(ListReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1JobsJobIdReportsReportId = os
  .route({
    method: 'GET',
    path: '/v1/jobs/{jobId}/reports/{reportId}',
    tags: ['jobs'],
    description: 'Gets the metadata of a specific report.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      jobId: type('string'),
      reportId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'onBehalfOfContentOwner?': type('string'),
    }),
  )
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MediaResourceName = os
  .route({
    method: 'GET',
    path: '/v1/media/{resourceName}',
    tags: ['media'],
    description:
      'Method for media download. Download is supported on the URI `/v1/media/{+name}?alt=media`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resourceName: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GdataMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ReportTypes = os
  .route({
    method: 'GET',
    path: '/v1/reportTypes',
    tags: ['reportTypes'],
    description: 'Lists report types.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeSystemManaged?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'onBehalfOfContentOwner?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListReportTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      includeSystemManaged: z.stringbool().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'The creation date/time of the job.' })
        .exactOptional(),
      expireTime: z
        .string()
        .meta({
          description:
            'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The server-generated ID of the job (max. 40 characters).' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the job (max. 100 characters).' })
        .exactOptional(),
      reportTypeId: z
        .string()
        .meta({
          description:
            'The type of reports this job creates. Corresponds to the ID of a ReportType.',
        })
        .exactOptional(),
      systemManaged: z
        .boolean()
        .meta({
          description:
            'True if this a system-managed job that cannot be modified by the user; otherwise false.',
        })
        .exactOptional(),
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
    z.object({
      jobId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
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
    z.object({
      jobId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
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
    z.object({
      jobId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      startTimeAtOrAfter: z.string().exactOptional(),
      startTimeBefore: z.string().exactOptional(),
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
    z.object({
      jobId: z.string(),
      reportId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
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
    z.object({
      resourceName: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      includeSystemManaged: z.stringbool().exactOptional(),
      onBehalfOfContentOwner: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListReportTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

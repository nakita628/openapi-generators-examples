import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  EmptySchema,
  GdataMediaSchema,
  JobSchema,
  ListJobsResponseSchema,
  ListReportTypesResponseSchema,
  ListReportsResponseSchema,
  ReportSchema,
} from './components'

export const contract = {
  getV1Jobs: oc
    .route({
      method: 'GET',
      path: '/v1/jobs',
      tags: ['jobs'],
      description: 'Lists jobs.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeSystemManaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListJobsResponseSchema),
  postV1Jobs: oc
    .route({
      method: 'POST',
      path: '/v1/jobs',
      tags: ['jobs'],
      description: 'Creates a job and returns it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(v.string(), v.description('The creation date/time of the job.')),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The server-generated ID of the job (max. 40 characters).'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the job (max. 100 characters).')),
        ),
        reportTypeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of reports this job creates. Corresponds to the ID of a ReportType.',
            ),
          ),
        ),
        systemManaged: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if this a system-managed job that cannot be modified by the user; otherwise false.',
            ),
          ),
        ),
      }),
    )
    .output(JobSchema),
  getV1JobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/jobs/{jobId}',
      tags: ['jobs'],
      description: 'Gets a job.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(JobSchema),
  deleteV1JobsJobId: oc
    .route({
      method: 'DELETE',
      path: '/v1/jobs/{jobId}',
      tags: ['jobs'],
      description: 'Deletes a job.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getV1JobsJobIdReports: oc
    .route({
      method: 'GET',
      path: '/v1/jobs/{jobId}/reports',
      tags: ['jobs'],
      description:
        'Lists reports created by a specific job. Returns NOT_FOUND if the job does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        startTimeAtOrAfter: v.optional(v.string()),
        startTimeBefore: v.optional(v.string()),
      }),
    )
    .output(ListReportsResponseSchema),
  getV1JobsJobIdReportsReportId: oc
    .route({
      method: 'GET',
      path: '/v1/jobs/{jobId}/reports/{reportId}',
      tags: ['jobs'],
      description: 'Gets the metadata of a specific report.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        jobId: v.string(),
        reportId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(ReportSchema),
  getV1MediaResourceName: oc
    .route({
      method: 'GET',
      path: '/v1/media/{resourceName}',
      tags: ['media'],
      description:
        'Method for media download. Download is supported on the URI `/v1/media/{+name}?alt=media`.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resourceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GdataMediaSchema),
  getV1ReportTypes: oc
    .route({
      method: 'GET',
      path: '/v1/reportTypes',
      tags: ['reportTypes'],
      description: 'Lists report types.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeSystemManaged: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListReportTypesResponseSchema),
}

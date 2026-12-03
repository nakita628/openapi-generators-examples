import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptySchema,
  GdataMediaSchema,
  JobSchema,
  ListJobsResponseSchema,
  ListReportTypesResponseSchema,
  ListReportsResponseSchema,
  ReportSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Jobs: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          includeSystemManaged: v.boolean(),
          onBehalfOfContentOwner: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Jobs: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          onBehalfOfContentOwner: v.string(),
          createTime: v.pipe(v.string(), v.description('The creation date/time of the job.')),
          expireTime: v.pipe(
            v.string(),
            v.description(
              'The date/time when this job will expire/expired. After a job expired, no new reports are generated.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The server-generated ID of the job (max. 40 characters).'),
          ),
          name: v.pipe(v.string(), v.description('The name of the job (max. 100 characters).')),
          reportTypeId: v.pipe(
            v.string(),
            v.description(
              'The type of reports this job creates. Corresponds to the ID of a ReportType.',
            ),
          ),
          systemManaged: v.pipe(
            v.boolean(),
            v.description(
              'True if this a system-managed job that cannot be modified by the user; otherwise false.',
            ),
          ),
        }),
      ),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jobId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jobId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsJobIdReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jobId: v.string(),
        createdAfter: v.optional(v.string()),
        onBehalfOfContentOwner: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startTimeAtOrAfter: v.optional(v.string()),
        startTimeBefore: v.optional(v.string()),
      }),
    )
    .output(ListReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsJobIdReportsReportId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jobId: v.string(),
        reportId: v.string(),
        onBehalfOfContentOwner: v.optional(v.string()),
      }),
    )
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MediaResourceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
      }),
    )
    .output(GdataMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportTypes: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          includeSystemManaged: v.boolean(),
          onBehalfOfContentOwner: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListReportTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

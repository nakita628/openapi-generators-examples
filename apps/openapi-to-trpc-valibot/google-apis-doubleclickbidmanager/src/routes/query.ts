import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ParametersSchema,
  QueryMetadataSchema,
  QueryScheduleSchema,
  QuerySchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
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
          asynchronous: v.boolean(),
          kind: v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
            ),
          ),
          metadata: v.pipe(QueryMetadataSchema, v.description('Query metadata.')),
          params: v.pipe(ParametersSchema, v.description('Query parameters.')),
          queryId: v.pipe(v.string(), v.description('Query ID.')),
          reportDataEndTimeMs: v.pipe(
            v.string(),
            v.description(
              'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
            ),
          ),
          reportDataStartTimeMs: v.pipe(
            v.string(),
            v.description(
              'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
            ),
          ),
          schedule: v.pipe(
            QueryScheduleSchema,
            v.description('Information on how often and when to run a query.'),
          ),
          timezoneCode: v.pipe(
            v.string(),
            v.description(
              'Canonical timezone code for report data time. Defaults to America/New_York.',
            ),
          ),
        }),
      ),
    )
    .output(QuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueryId: t.procedure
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
        queryId: v.string(),
      }),
    )
    .output(QuerySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryQueryId: t.procedure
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
        queryId: v.string(),
        asynchronous: v.optional(v.boolean()),
        dataRange: v.optional(
          v.pipe(
            v.picklist([
              'CUSTOM_DATES',
              'CURRENT_DAY',
              'PREVIOUS_DAY',
              'WEEK_TO_DATE',
              'MONTH_TO_DATE',
              'QUARTER_TO_DATE',
              'YEAR_TO_DATE',
              'PREVIOUS_WEEK',
              'PREVIOUS_HALF_MONTH',
              'PREVIOUS_MONTH',
              'PREVIOUS_QUARTER',
              'PREVIOUS_YEAR',
              'LAST_7_DAYS',
              'LAST_30_DAYS',
              'LAST_90_DAYS',
              'LAST_365_DAYS',
              'ALL_TIME',
              'LAST_14_DAYS',
              'TYPE_NOT_SUPPORTED',
              'LAST_60_DAYS',
            ]),
            v.description('Report data range used to generate the report.'),
          ),
        ),
        reportDataEndTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
            ),
          ),
        ),
        reportDataStartTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
            ),
          ),
        ),
        timezoneCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Canonical timezone code for report data time. Defaults to America/New_York.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryQueryId: t.procedure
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
        queryId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

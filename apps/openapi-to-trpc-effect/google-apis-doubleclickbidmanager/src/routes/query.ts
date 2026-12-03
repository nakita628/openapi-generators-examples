import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          asynchronous: Schema.optionalKey(Schema.Boolean),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
            }),
          ),
          metadata: Schema.optionalKey(
            QueryMetadataSchema.annotate({ description: 'Query metadata.' }),
          ),
          params: Schema.optionalKey(
            ParametersSchema.annotate({ description: 'Query parameters.' }),
          ),
          queryId: Schema.optionalKey(Schema.String.annotate({ description: 'Query ID.' })),
          reportDataEndTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
            }),
          ),
          reportDataStartTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
            }),
          ),
          schedule: Schema.optionalKey(
            QueryScheduleSchema.annotate({
              description: 'Information on how often and when to run a query.',
            }),
          ),
          timezoneCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Canonical timezone code for report data time. Defaults to America/New_York.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          queryId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuerySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          queryId: Schema.String,
          asynchronous: Schema.optionalKey(Schema.Boolean),
          dataRange: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Report data range used to generate the report.' }),
          ),
          reportDataEndTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
            }),
          ),
          reportDataStartTimeMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
            }),
          ),
          timezoneCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Canonical timezone code for report data time. Defaults to America/New_York.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          queryId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

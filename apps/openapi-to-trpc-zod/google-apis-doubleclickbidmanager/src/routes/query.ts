import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        asynchronous: z.boolean().exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
          })
          .exactOptional(),
        metadata: QueryMetadataSchema.meta({ description: 'Query metadata.' }).exactOptional(),
        params: ParametersSchema.meta({ description: 'Query parameters.' }).exactOptional(),
        queryId: z.string().meta({ description: 'Query ID.' }).exactOptional(),
        reportDataEndTimeMs: z
          .string()
          .meta({
            description:
              'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
          })
          .exactOptional(),
        reportDataStartTimeMs: z
          .string()
          .meta({
            description:
              'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
          })
          .exactOptional(),
        schedule: QueryScheduleSchema.meta({
          description: 'Information on how often and when to run a query.',
        }).exactOptional(),
        timezoneCode: z
          .string()
          .meta({
            description:
              'Canonical timezone code for report data time. Defaults to America/New_York.',
          })
          .exactOptional(),
      }),
    )
    .output(QuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryQueryId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        queryId: z.string(),
      }),
    )
    .output(QuerySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryQueryId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        queryId: z.string(),
        asynchronous: z.boolean().exactOptional(),
        dataRange: z
          .enum([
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
          ])
          .meta({ description: 'Report data range used to generate the report.' })
          .exactOptional(),
        reportDataEndTimeMs: z
          .string()
          .meta({
            description:
              'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
          })
          .exactOptional(),
        reportDataStartTimeMs: z
          .string()
          .meta({
            description:
              'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
          })
          .exactOptional(),
        timezoneCode: z
          .string()
          .meta({
            description:
              'Canonical timezone code for report data time. Defaults to America/New_York.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryQueryId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        queryId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

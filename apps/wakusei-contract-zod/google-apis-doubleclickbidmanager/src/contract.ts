import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ListQueriesResponseSchema,
  ListReportsResponseSchema,
  ParametersSchema,
  QueryMetadataSchema,
  QueryScheduleSchema,
  QuerySchema,
} from './components'

export const contract = {
  getQueries: oc
    .route({
      method: 'GET',
      path: '/queries',
      tags: ['queries'],
      description: 'Retrieves stored queries.',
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListQueriesResponseSchema),
  getQueriesQueryIdReports: oc
    .route({
      method: 'GET',
      path: '/queries/{queryId}/reports',
      tags: ['reports'],
      description: 'Retrieves stored reports.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        queryId: z.string(),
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
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListReportsResponseSchema),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['queries'],
      description: 'Creates a query.',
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
        asynchronous: z.stringbool().exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
          })
          .exactOptional(),
        metadata: QueryMetadataSchema.exactOptional(),
        params: ParametersSchema.exactOptional(),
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
        schedule: QueryScheduleSchema.exactOptional(),
        timezoneCode: z
          .string()
          .meta({
            description:
              'Canonical timezone code for report data time. Defaults to America/New_York.',
          })
          .exactOptional(),
      }),
    )
    .output(QuerySchema),
  getQueryQueryId: oc
    .route({
      method: 'GET',
      path: '/query/{queryId}',
      tags: ['queries'],
      description: 'Retrieves a stored query.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        queryId: z.string(),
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
    .output(QuerySchema),
  postQueryQueryId: oc
    .route({
      method: 'POST',
      path: '/query/{queryId}',
      tags: ['queries'],
      description: 'Runs a stored query to generate a report.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        queryId: z.string(),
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
        asynchronous: z.stringbool().exactOptional(),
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
    ),
  deleteQueryQueryId: oc
    .route({
      method: 'DELETE',
      path: '/query/{queryId}',
      tags: ['queries'],
      description: 'Deletes a stored query as well as the associated stored reports.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        queryId: z.string(),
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
    ),
}

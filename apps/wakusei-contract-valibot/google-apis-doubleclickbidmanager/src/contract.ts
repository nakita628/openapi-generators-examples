import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        queryId: v.string(),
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
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
            ),
          ),
        ),
        metadata: v.optional(QueryMetadataSchema),
        params: v.optional(ParametersSchema),
        queryId: v.optional(v.pipe(v.string(), v.description('Query ID.'))),
        reportDataEndTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
            ),
          ),
        ),
        reportDataStartTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
            ),
          ),
        ),
        schedule: v.optional(QueryScheduleSchema),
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
      v.object({
        queryId: v.string(),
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
      v.object({
        queryId: v.string(),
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
        asynchronous: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        queryId: v.string(),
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
    ),
}

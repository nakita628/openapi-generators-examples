import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ParametersSchema,
  QueryMetadataSchema,
  QueryScheduleSchema,
  QuerySchema,
} from '../components'

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    tags: ['queries'],
    description: 'Creates a query.',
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
      'asynchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "doubleclickbidmanager#query".',
      ),
      'metadata?': QueryMetadataSchema,
      'params?': ParametersSchema,
      'queryId?': type('string').describe('Query ID.'),
      'reportDataEndTimeMs?': type('string').describe(
        'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
      ),
      'reportDataStartTimeMs?': type('string').describe(
        'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if metadata.dataRange is CUSTOM_DATES and ignored otherwise.',
      ),
      'schedule?': QueryScheduleSchema,
      'timezoneCode?': type('string').describe(
        'Canonical timezone code for report data time. Defaults to America/New_York.',
      ),
    }),
  )
  .output(QuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueryQueryId = os
  .route({
    method: 'GET',
    path: '/query/{queryId}',
    tags: ['queries'],
    description: 'Retrieves a stored query.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      queryId: type('string'),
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
  .output(QuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryQueryId = os
  .route({
    method: 'POST',
    path: '/query/{queryId}',
    tags: ['queries'],
    description: 'Runs a stored query to generate a report.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      queryId: type('string'),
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
      'asynchronous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'dataRange?': type
        .enumerated(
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
        )
        .describe('Report data range used to generate the report.'),
      'reportDataEndTimeMs?': type('string').describe(
        'The ending time for the data that is shown in the report. Note, reportDataEndTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
      ),
      'reportDataStartTimeMs?': type('string').describe(
        'The starting time for the data that is shown in the report. Note, reportDataStartTimeMs is required if dataRange is CUSTOM_DATES and ignored otherwise.',
      ),
      'timezoneCode?': type('string').describe(
        'Canonical timezone code for report data time. Defaults to America/New_York.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueryQueryId = os
  .route({
    method: 'DELETE',
    path: '/query/{queryId}',
    tags: ['queries'],
    description: 'Deletes a stored query as well as the associated stored reports.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      queryId: type('string'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

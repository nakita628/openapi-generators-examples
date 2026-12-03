import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetUsageStatisticsResponseSchema,
  GetUsageTotalsResponseSchema,
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../components'

export const postUsageStatistics = os
  .route({
    method: 'POST',
    path: '/usage/statistics',
    description: 'Retrieves (queries) quotas and aggregated usage data for one or more accounts.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filterBy?': type(UsageStatisticsFilterSchema)
        .array()
        .describe(
          'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        ),
      'sortBy?': type({
        'key?': type(UsageStatisticsSortKeySchema).and(
          type('unknown').describe('The field to sort the results by.'),
        ),
        'orderBy?': type(OrderBySchema).and(
          type('unknown').describe(
            'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
          ),
        ),
      }).describe(
        'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
      ),
      'timeRange?': type("'MONTH_TO_DATE' | 'PAST_30_DAYS'").describe(
        'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
      ),
    }),
  )
  .output(GetUsageStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsage = os
  .route({
    method: 'GET',
    path: '/usage',
    description: 'Retrieves (queries) aggregated usage data for an account.',
    successDescription: 'Success',
  })
  .input(type({ 'timeRange?': type('string') }))
  .output(GetUsageTotalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

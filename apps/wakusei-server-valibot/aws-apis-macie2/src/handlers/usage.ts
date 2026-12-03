import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filterBy: v.optional(
        v.pipe(
          v.array(UsageStatisticsFilterSchema),
          v.description(
            'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
          ),
        ),
      ),
      sortBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              key: v.intersect([
                UsageStatisticsSortKeySchema,
                v.pipe(v.any(), v.description('The field to sort the results by.')),
              ]),
              orderBy: v.intersect([
                OrderBySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
          ),
        ),
      ),
      timeRange: v.optional(
        v.pipe(
          v.picklist(['MONTH_TO_DATE', 'PAST_30_DAYS']),
          v.description(
            'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
          ),
        ),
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
  .input(v.object({ timeRange: v.optional(v.string()) }))
  .output(GetUsageTotalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

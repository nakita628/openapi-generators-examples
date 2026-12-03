import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filterBy: z
        .array(UsageStatisticsFilterSchema)
        .meta({
          description:
            'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
        })
        .exactOptional(),
      sortBy: z
        .object({
          key: z
            .intersection(
              UsageStatisticsSortKeySchema,
              z.any().meta({ description: 'The field to sort the results by.' }),
            )
            .exactOptional(),
          orderBy: z
            .intersection(
              OrderBySchema,
              z
                .any()
                .meta({
                  description:
                    'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
        })
        .exactOptional(),
      timeRange: z
        .enum(['MONTH_TO_DATE', 'PAST_30_DAYS'])
        .meta({
          description:
            'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
        })
        .exactOptional(),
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
  .input(z.object({ timeRange: z.string().exactOptional() }))
  .output(GetUsageTotalsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

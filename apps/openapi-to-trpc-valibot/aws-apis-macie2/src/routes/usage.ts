import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetUsageStatisticsResponseSchema,
  GetUsageTotalsResponseSchema,
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const usageRouter = t.router({
  postUsageStatistics: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filterBy: v.pipe(
            v.array(UsageStatisticsFilterSchema),
            v.description(
              'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
            ),
          ),
          sortBy: v.pipe(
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
          timeRange: v.pipe(
            v.picklist(['MONTH_TO_DATE', 'PAST_30_DAYS']),
            v.description(
              'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
            ),
          ),
        }),
      ),
    )
    .output(GetUsageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsage: t.procedure
    .input(v.partial(v.object({ timeRange: v.string() })))
    .output(GetUsageTotalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

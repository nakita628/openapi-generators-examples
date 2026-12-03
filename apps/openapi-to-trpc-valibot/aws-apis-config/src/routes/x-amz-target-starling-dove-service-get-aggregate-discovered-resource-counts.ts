import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigurationAggregatorNameSchema,
  GetAggregateDiscoveredResourceCountsResponseSchema,
  ResourceCountFiltersSchema,
  ResourceCountGroupKeySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCounts: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConfigurationAggregatorName: v.intersect([
          ConfigurationAggregatorNameSchema,
          v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
        ]),
        Filters: v.optional(
          v.intersect([
            ResourceCountFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the results based on the <code>ResourceCountFilters</code> object.',
              ),
            ),
          ]),
        ),
        GroupByKey: v.optional(
          v.intersect([
            ResourceCountGroupKeySchema,
            v.pipe(v.any(), v.description('The key to group the resource counts.')),
          ]),
        ),
      }),
    )
    .output(GetAggregateDiscoveredResourceCountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

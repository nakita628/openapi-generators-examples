import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConfigurationAggregatorName: z.intersection(
          ConfigurationAggregatorNameSchema,
          z.any().meta({ description: 'The name of the configuration aggregator.' }),
        ),
        Filters: z
          .intersection(
            ResourceCountFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the results based on the <code>ResourceCountFilters</code> object.',
              }),
          )
          .exactOptional(),
        GroupByKey: z
          .intersection(
            ResourceCountGroupKeySchema,
            z.any().meta({ description: 'The key to group the resource counts.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetAggregateDiscoveredResourceCountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

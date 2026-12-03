import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigurationAggregatorNameSchema,
  ListAggregateDiscoveredResourcesResponseSchema,
  ResourceFiltersSchema,
  ResourceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResources: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConfigurationAggregatorName: v.intersect([
          ConfigurationAggregatorNameSchema,
          v.pipe(v.any(), v.description('The name of the configuration aggregator. ')),
        ]),
        ResourceType: v.intersect([
          ResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of resources that you want Config to list in the response.'),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            ResourceFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the results based on the <code>ResourceFilters</code> object.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListAggregateDiscoveredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

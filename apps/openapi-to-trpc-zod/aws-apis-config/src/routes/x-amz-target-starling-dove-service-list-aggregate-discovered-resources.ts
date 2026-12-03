import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConfigurationAggregatorName: z.intersection(
          ConfigurationAggregatorNameSchema,
          z.any().meta({ description: 'The name of the configuration aggregator. ' }),
        ),
        ResourceType: z.intersection(
          ResourceTypeSchema,
          z
            .any()
            .meta({
              description: 'The type of resources that you want Config to list in the response.',
            }),
        ),
        Filters: z
          .intersection(
            ResourceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the results based on the <code>ResourceFilters</code> object.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAggregateDiscoveredResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationAggregatorNameSchema,
  GetAggregateDiscoveredResourceCountsResponseSchema,
  ResourceCountFiltersSchema,
  ResourceCountGroupKeySchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCounts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts',
    description:
      '<p>Returns the resource counts across accounts and regions that are present in your Config aggregator. You can request the resource counts by providing filters and GroupByKey.</p> <p>For example, if the input contains accountID 12345678910 and region us-east-1 in filters, the API returns the count of resources in account ID 12345678910 and region us-east-1. If the input contains ACCOUNT_ID as a GroupByKey, the API returns resource counts for all source accounts that are present in your aggregator.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

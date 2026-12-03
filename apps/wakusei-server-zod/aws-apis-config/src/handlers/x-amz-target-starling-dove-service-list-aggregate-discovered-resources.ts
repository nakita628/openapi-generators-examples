import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationAggregatorNameSchema,
  ListAggregateDiscoveredResourcesResponseSchema,
  ResourceFiltersSchema,
  ResourceTypeSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceListAggregateDiscoveredResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources',
    description:
      '<p>Accepts a resource type and returns a list of resource identifiers that are aggregated for a specific resource type across accounts and regions. A resource identifier includes the resource type, ID, (if available) the custom resource name, source account, and source region. You can narrow the results to include only resources that have specific resource IDs, or a resource name, or source account ID, or source region.</p> <p>For example, if the input consists of accountID 12345678910 and the region is us-east-1 for resource type <code>AWS::EC2::Instance</code> then the API returns all the EC2 instance identifiers of accountID 12345678910 and region us-east-1.</p>',
    successDescription: 'Success',
  })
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
              description: 'Filters the results based on the <code>ResourceFilters</code> object.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAggregateDiscoveredResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

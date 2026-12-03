import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribePullThroughCacheRulesResponseSchema,
  PullThroughCacheRuleRepositoryPrefixListSchema,
  RegistryIdSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
    description: 'Returns the pull through cache rules for a registry.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      registryId: z
        .intersection(
          RegistryIdSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
            }),
        )
        .exactOptional(),
      ecrRepositoryPrefixes: z
        .intersection(
          PullThroughCacheRuleRepositoryPrefixListSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribePullThroughCacheRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

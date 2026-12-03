import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      registryId: v.optional(
        v.intersect([
          RegistryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
            ),
          ),
        ]),
      ),
      ecrRepositoryPrefixes: v.optional(
        v.intersect([
          PullThroughCacheRuleRepositoryPrefixListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribePullThroughCacheRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

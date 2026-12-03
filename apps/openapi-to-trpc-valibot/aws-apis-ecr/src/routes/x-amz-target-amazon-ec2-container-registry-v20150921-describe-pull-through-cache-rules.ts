import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribePullThroughCacheRulesResponseSchema,
  PullThroughCacheRuleRepositoryPrefixListSchema,
  RegistryIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRulesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribePullThroughCacheRules: t.procedure
      .input(
        v.partial(
          v.object({
            maxResults: v.string(),
            nextToken: v.string(),
            registryId: v.intersect([
              RegistryIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Web Services account ID associated with the registry to return the pull through cache rules for. If you do not specify a registry, the default registry is assumed.',
                ),
              ),
            ]),
            ecrRepositoryPrefixes: v.intersect([
              PullThroughCacheRuleRepositoryPrefixListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon ECR repository prefixes associated with the pull through cache rules to return. If no repository prefix value is specified, all pull through cache rules are returned.',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(DescribePullThroughCacheRulesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

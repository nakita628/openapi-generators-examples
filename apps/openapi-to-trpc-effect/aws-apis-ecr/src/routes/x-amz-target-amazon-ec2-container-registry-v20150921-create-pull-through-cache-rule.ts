import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePullThroughCacheRuleRequestSchema,
  CreatePullThroughCacheRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRule: t.procedure
      .input(Schema.toStandardSchemaV1(CreatePullThroughCacheRuleRequestSchema))
      .output(Schema.toStandardSchemaV1(CreatePullThroughCacheRuleResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

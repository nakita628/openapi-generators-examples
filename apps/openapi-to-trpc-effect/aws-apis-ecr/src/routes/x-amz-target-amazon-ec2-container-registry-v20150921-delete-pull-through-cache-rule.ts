import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePullThroughCacheRuleRequestSchema,
  DeletePullThroughCacheRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRuleRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRule: t.procedure
      .input(Schema.toStandardSchemaV1(DeletePullThroughCacheRuleRequestSchema))
      .output(Schema.toStandardSchemaV1(DeletePullThroughCacheRuleResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

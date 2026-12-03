import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ResetDistributionCacheRequestSchema,
  ResetDistributionCacheResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ResetDistributionCacheRouter = t.router({
  postXAmzTargetLightsail20161128ResetDistributionCache: t.procedure
    .input(Schema.toStandardSchemaV1(ResetDistributionCacheRequestSchema))
    .output(Schema.toStandardSchemaV1(ResetDistributionCacheResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

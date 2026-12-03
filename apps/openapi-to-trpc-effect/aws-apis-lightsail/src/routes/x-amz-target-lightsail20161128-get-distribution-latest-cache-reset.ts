import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDistributionLatestCacheResetRequestSchema,
  GetDistributionLatestCacheResetResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionLatestCacheResetRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributionLatestCacheReset: t.procedure
    .input(Schema.toStandardSchemaV1(GetDistributionLatestCacheResetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDistributionLatestCacheResetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

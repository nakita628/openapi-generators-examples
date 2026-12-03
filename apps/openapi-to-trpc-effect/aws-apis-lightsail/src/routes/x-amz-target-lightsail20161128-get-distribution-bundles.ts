import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDistributionBundlesRequestSchema,
  GetDistributionBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDistributionBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetDistributionBundles: t.procedure
    .input(Schema.toStandardSchemaV1(GetDistributionBundlesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDistributionBundlesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

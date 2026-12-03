import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCostEstimateRequestSchema, GetCostEstimateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetCostEstimateRouter = t.router({
  postXAmzTargetLightsail20161128GetCostEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(GetCostEstimateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCostEstimateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

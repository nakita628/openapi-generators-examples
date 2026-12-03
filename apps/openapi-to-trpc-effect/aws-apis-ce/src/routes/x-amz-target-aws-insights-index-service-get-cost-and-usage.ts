import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCostAndUsageRequestSchema, GetCostAndUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostAndUsageRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsage: t.procedure
    .input(Schema.toStandardSchemaV1(GetCostAndUsageRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCostAndUsageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCostAndUsageWithResourcesRequestSchema,
  GetCostAndUsageWithResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources: t.procedure
    .input(Schema.toStandardSchemaV1(GetCostAndUsageWithResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCostAndUsageWithResourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

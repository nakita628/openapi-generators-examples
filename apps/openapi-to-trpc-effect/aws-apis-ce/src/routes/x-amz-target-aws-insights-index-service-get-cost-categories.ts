import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCostCategoriesRequestSchema, GetCostCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostCategoriesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostCategories: t.procedure
    .input(Schema.toStandardSchemaV1(GetCostCategoriesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCostCategoriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

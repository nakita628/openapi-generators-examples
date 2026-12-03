import { initTRPC, TRPCError } from '@trpc/server'
import { GetCostCategoriesRequestSchema, GetCostCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostCategoriesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostCategories: t.procedure
    .input(GetCostCategoriesRequestSchema)
    .output(GetCostCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

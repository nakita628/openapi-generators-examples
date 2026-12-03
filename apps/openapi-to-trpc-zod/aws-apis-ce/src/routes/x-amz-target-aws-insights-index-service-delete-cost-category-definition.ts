import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCostCategoryDefinitionRequestSchema,
  DeleteCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition: t.procedure
    .input(DeleteCostCategoryDefinitionRequestSchema)
    .output(DeleteCostCategoryDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

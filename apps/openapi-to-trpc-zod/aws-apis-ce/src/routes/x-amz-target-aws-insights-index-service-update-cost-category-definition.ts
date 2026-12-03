import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCostCategoryDefinitionRequestSchema,
  UpdateCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition: t.procedure
    .input(UpdateCostCategoryDefinitionRequestSchema)
    .output(UpdateCostCategoryDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

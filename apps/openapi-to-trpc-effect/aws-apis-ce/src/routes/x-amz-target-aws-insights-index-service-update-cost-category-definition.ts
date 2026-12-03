import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCostCategoryDefinitionRequestSchema,
  UpdateCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCostCategoryDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCostCategoryDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCostCategoryDefinitionRequestSchema,
  DeleteCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCostCategoryDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCostCategoryDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCostCategoryDefinitionRequestSchema,
  CreateCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCostCategoryDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCostCategoryDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

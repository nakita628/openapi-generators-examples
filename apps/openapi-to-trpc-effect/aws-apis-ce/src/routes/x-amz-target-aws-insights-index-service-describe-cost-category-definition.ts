import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCostCategoryDefinitionRequestSchema,
  DescribeCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCostCategoryDefinitionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCostCategoryDefinitionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

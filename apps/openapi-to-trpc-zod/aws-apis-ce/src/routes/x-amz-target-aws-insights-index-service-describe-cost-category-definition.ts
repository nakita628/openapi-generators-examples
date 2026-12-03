import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCostCategoryDefinitionRequestSchema,
  DescribeCostCategoryDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition: t.procedure
    .input(DescribeCostCategoryDefinitionRequestSchema)
    .output(DescribeCostCategoryDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

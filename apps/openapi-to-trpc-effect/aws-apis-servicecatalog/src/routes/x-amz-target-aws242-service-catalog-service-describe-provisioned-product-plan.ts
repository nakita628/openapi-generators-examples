import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProvisionedProductPlanInputSchema,
  DescribeProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProvisionedProductPlanInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProvisionedProductPlanOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

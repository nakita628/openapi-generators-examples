import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProvisionedProductPlanInputSchema,
  DescribeProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProvisionedProductPlan: t.procedure
    .input(DescribeProvisionedProductPlanInputSchema)
    .output(DescribeProvisionedProductPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

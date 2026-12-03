import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateProvisionedProductPlanInputSchema,
  CreateProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateProvisionedProductPlan: t.procedure
    .input(CreateProvisionedProductPlanInputSchema)
    .output(CreateProvisionedProductPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

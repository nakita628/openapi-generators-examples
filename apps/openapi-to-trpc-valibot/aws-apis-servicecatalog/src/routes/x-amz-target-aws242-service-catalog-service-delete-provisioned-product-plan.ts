import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteProvisionedProductPlanInputSchema,
  DeleteProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteProvisionedProductPlan: t.procedure
    .input(DeleteProvisionedProductPlanInputSchema)
    .output(DeleteProvisionedProductPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

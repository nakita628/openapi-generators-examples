import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExecuteProvisionedProductPlanInputSchema,
  ExecuteProvisionedProductPlanOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlanRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceExecuteProvisionedProductPlan: t.procedure
    .input(ExecuteProvisionedProductPlanInputSchema)
    .output(ExecuteProvisionedProductPlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

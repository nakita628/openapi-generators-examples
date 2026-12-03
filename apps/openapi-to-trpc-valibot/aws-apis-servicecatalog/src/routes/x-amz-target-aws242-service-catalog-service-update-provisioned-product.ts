import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateProvisionedProductInputSchema,
  UpdateProvisionedProductOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProvisionedProduct: t.procedure
    .input(UpdateProvisionedProductInputSchema)
    .output(UpdateProvisionedProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

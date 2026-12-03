import { initTRPC, TRPCError } from '@trpc/server'
import { ProvisionProductInputSchema, ProvisionProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceProvisionProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceProvisionProduct: t.procedure
    .input(ProvisionProductInputSchema)
    .output(ProvisionProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

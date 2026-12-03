import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateProductInputSchema, UpdateProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateProduct: t.procedure
    .input(UpdateProductInputSchema)
    .output(UpdateProductOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

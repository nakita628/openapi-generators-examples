import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceActionInputSchema, CreateServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateServiceAction: t.procedure
    .input(CreateServiceActionInputSchema)
    .output(CreateServiceActionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

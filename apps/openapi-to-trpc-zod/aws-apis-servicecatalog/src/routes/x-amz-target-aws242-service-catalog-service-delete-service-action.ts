import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServiceActionInputSchema, DeleteServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeleteServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeleteServiceAction: t.procedure
    .input(DeleteServiceActionInputSchema)
    .output(DeleteServiceActionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

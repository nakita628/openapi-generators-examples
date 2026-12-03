import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTagOptionInputSchema, UpdateTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdateTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdateTagOption: t.procedure
    .input(UpdateTagOptionInputSchema)
    .output(UpdateTagOptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

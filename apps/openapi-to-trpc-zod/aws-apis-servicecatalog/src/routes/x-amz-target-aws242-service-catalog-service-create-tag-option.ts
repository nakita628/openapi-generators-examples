import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTagOptionInputSchema, CreateTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceCreateTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceCreateTagOption: t.procedure
    .input(CreateTagOptionInputSchema)
    .output(CreateTagOptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

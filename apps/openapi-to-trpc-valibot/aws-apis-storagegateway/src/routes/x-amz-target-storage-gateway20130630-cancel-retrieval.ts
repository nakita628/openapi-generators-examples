import { initTRPC, TRPCError } from '@trpc/server'
import { CancelRetrievalInputSchema, CancelRetrievalOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CancelRetrievalRouter = t.router({
  postXAmzTargetStorageGateway20130630CancelRetrieval: t.procedure
    .input(CancelRetrievalInputSchema)
    .output(CancelRetrievalOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

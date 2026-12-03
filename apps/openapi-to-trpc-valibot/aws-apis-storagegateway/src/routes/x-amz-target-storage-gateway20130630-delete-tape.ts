import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTapeInputSchema, DeleteTapeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteTapeRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteTape: t.procedure
    .input(DeleteTapeInputSchema)
    .output(DeleteTapeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

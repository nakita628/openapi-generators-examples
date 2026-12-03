import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTapePoolInputSchema, DeleteTapePoolOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteTapePoolRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteTapePool: t.procedure
    .input(DeleteTapePoolInputSchema)
    .output(DeleteTapePoolOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

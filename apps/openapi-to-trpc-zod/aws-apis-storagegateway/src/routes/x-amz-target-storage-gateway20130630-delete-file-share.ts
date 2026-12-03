import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFileShareInputSchema, DeleteFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteFileShare: t.procedure
    .input(DeleteFileShareInputSchema)
    .output(DeleteFileShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

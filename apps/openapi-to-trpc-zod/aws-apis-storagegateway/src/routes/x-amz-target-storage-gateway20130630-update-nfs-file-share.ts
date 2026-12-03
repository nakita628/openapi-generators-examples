import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateNFSFileShareInputSchema, UpdateNFSFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateNFSFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateNFSFileShare: t.procedure
    .input(UpdateNFSFileShareInputSchema)
    .output(UpdateNFSFileShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { CreateNFSFileShareInputSchema, CreateNFSFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateNFSFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateNFSFileShare: t.procedure
    .input(CreateNFSFileShareInputSchema)
    .output(CreateNFSFileShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

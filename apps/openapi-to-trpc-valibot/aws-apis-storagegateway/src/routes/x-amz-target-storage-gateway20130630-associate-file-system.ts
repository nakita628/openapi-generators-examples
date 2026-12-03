import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateFileSystemInputSchema, AssociateFileSystemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AssociateFileSystemRouter = t.router({
  postXAmzTargetStorageGateway20130630AssociateFileSystem: t.procedure
    .input(AssociateFileSystemInputSchema)
    .output(AssociateFileSystemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

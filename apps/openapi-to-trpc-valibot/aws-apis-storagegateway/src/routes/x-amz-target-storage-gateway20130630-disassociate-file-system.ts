import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateFileSystemInputSchema,
  DisassociateFileSystemOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DisassociateFileSystemRouter = t.router({
  postXAmzTargetStorageGateway20130630DisassociateFileSystem: t.procedure
    .input(DisassociateFileSystemInputSchema)
    .output(DisassociateFileSystemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

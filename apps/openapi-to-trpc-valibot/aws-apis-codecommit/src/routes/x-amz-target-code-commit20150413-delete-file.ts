import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFileInputSchema, DeleteFileOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteFileRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteFile: t.procedure
    .input(DeleteFileInputSchema)
    .output(DeleteFileOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

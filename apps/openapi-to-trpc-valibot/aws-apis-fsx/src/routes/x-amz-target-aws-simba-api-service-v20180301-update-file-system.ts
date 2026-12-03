import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFileSystemRequestSchema, UpdateFileSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystem: t.procedure
    .input(UpdateFileSystemRequestSchema)
    .output(UpdateFileSystemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

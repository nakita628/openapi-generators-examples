import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFileSystemRequestSchema, CreateFileSystemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystem: t.procedure
    .input(CreateFileSystemRequestSchema)
    .output(CreateFileSystemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

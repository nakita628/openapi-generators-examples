import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFileCacheRequestSchema, DeleteFileCacheResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCache: t.procedure
    .input(DeleteFileCacheRequestSchema)
    .output(DeleteFileCacheResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

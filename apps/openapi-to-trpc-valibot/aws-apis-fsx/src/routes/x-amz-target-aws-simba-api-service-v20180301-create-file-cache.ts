import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFileCacheRequestSchema, CreateFileCacheResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileCache: t.procedure
    .input(CreateFileCacheRequestSchema)
    .output(CreateFileCacheResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

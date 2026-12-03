import { initTRPC, TRPCError } from '@trpc/server'
import { ResumeBatchLoadTaskRequestSchema, ResumeBatchLoadTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ResumeBatchLoadTaskRouter = t.router({
  postXAmzTargetTimestream20181101ResumeBatchLoadTask: t.procedure
    .input(ResumeBatchLoadTaskRequestSchema)
    .output(ResumeBatchLoadTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

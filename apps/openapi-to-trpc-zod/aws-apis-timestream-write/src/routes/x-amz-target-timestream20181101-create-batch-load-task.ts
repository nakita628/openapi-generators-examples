import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBatchLoadTaskRequestSchema, CreateBatchLoadTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateBatchLoadTaskRouter = t.router({
  postXAmzTargetTimestream20181101CreateBatchLoadTask: t.procedure
    .input(CreateBatchLoadTaskRequestSchema)
    .output(CreateBatchLoadTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteParallelDataRequestSchema, DeleteParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701DeleteParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701DeleteParallelData: t.procedure
    .input(DeleteParallelDataRequestSchema)
    .output(DeleteParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

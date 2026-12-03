import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateParallelDataRequestSchema, UpdateParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701UpdateParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701UpdateParallelData: t.procedure
    .input(UpdateParallelDataRequestSchema)
    .output(UpdateParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

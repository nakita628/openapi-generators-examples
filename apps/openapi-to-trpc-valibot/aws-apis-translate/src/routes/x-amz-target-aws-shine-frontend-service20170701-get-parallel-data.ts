import { initTRPC, TRPCError } from '@trpc/server'
import { GetParallelDataRequestSchema, GetParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701GetParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701GetParallelData: t.procedure
    .input(GetParallelDataRequestSchema)
    .output(GetParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

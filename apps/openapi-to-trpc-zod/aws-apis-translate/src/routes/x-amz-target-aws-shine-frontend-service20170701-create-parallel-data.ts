import { initTRPC, TRPCError } from '@trpc/server'
import { CreateParallelDataRequestSchema, CreateParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701CreateParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701CreateParallelData: t.procedure
    .input(CreateParallelDataRequestSchema)
    .output(CreateParallelDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

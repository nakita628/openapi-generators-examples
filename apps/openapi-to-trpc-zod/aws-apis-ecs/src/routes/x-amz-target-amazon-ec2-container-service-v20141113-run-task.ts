import { initTRPC, TRPCError } from '@trpc/server'
import { RunTaskRequestSchema, RunTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113RunTaskRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113RunTask: t.procedure
    .input(RunTaskRequestSchema)
    .output(RunTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

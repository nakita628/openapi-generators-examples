import { initTRPC, TRPCError } from '@trpc/server'
import { StopTaskRequestSchema, StopTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113StopTaskRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113StopTask: t.procedure
    .input(StopTaskRequestSchema)
    .output(StopTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

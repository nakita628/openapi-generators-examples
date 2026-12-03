import { initTRPC, TRPCError } from '@trpc/server'
import { StartTaskRequestSchema, StartTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113StartTaskRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113StartTask: t.procedure
    .input(StartTaskRequestSchema)
    .output(StartTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

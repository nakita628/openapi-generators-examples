import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTaskSetRequestSchema, UpdateTaskSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSetRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSet: t.procedure
    .input(UpdateTaskSetRequestSchema)
    .output(UpdateTaskSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

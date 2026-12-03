import { initTRPC, TRPCError } from '@trpc/server'
import { ExecuteCommandRequestSchema, ExecuteCommandResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommandRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand: t.procedure
    .input(ExecuteCommandRequestSchema)
    .output(ExecuteCommandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

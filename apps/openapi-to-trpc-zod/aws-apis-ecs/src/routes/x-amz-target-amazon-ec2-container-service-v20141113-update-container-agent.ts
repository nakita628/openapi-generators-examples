import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateContainerAgentRequestSchema,
  UpdateContainerAgentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgentRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgent: t.procedure
    .input(UpdateContainerAgentRequestSchema)
    .output(UpdateContainerAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

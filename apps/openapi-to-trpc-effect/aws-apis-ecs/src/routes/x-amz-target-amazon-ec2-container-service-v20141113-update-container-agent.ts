import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateContainerAgentRequestSchema,
  UpdateContainerAgentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgentRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContainerAgentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateContainerAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

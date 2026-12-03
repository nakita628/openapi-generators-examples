import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAgentRequestSchema, UpdateAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateAgentRouter = t.router({
  postXAmzTargetFmrsServiceUpdateAgent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAgentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

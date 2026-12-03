import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAgentRequestSchema, CreateAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateAgentRouter = t.router({
  postXAmzTargetFmrsServiceCreateAgent: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

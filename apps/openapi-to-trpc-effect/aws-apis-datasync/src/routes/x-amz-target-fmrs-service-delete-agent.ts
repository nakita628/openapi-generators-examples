import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAgentRequestSchema, DeleteAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDeleteAgentRouter = t.router({
  postXAmzTargetFmrsServiceDeleteAgent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAgentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

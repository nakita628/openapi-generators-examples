import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutResourcePolicyRouter = t.router({
  postXAmzTargetLogs20140328PutResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

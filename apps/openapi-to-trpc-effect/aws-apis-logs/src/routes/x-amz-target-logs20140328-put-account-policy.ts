import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAccountPolicyRequestSchema, PutAccountPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutAccountPolicyRouter = t.router({
  postXAmzTargetLogs20140328PutAccountPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutAccountPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAccountPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

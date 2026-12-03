import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPolicyRequestSchema, PutPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutPolicyRouter = t.router({
  postXAmzTargetAWSFMS20180101PutPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

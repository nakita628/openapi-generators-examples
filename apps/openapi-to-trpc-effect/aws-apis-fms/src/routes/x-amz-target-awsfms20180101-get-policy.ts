import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPolicyRequestSchema, GetPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetPolicyRouter = t.router({
  postXAmzTargetAWSFMS20180101GetPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

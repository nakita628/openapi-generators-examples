import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPermissionPolicyRequestSchema, PutPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824PutPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20150824PutPermissionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutPermissionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutPermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

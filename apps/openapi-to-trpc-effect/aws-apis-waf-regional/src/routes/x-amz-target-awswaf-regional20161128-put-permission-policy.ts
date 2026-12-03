import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPermissionPolicyRequestSchema, PutPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128PutPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128PutPermissionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutPermissionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutPermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

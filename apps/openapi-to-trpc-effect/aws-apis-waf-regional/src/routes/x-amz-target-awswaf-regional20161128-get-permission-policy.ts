import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPermissionPolicyRequestSchema, GetPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetPermissionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetPermissionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPermissionPolicyRequestSchema, GetPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20190729GetPermissionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetPermissionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

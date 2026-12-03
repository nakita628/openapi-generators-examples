import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeletePermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20190729DeletePermissionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePermissionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeletePermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeletePermissionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePermissionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePermissionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

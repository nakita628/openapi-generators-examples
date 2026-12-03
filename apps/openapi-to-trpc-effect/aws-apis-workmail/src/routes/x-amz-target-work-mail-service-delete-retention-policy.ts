import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRetentionPolicyRequestSchema,
  DeleteRetentionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteRetentionPolicyRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteRetentionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRetentionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRetentionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

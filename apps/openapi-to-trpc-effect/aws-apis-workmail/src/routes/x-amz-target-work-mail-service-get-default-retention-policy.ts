import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDefaultRetentionPolicyRequestSchema,
  GetDefaultRetentionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetDefaultRetentionPolicyRouter = t.router({
  postXAmzTargetWorkMailServiceGetDefaultRetentionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetDefaultRetentionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDefaultRetentionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

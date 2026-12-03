import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRetentionPolicyRequestSchema, PutRetentionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutRetentionPolicyRouter = t.router({
  postXAmzTargetWorkMailServicePutRetentionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutRetentionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRetentionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

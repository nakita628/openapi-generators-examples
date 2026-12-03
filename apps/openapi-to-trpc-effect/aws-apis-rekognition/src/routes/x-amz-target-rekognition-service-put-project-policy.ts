import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutProjectPolicyRequestSchema, PutProjectPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServicePutProjectPolicyRouter = t.router({
  postXAmzTargetRekognitionServicePutProjectPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutProjectPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutProjectPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProjectPolicyRequestSchema, DeleteProjectPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteProjectPolicyRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteProjectPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProjectPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProjectPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectTextRequestSchema, DetectTextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectTextRouter = t.router({
  postXAmzTargetRekognitionServiceDetectText: t.procedure
    .input(Schema.toStandardSchemaV1(DetectTextRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

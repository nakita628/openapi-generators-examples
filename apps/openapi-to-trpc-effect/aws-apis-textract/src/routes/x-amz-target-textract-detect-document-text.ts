import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectDocumentTextRequestSchema, DetectDocumentTextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTextractDetectDocumentTextRouter = t.router({
  postXAmzTargetTextractDetectDocumentText: t.procedure
    .input(Schema.toStandardSchemaV1(DetectDocumentTextRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectDocumentTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

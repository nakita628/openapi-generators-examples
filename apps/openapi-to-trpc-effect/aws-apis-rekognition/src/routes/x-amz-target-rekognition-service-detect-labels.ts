import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectLabelsRequestSchema, DetectLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceDetectLabels: t.procedure
    .input(Schema.toStandardSchemaV1(DetectLabelsRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectCustomLabelsRequestSchema, DetectCustomLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectCustomLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceDetectCustomLabels: t.procedure
    .input(Schema.toStandardSchemaV1(DetectCustomLabelsRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectCustomLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

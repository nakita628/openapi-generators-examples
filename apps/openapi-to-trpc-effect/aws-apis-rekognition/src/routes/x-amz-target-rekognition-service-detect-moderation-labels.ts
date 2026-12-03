import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetectModerationLabelsRequestSchema,
  DetectModerationLabelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectModerationLabelsRouter = t.router({
  postXAmzTargetRekognitionServiceDetectModerationLabels: t.procedure
    .input(Schema.toStandardSchemaV1(DetectModerationLabelsRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectModerationLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

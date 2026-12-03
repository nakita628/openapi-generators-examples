import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopStreamProcessorRequestSchema, StopStreamProcessorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStopStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceStopStreamProcessor: t.procedure
    .input(Schema.toStandardSchemaV1(StopStreamProcessorRequestSchema))
    .output(Schema.toStandardSchemaV1(StopStreamProcessorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

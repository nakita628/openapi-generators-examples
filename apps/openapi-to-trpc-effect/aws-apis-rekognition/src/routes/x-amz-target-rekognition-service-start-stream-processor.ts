import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartStreamProcessorRequestSchema,
  StartStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceStartStreamProcessor: t.procedure
    .input(Schema.toStandardSchemaV1(StartStreamProcessorRequestSchema))
    .output(Schema.toStandardSchemaV1(StartStreamProcessorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

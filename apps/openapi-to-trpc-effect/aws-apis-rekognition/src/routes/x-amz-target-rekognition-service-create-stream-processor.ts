import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateStreamProcessorRequestSchema,
  CreateStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceCreateStreamProcessor: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStreamProcessorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStreamProcessorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

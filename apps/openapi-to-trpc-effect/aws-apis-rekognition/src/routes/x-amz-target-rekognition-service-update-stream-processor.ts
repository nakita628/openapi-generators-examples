import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateStreamProcessorRequestSchema,
  UpdateStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceUpdateStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceUpdateStreamProcessor: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStreamProcessorRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateStreamProcessorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

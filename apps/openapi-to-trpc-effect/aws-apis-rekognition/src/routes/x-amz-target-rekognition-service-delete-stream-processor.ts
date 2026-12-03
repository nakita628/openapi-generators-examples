import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteStreamProcessorRequestSchema,
  DeleteStreamProcessorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteStreamProcessorRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteStreamProcessor: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStreamProcessorRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteStreamProcessorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

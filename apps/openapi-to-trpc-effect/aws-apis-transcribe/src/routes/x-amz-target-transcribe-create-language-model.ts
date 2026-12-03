import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLanguageModelRequestSchema, CreateLanguageModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateLanguageModelRouter = t.router({
  postXAmzTargetTranscribeCreateLanguageModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLanguageModelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLanguageModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

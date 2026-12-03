import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTranscriptionResponseSchema, CreateTranslationResponseSchema } from '../components'

const t = initTRPC.create()

export const audioRouter = t.router({
  postAudioTranscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(CreateTranscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudioTranslations: t.procedure
    .output(Schema.toStandardSchemaV1(CreateTranslationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

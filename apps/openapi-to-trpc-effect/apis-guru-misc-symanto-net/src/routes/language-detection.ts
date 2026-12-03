import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LanguageDetectionRequestSchema, LanguageDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const languageDetectionRouter = t.router({
  postLanguageDetection: t.procedure
    .input(Schema.toStandardSchemaV1(LanguageDetectionRequestSchema))
    .output(Schema.toStandardSchemaV1(LanguageDetectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

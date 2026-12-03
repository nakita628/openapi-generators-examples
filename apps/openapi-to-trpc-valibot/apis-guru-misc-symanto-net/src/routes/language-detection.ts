import { initTRPC, TRPCError } from '@trpc/server'
import { LanguageDetectionRequestSchema, LanguageDetectionResponseSchema } from '../components'

const t = initTRPC.create()

export const languageDetectionRouter = t.router({
  postLanguageDetection: t.procedure
    .input(LanguageDetectionRequestSchema)
    .output(LanguageDetectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTranscriptionResponseSchema, CreateTranslationResponseSchema } from '../components'

const t = initTRPC.create()

export const audioRouter = t.router({
  postAudioTranscriptions: t.procedure.output(CreateTranscriptionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAudioTranslations: t.procedure.output(CreateTranslationResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

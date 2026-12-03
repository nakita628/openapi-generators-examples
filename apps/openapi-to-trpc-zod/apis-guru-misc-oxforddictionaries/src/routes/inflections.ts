import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LemmatronSchema } from '../components'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflectionsSourceLangWordIdFilters: t.procedure
    .input(
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
        filters: z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'),
        word_id: z.string().default('swimming'),
      }),
    )
    .output(LemmatronSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

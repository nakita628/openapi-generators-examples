import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LemmatronSchema } from '../components'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflectionsSourceLangWordIdFilters: t.procedure
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
        filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
        word_id: v.optional(v.string(), 'swimming'),
      }),
    )
    .output(LemmatronSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

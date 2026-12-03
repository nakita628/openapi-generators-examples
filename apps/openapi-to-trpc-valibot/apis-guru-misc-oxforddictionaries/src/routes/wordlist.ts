import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const wordlistRouter = t.router({
  getWordlistSourceLangFiltersAdvanced: t.procedure
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_advanced: v.optional(v.string(), 'lexicalCategory=Noun;domains=sport'),
        exclude: v.optional(v.string()),
        exclude_senses: v.optional(v.string()),
        exclude_prime_senses: v.optional(v.string()),
        word_length: v.optional(v.string(), '>5,<10'),
        prefix: v.optional(v.string(), 'goal'),
        exact: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordlistSourceLangFiltersBasic: t.procedure
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_basic: v.optional(v.string(), 'registers=Rare;domains=Art'),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

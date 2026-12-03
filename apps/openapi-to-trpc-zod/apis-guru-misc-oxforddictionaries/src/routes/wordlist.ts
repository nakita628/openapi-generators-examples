import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const wordlistRouter = t.router({
  getWordlistSourceLangFiltersAdvanced: t.procedure
    .input(
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_advanced: z.string().default('lexicalCategory=Noun;domains=sport'),
        exclude: z.string().exactOptional(),
        exclude_senses: z.string().exactOptional(),
        exclude_prime_senses: z.string().exactOptional(),
        word_length: z.string().default('>5,<10').exactOptional(),
        prefix: z.string().default('goal').exactOptional(),
        exact: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWordlistSourceLangFiltersBasic: t.procedure
    .input(
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_basic: z.string().default('registers=Rare;domains=Art'),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

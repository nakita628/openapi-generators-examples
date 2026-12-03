import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchSourceLang: t.procedure
    .input(
      z.object({
        source_lang: z.enum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        q: z.string().default('eye').exactOptional(),
        prefix: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
        regions: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchSourceSearchLanguageTranslationsTargetSearchLanguage: t.procedure
    .input(
      z.object({
        source_search_language: z.enum([
          'en',
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'de',
          'pt',
        ]),
        target_search_language: z.enum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
        q: z.string().default('eye').exactOptional(),
        prefix: z
          .union([z.literal('false'), z.literal('true')])
          .default('false')
          .exactOptional(),
        regions: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

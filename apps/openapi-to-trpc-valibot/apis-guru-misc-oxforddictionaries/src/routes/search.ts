import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WordlistSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchSourceLang: t.procedure
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        q: v.optional(v.string(), 'eye'),
        prefix: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
        regions: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchSourceSearchLanguageTranslationsTargetSearchLanguage: t.procedure
    .input(
      v.object({
        source_search_language: v.picklist([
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
        target_search_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
        q: v.optional(v.string(), 'eye'),
        prefix: v.optional(v.union([v.literal('false'), v.literal('true')]), 'false'),
        regions: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

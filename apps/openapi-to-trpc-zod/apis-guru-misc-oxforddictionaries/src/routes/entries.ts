import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RetrieveEntrySchema, SentencesResultsSchema, ThesaurusSchema } from '../components'

const t = initTRPC.create()

export const entriesRouter = t.router({
  getEntriesSourceLanguageWordIdSentences: t.procedure
    .input(z.object({ source_language: z.enum(['en', 'es']), word_id: z.string().default('ace') }))
    .output(SentencesResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordId: t.procedure
    .input(
      z.object({
        source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: z.string().default('ace'),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdAntonyms: t.procedure
    .input(z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdRegionsRegion: t.procedure
    .input(
      z.object({
        source_lang: z.literal('en'),
        word_id: z.string().default('ace'),
        region: z.enum(['gb', 'us']),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonyms: t.procedure
    .input(z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonymsAntonyms: t.procedure
    .input(z.object({ source_lang: z.literal('en'), word_id: z.string().default('ace') }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdFilters: t.procedure
    .input(
      z.object({
        source_lang: z.enum(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: z.string().default('ace'),
        filters: z.string().default('grammaticalFeatures=singular,past;lexicalCategory=noun'),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage: t.procedure
    .input(
      z.object({
        source_translation_language: z.enum([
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
        word_id: z.string().default('change'),
        target_translation_language: z.enum([
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ro',
          'de',
          'pt',
        ]),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RetrieveEntrySchema, SentencesResultsSchema, ThesaurusSchema } from '../components'

const t = initTRPC.create()

export const entriesRouter = t.router({
  getEntriesSourceLanguageWordIdSentences: t.procedure
    .input(
      v.object({
        source_language: v.picklist(['en', 'es']),
        word_id: v.optional(v.string(), 'ace'),
      }),
    )
    .output(SentencesResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordId: t.procedure
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: v.optional(v.string(), 'ace'),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdAntonyms: t.procedure
    .input(v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdRegionsRegion: t.procedure
    .input(
      v.object({
        source_lang: v.literal('en'),
        word_id: v.optional(v.string(), 'ace'),
        region: v.picklist(['gb', 'us']),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonyms: t.procedure
    .input(v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonymsAntonyms: t.procedure
    .input(v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }))
    .output(ThesaurusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdFilters: t.procedure
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: v.optional(v.string(), 'ace'),
        filters: v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
      }),
    )
    .output(RetrieveEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage: t.procedure
    .input(
      v.object({
        source_translation_language: v.picklist([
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
        word_id: v.optional(v.string(), 'change'),
        target_translation_language: v.picklist([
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

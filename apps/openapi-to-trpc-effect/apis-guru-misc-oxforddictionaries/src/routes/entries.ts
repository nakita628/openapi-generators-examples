import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RetrieveEntrySchema, SentencesResultsSchema, ThesaurusSchema } from '../components'

const t = initTRPC.create()

export const entriesRouter = t.router({
  getEntriesSourceLanguageWordIdSentences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals(['en', 'es']),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SentencesResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdAntonyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThesaurusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdRegionsRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
          region: Schema.Literals(['gb', 'us']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThesaurusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdSynonymsAntonyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literal('en'),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThesaurusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceLangWordIdFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ace'))),
          filters: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_translation_language: Schema.Literals([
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
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('change'))),
          target_translation_language: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

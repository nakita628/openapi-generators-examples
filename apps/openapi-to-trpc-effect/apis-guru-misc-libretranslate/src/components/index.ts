import { Schema } from 'effect'

export const DetectionsSchema = Schema.Array(
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1),
      ).annotate({ description: 'Confidence value', jsonSchemaExamples: [0.6] }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({ description: 'Language code', jsonSchemaExamples: ['en'] }),
    ),
  }),
)

export type DetectionsSchema = Schema.Schema.Type<typeof DetectionsSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
})

export type ErrorResponseSchema = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ErrorSlowDownSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for slow down' })),
})

export type ErrorSlowDownSchema = Schema.Schema.Type<typeof ErrorSlowDownSchema>

export const FrontendSettingsSchema = Schema.Struct({
  apiKeys: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the API key database is enabled.' }),
  ),
  charLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Character input limit for this language (-1 indicates no limit)',
    }),
  ),
  frontendTimeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Frontend translation timeout' }),
  ),
  keyRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether an API key is required.' }),
  ),
  language: Schema.optionalKey(
    Schema.Struct({
      source: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String.annotate({ description: 'Language code' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable language name (in English)' }),
          ),
        }),
      ),
      target: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String.annotate({ description: 'Language code' })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human-readable language name (in English)' }),
          ),
        }),
      ),
    }),
  ),
  suggestions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether submitting suggestions is enabled.' }),
  ),
  supportedFilesFormat: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Supported files format' }),
  ),
})

export type FrontendSettingsSchema = Schema.Schema.Type<typeof FrontendSettingsSchema>

export const LanguagesSchema = Schema.Array(
  Schema.Struct({
    code: Schema.optionalKey(Schema.String.annotate({ description: 'Language code' })),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Human-readable language name (in English)' }),
    ),
    targets: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Supported target language codes' }),
    ),
  }),
)

export type LanguagesSchema = Schema.Schema.Type<typeof LanguagesSchema>

export const SuggestResponseSchema = Schema.Struct({
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether submission was successful' }),
  ),
})

export type SuggestResponseSchema = Schema.Schema.Type<typeof SuggestResponseSchema>

export const TranslateSchema = Schema.Struct({
  translatedText: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Array(Schema.Unknown)]).annotate({
      description: 'Translated text(s)',
    }),
  ),
})

export type TranslateSchema = Schema.Schema.Type<typeof TranslateSchema>

export const TranslateFileSchema = Schema.Struct({
  translatedFileUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Translated file url' }),
  ),
})

export type TranslateFileSchema = Schema.Schema.Type<typeof TranslateFileSchema>

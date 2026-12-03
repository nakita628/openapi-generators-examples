import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ConfiguredRulesSchema,
  CreateMultilingualGlossaryParametersSchema,
  CreateSpokenTermsParametersSchema,
  CreateTranslationMemoryExportSchema,
  CustomInstructionSchema,
  GlossaryDictionarySchema,
  GlossaryEntriesFormatSchema,
  GlossaryEntriesSchema,
  GlossaryIdSchema,
  GlossarySourceLanguageSchema,
  MultilingualGlossaryEntriesInformationSchema,
  MultilingualGlossaryEntriesSchema,
  MultilingualGlossarySchema,
  MultilingualGlossaryTargetLanguageSchema,
  SpokenTermsEntriesSchema,
  SpokenTermsIdSchema,
  SpokenTermsListInputSchema,
  SpokenTermsListSchema,
  SpokenTermsSchema,
  StyleProfileIdSchema,
  StyleProfileSchema,
  StyleRuleLanguageSchema,
  StyleRuleListSchema,
  StyleRuleNameSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryJobSchema,
  TranslationMemorySchema,
  TranslationMemorySegmentSchema,
  VoiceFormalitySchema,
  VoiceMessageFormatSchema,
  VoiceSourceLanguageModeSchema,
  VoiceSourceLanguageSchema,
  VoiceSourceMediaContentTypeSchema,
  VoiceStreamingResponseSchema,
  VoiceTargetLanguagesSchema,
  VoiceTargetMediaContentTypeSchema,
  VoiceTargetMediaLanguagesSchema,
  VoiceTargetMediaVoiceSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3Glossaries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ glossaries: Schema.optionalKey(Schema.Array(MultilingualGlossarySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Glossaries: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMultilingualGlossaryParametersSchema))
    .output(Schema.toStandardSchemaV1(MultilingualGlossarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3GlossariesGlossaryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MultilingualGlossarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3GlossariesGlossaryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ glossary_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3GlossariesGlossaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          glossary_id: Schema.String,
          name: Schema.optionalKey(GlossaryIdSchema),
          dictionaries: Schema.optionalKey(
            Schema.Array(GlossaryDictionarySchema).annotate({
              description:
                'Dictionaries to edit the glossary with. Currently only supports 0 or 1 dictionaries in the array.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MultilingualGlossarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3GlossariesGlossaryIdEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          glossary_id: Schema.String,
          source_lang: GlossarySourceLanguageSchema,
          target_lang: MultilingualGlossaryTargetLanguageSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dictionaries: Schema.optionalKey(
            Schema.Array(MultilingualGlossaryEntriesSchema).annotate({
              description:
                'The dictionaries of the glossary, each with its entries in the requested format.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3GlossariesGlossaryIdDictionaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          glossary_id: Schema.String,
          source_lang: Schema.optionalKey(GlossarySourceLanguageSchema),
          target_lang: Schema.optionalKey(MultilingualGlossaryTargetLanguageSchema),
          entries: Schema.optionalKey(GlossaryEntriesSchema),
          entries_format: Schema.optionalKey(GlossaryEntriesFormatSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MultilingualGlossaryEntriesInformationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3GlossariesGlossaryIdDictionaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          glossary_id: Schema.String,
          source_lang: GlossarySourceLanguageSchema,
          target_lang: MultilingualGlossaryTargetLanguageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SpokenTerms: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ spoken_terms: Schema.optionalKey(Schema.Array(SpokenTermsSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SpokenTerms: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSpokenTermsParametersSchema))
    .output(Schema.toStandardSchemaV1(SpokenTermsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SpokenTermsSpokenTermsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpokenTermsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SpokenTermsSpokenTermsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ spoken_terms_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3SpokenTermsSpokenTermsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spoken_terms_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'New name for the Spoken Terms collection.',
              jsonSchemaExamples: ['Updated Technical Terms'],
            }),
          ),
          term_lists: Schema.optionalKey(
            Schema.Array(SpokenTermsListInputSchema).annotate({
              description: 'Term lists to merge with existing lists.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpokenTermsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SpokenTermsSpokenTermsIdEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spoken_terms_id: Schema.String,
          lang: Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpokenTermsEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3SpokenTermsSpokenTermsIdTermLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spoken_terms_id: Schema.String,
          lang: Schema.String.annotate({
            description: 'Language code (ISO 639-1) for this term list.',
            jsonSchemaExamples: ['en'],
          }),
          entries: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({
            description:
              'Newline-separated list of terms, one term per line. Maximum 300 characters total.\n\nTerms are case-sensitive. Each term must be non-empty, must not contain C0 or C1 control characters (such as tabs or newlines within a term), and must not have leading or trailing whitespace. Duplicate terms within a list are not allowed (comparison is case-sensitive).\n',
            jsonSchemaExamples: ['DeepL\nAPI\nwebhook\nintegration'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpokenTermsListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SpokenTermsSpokenTermsIdTermLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spoken_terms_id: Schema.String,
          lang: Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3LanguagesResources: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.Literals([
              'translate_text',
              'translate_document',
              'glossary',
              'voice',
              'write',
              'style_rules',
              'translation_memory',
            ]).annotate({
              description: 'The resource identifier.',
              jsonSchemaExamples: ['translate_text'],
            }),
            features: Schema.Array(
              Schema.Struct({
                name: Schema.Literals([
                  'formality',
                  'style_rules',
                  'tag_handling',
                  'glossary',
                  'writing_style',
                  'tone',
                  'auto_detection',
                  'transcription',
                  'translated_speech',
                  'spoken_terms',
                  'translation_memory',
                ]).annotate({
                  description:
                    'The feature identifier, corresponding to keys in the `features` object returned by `GET /v3/languages`.',
                }),
                needs_source_support: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If `true`, the source language must support this feature for it to be available. Defaults to `false` if absent.',
                  }),
                ),
                needs_target_support: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If `true`, the target language must support this feature for it to be available. Defaults to `false` if absent.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Features supported by this resource. Each feature indicates which languages\nmust support it for the feature to be available — source, target, or both.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3Languages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.Literals([
            'translate_text',
            'translate_document',
            'glossary',
            'voice',
            'write',
            'style_rules',
            'translation_memory',
          ]),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['beta', 'external']))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            lang: Schema.String.annotate({
              description: 'The language code (BCP 47).',
              jsonSchemaExamples: ['de'],
            }),
            name: Schema.String.annotate({
              description: 'Name of the language in English.',
              jsonSchemaExamples: ['German'],
            }),
            usable_as_source: Schema.Boolean.annotate({
              description:
                'Whether this language can be used as a source language with the specified resource.',
            }),
            usable_as_target: Schema.Boolean.annotate({
              description:
                'Whether this language can be used as a target language with the specified resource.',
            }),
            status: Schema.Literals(['stable', 'beta', 'early_access']).annotate({
              description: 'Availability status of this language.',
              jsonSchemaExamples: ['stable'],
            }),
            features: Schema.Record(
              Schema.String,
              Schema.Struct({
                status: Schema.Literals(['stable', 'beta', 'early_access']).annotate({
                  description: 'Availability status of this feature for this language.',
                }),
              }),
            ).annotate({
              description:
                'Features supported for this language with the specified resource. Always present;\nempty object if no optional features are supported. Each key is a feature name;\nthe value is an object with at least a `status` field. Consult `GET /v3/languages/resources`\nto determine whether a feature must be present on the source language, target language,\nor both for a given resource.',
              jsonSchemaExamples: [
                {
                  formality: { status: 'stable' },
                  tag_handling: { status: 'stable' },
                  glossary: { status: 'stable' },
                },
              ],
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TranslationMemories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          translation_memories: Schema.optionalKey(Schema.Array(TranslationMemorySchema)),
          total_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of translation memories available.',
              jsonSchemaExamples: [2],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3TranslationMemoriesImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_file: Schema.Struct({
            file_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The name of the TMX file you intend to upload, including its extension. At most 100\ncharacters.',
              jsonSchemaExamples: ['legal.tmx'],
            }),
            content_type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 127, {
                expected: 'a string of at most 127 characters',
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed('application/xml')))
              .annotate({
                description:
                  'The MIME type of the file. Defaults to `application/xml`, which is correct for TMX.\nTMX is currently the only supported import format. At most 127 characters.',
                jsonSchemaExamples: ['application/xml'],
              }),
            content_length: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'The size of the file in bytes. Must be greater than 0 and at most 1 GB. An oversize\nvalue is rejected with `400 Bad Request`.',
                jsonSchemaExamples: [1024],
              }),
          }),
          parameters: Schema.optionalKey(
            Schema.Struct({
              display_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The name to give the new translation memory. If you omit this, the translation memory\nis created without a name.',
                  jsonSchemaExamples: ['Legal'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()).annotate({
            description: "The identifier of the import job. Use it to poll the job's status.",
            jsonSchemaExamples: ['0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40'],
          }),
          upload_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            description:
              'A signed URL to `PUT` the TMX file to. Do not send your `Authorization` header with the\nupload request.',
            jsonSchemaExamples: [
              'https://assets.deepl.com/upload/0f8b6c1e-4d2a-4c77-9a3e-1b5d8c9e2f40',
            ],
          }),
          expires_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The time the `upload_url` stops accepting uploads, in the ISO 8601-1:2019 format. After\nthis time, create a new import job.',
            jsonSchemaExamples: ['2026-08-06T15:34:25.223Z'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TranslationMemoriesJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(TranslationMemoryJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TranslationMemoriesTranslationMemoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TranslationMemorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3TranslationMemoriesTranslationMemoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3TranslationMemoriesTranslationMemoryIdSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          translation_memory_id: TranslationMemoryIdSchema,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_cursor: Schema.optionalKey(Schema.String),
          filter_text: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
            ),
          ),
          filter_case_sensitive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segments: Schema.Array(TranslationMemorySegmentSchema).annotate({
            description: 'The segments on this page.',
          }),
          segment_count: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The total number of segments in the translation memory. This is not reduced by\n`filter_text`, so a filtered request still reports the full count. Do not use it to\npredict how many results a filtered query returns.',
            jsonSchemaExamples: [3542],
          }),
          next_page_cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to pass as `page_cursor` to retrieve the next page. Absent on the last page.',
              jsonSchemaExamples: ['eyJvZmZzZXQiOjUwfQ'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3TranslationMemoriesTranslationMemoryIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation_memory_id: TranslationMemoryIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTranslationMemoryExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StyleProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_profiles: Schema.optionalKey(Schema.Array(StyleProfileSchema)),
          total_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of style profiles available to the account.',
              jsonSchemaExamples: [2],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3StyleProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name for the style profile. At most 255 characters. An empty name is rejected with\n`400 Bad Request`.',
            jsonSchemaExamples: ['Legal, German'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Free-text description of the style profile. At most 1000 characters. Omit it to create\nthe style profile without a description.',
              jsonSchemaExamples: ['Contract wording for the German market.'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The industry the style profile is written for. At most 255 characters. Omit it to create\nthe style profile without an industry.',
              jsonSchemaExamples: ['Legal'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Defaults to an empty list.',
              jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
            }),
          ),
          style_rule_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Defaults to an empty list.',
              jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
            }),
          ),
          translation_memory_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Defaults to an empty list.',
              jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
            }),
          ),
          glossary_priority_order_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.\nDefaults to `false`.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StyleProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StyleProfilesStyleProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })))
    .output(Schema.toStandardSchemaV1(StyleProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3StyleProfilesStyleProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_profile_id: StyleProfileIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3StyleProfilesStyleProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_profile_id: StyleProfileIdSchema,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A new name for the style profile. At most 255 characters. An empty string is rejected\nwith `400 Bad Request`.',
              jsonSchemaExamples: ['Legal, German (2026)'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A new description for the style profile. At most 1000 characters. Send an empty string\nto clear it.',
              jsonSchemaExamples: ['Contract wording for the German market, 2026 revision.'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A new industry for the style profile. At most 255 characters. Send an empty string to\nclear it.',
              jsonSchemaExamples: ['Legal'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the glossaries to link, highest priority first. The order only takes effect\nwith `glossary_priority_order_enabled`. Replaces the linked glossaries in full. Send an\nempty list to unlink all of them.',
              jsonSchemaExamples: [['4d0a2e1c-6b93-4f7a-8d15-2c6e9a3b7f81']],
            }),
          ),
          style_rule_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the style rule lists to link. At most one style rule list per target\nlanguage. Replaces the linked style rule lists in full. Send an empty list to unlink\nall of them.',
              jsonSchemaExamples: [['bd0a38f3-1831-440b-a8dd-2c702e2325ab']],
            }),
          ),
          translation_memory_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The IDs of the translation memories to link. At most one translation memory per source\nlanguage. Replaces the linked translation memories in full. Send an empty list to\nunlink all of them.',
              jsonSchemaExamples: [['a74d88fb-ed2a-4943-a664-a4512398b994']],
            }),
          ),
          glossary_priority_order_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the order of `glossary_ids` sets priority: when two linked glossaries define the\nsame source term, the one listed first wins. When `false`, the order has no effect.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StyleProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StyleRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(25),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_rules: Schema.optionalKey(Schema.Array(StyleRuleListSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3StyleRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: StyleRuleNameSchema,
          language: StyleRuleLanguageSchema,
          configured_rules: Schema.optionalKey(ConfiguredRulesSchema),
          custom_instructions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.String.annotate({ description: 'Label for the custom instruction' }),
                prompt: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 300, {
                    expected: 'a string of at most 300 characters',
                  }),
                ).annotate({ description: 'Instruction text' }),
                source_language: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Optional source language code' }),
                ),
              }),
            )
              .check(Schema.isMaxLength(200))
              .annotate({ description: 'Array of custom instruction objects' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StyleRuleListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StyleRulesStyleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(StyleRuleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3StyleRulesStyleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3StyleRulesStyleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, name: Schema.optionalKey(StyleRuleNameSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StyleRuleListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3StyleRulesStyleIdConfiguredRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          dates_and_times: Schema.optionalKey(
            Schema.Struct({
              calendar_era: Schema.optionalKey(
                Schema.Literals(['use_bc_and_ad', 'use_bce_and_ce']).annotate({
                  description: 'Formatting options for Calendar Era',
                }),
              ),
              centuries: Schema.optionalKey(
                Schema.Literals([
                  'spell_out',
                  'use_arabic_numerals',
                  'use_numerals',
                  'use_roman_numerals',
                ]).annotate({ description: 'Formatting options for Centuries' }),
              ),
              date_format: Schema.optionalKey(
                Schema.Literals([
                  'use_dd_period_mm_period_yy_with_leading_zeros_for_single_digit_days_and_months',
                  'use_dd_period_mm_period_yyyy',
                  'use_dd_period_mm_period_yyyy_with_leading_zeros_for_single_digit_days_and_months',
                  'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_feb_period_mrz_period_apr_period_mai_jun_period_jul_period_aug_period_sep_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
                  'use_dd_period_space_abbreviated_month_yyyy_with_abbreviations_jan_period_febr_period_maerz_apr_period_mai_juni_juli_aug_period_sept_period_okt_period_nov_period_dez_period_without_leading_zeros_for_single_digit_days',
                  'use_dd_period_space_month_yyyy_without_leading_zeros_for_single_digit_days',
                  'use_dd_slash_mm_slash_yyyy',
                  'use_dd_slash_mm_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
                  'use_dd_space_spelled_out_month_space_yyyy',
                  'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
                  'use_dd_space_spelled_out_month_space_yyyy_and_use_spanish_word_setiembre_for_ninth_month',
                  'use_dd_space_spelled_out_month_space_yyyy_without_leading_zeros_for_single_digit_days',
                  'use_historical_eras_and_write_numbers_in_chinese_followed_by_chinese_word_公元前_or_公元后_with_arabic_numerals_in_parentheses',
                  'use_mm_slash_dd_slash_yyyy_with_leading_zeros_for_single_digit_days_and_months',
                  'use_numerals_only_with_leading_zero_for_single_digits',
                  'use_numerals_only_without_leading_zero_for_single_digits',
                  'use_spelled_out_month_space_dd_comma_space_yyyy_and_use_spanish_word_septiembre_for_ninth_month',
                  'use_spelled_out_month_space_dd_comma_space_yyyy_without_leading_zeros_for_single_digit_days',
                  'use_traditional_calendar_system_with_chinese_numbers',
                  'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_with_chinese_numbers',
                  'use_yyyy_chinese_word_年_mm_chinese_word_月_dd_chinese_word_日_without_leading_zero_for_single_digit_months_and_days',
                  'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zero_for_single_digit_days_and_months',
                  'use_yyyy_hyphen_mm_hyphen_dd_with_leading_zeros_for_single_digit_days_and_months',
                  'use_yyyy_korean word_년_space_mm_korean word_월_space_dd_korean word_일_without_leading_zero_for_single_digit_days_and_months',
                  'use_yyyy_period_mm_period_dd',
                  'use_yyyy_period_space_mm_period_space_dd_period_space_without_leading_zero_for_single_digit_days_and_months',
                  'use_yyyy_slash_mm_slash_dd',
                  'use_yyyy_slash_mm_slash_dd_with_leading_zero_for_single_digit_days_and_months',
                ]).annotate({ description: 'Formatting options for Date Format' }),
              ),
              dates_in_numerical_form: Schema.optionalKey(
                Schema.Literals([
                  'use_dd_hyphen_mm_hyphen_yyyy',
                  'use_dd_period_mm_period_yyyy',
                  'use_dd_slash_mm_slash_yyyy',
                ]).annotate({ description: 'Formatting options for Dates In Numerical Form' }),
              ),
              decades: Schema.optionalKey(
                Schema.Literals([
                  'spell_out',
                  'use_apostrophe_yy',
                  'use_yy_for_20th_century_but_yyyy_for_other_centuries',
                  'use_yy_without_apostrophe',
                  'use_yyyy',
                ]).annotate({ description: 'Formatting options for Decades' }),
              ),
              hours_minutes_seconds_separator: Schema.optionalKey(
                Schema.Literals(['use_colon', 'use_period']).annotate({
                  description: 'Formatting options for Hours Minutes Seconds Separator',
                }),
              ),
              hours_minutes_separator: Schema.optionalKey(
                Schema.Literals([
                  'use_colon_without_spaces',
                  'use_letter_h_with_regular_space_on_either_side',
                  'use_letter_h_without_spaces',
                ]).annotate({ description: 'Formatting options for Hours Minutes Separator' }),
              ),
              midnight_in_numerals: Schema.optionalKey(
                Schema.Literals(['use_00_00', 'use_24_00']).annotate({
                  description: 'Formatting options for Midnight In Numerals',
                }),
              ),
              single_digit_days_and_months: Schema.optionalKey(
                Schema.Literals(['do_not_use_leading_zero', 'use_leading_zero']).annotate({
                  description: 'Formatting options for Single Digit Days And Months',
                }),
              ),
              single_digit_hours: Schema.optionalKey(
                Schema.Literals(['do_not_use_leading_zero', 'use_leading_zero']).annotate({
                  description: 'Formatting options for Single Digit Hours',
                }),
              ),
              time_format: Schema.optionalKey(
                Schema.Literals([
                  'spell_out_time_in_words',
                  'use_12_hour_clock_and_do_not_specify_morning_or_evening',
                  'use_12_hour_clock_and_lowercase_am_or_pm_with_periods',
                  'use_12_hour_clock_and_lowercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
                  'use_12_hour_clock_and_lowercase_am_or_pm_without_periods',
                  'use_12_hour_clock_and_lowercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
                  'use_12_hour_clock_and_specify_morning_or_evening',
                  'use_12_hour_clock_and_uppercase_am_or_pm_with_periods',
                  'use_12_hour_clock_and_uppercase_am_or_pm_with_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
                  'use_12_hour_clock_and_uppercase_am_or_pm_without_periods',
                  'use_12_hour_clock_and_uppercase_am_or_pm_without_periods_except_use_noon_and_midnight_instead_of_12_am_and_12_pm',
                  'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals',
                  'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_word_点_for_hours',
                  'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_arabic_numerals_with_chinese_words_时_and_分_for_hours_and_minutes',
                  'use_12_hour_clock_and_write_chinese_word_上午_or_下午_or_chinese_word_早上_or_晚上_followed_by_chinese_numbers_with_chinese_words_时_and_分_for_hours_and_minutes',
                  'use_12_hour_clock_with_arabic_numerals_and_colon',
                  'use_12_hour_clock_with_korean_words_시_and_분',
                  'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_lowercase_am_or_pm_without_periods',
                  'use_12_hour_clock_without_leading_zero_or_minutes_for_full_hours_use_colon_as_separator_and_uppercase_am_or_pm_without_periods',
                  'use_12_hour_clock_without_leading_zero_use_period_as_separator_and_lowercase_am_or_pm_with_periods_and_spaces',
                  'use_24_hour_clock',
                  'use_24_hour_clock_with_arabic_numerals_and_colon',
                  'use_24_hour_clock_with_colon_as_separator',
                  'use_24_hour_clock_with_korean_words_시_and_분',
                  'use_24_hour_clock_with_period_as_separator',
                  'use_hh_colon_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
                  'use_hh_colon_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
                  'use_hh_period_mm_german_word_uhr_with_leading_zeros_for_single_digit_hours',
                  'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours',
                  'use_hh_period_mm_german_word_uhr_without_leading_zeros_for_single_digit_hours_and_for_full_hours_state_hour_only',
                ]).annotate({ description: 'Formatting options for Time Format' }),
              ),
              writing_dates: Schema.optionalKey(
                Schema.Literals([
                  'use_dd_space_spelled_out_month_space_yyyy',
                  'use_numerals',
                ]).annotate({ description: 'Formatting options for Writing Dates' }),
              ),
              years: Schema.optionalKey(
                Schema.Literals([
                  'use_apostrophe_yy',
                  'use_common_era',
                  'use_japanese_imperial_era',
                  'use_yyyy',
                ]).annotate({ description: 'Formatting options for Years' }),
              ),
            }),
          ),
          formatting: Schema.optionalKey(
            Schema.Struct({
              email_address_format: Schema.optionalKey(
                Schema.Literals([
                  'place_domain_in_parentheses',
                  'replace_at_symbol_with_english_word_at_in_brackets_and_replace_periods_with_english_word_dot_in_brackets',
                  'replace_at_symbol_with_english_word_at_in_brackets_with_space_on_either_side',
                  'replace_at_symbol_with_english_word_at_in_parentheses_with_space_on_either_side',
                  'replace_at_symbol_with_english_word_at_with_space_on_either_side',
                  'use_standard_format',
                ]).annotate({ description: 'Formatting options for Email Address Format' }),
              ),
              phone_number_country_code_format: Schema.optionalKey(
                Schema.Literals([
                  'use_00_before_country_code',
                  'use_plus_sign_before_country_code',
                ]).annotate({
                  description: 'Formatting options for Phone Number Country Code Format',
                }),
              ),
              phone_number_format: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_spaces',
                  'do_not_use_spaces_or_special_characters_between_digits_of_phone_number',
                  'keep_original_format',
                  'place_area_code_in_parentheses_followed_by_space',
                  'separate_area_code_and_phone_number_with_slash',
                  'separate_area_code_and_phone_number_with_space',
                  'separate_country_code_area_code_local_prefix_and_last_four_digits_with_hyphens',
                  'separate_country_code_area_code_local_prefix_and_last_four_digits_with_periods',
                  'separate_country_code_area_code_local_prefix_and_last_four_digits_with_spaces',
                  'use_north_american_numbering_plan_format',
                  'use_space_after_country_code',
                ]).annotate({ description: 'Formatting options for Phone Number Format' }),
              ),
              space_between_arabic_numerals_and_unit: Schema.optionalKey(
                Schema.Literal('do_not_use').annotate({
                  description: 'Formatting options for Space Between Arabic Numerals And Unit',
                }),
              ),
              space_between_chinese_and_english: Schema.optionalKey(
                Schema.Literal('do_not_use').annotate({
                  description: 'Formatting options for Space Between Chinese And English',
                }),
              ),
              space_between_chinese_characters_and_arabic_numerals: Schema.optionalKey(
                Schema.Literal('do_not_use').annotate({
                  description:
                    'Formatting options for Space Between Chinese Characters And Arabic Numerals',
                }),
              ),
            }),
          ),
          numbers: Schema.optionalKey(
            Schema.Struct({
              approximate_numbers: Schema.optionalKey(
                Schema.Literal('use_kanji_numbers').annotate({
                  description: 'Formatting options for Approximate Numbers',
                }),
              ),
              currency_format: Schema.optionalKey(
                Schema.Literals([
                  'spell_out',
                  'spell_out_currency_name_followed_by_amount_in_arabic_numerals_without_space',
                  'spell_out_currency_name_followed_by_amount_in_chinese',
                  'use_amount_followed_by_currency_symbol_without_space',
                  'use_amount_followed_by_space_then_currency_symbol',
                  'use_amount_followed_by_space_then_iso_code',
                  'use_amount_followed_by_space_then_spell_out_currency_name',
                  'use_amount_followed_by_space_then_spell_out_currency_name_in_lowercase',
                  'use_amount_followed_by_spelled_out_currency_name_in_japanese_without_space',
                  'use_amount_followed_by_spelled_out_currency_name_without_space',
                  'use_currency_symbol_but_spell_out_if_no_symbol_exists',
                  'use_currency_symbol_but_use_iso_code_if_no_symbol_exists',
                  'use_currency_symbol_followed_by_amount_in_arabic_numerals_without_space',
                  'use_currency_symbol_followed_by_amount_without_space',
                  'use_currency_symbol_followed_by_space_then_amount',
                  'use_currency_symbol_followed_by_space_then_amount_in_arabic_numerals',
                  'use_full_width_currency_symbol_followed_by_amount_without_space',
                  'use_half_width_currency_symbol_followed_by_amount_without_space',
                  'use_half_width_currency_symbol_followed_by_space_then_amount',
                  'use_iso_code',
                  'use_iso_code_followed_by_space_then_amount',
                  'use_iso_code_followed_by_space_then_amount_in_arabic_numerals',
                ]).annotate({ description: 'Formatting options for Currency Format' }),
              ),
              decimal_numbers_less_than_one: Schema.optionalKey(
                Schema.Literal('always_use_0_before_decimal_separator').annotate({
                  description: 'Formatting options for Decimal Numbers Less Than One',
                }),
              ),
              decimal_separator: Schema.optionalKey(
                Schema.Literals([
                  'use_comma_and_do_not_use_thousands_separator',
                  'use_comma_as_decimal_separator',
                  'use_comma_do_not_use_thousands_separator_and_use_period_only_for_radio_stations',
                  'use_period_and_do_not_use_thousands_separator',
                  'use_period_as_decimal_separator',
                ]).annotate({ description: 'Formatting options for Decimal Separator' }),
              ),
              dimensions_separator: Schema.optionalKey(
                Schema.Literals([
                  'use_multiplication_sign_between_dimensions_with_space_on_either_side',
                  'use_multiplication_sign_between_dimensions_without_space_on_either_side',
                  'use_x_between_dimensions_with_space_on_either_side',
                  'use_x_between_dimensions_without_space_on_either_side',
                ]).annotate({ description: 'Formatting options for Dimensions Separator' }),
              ),
              equation_formula_reference: Schema.optionalKey(
                Schema.Literal(
                  'always_use_arabic_numerals_to_number_equations_or_formulas_referenced_in_text',
                ).annotate({ description: 'Formatting options for Equation Formula Reference' }),
              ),
              kanji_numbers: Schema.optionalKey(
                Schema.Literal(
                  'use_kanji_numbers_for_numbers_in_phrases_and_counting_method_based_on_native_japanese_readings',
                ).annotate({ description: 'Formatting options for Kanji Numbers' }),
              ),
              large_number_format: Schema.optionalKey(
                Schema.Literals([
                  'always_use_arabic_numerals',
                  'spell_out_large_numbers',
                  'use_abbreviations_for_large_numbers',
                  'use_chinese_characters_for_ten_thousands_and_hundred_millions',
                  'use_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years',
                  'use_kanji_for_trillions_hundred_millions_and_ten_thousands',
                  'use_korean_words_만_억_조_with_space',
                  'use_korean_words_만_억_조_without_space',
                ]).annotate({ description: 'Formatting options for Large Number Format' }),
              ),
              large_sums_of_money: Schema.optionalKey(
                Schema.Literals([
                  'spell_out_italian_words_milione_and_miliardo',
                  'use_italian_words_mio_and_mrd_instead_of_italian_words_milione_and_miliardo',
                ]).annotate({ description: 'Formatting options for Large Sums Of Money' }),
              ),
              large_sums_of_money_format: Schema.optionalKey(
                Schema.Literals([
                  'use_amount_followed_by_abbreviation_for_million_or_billion_without_space',
                  'use_amount_followed_by_space_then_abbreviation_for_million_or_billion',
                  'use_amount_followed_by_space_then_english_word_million_or_billion',
                ]).annotate({ description: 'Formatting options for Large Sums Of Money Format' }),
              ),
              list_of_measurements_with_units: Schema.optionalKey(
                Schema.Literal('repeat_unit_for_each_measurement_in_list').annotate({
                  description: 'Formatting options for List Of Measurements With Units',
                }),
              ),
              mathematical_expression_spacing: Schema.optionalKey(
                Schema.Literal(
                  'use_space_between_elements_of_mathematical_expression_or_equation',
                ).annotate({
                  description: 'Formatting options for Mathematical Expression Spacing',
                }),
              ),
              number_format: Schema.optionalKey(
                Schema.Literal(
                  'use_half_width_comma_to_separate_large_numbers_into_units_of_three_except_for_calendar_years_and_use_half_width_period_as_decimal_separator',
                ).annotate({ description: 'Formatting options for Number Format' }),
              ),
              number_separator: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_chinese_comma_to_separate_numbers_indicating_approximate_value',
                  'use_chinese_comma_to_separate_numbers_in_abbreviations',
                ]).annotate({ description: 'Formatting options for Number Separator' }),
              ),
              numbers_of_5_digits_or_more: Schema.optionalKey(
                Schema.Literals([
                  'use_comma_as_decimal_separator_and_period_as_thousands_separator',
                  'use_comma_as_decimal_separator_and_space_as_thousands_separator',
                  'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
                  'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
                  'use_period_as_decimal_separator_and_comma_as_thousands_separator',
                  'use_period_as_decimal_separator_and_space_as_thousands_separator',
                ]).annotate({ description: 'Formatting options for Numbers Of 5 Digits Or More' }),
              ),
              numbers_up_to_4_digits: Schema.optionalKey(
                Schema.Literals([
                  'use_comma_as_decimal_separator_and_period_as_thousands_separator',
                  'use_comma_as_decimal_separator_and_space_as_thousands_separator',
                  'use_comma_as_decimal_separator_period_as_thousands_separator_and_period_for_radio_stations',
                  'use_comma_as_decimal_separator_space_as_thousands_separator_and_period_for_radio_stations',
                  'use_period_as_decimal_separator_and_comma_as_thousands_separator',
                  'use_period_as_decimal_separator_and_space_as_thousands_separator',
                ]).annotate({ description: 'Formatting options for Numbers Up To 4 Digits' }),
              ),
              percentage_format: Schema.optionalKey(
                Schema.Literals([
                  'use_arabic_numerals_followed_by_percent_symbol_without_space',
                  'use_chinese_numbers_followed_by_chinese_word_百分之',
                  'use_numerals_followed_by_full_width_percent_symbol_without_space',
                  'use_numerals_followed_by_japanese_word_パーセント_without_space',
                  'use_numerals_followed_by_korean_word_퍼센트',
                  'use_numerals_followed_by_percent_symbol',
                  'use_numerals_followed_by_space_then_german_word_prozent',
                  'use_numerals_followed_by_space_then_half_width_percent_symbol',
                  'use_numerals_followed_by_space_then_italian_word_per_cento',
                  'use_numerals_followed_by_space_then_italian_word_percento',
                  'use_numerals_followed_by_space_then_korean_word_퍼센트',
                  'use_numerals_followed_by_space_then_percent_symbol',
                  'use_numerals_followed_by_space_then_spell_out_per_cent',
                  'use_numerals_followed_by_space_then_spell_out_percent',
                  'use_spanish_word_por_cien',
                  'use_spanish_word_por_ciento',
                ]).annotate({ description: 'Formatting options for Percentage Format' }),
              ),
              reference_to_symbol: Schema.optionalKey(
                Schema.Literal('spell_out_symbol_name_followed_by_symbol_in_parentheses').annotate({
                  description: 'Formatting options for Reference To Symbol',
                }),
              ),
              spelling_out_units: Schema.optionalKey(
                Schema.Literals([
                  'abbreviate_units_of_measure_when_used_with_numeral_but_spell_out_when_used_without_numeral',
                  'always_abbreviate_units_of_measure',
                  'always_spell_out_units_of_measure',
                  'spell_out_units_in_korean',
                  'spell_out_units_of_measure_when_used_with_spelled_out_numbers_but_abbreviate_when_used_with_numeral',
                  'spell_out_units_of_measure_with_katakana_or_katakana_and_kanji',
                  'use_si_symbols',
                  'use_unit_symbols',
                ]).annotate({ description: 'Formatting options for Spelling Out Units' }),
              ),
              temperature_format: Schema.optionalKey(
                Schema.Literals([
                  'spell_out_unit',
                  'spell_out_unit_followed_by_numerals_then_korean_word_도',
                  'use_arabic_numerals_followed_by_space_then_spell_out_unit',
                  'use_arabic_numerals_followed_by_unit_symbol_without_space',
                  'use_arabic_numerals_then_spell_out_unit',
                  'use_chinese_numbers_then_spell_out_unit',
                  'use_italian_word_grado_and_do_not_specify_temperature_scale',
                  'use_numerals_followed_by_japanese_word_度_without_space',
                  'use_numerals_followed_by_korean_word_도',
                  'use_numerals_followed_by_space_then_spell_out_unit',
                  'use_numerals_followed_by_space_then_unit_symbol',
                  'use_numerals_followed_by_unit_symbol_without_space',
                  'use_spanish_word_grado_and_do_not_specify_temperature_scale',
                ]).annotate({ description: 'Formatting options for Temperature Format' }),
              ),
              thousands_separator: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use',
                  'do_not_use_thousands_separator',
                  'use_comma',
                  'use_comma_to_separate_large_numbers_into_units_of_three',
                  'use_period',
                  'use_period_as_thousands_separator',
                  'use_space',
                  'use_space_as_thousands_separator',
                  'use_space_to_separate_large_numbers_into_units_of_three',
                  'use_straight_apostrophe_as_thousands_separator',
                ]).annotate({ description: 'Formatting options for Thousands Separator' }),
              ),
              units_of_measure_spacing: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_space_between_numeral_and_unit_of_measure',
                  'use_space_between_numeral_and_unit_of_measure',
                ]).annotate({ description: 'Formatting options for Units Of Measure Spacing' }),
              ),
              use_of_hiragana_and_kanji: Schema.optionalKey(
                Schema.Literal(
                  'use_hiragana_japanese_word_か所_or_か月_when_using_arabic_numerals_in_horizontal_writing_but_use_kanji_japanese_word_箇所_or_箇月_when_using_kanji_numbers',
                ).annotate({ description: 'Formatting options for Use Of Hiragana And Kanji' }),
              ),
              writing_numbers: Schema.optionalKey(
                Schema.Literals([
                  'always_use_kanji_numbers',
                  'use_arabic_numerals',
                  'use_full_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
                  'use_half_width_arabic_numerals_and_only_use_kanji_numbers_where_it_would_otherwise_sound_unnatural',
                ]).annotate({ description: 'Formatting options for Writing Numbers' }),
              ),
              zero_format: Schema.optionalKey(
                Schema.Literals([
                  'use_chinese_word_〇_for_numbering',
                  'use_chinese_word_零_for_measurement',
                ]).annotate({ description: 'Formatting options for Zero Format' }),
              ),
            }),
          ),
          punctuation: Schema.optionalKey(
            Schema.Struct({
              abbreviations: Schema.optionalKey(
                Schema.Literals([
                  'do_not_separate_abbreviated_words',
                  'separate_each_abbreviated_word_with_period_and_space',
                  'separate_each_abbreviated_word_with_period_without_space',
                  'separate_each_abbreviated_word_with_space_without_period',
                ]).annotate({ description: 'Formatting options for Abbreviations' }),
              ),
              acronyms: Schema.optionalKey(
                Schema.Literal('do_not_use_periods').annotate({
                  description: 'Formatting options for Acronyms',
                }),
              ),
              ampersand_abbreviation_spacing: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
                  'use_spaces_before_and_after_ampersand_as_part_of_abbreviation',
                ]).annotate({
                  description: 'Formatting options for Ampersand Abbreviation Spacing',
                }),
              ),
              ampersand_usage: Schema.optionalKey(
                Schema.Literals([
                  'use_english_word_and_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
                  'use_full_width_ampersand',
                  'use_german_word_und_except_in_company_names_common_abbreviations_titles_software_code_and_mathematical_equations',
                  'use_half_width_ampersand',
                ]).annotate({ description: 'Formatting options for Ampersand Usage' }),
              ),
              apostrophe: Schema.optionalKey(
                Schema.Literals(['use_curly_apostrophes', 'use_straight_apostrophes']).annotate({
                  description: 'Formatting options for Apostrophe',
                }),
              ),
              bracket: Schema.optionalKey(
                Schema.Literals([
                  'use_hexagonal_brackets',
                  'use_lenticular_brackets',
                  'use_parentheses',
                  'use_square_brackets_for_nationality_and_hexagonal_brackets_for_historical_period',
                ]).annotate({ description: 'Formatting options for Bracket' }),
              ),
              chinese_mixed_with_english: Schema.optionalKey(
                Schema.Literals([
                  'do_not_place_english_in_quotation_marks',
                  'place_english_in_quotation_marks',
                ]).annotate({ description: 'Formatting options for Chinese Mixed With English' }),
              ),
              colon: Schema.optionalKey(
                Schema.Literals(['use_full_width_colon', 'use_half_width_colon']).annotate({
                  description: 'Formatting options for Colon',
                }),
              ),
              colon_between_hours_and_minutes_or_chapters_and_verses: Schema.optionalKey(
                Schema.Literal('do_not_use_space_before_or_after_colon').annotate({
                  description:
                    'Formatting options for Colon Between Hours And Minutes Or Chapters And Verses',
                }),
              ),
              colon_in_heading: Schema.optionalKey(
                Schema.Literal('use_space_after_colon_not_before').annotate({
                  description: 'Formatting options for Colon In Heading',
                }),
              ),
              colon_to_replace_versus_or_to: Schema.optionalKey(
                Schema.Literal('do_not_use_space_before_or_after_colon').annotate({
                  description: 'Formatting options for Colon To Replace Versus Or To',
                }),
              ),
              comma_after_conjunctive_adverbs: Schema.optionalKey(
                Schema.Literals(['do_not_use', 'use']).annotate({
                  description: 'Formatting options for Comma After Conjunctive Adverbs',
                }),
              ),
              comma_after_i_e_and_e_g: Schema.optionalKey(
                Schema.Literals(['do_not_use', 'use']).annotate({
                  description: 'Formatting options for Comma After I E And E G',
                }),
              ),
              comma_after_short_introductory_phrase: Schema.optionalKey(
                Schema.Literals(['do_not_use', 'use']).annotate({
                  description: 'Formatting options for Comma After Short Introductory Phrase',
                }),
              ),
              comma_and_semicolon: Schema.optionalKey(
                Schema.Literals([
                  'use_comma_between_clauses',
                  'use_semicolon_between_clauses',
                ]).annotate({ description: 'Formatting options for Comma And Semicolon' }),
              ),
              corner_bracket_and_periods: Schema.optionalKey(
                Schema.Literal(
                  'add_period_after_closing_corner_bracket_at_end_of_sentence',
                ).annotate({ description: 'Formatting options for Corner Bracket And Periods' }),
              ),
              corner_brackets_and_periods: Schema.optionalKey(
                Schema.Literal(
                  'do_not_add_period_before_closing_corner_bracket_when_sentence_continues',
                ).annotate({ description: 'Formatting options for Corner Brackets And Periods' }),
              ),
              dash: Schema.optionalKey(
                Schema.Literals(['use_em_dash', 'use_hyphen', 'use_tilde']).annotate({
                  description: 'Formatting options for Dash',
                }),
              ),
              ellipsis: Schema.optionalKey(
                Schema.Literals([
                  'use_ellipsis_character',
                  'use_one_ellipsis_character',
                  'use_six_dots_at_the_bottom',
                  'use_six_dots_in_the_center',
                  'use_three_dots_at_the_bottom',
                  'use_three_dots_in_the_center',
                  'use_three_ellipsis_characters',
                  'use_three_periods',
                  'use_three_periods_without_spaces',
                  'use_three_spaced_periods',
                  'use_two_ellipsis_characters',
                ]).annotate({ description: 'Formatting options for Ellipsis' }),
              ),
              em_dash: Schema.optionalKey(
                Schema.Literal('use_double_em_dash').annotate({
                  description: 'Formatting options for Em Dash',
                }),
              ),
              emphasis: Schema.optionalKey(
                Schema.Literal('use_double_corner_brackets').annotate({
                  description: 'Formatting options for Emphasis',
                }),
              ),
              exclamation_marks: Schema.optionalKey(
                Schema.Literal('do_not_use').annotate({
                  description: 'Formatting options for Exclamation Marks',
                }),
              ),
              explanatory_note_indicator: Schema.optionalKey(
                Schema.Literals(['use_double_em_dash', 'use_parentheses']).annotate({
                  description: 'Formatting options for Explanatory Note Indicator',
                }),
              ),
              full_sentence_in_round_brackets: Schema.optionalKey(
                Schema.Literal('add_period_before_closing_round_bracket').annotate({
                  description: 'Formatting options for Full Sentence In Round Brackets',
                }),
              ),
              highlighting_specific_expressions: Schema.optionalKey(
                Schema.Literals([
                  'use_single_curly_quotation_marks',
                  'use_single_straight_quotation_marks',
                ]).annotate({
                  description: 'Formatting options for Highlighting Specific Expressions',
                }),
              ),
              japanese_reference_materials: Schema.optionalKey(
                Schema.Literal('use_double_corner_brackets').annotate({
                  description: 'Formatting options for Japanese Reference Materials',
                }),
              ),
              parentheses_for_supplementary_information: Schema.optionalKey(
                Schema.Literal('use_parentheses_without_space_on_either_side').annotate({
                  description: 'Formatting options for Parentheses For Supplementary Information',
                }),
              ),
              passage_of_time_and_movement_between_locations: Schema.optionalKey(
                Schema.Literal('use_double_em_dash').annotate({
                  description:
                    'Formatting options for Passage Of Time And Movement Between Locations',
                }),
              ),
              periods_and_commas: Schema.optionalKey(
                Schema.Literals([
                  'use_full_width_japanese_periods_and_full_width_japanese_commas',
                  'use_full_width_japanese_periods_and_full_width_non_japanese_commas',
                  'use_full_width_non_japanese_periods_and_full_width_japanese_commas',
                  'use_full_width_non_japanese_periods_and_full_width_non_japanese_commas',
                ]).annotate({ description: 'Formatting options for Periods And Commas' }),
              ),
              periods_in_academic_degrees: Schema.optionalKey(
                Schema.Literals(['do_not_use', 'use']).annotate({
                  description: 'Formatting options for Periods In Academic Degrees',
                }),
              ),
              periods_in_direct_quotes: Schema.optionalKey(
                Schema.Literals(['do_not_use', 'use']).annotate({
                  description: 'Formatting options for Periods In Direct Quotes',
                }),
              ),
              periods_in_uppercase_initialisms_and_acronyms: Schema.optionalKey(
                Schema.Literal('do_not_use').annotate({
                  description:
                    'Formatting options for Periods In Uppercase Initialisms And Acronyms',
                }),
              ),
              plus_sign_usage: Schema.optionalKey(
                Schema.Literal(
                  'do_not_use_plus_sign_to_symbolize_english_word_and_unless_it_is_part_of_a_proper_noun',
                ).annotate({ description: 'Formatting options for Plus Sign Usage' }),
              ),
              possessives_of_proper_names_ending_in_s_style: Schema.optionalKey(
                Schema.Literals(['add_apostrophe_only', 'add_apostrophe_s']).annotate({
                  description:
                    'Formatting options for Possessives Of Proper Names Ending In S Style',
                }),
              ),
              quotation_mark: Schema.optionalKey(
                Schema.Literals([
                  'use_curly_quotation_marks',
                  'use_double_curly_quotation_marks',
                  'use_double_straight_quotation_marks',
                  'use_guillemets',
                  'use_straight_quotation_marks',
                ]).annotate({ description: 'Formatting options for Quotation Mark' }),
              ),
              quotation_mark_and_apostrophe: Schema.optionalKey(
                Schema.Literals([
                  'use_curly_quotation_marks_and_apostrophes',
                  'use_double_and_single_curly_quotation_marks_and_curly_apostrophes',
                  'use_double_and_single_straight_quotation_marks_and_straight_apostrophes',
                  'use_guillemets_and_curly_apostrophes',
                  'use_guillemets_and_straight_apostrophes',
                  'use_straight_quotation_marks_and_apostrophes',
                ]).annotate({
                  description: 'Formatting options for Quotation Mark And Apostrophe',
                }),
              ),
              quotation_style: Schema.optionalKey(
                Schema.Literals([
                  'use_corner_brackets_for_primary_quotations_and_double_corner_brackets_for_secondary_quotations',
                  'use_double_curly_quotation_marks_for_primary_quotations_and_single_curly_quotation_marks_for_secondary_quotations',
                  'use_double_curly_quotation_marks_for_primary_quotations_then_alternate_with_single_curly_quotation_marks_for_nested_quotations',
                  'use_double_german_quotation_marks_for_primary_quotations_and_single_german_quotation_marks_for_secondary_quotations',
                  'use_double_quotation_marks_for_primary_quotations_and_single_quotation_marks_for_secondary_quotations',
                  'use_double_straight_quotation_marks_for_primary_quotations_and_single_straight_quotation_marks_for_secondary_quotations',
                  'use_double_straight_quotation_marks_for_primary_quotations_then_alternate_with_single_straight_quotation_marks_for_nested_quotations',
                  'use_guillemets_for_primary_quotations_and_double_curly_quotation_marks_for_secondary_quotations',
                  'use_guillemets_for_primary_quotations_and_double_straight_quotation_marks_for_secondary_quotations',
                  'use_guillemets_for_primary_quotations_and_single_guillemets_for_secondary_quotations',
                  'use_guillemets_for_primary_quotations_double_curly_quotation_marks_for_secondary_quotations_and_single_curly_quotation_marks_for_further_nested_quotations',
                  'use_reversed_guillemets_for_primary_quotations_and_single_reversed_guillemets_for_secondary_quotations',
                  'use_single_quotation_marks_for_primary_quotations_and_double_quotation_marks_for_secondary_quotations',
                ]).annotate({ description: 'Formatting options for Quotation Style' }),
              ),
              range_indicator: Schema.optionalKey(
                Schema.Literals([
                  'use_en_dash_with_spaces',
                  'use_en_dash_without_space_on_either_side',
                  'use_en_dash_without_spaces',
                  'use_english_word_to',
                  'use_full_width_dash',
                  'use_full_width_wave_dash',
                  'use_german_word_bis',
                  'use_half_width_dash',
                  'use_hyphen',
                  'use_hyphen_with_space_on_either_side',
                  'use_hyphen_with_spaces',
                  'use_hyphen_without_space_on_either_side',
                  'use_hyphen_without_spaces',
                  'use_italian_words_da_a',
                  'use_japanese_word_から',
                  'use_korean_words_부터_까지',
                  'use_spanish_words_de_a',
                  'use_tilde',
                ]).annotate({ description: 'Formatting options for Range Indicator' }),
              ),
              related_phrases_indicator: Schema.optionalKey(
                Schema.Literals(['use_comma', 'use_hyphen', 'use_middle_dot']).annotate({
                  description: 'Formatting options for Related Phrases Indicator',
                }),
              ),
              round_brackets: Schema.optionalKey(
                Schema.Literals([
                  'use_full_width_round_brackets',
                  'use_half_width_round_brackets',
                ]).annotate({ description: 'Formatting options for Round Brackets' }),
              ),
              salutation: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_comma_after_salutation_capitalize_following_word',
                  'use_colon_after_salutation',
                  'use_comma_after_salutation',
                  'use_exclamation_mark_after_salutation',
                ]).annotate({ description: 'Formatting options for Salutation' }),
              ),
              sentence_break_indicator: Schema.optionalKey(
                Schema.Literals([
                  'use_em_dash_with_space_on_either_side',
                  'use_em_dash_without_space_on_either_side',
                  'use_en_dash_with_space_on_either_side',
                ]).annotate({ description: 'Formatting options for Sentence Break Indicator' }),
              ),
              serial_comma: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use',
                  'do_not_use_serial_comma_when_using_chinese_comma',
                  'use',
                  'use_serial_comma_when_using_comma',
                ]).annotate({ description: 'Formatting options for Serial Comma' }),
              ),
              setting_off_non_quoted_phrases: Schema.optionalKey(
                Schema.Literals([
                  'use_full_width_quotation_marks',
                  'use_half_width_quotation_marks',
                ]).annotate({
                  description: 'Formatting options for Setting Off Non Quoted Phrases',
                }),
              ),
              slash: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_spaces_before_and_after_slashes',
                  'use_spaces_before_and_after_slashes',
                  'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_and_after_slash',
                  'use_spaces_before_and_after_slashes_if_there_are_multiple_words_before_or_after_slash',
                ]).annotate({ description: 'Formatting options for Slash' }),
              ),
              slash_usage: Schema.optionalKey(
                Schema.Literal('do_not_use_slash_to_symbolize_english_word_or').annotate({
                  description: 'Formatting options for Slash Usage',
                }),
              ),
              spacing_and_punctuation: Schema.optionalKey(
                Schema.Literals(['do_not_use_space', 'use_regular_space']).annotate({
                  description: 'Formatting options for Spacing And Punctuation',
                }),
              ),
              text_in_round_brackets_referring_to_previous_sentence: Schema.optionalKey(
                Schema.Literals([
                  'add_period_after_closing_round_bracket',
                  'add_period_before_closing_round_bracket',
                ]).annotate({
                  description:
                    'Formatting options for Text In Round Brackets Referring To Previous Sentence',
                }),
              ),
              text_in_round_brackets_supplementing_preceding_text: Schema.optionalKey(
                Schema.Literal('add_period_after_closing_round_bracket').annotate({
                  description:
                    'Formatting options for Text In Round Brackets Supplementing Preceding Text',
                }),
              ),
              titles_of_books_and_newspapers: Schema.optionalKey(
                Schema.Literals([
                  'use_double_angle_brackets',
                  'use_double_corner_brackets',
                  'use_double_straight_quotation_marks',
                ]).annotate({
                  description: 'Formatting options for Titles Of Books And Newspapers',
                }),
              ),
              titles_of_creative_works_trade_names_laws_and_regulations: Schema.optionalKey(
                Schema.Literals([
                  'use_single_angle_brackets',
                  'use_single_corner_brackets',
                  'use_single_straight_quotation_marks',
                ]).annotate({
                  description:
                    'Formatting options for Titles Of Creative Works Trade Names Laws And Regulations',
                }),
              ),
              uppercase_acronyms: Schema.optionalKey(
                Schema.Literals(['do_not_use_spaces', 'use_spaces']).annotate({
                  description: 'Formatting options for Uppercase Acronyms',
                }),
              ),
            }),
          ),
          spelling_and_grammar: Schema.optionalKey(
            Schema.Struct({
              abbreviating_french_word_numero: Schema.optionalKey(
                Schema.Literals([
                  'abbreviate_as_n_then_degree_symbol',
                  'abbreviate_as_n_then_o_in_superscript',
                  'abbreviate_as_no',
                ]).annotate({
                  description: 'Formatting options for Abbreviating French Word Numero',
                }),
              ),
              abbreviation_usage: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_abbreviations',
                  'do_not_use_abbreviations_unless_necessary',
                  'use_abbreviations',
                  'use_abbreviations_as_needed',
                ]).annotate({ description: 'Formatting options for Abbreviation Usage' }),
              ),
              accents_and_cedillas: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_on_capital_letters',
                  'never_use',
                  'use_even_on_capital_letters',
                ]).annotate({ description: 'Formatting options for Accents And Cedillas' }),
              ),
              accents_in_verbs_conjugated_like_french_word_céder: Schema.optionalKey(
                Schema.Literals(['use_acute_accent', 'use_grave_accent']).annotate({
                  description:
                    'Formatting options for Accents In Verbs Conjugated Like French Word Céder',
                }),
              ),
              accents_with_subject_verb_inversion: Schema.optionalKey(
                Schema.Literals(['use_acute_accent', 'use_grave_accent']).annotate({
                  description: 'Formatting options for Accents With Subject Verb Inversion',
                }),
              ),
              active_passive_voice: Schema.optionalKey(
                Schema.Literals([
                  'use_active_voice_if_subject_is_prominent_and_agent_is_clear',
                  'use_active_voice_to_describe_operations_with_user_as_subject',
                  'use_active_voice_unless_agent_is_unknown_or_irrelevant',
                  'use_passive_voice_as_needed',
                  'use_passive_voice_for_automatic_operations_from_user_perspective',
                  'use_passive_voice_if_agent_is_unknown_or_irrelevant',
                ]).annotate({ description: 'Formatting options for Active Passive Voice' }),
              ),
              all_caps: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_all_caps_except_for_acronyms_initialisms_or_proper_nouns',
                  'do_not_use_all_caps_except_for_acronyms_or_brand_names',
                ]).annotate({ description: 'Formatting options for All Caps' }),
              ),
              complete_sentences: Schema.optionalKey(
                Schema.Literal('always_write_complete_sentences').annotate({
                  description: 'Formatting options for Complete Sentences',
                }),
              ),
              compound_nouns: Schema.optionalKey(
                Schema.Literals(['write_as_one_word', 'write_with_hyphen']).annotate({
                  description: 'Formatting options for Compound Nouns',
                }),
              ),
              conjunctions: Schema.optionalKey(
                Schema.Literal('never_start_sentence_with_coordinating_conjunction').annotate({
                  description: 'Formatting options for Conjunctions',
                }),
              ),
              contractions: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_contractions',
                  'use_contractions',
                  'use_contractions_but_avoid_negative_contractions',
                ]).annotate({ description: 'Formatting options for Contractions' }),
              ),
              established_loanwords: Schema.optionalKey(
                Schema.Literals(['use_as_is', 'use_native_or_sino_korean_equivalents']).annotate({
                  description: 'Formatting options for Established Loanwords',
                }),
              ),
              eszett: Schema.optionalKey(
                Schema.Literal('replace_eszett_with_ss').annotate({
                  description: 'Formatting options for Eszett',
                }),
              ),
              foreign_word_translation: Schema.optionalKey(
                Schema.Literals([
                  'use_equivalent_expressions_in_chinese',
                  'use_foreign_forms_or_abbreviations_for_technical_terms_or_brand_names',
                  'use_literal_translation',
                  'use_localized_names_for_brands_with_official_chinese_translations',
                  'use_mixture_of_transliteration_and_translation',
                  'use_transliteration',
                ]).annotate({ description: 'Formatting options for Foreign Word Translation' }),
              ),
              french_verbs_ending_in_eler_and_eter: Schema.optionalKey(
                Schema.Literals([
                  'transcribe_open_e_sound_by_doubling_next_consonant',
                  'transcribe_open_e_sound_with_grave_accent',
                ]).annotate({
                  description: 'Formatting options for French Verbs Ending In Eler And Eter',
                }),
              ),
              i_and_u_with_circumflex_accents: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_circumflex_accents_except_in_verbs_and_to_distinguish_homophones',
                  'use_circumflex_accents',
                ]).annotate({
                  description: 'Formatting options for I And U With Circumflex Accents',
                }),
              ),
              informal_address_pronouns: Schema.optionalKey(
                Schema.Literals([
                  'capitalize_informal_address_pronouns',
                  'do_not_capitalize_informal_address_pronouns',
                ]).annotate({ description: 'Formatting options for Informal Address Pronouns' }),
              ),
              latin_abbreviations: Schema.optionalKey(
                Schema.Literal('do_not_use_latin_abbreviations').annotate({
                  description: 'Formatting options for Latin Abbreviations',
                }),
              ),
              passive_voice: Schema.optionalKey(
                Schema.Literal('avoid_passive_voice_when_agent_is_known').annotate({
                  description: 'Formatting options for Passive Voice',
                }),
              ),
              past_participle_of_french_word_laisser_followed_by_infinitive: Schema.optionalKey(
                Schema.Literals([
                  'make_french_word_laisser_agree_with_direct_object_complement_if_it_appears_before_verb',
                  'use_invariable_form_french_word_laissé',
                ]).annotate({
                  description:
                    'Formatting options for Past Participle Of French Word Laisser Followed By Infinitive',
                }),
              ),
              personal_titles: Schema.optionalKey(
                Schema.Literals(['abbreviate', 'do_not_abbreviate']).annotate({
                  description: 'Formatting options for Personal Titles',
                }),
              ),
              pluralizing_foreign_words: Schema.optionalKey(
                Schema.Literals([
                  'use_french_spelling_rules',
                  'use_original_language_spelling',
                ]).annotate({ description: 'Formatting options for Pluralizing Foreign Words' }),
              ),
              quotation_modification: Schema.optionalKey(
                Schema.Literals([
                  'do_not_modify_text_in_quotation_marks',
                  'modify_text_in_quotation_marks_according_to_custom_rules',
                ]).annotate({ description: 'Formatting options for Quotation Modification' }),
              ),
              spanish_word_solo: Schema.optionalKey(
                Schema.Literals([
                  'never_use_acute_accent',
                  'use_acute_accent_when_used_as_adverb',
                ]).annotate({ description: 'Formatting options for Spanish Word Solo' }),
              ),
              special_characters: Schema.optionalKey(
                Schema.Literal('never_use_symbols').annotate({
                  description: 'Formatting options for Special Characters',
                }),
              ),
              spelled_out_numbers: Schema.optionalKey(
                Schema.Literals([
                  'use_hyphens',
                  'use_hyphens_between_elements_under_100_and_not_separated_by_french_word_et',
                ]).annotate({ description: 'Formatting options for Spelled Out Numbers' }),
              ),
              umlauts: Schema.optionalKey(
                Schema.Literal('replace_umlauts_with_ae_oe_ue').annotate({
                  description: 'Formatting options for Umlauts',
                }),
              ),
              unestablished_loanwords: Schema.optionalKey(
                Schema.Literals([
                  'paraphrase_in_korean',
                  'use_as_is',
                  'use_as_is_with_explanation_in_parentheses',
                ]).annotate({ description: 'Formatting options for Unestablished Loanwords' }),
              ),
            }),
          ),
          style_and_tone: Schema.optionalKey(
            Schema.Struct({
              abbreviations: Schema.optionalKey(
                Schema.Literals([
                  'avoid_abbreviations_and_symbols_that_can_be_spelled_out_easily',
                  'use_abbreviations_and_symbols',
                ]).annotate({ description: 'Formatting options for Abbreviations' }),
              ),
              addressing_non_binary_people: Schema.optionalKey(
                Schema.Literals(['use_spanish_word_elle', 'use_spanish_word_ellx']).annotate({
                  description: 'Formatting options for Addressing Non Binary People',
                }),
              ),
              addressing_the_reader: Schema.optionalKey(
                Schema.Literals([
                  'use_formal_french_word_vous',
                  'use_formal_italian_word_lei',
                  'use_informal_french_word_tu',
                  'use_informal_italian_word_tu',
                ]).annotate({ description: 'Formatting options for Addressing The Reader' }),
              ),
              anglicisms: Schema.optionalKey(
                Schema.Literal('avoid_anglicisms_when_there_is_a_french_equivalent').annotate({
                  description: 'Formatting options for Anglicisms',
                }),
              ),
              binary_representation_of_gender: Schema.optionalKey(
                Schema.Literals([
                  'avoid_binary_representation_of_gender_when_gender_neutral_language_can_be_used',
                  'replace_binary_representations_of_gender_with_gender_neutral_language',
                  'use_neutral_pronouns',
                ]).annotate({
                  description: 'Formatting options for Binary Representation Of Gender',
                }),
              ),
              complex_sentences: Schema.optionalKey(
                Schema.Literal('avoid_unnecessarily_complex_sentences').annotate({
                  description: 'Formatting options for Complex Sentences',
                }),
              ),
              country_names: Schema.optionalKey(
                Schema.Literals(['use_long_form', 'use_short_form']).annotate({
                  description: 'Formatting options for Country Names',
                }),
              ),
              declarative_endings: Schema.optionalKey(
                Schema.Literals([
                  'mix_hapsho_and_haeyo_styles',
                  'use_hae_style',
                  'use_haeyo_style',
                  'use_hapsho_style',
                  'use_hara_style',
                ]).annotate({ description: 'Formatting options for Declarative Endings' }),
              ),
              default_first_person_pronoun: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_first_person_pronouns',
                  'omit_first_person_subject_when_clear_from_context',
                  'use_first_person_pronouns',
                ]).annotate({ description: 'Formatting options for Default First Person Pronoun' }),
              ),
              default_second_person_pronoun: Schema.optionalKey(
                Schema.Literals([
                  'do_not_use_second_person_pronouns',
                  'use_second_person_pronouns',
                ]).annotate({
                  description: 'Formatting options for Default Second Person Pronoun',
                }),
              ),
              directional_language: Schema.optionalKey(
                Schema.Literal('do_not_use_directional_language').annotate({
                  description: 'Formatting options for Directional Language',
                }),
              ),
              double_negatives: Schema.optionalKey(
                Schema.Literals(['do_not_use_double_negatives', 'use_double_negatives']).annotate({
                  description: 'Formatting options for Double Negatives',
                }),
              ),
              formality: Schema.optionalKey(
                Schema.Literals(['use_casual_tone', 'use_formal_tone']).annotate({
                  description: 'Formatting options for Formality',
                }),
              ),
              gender_neutral_language_readability: Schema.optionalKey(
                Schema.Literal(
                  'use_generic_masculine_for_common_compound_nouns_if_it_increases_readability',
                ).annotate({
                  description: 'Formatting options for Gender Neutral Language Readability',
                }),
              ),
              gender_unspecified: Schema.optionalKey(
                Schema.Literals([
                  'use_both_masculine_and_feminine_forms',
                  'use_gender_neutral_terms',
                  'use_masculine_form_only',
                  'use_middle_dots',
                  'use_parentheses',
                  'use_periods',
                ]).annotate({ description: 'Formatting options for Gender Unspecified' }),
              ),
              gender_unspecified_or_mixed: Schema.optionalKey(
                Schema.Literals([
                  'use_both_feminine_and_masculine_forms',
                  'use_feminine_form_only',
                  'use_inclusive_nouns_and_adjectives',
                  'use_masculine_form_only',
                  'use_neutral_nouns_and_adjectives',
                ]).annotate({ description: 'Formatting options for Gender Unspecified Or Mixed' }),
              ),
              idioms_colloquialisms_and_culture_specific_references: Schema.optionalKey(
                Schema.Literal('do_not_use').annotate({
                  description:
                    'Formatting options for Idioms Colloquialisms And Culture Specific References',
                }),
              ),
              inflected_words_masculine_noun_agreement: Schema.optionalKey(
                Schema.Literal('place_masculine_nouns_closest_to_inflected_words').annotate({
                  description: 'Formatting options for Inflected Words Masculine Noun Agreement',
                }),
              ),
              instructions_style: Schema.optionalKey(
                Schema.Literals([
                  'use_imperative',
                  'use_indicative',
                  'use_infinitive',
                  'use_modal_verbs',
                  'use_passive_voice',
                ]).annotate({ description: 'Formatting options for Instructions Style' }),
              ),
              mixing_styles: Schema.optionalKey(
                Schema.Literal('do_not_mix_desu_masu_style_and_dearu_style').annotate({
                  description: 'Formatting options for Mixing Styles',
                }),
              ),
              modal_verbs: Schema.optionalKey(
                Schema.Literal('avoid_modal_verbs').annotate({
                  description: 'Formatting options for Modal Verbs',
                }),
              ),
              personal_vs_impersonal_style: Schema.optionalKey(
                Schema.Literals(['use_impersonal_style', 'use_personal_style']).annotate({
                  description: 'Formatting options for Personal Vs Impersonal Style',
                }),
              ),
              positive_vs_negative_language: Schema.optionalKey(
                Schema.Literal('use_positive_language').annotate({
                  description: 'Formatting options for Positive Vs Negative Language',
                }),
              ),
              proximity_agreement: Schema.optionalKey(
                Schema.Literal('use').annotate({
                  description: 'Formatting options for Proximity Agreement',
                }),
              ),
              reader_action_required: Schema.optionalKey(
                Schema.Literal('use_you_must_when_action_is_required_from_reader').annotate({
                  description: 'Formatting options for Reader Action Required',
                }),
              ),
              redundant_introductory_phrases: Schema.optionalKey(
                Schema.Literals([
                  'avoid_redundant_introductory_phrases',
                  'do_not_use_redundant_phrases_that_refer_to_current_text',
                ]).annotate({
                  description: 'Formatting options for Redundant Introductory Phrases',
                }),
              ),
              redundant_phrases: Schema.optionalKey(
                Schema.Literals([
                  'avoid_relativizing_and_redundant_phrases',
                  'do_not_use_redundant_phrases',
                ]).annotate({ description: 'Formatting options for Redundant Phrases' }),
              ),
              referring_to_non_binary_people: Schema.optionalKey(
                Schema.Literal('use_the_singular_and_plural_schwa').annotate({
                  description: 'Formatting options for Referring To Non Binary People',
                }),
              ),
              short_vs_long_words: Schema.optionalKey(
                Schema.Literal('use_short_words').annotate({
                  description: 'Formatting options for Short Vs Long Words',
                }),
              ),
              simple_words_and_sentences: Schema.optionalKey(
                Schema.Literal(
                  'use_simple_words_and_sentences_avoid_hard_to_translate_words_and_figures_of_speech',
                ).annotate({ description: 'Formatting options for Simple Words And Sentences' }),
              ),
              text_position_references: Schema.optionalKey(
                Schema.Literal(
                  'avoid_directional_terms_as_only_reference_to_position_in_text_specify_exact_position_instead',
                ).annotate({ description: 'Formatting options for Text Position References' }),
              ),
              tone: Schema.optionalKey(
                Schema.Literals([
                  'use_dearu_style_to_give_impression_content_is_accurate_and_rigorous_or_to_convey_sense_of_confidence_and_reliability',
                  'use_desu_masu_style_to_give_impression_content_is_plain_and_straightforward_or_to_give_reader_reassuring_or_soft_impression',
                ]).annotate({ description: 'Formatting options for Tone' }),
              ),
              verbal_vs_nominal_style: Schema.optionalKey(
                Schema.Literals(['use_nominal_style', 'use_verbal_style']).annotate({
                  description: 'Formatting options for Verbal Vs Nominal Style',
                }),
              ),
            }),
          ),
          vocabulary: Schema.optionalKey(
            Schema.Struct({
              abbreviations: Schema.optionalKey(
                Schema.Literal('write_original_term_then_abbreviation_and_explanation').annotate({
                  description: 'Formatting options for Abbreviations',
                }),
              ),
              loanwords: Schema.optionalKey(
                Schema.Literals([
                  'add_explanation_to_loanword_if_difficult_to_rephrase',
                  'rephrase_loanword_in_daily_use_chinese_or_japanese_words_if_possible',
                  'rephrase_loanword_with_another_expression_if_not_established',
                  'use_loanword_as_is_if_well_established',
                ]).annotate({ description: 'Formatting options for Loanwords' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StyleRuleListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3StyleRulesStyleIdCustomInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Label for the custom instruction' }),
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: 'Instruction text' }),
          source_language: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional source language code' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3StyleRulesStyleIdCustomInstructionsInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomInstructionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3StyleRulesStyleIdCustomInstructionsInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          style_id: Schema.String,
          instruction_id: Schema.String,
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Updated label for the custom instruction' }),
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: 'Updated instruction text' }),
          source_language: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional source language code' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomInstructionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3StyleRulesStyleIdCustomInstructionsInstructionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ style_id: Schema.String, instruction_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VoiceRealtime: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .output(Schema.toStandardSchemaV1(VoiceStreamingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VoiceRealtime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_format: Schema.optionalKey(VoiceMessageFormatSchema),
          source_media_content_type: VoiceSourceMediaContentTypeSchema,
          source_language: Schema.optionalKey(VoiceSourceLanguageSchema),
          source_language_mode: Schema.optionalKey(VoiceSourceLanguageModeSchema),
          target_languages: Schema.optionalKey(VoiceTargetLanguagesSchema),
          target_media_languages: Schema.optionalKey(VoiceTargetMediaLanguagesSchema),
          target_media_content_type: Schema.optionalKey(VoiceTargetMediaContentTypeSchema),
          target_media_voice: Schema.optionalKey(VoiceTargetMediaVoiceSchema),
          spoken_terms_id: Schema.optionalKey(SpokenTermsIdSchema),
          glossary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the glossary to use for the target transcripts (translations). For new integrations we\nrecommend the more general `glossary_ids`.\n\nCannot be used together with `glossary_ids`.',
              jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
            }),
          ),
          glossary_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'],
              }),
            ).annotate({
              description:
                "Specify the glossaries to use for the target transcripts (translations), as an array of\nglossary IDs ordered by priority (highest first). Each glossary's matching terms are applied to\nthe translation; where entries conflict, the higher-priority glossary wins. Unknown glossary IDs\nare ignored.\n\nIn realtime Voice, glossary terms are matched against the streaming source transcription,\nwhich affects how and when terms are applied. See\n[Glossaries in realtime Voice](/docs/voice/overview#glossaries-in-realtime-voice).\n\nCannot be used together with `glossary_id`. Requests that exceed the\n[session limit](/docs/voice/voice-api-requirements#session-limits), contain duplicates, or\ncombine `glossary_ids` with `glossary_id` are rejected with a `400 Bad Request` before a\nsession is created.",
            }),
          ),
          formality: Schema.optionalKey(VoiceFormalitySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceStreamingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

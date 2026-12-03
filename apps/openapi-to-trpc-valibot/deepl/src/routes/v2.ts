import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminUsageReportSchema,
  ApiKeyIdSchema,
  ApiKeyLabelSchema,
  ApiKeySchema,
  ApiKeyUsageCharactersSchema,
  ApiKeyUsageSpeechToSpeechMillisecondsSchema,
  ApiKeyUsageSpeechToTextMillisecondsSchema,
  ContextSchema,
  CreateGlossaryParametersSchema,
  CustomTagUsageReportSchema,
  FormalitySchema,
  ModelTypeSchema,
  MonolingualGlossarySchema,
  OutlineDetectionOptionSchema,
  PreserveFormattingOptionSchema,
  ShowBilledCharactersSchema,
  SourceLanguageSchema,
  SplitSentencesOptionSchema,
  TagHandlingOptionSchema,
  TagHandlingVersionOptionSchema,
  TargetLanguageSchema,
  TargetLanguageWriteSchema,
  TranslationMemoryIdSchema,
  TranslationMemoryThresholdSchema,
  UsageResponseSchema,
  WritingStyleSchema,
  WritingToneSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AdminAnalytics: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        group_by: v.optional(v.picklist(['key', 'key_and_day'])),
      }),
    )
    .output(AdminUsageReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminAnalyticsCustomTags: t.procedure
    .input(
      v.object({
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        aggregate_by: v.optional(v.picklist(['period', 'day']), 'period'),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CustomTagUsageReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AdminDeveloperKeys: t.procedure.output(v.array(ApiKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2AdminDeveloperKeys: t.procedure
    .input(v.partial(v.object({ label: ApiKeyLabelSchema })))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysDeactivate: t.procedure
    .input(v.object({ key_id: ApiKeyIdSchema }))
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLabel: t.procedure
    .input(
      v.object({
        key_id: ApiKeyIdSchema,
        label: v.pipe(
          v.string(),
          v.description('API key label.'),
          v.metadata({ examples: ['developer key prod'] }),
        ),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AdminDeveloperKeysLimits: t.procedure
    .input(
      v.object({
        key_id: ApiKeyIdSchema,
        characters: v.optional(ApiKeyUsageCharactersSchema),
        speech_to_text_milliseconds: v.optional(ApiKeyUsageSpeechToTextMillisecondsSchema),
        speech_to_speech_milliseconds: v.optional(ApiKeyUsageSpeechToSpeechMillisecondsSchema),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Translate: t.procedure
    .input(
      v.object({
        text: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['Hello, World!'] }))),
          v.description(
            'Text to be translated. Only UTF-8-encoded plain text is supported. The parameter may be specified\nmany times in a single request, within the request size limit (128KiB). Translations are returned\nin the same order as they are requested. Each text in the array is translated independently — texts\ndo not share context with each other.',
          ),
        ),
        source_lang: v.optional(SourceLanguageSchema),
        target_lang: TargetLanguageSchema,
        context: v.optional(ContextSchema),
        show_billed_characters: v.optional(ShowBilledCharactersSchema),
        split_sentences: v.optional(SplitSentencesOptionSchema),
        preserve_formatting: v.optional(PreserveFormattingOptionSchema),
        formality: v.optional(FormalitySchema),
        model_type: v.optional(ModelTypeSchema),
        glossary_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the glossary to use for the translation. The glossary needs a dictionary for the\nlanguage pair of the request.\n\nIf `source_lang` is omitted, DeepL detects the source language and uses the dictionary for\nthe detected language pair. The request returns a `400` if the glossary has no dictionary\nfor that pair.\n\nCannot be used together with `glossary_ids`.',
            ),
            v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
          ),
        ),
        glossary_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.metadata({ examples: ['def3a26b-3e84-45b3-84ae-0c0aaf3525f7'] }),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              "Specify up to 5 glossaries to use for the translation, as an array of glossary IDs. Each glossary's matching terms are applied to the translation.\n\nEvery listed glossary must contain a dictionary for the requested language pair.\n\nIf `source_lang` is omitted, DeepL detects the source language and every listed glossary must\ncontain a dictionary for the detected language pair. A single glossary without a matching\ndictionary returns a `400` for the whole request.\n\nCannot be used together with `glossary_id`.",
            ),
          ),
        ),
        style_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the [style rule list](/docs/customize/using-style-rules) to use for the translation.\n\n**Important:** The target language has to match the language of the style rule list. A list\ncreated for a root language (for example `en`) applies to that language and all of its variants\n(`EN-GB`, `EN-US`). A list created for a variant (for example `en-GB`) applies only when\n`target_lang` is that variant.\n\nAll `model_type` values are supported.',
            ),
            v.metadata({ examples: ['7ff9bfd6-cd85-4190-8503-d6215a321519'] }),
          ),
        ),
        translation_memory_id: v.optional(TranslationMemoryIdSchema),
        translation_memory_threshold: v.optional(TranslationMemoryThresholdSchema),
        custom_instructions: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.string(), v.metadata({ examples: ['Use a friendly, diplomatic tone'] })),
            ),
            v.description(
              'Specify a list of instructions to customize the translation behavior. Up to 10 custom instructions can be specified, each with a maximum of 300 characters.',
            ),
          ),
        ),
        style_profile_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Translate with a [style profile](/api-reference/style-profiles/list-all-style-profiles): its glossaries,\nstyle rule lists and translation memories through one ID. The profile is applied per text once the\nsource language is known: the glossaries with a dictionary for the text's language pair, the style\nrule list for the target language, and the translation memories whose source language matches the\ntext. A component that does not fit a text's language pair is left out for that text; this is not an\nerror.\n\nCannot be combined with `glossary_id`, `glossary_ids`, `style_id`, `translation_memory_id`,\n`translation_memory_threshold` or `custom_instructions`. A request that combines them is rejected\nwith `400 Bad Request`. A style profile that does not exist or that your account cannot access is\nrejected with `404 Not Found`.",
            ),
            v.metadata({ examples: ['3f1c9d0e-7a24-4b58-9c31-8f0e5d2a1b47'] }),
          ),
        ),
        tag_handling: v.optional(TagHandlingOptionSchema),
        tag_handling_version: v.optional(TagHandlingVersionOptionSchema),
        outline_detection: v.optional(OutlineDetectionOptionSchema),
        enable_beta_languages: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This parameter is maintained for backward compatibility and has no effect.',
          ),
          v.metadata({ deprecated: true }),
        ),
        non_splitting_tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['non_splitting_tag'] }))),
            v.description('Comma-separated list of XML tags which never split sentences.'),
          ),
        ),
        splitting_tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['splitting_tag'] }))),
            v.description('Comma-separated list of XML tags which always cause splits.'),
          ),
        ),
        ignore_tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['ignore_tag'] }))),
            v.description(
              'Comma-separated list of XML tags that indicate text not to be translated.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          translations: v.pipe(
            v.array(
              v.partial(
                v.object({
                  detected_source_language: v.pipe(
                    v.string(),
                    v.description(
                      'The language detected in the source text. It reflects the value of the `source_lang` parameter, when specified.',
                    ),
                    v.metadata({ examples: ['EN'] }),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description('The translated text.'),
                    v.metadata({ examples: ['Hallo, Welt!'] }),
                  ),
                  billed_characters: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of characters counted by DeepL for billing purposes. Only present if the show_billed_characters parameter is set to true.',
                    ),
                    v.metadata({ examples: [42] }),
                  ),
                  model_type_used: v.pipe(
                    v.string(),
                    v.description(
                      'Indicates the translation model used. Only present if model_type parameter is included in the request.',
                    ),
                    v.metadata({ examples: ['quality_optimized'] }),
                  ),
                  tag_handling_version: v.pipe(
                    v.picklist(['v2', 'v1']),
                    v.description(
                      "The version of the tag handling algorithm used for the translation. Only present when the `tag_handling` parameter (`xml` or `html`) is set. If you don't specify `tag_handling_version`, this shows the default that was applied.",
                    ),
                    v.metadata({ examples: ['v2'] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Document: t.procedure
    .output(
      v.partial(
        v.object({
          document_id: v.pipe(
            v.string(),
            v.description(
              'A unique ID assigned to the uploaded document and the translation process. Must be used when referring to this particular document in subsequent API requests.',
            ),
            v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
          ),
          document_key: v.pipe(
            v.string(),
            v.description(
              'A unique key that is used to encrypt the uploaded document as well as the resulting translation on the server side. Must be provided with every subsequent API request regarding this particular document.',
            ),
            v.metadata({
              examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
            }),
          ),
          quality_evaluation_job_id: v.pipe(
            v.string(),
            v.description(
              '(beta) A unique ID assigned to the quality evaluation. Returned only when the request set `enable_quality_evaluation=true`. Use it to retrieve the report from [`GET /v1/quality-evaluations/{job_id}`](/api-reference/quality-evaluations/poll).',
            ),
            v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentId: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        document_key: v.pipe(
          v.string(),
          v.description(
            'The document encryption key that was sent to the client when the document was uploaded to the API.',
          ),
          v.metadata({
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          }),
        ),
      }),
    )
    .output(
      v.object({
        document_id: v.pipe(
          v.string(),
          v.description(
            'A unique ID assigned to the uploaded document and the requested translation process. The same ID that was used when requesting the translation status.',
          ),
          v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] }),
        ),
        status: v.pipe(
          v.picklist(['queued', 'translating', 'done', 'error']),
          v.description(
            'A short description of the state the document translation process is currently in. Possible values are:\n * `queued` - the translation job is waiting in line to be processed\n * `translating` - the translation is currently ongoing\n * `done` - the translation is done and the translated document is ready for download\n * `error` - an irrecoverable error occurred while translating the document',
          ),
          v.metadata({ examples: ['done'] }),
        ),
        seconds_remaining: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Estimated number of seconds until the translation is done.\nThis parameter is only included while `status` is `"translating"`.',
            ),
          ),
        ),
        billed_characters: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of characters billed to your account. The characters will only be billed after a successful download request.',
            ),
            v.metadata({ examples: [1337] }),
          ),
        ),
        error_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short description of the error, if available.\nNote that the content is subject to change.\nThis parameter may be included if an error occurred during translation.',
            ),
            v.metadata({ examples: ['Only available if document status is error'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DocumentDocumentIdResult: t.procedure
    .input(
      v.object({
        document_id: v.string(),
        document_key: v.pipe(
          v.string(),
          v.description(
            'The document encryption key that was sent to the client when the document was uploaded to the API.',
          ),
          v.metadata({
            examples: ['0CB0054F1C132C1625B392EADDA41CB754A742822F6877173029A6C487E7F60A'],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossaryLanguagePairs: t.procedure
    .output(
      v.partial(
        v.object({
          supported_languages: v.pipe(
            v.array(
              v.object({
                source_lang: v.pipe(
                  v.string(),
                  v.description(
                    'The language in which the source texts in the glossary are specified.',
                  ),
                  v.metadata({ examples: ['en'] }),
                ),
                target_lang: v.pipe(
                  v.string(),
                  v.description(
                    'The language in which the target texts in the glossary are specified.',
                  ),
                  v.metadata({ examples: ['de'] }),
                ),
              }),
            ),
            v.description('The list of supported languages'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Glossaries: t.procedure
    .output(v.partial(v.object({ glossaries: v.array(MonolingualGlossarySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Glossaries: t.procedure
    .input(CreateGlossaryParametersSchema)
    .output(MonolingualGlossarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryId: t.procedure
    .input(v.object({ glossary_id: v.string() }))
    .output(MonolingualGlossarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2GlossariesGlossaryId: t.procedure
    .input(v.object({ glossary_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlossariesGlossaryIdEntries: t.procedure
    .input(v.object({ glossary_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteRephrase: t.procedure
    .input(
      v.object({
        text: v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
          ),
          v.description(
            'Text to be improved. Only UTF-8-encoded plain text is supported. Improvements are returned in the same order as they are requested.',
          ),
        ),
        target_lang: v.optional(TargetLanguageWriteSchema),
        writing_style: v.optional(WritingStyleSchema),
        tone: v.optional(WritingToneSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          improvements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  detected_source_language: v.pipe(
                    v.string(),
                    v.description('The language detected in the source text.'),
                    v.metadata({ examples: ['en'] }),
                  ),
                  target_language: v.pipe(
                    v.string(),
                    v.description('The target language specified by the request.'),
                    v.metadata({ examples: ['en-US'] }),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description('The improved text.'),
                    v.metadata({ examples: ['This is a sample sentence to improve.'] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WriteCorrect: t.procedure
    .input(
      v.object({
        text: v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['this is a example sentence to imprve'] })),
          ),
          v.description(
            'Text to be corrected. Only UTF-8-encoded plain text is supported. Corrections are returned in the same order as they are requested.',
          ),
        ),
        target_lang: v.optional(TargetLanguageWriteSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          improvements: v.pipe(
            v.array(
              v.partial(
                v.object({
                  detected_source_language: v.pipe(
                    v.string(),
                    v.description('The language detected in the source text.'),
                    v.metadata({ examples: ['en'] }),
                  ),
                  target_language: v.pipe(
                    v.string(),
                    v.description('The target language specified by the request.'),
                    v.metadata({ examples: ['en-US'] }),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description('The corrected text.'),
                    v.metadata({ examples: ['This is a sample sentence to improve.'] }),
                  ),
                }),
              ),
            ),
            v.minLength(1),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Usage: t.procedure.output(UsageResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Languages: t.procedure
    .input(v.object({ type: v.optional(v.picklist(['source', 'target']), 'source') }))
    .output(
      v.array(
        v.object({
          language: v.pipe(
            v.string(),
            v.description('The language code of the given language.'),
            v.metadata({ examples: ['DE'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the language in English.'),
            v.metadata({ examples: ['German'] }),
          ),
          supports_formality: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Denotes formality support in case of a target language listing.'),
              v.metadata({ examples: [true] }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import * as v from 'valibot'

export const ListSortDirectionSchema = v.picklist([
  'list_sort_direction_unspecified',
  'list_sort_direction_asc',
  'list_sort_direction_desc',
])

export type ListSortDirectionSchema = v.InferOutput<typeof ListSortDirectionSchema>

export const ListSortFieldSchema = v.picklist([
  'list_sort_field_unspecified',
  'list_sort_field_created_at',
  'list_sort_field_last_modified_at',
  'list_sort_field_name',
  'list_sort_field_title',
])

export type ListSortFieldSchema = v.InferOutput<typeof ListSortFieldSchema>

export const ShareRelationSchema = v.pipe(
  v.picklist(['share_relation_unspecified', 'reader', 'writer']),
  v.description('Relation a subject holds on a shared registry object.'),
)

export type ShareRelationSchema = v.InferOutput<typeof ShareRelationSchema>

export const RegistrySharingScopeSchema = v.picklist([
  'sharing_scope_unspecified',
  'private',
  'workspace',
])

export type RegistrySharingScopeSchema = v.InferOutput<typeof RegistrySharingScopeSchema>

export const AliasListSchema = v.pipe(
  v.partial(v.strictObject({ values: v.array(v.string()) })),
  v.description(
    'Presence wrapper for a set of alias labels on update RPCs. As a message field it carries presence, so callers can distinguish "leave aliases unchanged" (field omitted) from "clear all aliases" (field set, empty ``values``).',
  ),
)

export type AliasListSchema = v.InferOutput<typeof AliasListSchema>

export const PromptVariableSchema = v.partial(
  v.strictObject({ name: v.pipe(v.string(), v.description('Stable object name.')) }),
)

export type PromptVariableSchema = v.InferOutput<typeof PromptVariableSchema>

export const PromptDefinitionSchema = v.pipe(
  v.strictObject({
    content: v.pipe(v.string(), v.description('Prompt template content.')),
    variables: v.optional(
      v.pipe(v.array(PromptVariableSchema), v.description('Variables used by the prompt.')),
    ),
  }),
  v.description('Versioned prompt content.'),
)

export type PromptDefinitionSchema = v.InferOutput<typeof PromptDefinitionSchema>

export const CreatePromptRequestSchema = v.strictObject({
  name: v.pipe(v.string(), v.description('Stable object name.')),
  definition: PromptDefinitionSchema,
  title: v.optional(v.pipe(v.nullable(v.string()), v.description('Display title.'))),
  description: v.optional(v.pipe(v.nullable(v.string()), v.description('Display description.'))),
  notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
  sharingScope: v.optional(
    v.pipe(v.nullable(RegistrySharingScopeSchema), v.description('Registry sharing scope.')),
  ),
  aliases: v.optional(
    v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
  ),
  workspaceRelation: v.optional(
    v.pipe(
      v.nullable(ShareRelationSchema),
      v.description(
        "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
      ),
    ),
  ),
})

export type CreatePromptRequestSchema = v.InferOutput<typeof CreatePromptRequestSchema>

export const CreatePromptVersionResponseSchema = v.partial(
  v.strictObject({
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    deduplicated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type CreatePromptVersionResponseSchema = v.InferOutput<
  typeof CreatePromptVersionResponseSchema
>

export const DeletePromptResponseSchema = v.partial(v.strictObject({}))

export type DeletePromptResponseSchema = v.InferOutput<typeof DeletePromptResponseSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('RFC 3339 timestamp.'),
  v.metadata({ examples: ['1s', '1.000340012s'] }),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const PromptVersionSchema = v.partial(
  v.strictObject({
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    definition: PromptDefinitionSchema,
    notes: v.pipe(v.string(), v.description('Notes for this version.')),
    aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
    createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
  }),
)

export type PromptVersionSchema = v.InferOutput<typeof PromptVersionSchema>

export const ListPromptVersionsResponseSchema = v.partial(
  v.strictObject({ data: v.array(PromptVersionSchema) }),
)

export type ListPromptVersionsResponseSchema = v.InferOutput<
  typeof ListPromptVersionsResponseSchema
>

export const PromptSchema = v.partial(
  v.strictObject({
    id: v.string(),
    name: v.pipe(v.string(), v.description('Stable object name.')),
    definition: PromptDefinitionSchema,
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    notes: v.pipe(v.string(), v.description('Notes for this version.')),
    aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
    sharingScope: v.pipe(RegistrySharingScopeSchema, v.description('Registry sharing scope.')),
    createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
    updatedAt: v.pipe(TimestampSchema, v.description('Last update time.')),
    latestVersion: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Latest version number.'),
      v.metadata({ examples: [1] }),
    ),
    title: v.pipe(v.string(), v.description('Display title.')),
    description: v.pipe(v.string(), v.description('Display description.')),
    createdBy: v.string(),
    versionCreatedAt: TimestampSchema,
  }),
)

export type PromptSchema = v.InferOutput<typeof PromptSchema>

export const ListPromptsResponseSchema = v.partial(
  v.strictObject({ data: v.array(PromptSchema), nextPageToken: v.string() }),
)

export type ListPromptsResponseSchema = v.InferOutput<typeof ListPromptsResponseSchema>

export const SkillAssetContentSchema = v.union([
  v.object({ rawContent: v.string() }),
  v.object({ textContent: v.string() }),
])

export type SkillAssetContentSchema = v.InferOutput<typeof SkillAssetContentSchema>

export const SkillDefinitionSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(v.string(), v.description('Model-facing trigger and usage description.')),
      body: v.pipe(v.string(), v.description('Skill body content.')),
      assets: v.pipe(
        v.record(v.string(), SkillAssetContentSchema),
        v.description('Additional files available to the skill.'),
      ),
    }),
  ),
  v.description('Versioned skill content.'),
)

export type SkillDefinitionSchema = v.InferOutput<typeof SkillDefinitionSchema>

export const CreateSkillRequestSchema = v.strictObject({
  name: v.pipe(v.string(), v.description('Stable object name.')),
  definition: SkillDefinitionSchema,
  notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
  sharingScope: v.optional(
    v.pipe(v.nullable(RegistrySharingScopeSchema), v.description('Registry sharing scope.')),
  ),
  aliases: v.optional(
    v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
  ),
  workspaceRelation: v.optional(
    v.pipe(
      v.nullable(ShareRelationSchema),
      v.description(
        "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
      ),
    ),
  ),
})

export type CreateSkillRequestSchema = v.InferOutput<typeof CreateSkillRequestSchema>

export const CreateSkillVersionResponseSchema = v.partial(
  v.strictObject({
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    deduplicated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type CreateSkillVersionResponseSchema = v.InferOutput<
  typeof CreateSkillVersionResponseSchema
>

export const DeleteSkillResponseSchema = v.partial(v.strictObject({}))

export type DeleteSkillResponseSchema = v.InferOutput<typeof DeleteSkillResponseSchema>

export const SkillVersionSchema = v.partial(
  v.strictObject({
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    definition: SkillDefinitionSchema,
    notes: v.pipe(v.string(), v.description('Notes for this version.')),
    aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
    createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
  }),
)

export type SkillVersionSchema = v.InferOutput<typeof SkillVersionSchema>

export const ListSkillVersionsResponseSchema = v.partial(
  v.strictObject({ data: v.array(SkillVersionSchema) }),
)

export type ListSkillVersionsResponseSchema = v.InferOutput<typeof ListSkillVersionsResponseSchema>

export const SkillSchema = v.partial(
  v.strictObject({
    id: v.string(),
    name: v.pipe(v.string(), v.description('Stable object name.')),
    definition: SkillDefinitionSchema,
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    notes: v.pipe(v.string(), v.description('Notes for this version.')),
    aliases: v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
    sharingScope: v.pipe(RegistrySharingScopeSchema, v.description('Registry sharing scope.')),
    createdAt: v.pipe(TimestampSchema, v.description('Creation time.')),
    updatedAt: v.pipe(TimestampSchema, v.description('Last update time.')),
    latestVersion: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Latest version number.'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type SkillSchema = v.InferOutput<typeof SkillSchema>

export const ListSkillsResponseSchema = v.partial(
  v.strictObject({ data: v.array(SkillSchema), nextPageToken: v.string() }),
)

export type ListSkillsResponseSchema = v.InferOutput<typeof ListSkillsResponseSchema>

export const AudioSpeechCapabilitiesSchema = v.object({
  modes: v.optional(
    v.pipe(v.array(v.string()), v.description('Supported modes: `offline` and/or `realtime`.')),
  ),
  instruction: v.optional(v.boolean(), false),
  response_formats: v.optional(
    v.pipe(v.array(v.string()), v.description('Accepted `response_format` values.')),
  ),
})

export type AudioSpeechCapabilitiesSchema = v.InferOutput<typeof AudioSpeechCapabilitiesSchema>

export const StreamingDelayRangeSchema = v.object({
  min: v.pipe(v.number(), v.integer()),
  max: v.pipe(v.number(), v.integer()),
})

export type StreamingDelayRangeSchema = v.InferOutput<typeof StreamingDelayRangeSchema>

export const AudioTranscriptionCapabilitiesSchema = v.object({
  modes: v.optional(
    v.pipe(v.array(v.string()), v.description('Supported modes: `offline` and/or `realtime`.')),
  ),
  diarization: v.optional(v.boolean(), false),
  context_bias: v.optional(v.boolean(), false),
  turn_detection: v.pipe(v.optional(v.boolean(), false), v.description('Realtime only.')),
  timestamp_granularities: v.optional(
    v.pipe(v.array(v.string()), v.description('Offline only: `segment` and/or `word`.')),
  ),
  languages: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('ISO 639-1 codes accepted by `language`. Empty if it cannot be set.'),
    ),
  ),
  streaming_delays_ms: v.optional(
    v.pipe(
      v.array(StreamingDelayRangeSchema),
      v.description('Realtime only: inclusive ranges of accepted target streaming delays.'),
    ),
  ),
})

export type AudioTranscriptionCapabilitiesSchema = v.InferOutput<
  typeof AudioTranscriptionCapabilitiesSchema
>

export const ModelCapabilitiesSchema = v.pipe(
  v.object({
    completion_chat: v.optional(v.boolean(), false),
    function_calling: v.optional(v.boolean(), false),
    reasoning: v.optional(v.boolean(), false),
    completion_fim: v.optional(v.boolean(), false),
    fine_tuning: v.optional(v.boolean(), false),
    vision: v.optional(v.boolean(), false),
    ocr: v.optional(v.boolean(), false),
    classification: v.optional(v.boolean(), false),
    moderation: v.optional(v.boolean(), false),
    embedding: v.optional(v.boolean(), false),
    audio: v.optional(v.boolean(), false),
    audio_transcription: v.optional(v.boolean(), false),
    audio_transcription_realtime: v.optional(v.boolean(), false),
    audio_speech: v.optional(v.boolean(), false),
    unified_resources: v.optional(v.boolean(), false),
  }),
  v.description(
    "This is populated by Harmattan, but some fields have a name\nthat we don't want to expose in the API.",
  ),
)

export type ModelCapabilitiesSchema = v.InferOutput<typeof ModelCapabilitiesSchema>

export const BaseModelCardSchema = v.object({
  id: v.string(),
  object: v.optional(v.string(), 'model'),
  created: v.optional(v.pipe(v.number(), v.integer())),
  owned_by: v.optional(v.string(), 'mistralai'),
  capabilities: ModelCapabilitiesSchema,
  name: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
  aliases: v.optional(v.array(v.string()), []),
  deprecation: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  deprecation_replacement_model: v.optional(v.union([v.string(), v.null()])),
  default_model_temperature: v.optional(v.union([v.number(), v.null()])),
  internal: v.optional(v.boolean(), false),
  billing_model_name: v.optional(v.union([v.string(), v.null()])),
  type: v.optional(v.literal('base'), 'base'),
  audio_transcription_capabilities: v.optional(
    v.union([AudioTranscriptionCapabilitiesSchema, v.null()]),
  ),
  audio_speech_capabilities: v.optional(v.union([AudioSpeechCapabilitiesSchema, v.null()])),
})

export type BaseModelCardSchema = v.InferOutput<typeof BaseModelCardSchema>

export const FTModelCardSchema = v.pipe(
  v.object({
    id: v.string(),
    object: v.optional(v.string(), 'model'),
    created: v.optional(v.pipe(v.number(), v.integer())),
    owned_by: v.optional(v.string(), 'mistralai'),
    capabilities: ModelCapabilitiesSchema,
    name: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
    aliases: v.optional(v.array(v.string()), []),
    deprecation: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    deprecation_replacement_model: v.optional(v.union([v.string(), v.null()])),
    default_model_temperature: v.optional(v.union([v.number(), v.null()])),
    internal: v.optional(v.boolean(), false),
    billing_model_name: v.optional(v.union([v.string(), v.null()])),
    type: v.optional(v.literal('fine-tuned'), 'fine-tuned'),
    job: v.string(),
    root: v.string(),
    archived: v.optional(v.boolean(), false),
  }),
  v.description('Extra fields for fine-tuned models.'),
)

export type FTModelCardSchema = v.InferOutput<typeof FTModelCardSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
  input: v.optional(v.any()),
  ctx: v.optional(v.object({})),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const IPAPhonemeSchema = v.pipe(
  v.picklist([
    'a',
    'aɪ',
    'aʊ',
    'b',
    'd',
    'dʒ',
    'e',
    'eɪ',
    'f',
    'g',
    'h',
    'i',
    'j',
    'k',
    'l',
    'm',
    'n',
    'o',
    'oʊ',
    'p',
    's',
    't',
    'tʃ',
    'u',
    'v',
    'w',
    'z',
    'æ',
    'ð',
    'ŋ',
    'ɑ',
    'ɔ',
    'ɔɪ',
    'ɖ',
    'ə',
    'ɚ',
    'ɛ',
    'ɜ',
    'ɪ',
    'ɱ',
    'ɹ',
    'ɾ',
    'ʃ',
    'ʈ',
    'ʊ',
    'ʋ',
    'ʌ',
    'ʒ',
    'ʔ',
    'θ',
    'ʁ',
    'r',
    'ɑ̃',
    'ʀ',
    'x',
    'y',
    'ɔ̃',
    'ɐ',
    'œ',
    'ɛ̃',
    'ʝ',
    'ɲ',
    'ts',
    'ɥ',
    'ʏ',
    'ø',
    'β',
    'ɦ',
    'pf',
    'ʎ',
    'ɣ',
    'ɳ',
    'ɔʏ',
    'œ̃',
    'ɟʝ',
    'ɬ',
    'q',
  ]),
  v.description(
    "The IPA phone inventory usable in pronunciation hints.\n\n``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS\nthe IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating\nat the API boundary (pydantic rejects any phone outside this set). **Append-only**: never\nreorder or remove entries, only add new phones (e.g. for future languages) at the end.",
  ),
)

export type IPAPhonemeSchema = v.InferOutput<typeof IPAPhonemeSchema>

export const MetadataDictSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.description('Custom type for metadata with embedded validation.'),
)

export type MetadataDictSchema = v.InferOutput<typeof MetadataDictSchema>

export const ModelListSchema = v.object({
  object: v.optional(v.string(), 'list'),
  data: v.optional(
    v.array(
      v.union([
        v.intersect([BaseModelCardSchema, v.object({ type: v.literal('base') })]),
        v.intersect([FTModelCardSchema, v.object({ type: v.literal('fine-tuned') })]),
      ]),
    ),
  ),
})

export type ModelListSchema = v.InferOutput<typeof ModelListSchema>

export const RawAudioSchema = v.strictObject({ data: v.union([v.string(), v.string()]) })

export type RawAudioSchema = v.InferOutput<typeof RawAudioSchema>

export const SpeechAssistantTurnSchema = v.strictObject({
  role: v.literal('assistant'),
  text: v.pipe(v.string(), v.description('Text the assistant spoke on this turn.')),
  audio: v.pipe(
    RawAudioSchema,
    v.description(
      'Audio the assistant produced for this turn, as a base64-encoded string or raw bytes.',
    ),
  ),
})

export type SpeechAssistantTurnSchema = v.InferOutput<typeof SpeechAssistantTurnSchema>

export const SpeechOutputFormatSchema = v.picklist(['pcm', 'wav', 'mp3', 'flac', 'opus'])

export type SpeechOutputFormatSchema = v.InferOutput<typeof SpeechOutputFormatSchema>

export const SpeechUserTurnSchema = v.strictObject({
  role: v.literal('user'),
  audio: v.pipe(
    RawAudioSchema,
    v.description('User audio for this turn, as a base64-encoded string or raw bytes.'),
  ),
})

export type SpeechUserTurnSchema = v.InferOutput<typeof SpeechUserTurnSchema>

export const SpeechRequestSchema = v.looseObject({
  model: v.optional(v.union([v.string(), v.null()])),
  metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
  stream: v.optional(v.boolean(), false),
  prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
  voice_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The preset or custom voice to use for generating the speech.'),
    ),
  ),
  ref_audio: v.optional(
    v.pipe(
      v.union([v.string(), v.string(), v.null()]),
      v.description('The audio reference for generating the speech.'),
    ),
  ),
  input: v.pipe(v.string(), v.description('Text to generate a speech from')),
  expressiveness: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(1), v.maxValue(5)), v.null()]),
      v.description(
        'Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0.',
      ),
    ),
  ),
  phoneme_hints: v.optional(
    v.pipe(
      v.union([v.record(v.string(), v.array(IPAPhonemeSchema)), v.null()]),
      v.description(
        'Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones.',
      ),
    ),
  ),
  conversation_history: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([SpeechUserTurnSchema, v.object({ role: v.literal('user') })]),
            v.intersect([SpeechAssistantTurnSchema, v.object({ role: v.literal('assistant') })]),
          ]),
        ),
        v.null(),
      ]),
      v.description(
        'Prior turns, oldest first, alternating and ending on a user turn: `input` is the assistant reply to it. Conditions delivery, not speaker: set `voice_id` to choose the speaker. Requires `voice_id` to be a preset voice whose `kind` is `pvc`. Cannot be combined with `ref_audio`.',
      ),
    ),
  ),
  response_format: v.pipe(
    v.optional(SpeechOutputFormatSchema, 'mp3'),
    v.description('Output audio format. Defaults to mp3.'),
  ),
})

export type SpeechRequestSchema = v.InferOutput<typeof SpeechRequestSchema>

export const ResponsesAnnotationContainerFileCitationSchema = v.looseObject({
  container_id: v.string(),
  end_index: v.pipe(v.number(), v.integer()),
  file_id: v.string(),
  filename: v.string(),
  start_index: v.pipe(v.number(), v.integer()),
  type: v.literal('container_file_citation'),
})

export type ResponsesAnnotationContainerFileCitationSchema = v.InferOutput<
  typeof ResponsesAnnotationContainerFileCitationSchema
>

export const ResponsesAnnotationFileCitationSchema = v.looseObject({
  file_id: v.string(),
  filename: v.string(),
  index: v.pipe(v.number(), v.integer()),
  type: v.literal('file_citation'),
})

export type ResponsesAnnotationFileCitationSchema = v.InferOutput<
  typeof ResponsesAnnotationFileCitationSchema
>

export const ResponsesAnnotationFilePathSchema = v.looseObject({
  file_id: v.string(),
  index: v.pipe(v.number(), v.integer()),
  type: v.literal('file_path'),
})

export type ResponsesAnnotationFilePathSchema = v.InferOutput<
  typeof ResponsesAnnotationFilePathSchema
>

export const ResponsesAnnotationURLCitationSchema = v.looseObject({
  end_index: v.pipe(v.number(), v.integer()),
  start_index: v.pipe(v.number(), v.integer()),
  title: v.string(),
  type: v.literal('url_citation'),
  url: v.string(),
})

export type ResponsesAnnotationURLCitationSchema = v.InferOutput<
  typeof ResponsesAnnotationURLCitationSchema
>

export const ResponsesCallerDirectSchema = v.looseObject({ type: v.literal('direct') })

export type ResponsesCallerDirectSchema = v.InferOutput<typeof ResponsesCallerDirectSchema>

export const ResponsesCallerProgramSchema = v.looseObject({
  caller_id: v.string(),
  type: v.literal('program'),
})

export type ResponsesCallerProgramSchema = v.InferOutput<typeof ResponsesCallerProgramSchema>

export const ResponsesContentSchema = v.looseObject({
  text: v.string(),
  type: v.literal('reasoning_text'),
})

export type ResponsesContentSchema = v.InferOutput<typeof ResponsesContentSchema>

export const ResponsesTextSchema = v.looseObject({ type: v.literal('text') })

export type ResponsesTextSchema = v.InferOutput<typeof ResponsesTextSchema>

export const ResponsesGrammarSchema = v.looseObject({
  definition: v.string(),
  syntax: v.picklist(['lark', 'regex']),
  type: v.literal('grammar'),
})

export type ResponsesGrammarSchema = v.InferOutput<typeof ResponsesGrammarSchema>

export const ResponsesCustomToolSchema = v.looseObject({
  name: v.string(),
  type: v.literal('custom'),
  allowed_callers: v.optional(
    v.union([v.array(v.picklist(['direct', 'programmatic'])), v.null()]),
    null,
  ),
  async: v.optional(v.union([v.boolean(), v.null()]), null),
  defer_loading: v.optional(v.union([v.boolean(), v.null()]), null),
  description: v.optional(v.union([v.string(), v.null()]), null),
  format: v.optional(v.union([ResponsesTextSchema, ResponsesGrammarSchema, v.null()]), null),
})

export type ResponsesCustomToolSchema = v.InferOutput<typeof ResponsesCustomToolSchema>

export const ResponsesPromptCacheBreakpointSchema = v.looseObject({
  mode: v.literal('explicit'),
  ttl: v.optional(v.union([v.picklist(['30m', '12h']), v.null()])),
})

export type ResponsesPromptCacheBreakpointSchema = v.InferOutput<
  typeof ResponsesPromptCacheBreakpointSchema
>

export const ResponsesInputTextSchema = v.looseObject({
  text: v.string(),
  type: v.literal('input_text'),
  prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
})

export type ResponsesInputTextSchema = v.InferOutput<typeof ResponsesInputTextSchema>

export const ResponsesInputImageSchema = v.looseObject({
  detail: v.picklist(['low', 'high', 'auto', 'original']),
  type: v.literal('input_image'),
  file_id: v.optional(v.union([v.string(), v.null()])),
  image_url: v.optional(v.union([v.string(), v.null()])),
  prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
})

export type ResponsesInputImageSchema = v.InferOutput<typeof ResponsesInputImageSchema>

export const ResponsesInputFileSchema = v.looseObject({
  type: v.literal('input_file'),
  detail: v.optional(v.union([v.picklist(['auto', 'low', 'high']), v.null()])),
  file_data: v.optional(v.union([v.string(), v.null()])),
  file_id: v.optional(v.union([v.string(), v.null()])),
  file_url: v.optional(v.union([v.string(), v.null()])),
  filename: v.optional(v.union([v.string(), v.null()])),
  prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
})

export type ResponsesInputFileSchema = v.InferOutput<typeof ResponsesInputFileSchema>

export const ResponsesEasyInputMessageSchema = v.looseObject({
  content: v.union([
    v.string(),
    v.array(
      v.union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
    ),
  ]),
  role: v.picklist(['user', 'assistant', 'system', 'developer']),
  phase: v.optional(v.union([v.picklist(['commentary', 'final_answer']), v.null()])),
  type: v.optional(v.union([v.literal('message'), v.null()])),
})

export type ResponsesEasyInputMessageSchema = v.InferOutput<typeof ResponsesEasyInputMessageSchema>

export const ResponsesFunctionCallOutputCallerDirectSchema = v.looseObject({
  type: v.literal('direct'),
})

export type ResponsesFunctionCallOutputCallerDirectSchema = v.InferOutput<
  typeof ResponsesFunctionCallOutputCallerDirectSchema
>

export const ResponsesFunctionCallOutputCallerProgramSchema = v.looseObject({
  caller_id: v.string(),
  type: v.literal('program'),
})

export type ResponsesFunctionCallOutputCallerProgramSchema = v.InferOutput<
  typeof ResponsesFunctionCallOutputCallerProgramSchema
>

export const ResponsesFunctionToolSchema = v.looseObject({
  name: v.string(),
  parameters: v.optional(v.union([v.any(), v.null()]), null),
  strict: v.optional(v.union([v.boolean(), v.null()]), null),
  type: v.literal('function'),
  allowed_callers: v.optional(
    v.union([v.array(v.picklist(['direct', 'programmatic'])), v.null()]),
    null,
  ),
  async: v.optional(v.union([v.boolean(), v.null()]), null),
  defer_loading: v.optional(v.union([v.boolean(), v.null()]), null),
  description: v.optional(v.union([v.string(), v.null()]), null),
  output_schema: v.optional(v.union([v.any(), v.null()]), null),
})

export type ResponsesFunctionToolSchema = v.InferOutput<typeof ResponsesFunctionToolSchema>

export const ResponsesIncompleteDetailsSchema = v.looseObject({
  reason: v.optional(
    v.union([
      v.picklist(['max_output_tokens', 'max_messages', 'content_filter', 'steered']),
      v.null(),
    ]),
    null,
  ),
})

export type ResponsesIncompleteDetailsSchema = v.InferOutput<
  typeof ResponsesIncompleteDetailsSchema
>

export const CountResponseInputTokensResponseSchema = v.looseObject({
  input_tokens: v.pipe(v.number(), v.integer()),
  object: v.literal('response.input_tokens'),
})

export type CountResponseInputTokensResponseSchema = v.InferOutput<
  typeof CountResponseInputTokensResponseSchema
>

export const ResponsesInputTokensDetailsSchema = v.looseObject({
  cache_write_tokens: v.pipe(v.number(), v.integer()),
  cached_tokens: v.pipe(v.number(), v.integer()),
})

export type ResponsesInputTokensDetailsSchema = v.InferOutput<
  typeof ResponsesInputTokensDetailsSchema
>

export const ResponsesMessageSchema = v.looseObject({
  content: v.array(
    v.union([ResponsesInputTextSchema, ResponsesInputImageSchema, ResponsesInputFileSchema]),
  ),
  role: v.picklist(['user', 'system', 'developer']),
  status: v.optional(v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()])),
  type: v.optional(v.union([v.literal('message'), v.null()])),
})

export type ResponsesMessageSchema = v.InferOutput<typeof ResponsesMessageSchema>

export const ResponsesMisalignmentSteerSchema = v.looseObject({ message: v.string() })

export type ResponsesMisalignmentSteerSchema = v.InferOutput<
  typeof ResponsesMisalignmentSteerSchema
>

export const ResponsesMisalignmentSchema = v.looseObject({
  detailed_explanation: v.optional(v.union([v.string(), v.null()]), null),
  error_type: v.optional(v.union([v.string(), v.null()]), null),
  review_target: v.optional(v.union([v.string(), v.null()]), null),
  steer: v.optional(v.union([ResponsesMisalignmentSteerSchema, v.null()]), null),
})

export type ResponsesMisalignmentSchema = v.InferOutput<typeof ResponsesMisalignmentSchema>

export const ResponsesErrorSchema = v.looseObject({
  code: v.picklist([
    'server_error',
    'rate_limit_exceeded',
    'invalid_prompt',
    'data_residency_mismatch',
    'bio_policy',
    'misalignment_policy_violation',
    'vector_store_timeout',
    'invalid_image',
    'invalid_image_format',
    'invalid_base64_image',
    'invalid_image_url',
    'image_too_large',
    'image_too_small',
    'image_parse_error',
    'image_content_policy_violation',
    'invalid_image_mode',
    'image_file_too_large',
    'unsupported_image_media_type',
    'empty_image_file',
    'failed_to_download_image',
    'image_file_not_found',
  ]),
  message: v.string(),
  misalignment: v.optional(v.union([ResponsesMisalignmentSchema, v.null()]), null),
  param: v.optional(v.union([v.string(), v.null()]), null),
  type: v.optional(v.union([v.string(), v.null()]), null),
  reason: v.picklist(['invalid_output_format', 'generation_failed', 'missing_finish_reason']),
})

export type ResponsesErrorSchema = v.InferOutput<typeof ResponsesErrorSchema>

export const ResponsesOutputTextLogprobTopLogprobSchema = v.looseObject({
  token: v.string(),
  bytes: v.array(v.pipe(v.number(), v.integer())),
  logprob: v.number(),
})

export type ResponsesOutputTextLogprobTopLogprobSchema = v.InferOutput<
  typeof ResponsesOutputTextLogprobTopLogprobSchema
>

export const ResponsesOutputTextLogprobSchema = v.looseObject({
  token: v.string(),
  bytes: v.array(v.pipe(v.number(), v.integer())),
  logprob: v.number(),
  top_logprobs: v.array(ResponsesOutputTextLogprobTopLogprobSchema),
})

export type ResponsesOutputTextLogprobSchema = v.InferOutput<
  typeof ResponsesOutputTextLogprobSchema
>

export const ResponsesOutputTextSchema = v.looseObject({
  annotations: v.array(
    v.union([
      ResponsesAnnotationFileCitationSchema,
      ResponsesAnnotationURLCitationSchema,
      ResponsesAnnotationContainerFileCitationSchema,
      ResponsesAnnotationFilePathSchema,
    ]),
  ),
  text: v.string(),
  type: v.literal('output_text'),
  logprobs: v.optional(v.union([v.array(ResponsesOutputTextLogprobSchema), v.null()]), null),
})

export type ResponsesOutputTextSchema = v.InferOutput<typeof ResponsesOutputTextSchema>

export const ResponsesOutputRefusalSchema = v.looseObject({
  refusal: v.string(),
  type: v.literal('refusal'),
})

export type ResponsesOutputRefusalSchema = v.InferOutput<typeof ResponsesOutputRefusalSchema>

export const ResponsesOutputMessageSchema = v.looseObject({
  id: v.string(),
  content: v.array(v.union([ResponsesOutputTextSchema, ResponsesOutputRefusalSchema])),
  role: v.literal('assistant'),
  status: v.picklist(['in_progress', 'completed', 'incomplete']),
  type: v.literal('message'),
  phase: v.optional(v.union([v.picklist(['commentary', 'final_answer']), v.null()]), null),
})

export type ResponsesOutputMessageSchema = v.InferOutput<typeof ResponsesOutputMessageSchema>

export const ResponsesFunctionToolCallSchema = v.looseObject({
  arguments: v.string(),
  call_id: v.string(),
  name: v.string(),
  type: v.literal('function_call'),
  id: v.optional(v.union([v.string(), v.null()]), null),
  async: v.optional(v.union([v.boolean(), v.null()]), null),
  caller: v.optional(
    v.union([ResponsesCallerDirectSchema, ResponsesCallerProgramSchema, v.null()]),
    null,
  ),
  namespace: v.optional(v.union([v.string(), v.null()]), null),
  status: v.optional(
    v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()]),
    null,
  ),
})

export type ResponsesFunctionToolCallSchema = v.InferOutput<typeof ResponsesFunctionToolCallSchema>

export const ResponsesSummarySchema = v.looseObject({
  text: v.string(),
  type: v.literal('summary_text'),
})

export type ResponsesSummarySchema = v.InferOutput<typeof ResponsesSummarySchema>

export const ResponsesReasoningItemSchema = v.looseObject({
  id: v.string(),
  summary: v.array(ResponsesSummarySchema),
  type: v.literal('reasoning'),
  content: v.optional(v.union([v.array(ResponsesContentSchema), v.null()]), null),
  encrypted_content: v.optional(v.union([v.string(), v.null()]), null),
  status: v.optional(
    v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()]),
    null,
  ),
})

export type ResponsesReasoningItemSchema = v.InferOutput<typeof ResponsesReasoningItemSchema>

export const ResponsesToolChoiceFunctionSchema = v.looseObject({
  name: v.string(),
  type: v.literal('function'),
})

export type ResponsesToolChoiceFunctionSchema = v.InferOutput<
  typeof ResponsesToolChoiceFunctionSchema
>

export const ResponsesToolFunctionSchema = v.looseObject({
  name: v.string(),
  type: v.literal('function'),
  allowed_callers: v.optional(
    v.union([v.array(v.picklist(['direct', 'programmatic'])), v.null()]),
    null,
  ),
  async: v.optional(v.union([v.boolean(), v.null()]), null),
  defer_loading: v.optional(v.union([v.boolean(), v.null()]), null),
  description: v.optional(v.union([v.string(), v.null()]), null),
  output_schema: v.optional(v.union([v.any(), v.null()]), null),
  parameters: v.optional(v.union([v.any(), v.null()]), null),
  strict: v.optional(v.union([v.boolean(), v.null()]), null),
})

export type ResponsesToolFunctionSchema = v.InferOutput<typeof ResponsesToolFunctionSchema>

export const ResponsesNamespaceToolSchema = v.looseObject({
  description: v.string(),
  name: v.string(),
  tools: v.array(v.union([ResponsesToolFunctionSchema, ResponsesCustomToolSchema])),
  type: v.literal('namespace'),
})

export type ResponsesNamespaceToolSchema = v.InferOutput<typeof ResponsesNamespaceToolSchema>

export const ResponsesSupportedReasoningSchema = v.object({
  effort: v.optional(
    v.union([v.picklist(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']), v.null()]),
    null,
  ),
})

export type ResponsesSupportedReasoningSchema = v.InferOutput<
  typeof ResponsesSupportedReasoningSchema
>

export const ResponsesFormatTextSchema = v.looseObject({ type: v.literal('text') })

export type ResponsesFormatTextSchema = v.InferOutput<typeof ResponsesFormatTextSchema>

export const ResponsesFormatTextJSONSchemaConfigSchema = v.looseObject({
  name: v.string(),
  schema: v.any(),
  type: v.literal('json_schema'),
  description: v.optional(v.union([v.string(), v.null()]), null),
  strict: v.optional(v.union([v.boolean(), v.null()]), null),
})

export type ResponsesFormatTextJSONSchemaConfigSchema = v.InferOutput<
  typeof ResponsesFormatTextJSONSchemaConfigSchema
>

export const ResponsesFormatJSONObjectSchema = v.looseObject({ type: v.literal('json_object') })

export type ResponsesFormatJSONObjectSchema = v.InferOutput<typeof ResponsesFormatJSONObjectSchema>

export const ResponsesTextConfigSchema = v.looseObject({
  format: v.optional(
    v.union([
      ResponsesFormatTextSchema,
      ResponsesFormatTextJSONSchemaConfigSchema,
      ResponsesFormatJSONObjectSchema,
      v.null(),
    ]),
    null,
  ),
  verbosity: v.optional(v.union([v.picklist(['low', 'medium', 'high']), v.null()]), null),
})

export type ResponsesTextConfigSchema = v.InferOutput<typeof ResponsesTextConfigSchema>

export const ResponsesOutputTokensDetailsSchema = v.looseObject({
  reasoning_tokens: v.pipe(v.number(), v.integer()),
})

export type ResponsesOutputTokensDetailsSchema = v.InferOutput<
  typeof ResponsesOutputTokensDetailsSchema
>

export const ResponsesUsageSchema = v.looseObject({
  input_tokens: v.pipe(v.number(), v.integer()),
  input_tokens_details: ResponsesInputTokensDetailsSchema,
  output_tokens: v.pipe(v.number(), v.integer()),
  output_tokens_details: ResponsesOutputTokensDetailsSchema,
  total_tokens: v.pipe(v.number(), v.integer()),
})

export type ResponsesUsageSchema = v.InferOutput<typeof ResponsesUsageSchema>

export const CreateResponseResponseSchema = v.looseObject({
  id: v.string(),
  created_at: v.number(),
  error: v.optional(v.union([ResponsesErrorSchema, v.null()]), null),
  incomplete_details: v.optional(v.union([ResponsesIncompleteDetailsSchema, v.null()]), null),
  instructions: v.optional(v.union([v.string(), v.null()]), null),
  metadata: v.optional(v.union([v.record(v.string(), v.string()), v.null()]), null),
  model: v.string(),
  object: v.literal('response'),
  output: v.array(
    v.union([
      ResponsesOutputMessageSchema,
      ResponsesFunctionToolCallSchema,
      ResponsesReasoningItemSchema,
    ]),
  ),
  parallel_tool_calls: v.boolean(),
  temperature: v.optional(v.union([v.number(), v.null()]), null),
  tool_choice: v.union([
    v.picklist(['none', 'auto', 'required']),
    ResponsesToolChoiceFunctionSchema,
  ]),
  tools: v.array(v.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema])),
  top_p: v.optional(v.union([v.number(), v.null()]), null),
  background: v.optional(v.union([v.boolean(), v.null()]), null),
  completed_at: v.optional(v.union([v.number(), v.null()]), null),
  max_output_tokens: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
  max_tool_calls: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
  previous_response_id: v.optional(v.union([v.string(), v.null()]), null),
  prompt_cache_key: v.optional(v.union([v.string(), v.null()]), null),
  prompt_cache_retention: v.optional(v.union([v.picklist(['in_memory', '24h']), v.null()]), null),
  reasoning: v.optional(v.union([ResponsesSupportedReasoningSchema, v.null()]), null),
  safety_identifier: v.optional(v.union([v.string(), v.null()]), null),
  service_tier: v.optional(
    v.union([
      v.picklist(['auto', 'default', 'flex', 'scale', 'priority', 'fast', 'ultrafast']),
      v.null(),
    ]),
    null,
  ),
  status: v.optional(
    v.union([
      v.picklist(['completed', 'failed', 'in_progress', 'cancelled', 'queued', 'incomplete']),
      v.null(),
    ]),
    null,
  ),
  text: v.optional(v.union([ResponsesTextConfigSchema, v.null()]), null),
  top_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
  truncation: v.optional(v.union([v.picklist(['auto', 'disabled']), v.null()]), null),
  usage: v.optional(v.union([ResponsesUsageSchema, v.null()]), null),
  user: v.optional(v.union([v.string(), v.null()]), null),
})

export type CreateResponseResponseSchema = v.InferOutput<typeof CreateResponseResponseSchema>

export const ResponsesPartReasoningTextSchema = v.looseObject({
  text: v.string(),
  type: v.literal('reasoning_text'),
})

export type ResponsesPartReasoningTextSchema = v.InferOutput<
  typeof ResponsesPartReasoningTextSchema
>

export const ResponsesContentPartAddedEventSchema = v.looseObject({
  content_index: v.pipe(v.number(), v.integer()),
  item_id: v.string(),
  output_index: v.pipe(v.number(), v.integer()),
  part: v.union([
    ResponsesOutputTextSchema,
    ResponsesOutputRefusalSchema,
    ResponsesPartReasoningTextSchema,
  ]),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.content_part.added'),
})

export type ResponsesContentPartAddedEventSchema = v.InferOutput<
  typeof ResponsesContentPartAddedEventSchema
>

export const ResponsesContentPartDoneEventSchema = v.looseObject({
  content_index: v.pipe(v.number(), v.integer()),
  item_id: v.string(),
  output_index: v.pipe(v.number(), v.integer()),
  part: v.union([
    ResponsesOutputTextSchema,
    ResponsesOutputRefusalSchema,
    ResponsesPartReasoningTextSchema,
  ]),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.content_part.done'),
})

export type ResponsesContentPartDoneEventSchema = v.InferOutput<
  typeof ResponsesContentPartDoneEventSchema
>

export const ResponsesErrorEventSchema = v.looseObject({
  code: v.optional(v.union([v.string(), v.null()]), null),
  message: v.string(),
  param: v.optional(v.union([v.string(), v.null()]), null),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('error'),
})

export type ResponsesErrorEventSchema = v.InferOutput<typeof ResponsesErrorEventSchema>

export const ResponsesFunctionCallArgumentsDeltaEventSchema = v.looseObject({
  delta: v.string(),
  item_id: v.string(),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.function_call_arguments.delta'),
})

export type ResponsesFunctionCallArgumentsDeltaEventSchema = v.InferOutput<
  typeof ResponsesFunctionCallArgumentsDeltaEventSchema
>

export const ResponsesFunctionCallArgumentsDoneEventSchema = v.looseObject({
  arguments: v.string(),
  item_id: v.string(),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.function_call_arguments.done'),
})

export type ResponsesFunctionCallArgumentsDoneEventSchema = v.InferOutput<
  typeof ResponsesFunctionCallArgumentsDoneEventSchema
>

export const ResponsesInputFileContentSchema = v.looseObject({
  type: v.literal('input_file'),
  detail: v.optional(v.union([v.picklist(['auto', 'low', 'high']), v.null()])),
  file_data: v.optional(v.union([v.string(), v.null()])),
  file_id: v.optional(v.union([v.string(), v.null()])),
  file_url: v.optional(v.union([v.string(), v.null()])),
  filename: v.optional(v.union([v.string(), v.null()])),
  prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
})

export type ResponsesInputFileContentSchema = v.InferOutput<typeof ResponsesInputFileContentSchema>

export const ResponsesInputImageContentSchema = v.looseObject({
  type: v.literal('input_image'),
  detail: v.optional(v.union([v.picklist(['low', 'high', 'auto', 'original']), v.null()])),
  file_id: v.optional(v.union([v.string(), v.null()])),
  image_url: v.optional(v.union([v.string(), v.null()])),
  prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
})

export type ResponsesInputImageContentSchema = v.InferOutput<
  typeof ResponsesInputImageContentSchema
>

export const ResponsesInputTextContentSchema = v.looseObject({
  text: v.string(),
  type: v.literal('input_text'),
  prompt_cache_breakpoint: v.optional(v.union([ResponsesPromptCacheBreakpointSchema, v.null()])),
})

export type ResponsesInputTextContentSchema = v.InferOutput<typeof ResponsesInputTextContentSchema>

export const ResponsesReasoningTextDeltaEventSchema = v.looseObject({
  content_index: v.pipe(v.number(), v.integer()),
  delta: v.string(),
  item_id: v.string(),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.reasoning_text.delta'),
})

export type ResponsesReasoningTextDeltaEventSchema = v.InferOutput<
  typeof ResponsesReasoningTextDeltaEventSchema
>

export const ResponsesReasoningTextDoneEventSchema = v.looseObject({
  content_index: v.pipe(v.number(), v.integer()),
  item_id: v.string(),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  text: v.string(),
  type: v.literal('response.reasoning_text.done'),
})

export type ResponsesReasoningTextDoneEventSchema = v.InferOutput<
  typeof ResponsesReasoningTextDoneEventSchema
>

export const ResponsesTextDeltaEventLogprobTopLogprobSchema = v.looseObject({
  token: v.optional(v.union([v.string(), v.null()]), null),
  logprob: v.optional(v.union([v.number(), v.null()]), null),
})

export type ResponsesTextDeltaEventLogprobTopLogprobSchema = v.InferOutput<
  typeof ResponsesTextDeltaEventLogprobTopLogprobSchema
>

export const ResponsesTextDeltaEventLogprobSchema = v.looseObject({
  token: v.string(),
  logprob: v.number(),
  top_logprobs: v.optional(
    v.union([v.array(ResponsesTextDeltaEventLogprobTopLogprobSchema), v.null()]),
    null,
  ),
})

export type ResponsesTextDeltaEventLogprobSchema = v.InferOutput<
  typeof ResponsesTextDeltaEventLogprobSchema
>

export const ResponsesTextDeltaEventSchema = v.looseObject({
  content_index: v.pipe(v.number(), v.integer()),
  delta: v.string(),
  item_id: v.string(),
  logprobs: v.array(ResponsesTextDeltaEventLogprobSchema),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.output_text.delta'),
})

export type ResponsesTextDeltaEventSchema = v.InferOutput<typeof ResponsesTextDeltaEventSchema>

export const ResponsesTextDoneEventLogprobTopLogprobSchema = v.looseObject({
  token: v.optional(v.union([v.string(), v.null()]), null),
  logprob: v.optional(v.union([v.number(), v.null()]), null),
})

export type ResponsesTextDoneEventLogprobTopLogprobSchema = v.InferOutput<
  typeof ResponsesTextDoneEventLogprobTopLogprobSchema
>

export const ResponsesTextDoneEventLogprobSchema = v.looseObject({
  token: v.string(),
  logprob: v.number(),
  top_logprobs: v.optional(
    v.union([v.array(ResponsesTextDoneEventLogprobTopLogprobSchema), v.null()]),
    null,
  ),
})

export type ResponsesTextDoneEventLogprobSchema = v.InferOutput<
  typeof ResponsesTextDoneEventLogprobSchema
>

export const ResponsesTextDoneEventSchema = v.looseObject({
  content_index: v.pipe(v.number(), v.integer()),
  item_id: v.string(),
  logprobs: v.array(ResponsesTextDoneEventLogprobSchema),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  text: v.string(),
  type: v.literal('response.output_text.done'),
})

export type ResponsesTextDoneEventSchema = v.InferOutput<typeof ResponsesTextDoneEventSchema>

export const ResponsesCompletedEventSchema = v.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.completed'),
})

export type ResponsesCompletedEventSchema = v.InferOutput<typeof ResponsesCompletedEventSchema>

export const ResponsesCreatedEventSchema = v.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.created'),
})

export type ResponsesCreatedEventSchema = v.InferOutput<typeof ResponsesCreatedEventSchema>

export const ResponsesFailedEventSchema = v.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.failed'),
})

export type ResponsesFailedEventSchema = v.InferOutput<typeof ResponsesFailedEventSchema>

export const ResponsesInProgressEventSchema = v.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.in_progress'),
})

export type ResponsesInProgressEventSchema = v.InferOutput<typeof ResponsesInProgressEventSchema>

export const ResponsesIncompleteEventSchema = v.looseObject({
  response: CreateResponseResponseSchema,
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.incomplete'),
})

export type ResponsesIncompleteEventSchema = v.InferOutput<typeof ResponsesIncompleteEventSchema>

export const ResponsesFunctionCallOutputSchema = v.looseObject({
  output: v.union([
    v.string(),
    v.array(
      v.union([
        ResponsesInputTextContentSchema,
        ResponsesInputImageContentSchema,
        ResponsesInputFileContentSchema,
      ]),
    ),
  ]),
  type: v.literal('function_call_output'),
  id: v.optional(v.union([v.string(), v.null()])),
  call_id: v.pipe(v.string(), v.minCodePoints(1)),
  caller: v.optional(
    v.union([
      ResponsesFunctionCallOutputCallerDirectSchema,
      ResponsesFunctionCallOutputCallerProgramSchema,
      v.null(),
    ]),
  ),
  name: v.optional(v.union([v.string(), v.null()])),
  namespace: v.optional(v.union([v.string(), v.null()])),
  status: v.optional(v.union([v.picklist(['in_progress', 'completed', 'incomplete']), v.null()])),
})

export type ResponsesFunctionCallOutputSchema = v.InferOutput<
  typeof ResponsesFunctionCallOutputSchema
>

export const CountResponseInputTokensRequestSchema = v.looseObject({
  model: v.pipe(v.string(), v.minCodePoints(1)),
  input: v.union([
    v.string(),
    v.array(
      v.union([
        ResponsesEasyInputMessageSchema,
        ResponsesMessageSchema,
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesFunctionCallOutputSchema,
        ResponsesReasoningItemSchema,
      ]),
    ),
  ]),
  instructions: v.optional(v.union([v.string(), v.null()])),
  parallel_tool_calls: v.optional(v.boolean(), true),
  previous_response_id: v.optional(v.null()),
  truncation: v.optional(v.literal('disabled'), 'disabled'),
  tools: v.optional(v.array(v.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]))),
  tool_choice: v.optional(
    v.union([v.picklist(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema]),
    'auto',
  ),
  reasoning: v.optional(v.union([ResponsesSupportedReasoningSchema, v.null()])),
  conversation: v.optional(v.null()),
  prompt: v.optional(v.null()),
  text: v.optional(v.union([ResponsesTextConfigSchema, v.null()])),
})

export type CountResponseInputTokensRequestSchema = v.InferOutput<
  typeof CountResponseInputTokensRequestSchema
>

export const ResponsesOutputItemAddedEventSchema = v.looseObject({
  item: v.union([
    ResponsesOutputMessageSchema,
    ResponsesFunctionToolCallSchema,
    ResponsesReasoningItemSchema,
  ]),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.output_item.added'),
})

export type ResponsesOutputItemAddedEventSchema = v.InferOutput<
  typeof ResponsesOutputItemAddedEventSchema
>

export const ResponsesOutputItemDoneEventSchema = v.looseObject({
  item: v.union([
    ResponsesOutputMessageSchema,
    ResponsesFunctionToolCallSchema,
    ResponsesReasoningItemSchema,
  ]),
  output_index: v.pipe(v.number(), v.integer()),
  sequence_number: v.pipe(v.number(), v.integer()),
  type: v.literal('response.output_item.done'),
})

export type ResponsesOutputItemDoneEventSchema = v.InferOutput<
  typeof ResponsesOutputItemDoneEventSchema
>

export const CreateResponseRequestSchema = v.looseObject({
  model: v.pipe(v.string(), v.minCodePoints(1)),
  input: v.union([
    v.string(),
    v.array(
      v.union([
        ResponsesEasyInputMessageSchema,
        ResponsesMessageSchema,
        ResponsesOutputMessageSchema,
        ResponsesFunctionToolCallSchema,
        ResponsesFunctionCallOutputSchema,
        ResponsesReasoningItemSchema,
      ]),
    ),
  ]),
  instructions: v.optional(v.union([v.string(), v.null()])),
  parallel_tool_calls: v.optional(v.boolean(), true),
  previous_response_id: v.optional(v.null()),
  truncation: v.optional(v.literal('disabled'), 'disabled'),
  tools: v.optional(v.array(v.union([ResponsesFunctionToolSchema, ResponsesNamespaceToolSchema]))),
  tool_choice: v.optional(
    v.union([v.picklist(['none', 'auto', 'required']), ResponsesToolChoiceFunctionSchema]),
    'auto',
  ),
  reasoning: v.optional(v.union([ResponsesSupportedReasoningSchema, v.null()])),
  conversation: v.optional(v.null()),
  prompt: v.optional(v.null()),
  text: v.optional(v.union([ResponsesTextConfigSchema, v.null()])),
  background: v.optional(v.literal(false), false),
  stream: v.optional(v.boolean(), false),
  store: v.optional(v.union([v.literal(false), v.null()]), false),
  max_output_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()])),
  temperature: v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()])),
  top_p: v.optional(v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
  prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
  max_tool_calls: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  moderation: v.optional(v.null()),
  top_logprobs: v.optional(v.union([v.literal(0), v.null()])),
})

export type CreateResponseRequestSchema = v.InferOutput<typeof CreateResponseRequestSchema>

export const ResponsesStreamFrameSchema = v.object({
  event: v.string(),
  data: v.union([
    v.intersect([ResponsesCreatedEventSchema, v.object({ type: v.literal('response.created') })]),
    v.intersect([
      ResponsesInProgressEventSchema,
      v.object({ type: v.literal('response.in_progress') }),
    ]),
    v.intersect([
      ResponsesCompletedEventSchema,
      v.object({ type: v.literal('response.completed') }),
    ]),
    v.intersect([
      ResponsesIncompleteEventSchema,
      v.object({ type: v.literal('response.incomplete') }),
    ]),
    v.intersect([ResponsesFailedEventSchema, v.object({ type: v.literal('response.failed') })]),
    v.intersect([ResponsesErrorEventSchema, v.object({ type: v.literal('error') })]),
    v.intersect([
      ResponsesOutputItemAddedEventSchema,
      v.object({ type: v.literal('response.output_item.added') }),
    ]),
    v.intersect([
      ResponsesOutputItemDoneEventSchema,
      v.object({ type: v.literal('response.output_item.done') }),
    ]),
    v.intersect([
      ResponsesContentPartAddedEventSchema,
      v.object({ type: v.literal('response.content_part.added') }),
    ]),
    v.intersect([
      ResponsesContentPartDoneEventSchema,
      v.object({ type: v.literal('response.content_part.done') }),
    ]),
    v.intersect([
      ResponsesTextDeltaEventSchema,
      v.object({ type: v.literal('response.output_text.delta') }),
    ]),
    v.intersect([
      ResponsesTextDoneEventSchema,
      v.object({ type: v.literal('response.output_text.done') }),
    ]),
    v.intersect([
      ResponsesReasoningTextDeltaEventSchema,
      v.object({ type: v.literal('response.reasoning_text.delta') }),
    ]),
    v.intersect([
      ResponsesReasoningTextDoneEventSchema,
      v.object({ type: v.literal('response.reasoning_text.done') }),
    ]),
    v.intersect([
      ResponsesFunctionCallArgumentsDeltaEventSchema,
      v.object({ type: v.literal('response.function_call_arguments.delta') }),
    ]),
    v.intersect([
      ResponsesFunctionCallArgumentsDoneEventSchema,
      v.object({ type: v.literal('response.function_call_arguments.done') }),
    ]),
  ]),
})

export type ResponsesStreamFrameSchema = v.InferOutput<typeof ResponsesStreamFrameSchema>

export const ClientSecretSchema = v.object({
  value: v.string(),
  expires_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ClientSecretSchema = v.InferOutput<typeof ClientSecretSchema>

export const ClientSessionPurposeSchema = v.pipe(
  v.literal('realtime'),
  v.description('Supported purposes for client sessions.'),
)

export type ClientSessionPurposeSchema = v.InferOutput<typeof ClientSessionPurposeSchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.description('Direction to sort a service-account listing by creation time.'),
)

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchema>

export const APIKeyAuthSchema = v.strictObject({
  type: v.optional(v.literal('api-key'), 'api-key'),
  value: v.string(),
})

export type APIKeyAuthSchema = v.InferOutput<typeof APIKeyAuthSchema>

export const FunctionSchema = v.strictObject({
  name: v.string(),
  description: v.optional(v.string(), ''),
  strict: v.optional(v.boolean(), false),
  parameters: v.any(),
})

export type FunctionSchema = v.InferOutput<typeof FunctionSchema>

export const FunctionToolSchema = v.strictObject({
  type: v.optional(v.literal('function'), 'function'),
  function: FunctionSchema,
})

export type FunctionToolSchema = v.InferOutput<typeof FunctionToolSchema>

export const ToolConfigurationSchema = v.partial(
  v.strictObject({
    exclude: v.union([v.array(v.string()), v.null()]),
    include: v.union([v.array(v.string()), v.null()]),
    requires_confirmation: v.union([v.array(v.string()), v.null()]),
  }),
)

export type ToolConfigurationSchema = v.InferOutput<typeof ToolConfigurationSchema>

export const WebSearchToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('web_search'), 'web_search'),
})

export type WebSearchToolSchema = v.InferOutput<typeof WebSearchToolSchema>

export const WebSearchPremiumToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('web_search_premium'), 'web_search_premium'),
})

export type WebSearchPremiumToolSchema = v.InferOutput<typeof WebSearchPremiumToolSchema>

export const CodeInterpreterToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('code_interpreter'), 'code_interpreter'),
})

export type CodeInterpreterToolSchema = v.InferOutput<typeof CodeInterpreterToolSchema>

export const ImageGenerationToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('image_generation'), 'image_generation'),
})

export type ImageGenerationToolSchema = v.InferOutput<typeof ImageGenerationToolSchema>

export const DocumentLibraryToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('document_library'), 'document_library'),
  library_ids: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description('Ids of the library in which to search.'),
  ),
})

export type DocumentLibraryToolSchema = v.InferOutput<typeof DocumentLibraryToolSchema>

export const OAuth2TokenAuthSchema = v.strictObject({
  type: v.optional(v.literal('oauth2-token'), 'oauth2-token'),
  value: v.string(),
})

export type OAuth2TokenAuthSchema = v.InferOutput<typeof OAuth2TokenAuthSchema>

export const CustomConnectorSchema = v.strictObject({
  type: v.optional(v.literal('connector'), 'connector'),
  connector_id: v.string(),
  authorization: v.optional(
    v.pipe(
      v.union([
        v.union([
          v.intersect([OAuth2TokenAuthSchema, v.object({ type: v.literal('oauth2-token') })]),
          v.intersect([APIKeyAuthSchema, v.object({ type: v.literal('api-key') })]),
        ]),
        v.null(),
      ]),
      v.description(
        'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
})

export type CustomConnectorSchema = v.InferOutput<typeof CustomConnectorSchema>

export const CompletionArgsStopSchema = v.union([v.string(), v.array(v.string()), v.null()])

export type CompletionArgsStopSchema = v.InferOutput<typeof CompletionArgsStopSchema>

export const PredictionSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('content'), 'content'),
    content: v.optional(v.string(), ''),
  }),
  v.description(
    'Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content.',
  ),
)

export type PredictionSchema = v.InferOutput<typeof PredictionSchema>

export const ResponseFormatsSchema = v.picklist(['text', 'json_object', 'json_schema'])

export type ResponseFormatsSchema = v.InferOutput<typeof ResponseFormatsSchema>

export const JsonSchemaSchema = v.strictObject({
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  schema: v.any(),
  strict: v.optional(v.boolean(), false),
})

export type JsonSchemaSchema = v.InferOutput<typeof JsonSchemaSchema>

export const ResponseFormatSchema = v.pipe(
  v.strictObject({
    type: v.optional(ResponseFormatsSchema, 'text'),
    json_schema: v.optional(v.union([JsonSchemaSchema, v.null()])),
  }),
  v.description(
    'Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt.',
  ),
  v.metadata({
    examples: [
      { type: 'text' },
      { type: 'json_object' },
      {
        type: 'json_schema',
        json_schema: {
          schema: {
            properties: {
              name: { title: 'Name', type: 'string' },
              authors: { items: { type: 'string' }, title: 'Authors', type: 'array' },
            },
            required: ['name', 'authors'],
            title: 'Book',
            type: 'object',
            additionalProperties: false,
          },
          name: 'book',
          strict: true,
        },
      },
    ],
  }),
)

export type ResponseFormatSchema = v.InferOutput<typeof ResponseFormatSchema>

export const ToolChoiceEnumSchema = v.picklist(['auto', 'none', 'any', 'required'])

export type ToolChoiceEnumSchema = v.InferOutput<typeof ToolChoiceEnumSchema>

export const ReasoningEffortSchema = v.picklist([
  'none',
  'minimal',
  'low',
  'medium',
  'high',
  'xhigh',
  'max',
])

export type ReasoningEffortSchema = v.InferOutput<typeof ReasoningEffortSchema>

export const CompletionArgsSchema = v.pipe(
  v.strictObject({
    stop: v.optional(CompletionArgsStopSchema),
    presence_penalty: v.optional(
      v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
    ),
    frequency_penalty: v.optional(
      v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
    ),
    temperature: v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()])),
    top_p: v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()])),
    max_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    random_seed: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    prediction: v.optional(v.union([PredictionSchema, v.null()])),
    response_format: v.optional(v.union([ResponseFormatSchema, v.null()])),
    tool_choice: v.optional(ToolChoiceEnumSchema, 'auto'),
    reasoning_effort: v.optional(v.union([ReasoningEffortSchema, v.null()])),
  }),
  v.description('White-listed arguments from the completion API'),
)

export type CompletionArgsSchema = v.InferOutput<typeof CompletionArgsSchema>

export const ModerationLLMV1CategoryThresholdsSchema = v.partial(
  v.object({
    sexual: v.union([v.number(), v.null()]),
    hate_and_discrimination: v.union([v.number(), v.null()]),
    violence_and_threats: v.union([v.number(), v.null()]),
    dangerous_and_criminal_content: v.union([v.number(), v.null()]),
    selfharm: v.union([v.number(), v.null()]),
    health: v.union([v.number(), v.null()]),
    financial: v.union([v.number(), v.null()]),
    law: v.union([v.number(), v.null()]),
    pii: v.union([v.number(), v.null()]),
  }),
)

export type ModerationLLMV1CategoryThresholdsSchema = v.InferOutput<
  typeof ModerationLLMV1CategoryThresholdsSchema
>

export const ModerationLLMActionSchema = v.picklist(['none', 'block'])

export type ModerationLLMActionSchema = v.InferOutput<typeof ModerationLLMActionSchema>

export const ModerationLLMV1ConfigSchema = v.object({
  model_name: v.pipe(
    v.optional(v.string(), 'mistral-moderation-2411'),
    v.description('Override model name. Should be omitted in general.'),
  ),
  custom_category_thresholds: v.optional(
    v.union([ModerationLLMV1CategoryThresholdsSchema, v.null()]),
  ),
  ignore_other_categories: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
    ),
  ),
  action: v.pipe(
    v.optional(ModerationLLMActionSchema, 'none'),
    v.description('Action to take if any score is above the threshold for any category.'),
  ),
})

export type ModerationLLMV1ConfigSchema = v.InferOutput<typeof ModerationLLMV1ConfigSchema>

export const ModerationLLMV2CategoryThresholdsSchema = v.partial(
  v.object({
    sexual: v.union([v.number(), v.null()]),
    hate_and_discrimination: v.union([v.number(), v.null()]),
    violence_and_threats: v.union([v.number(), v.null()]),
    dangerous: v.union([v.number(), v.null()]),
    criminal: v.union([v.number(), v.null()]),
    selfharm: v.union([v.number(), v.null()]),
    health: v.union([v.number(), v.null()]),
    financial: v.union([v.number(), v.null()]),
    law: v.union([v.number(), v.null()]),
    pii: v.union([v.number(), v.null()]),
    jailbreaking: v.union([v.number(), v.null()]),
  }),
)

export type ModerationLLMV2CategoryThresholdsSchema = v.InferOutput<
  typeof ModerationLLMV2CategoryThresholdsSchema
>

export const ModerationLLMV2ConfigSchema = v.object({
  model_name: v.pipe(
    v.optional(v.string(), 'mistral-moderation-2603'),
    v.description('Override model name. Should be omitted in general.'),
  ),
  custom_category_thresholds: v.optional(
    v.union([ModerationLLMV2CategoryThresholdsSchema, v.null()]),
  ),
  ignore_other_categories: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, only evaluate categories in custom_category_thresholds; others are ignored.',
    ),
  ),
  action: v.pipe(
    v.optional(ModerationLLMActionSchema, 'none'),
    v.description('Action to take if any score is above the threshold for any category.'),
  ),
})

export type ModerationLLMV2ConfigSchema = v.InferOutput<typeof ModerationLLMV2ConfigSchema>

export const GuardrailConfigSchema = v.object({
  block_on_error: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true, return HTTP 403 and block request in the event of a server-side error'),
  ),
  moderation_llm_v1: v.optional(v.union([ModerationLLMV1ConfigSchema, v.null()])),
  moderation_llm_v2: v.optional(v.union([ModerationLLMV2ConfigSchema, v.null()])),
})

export type GuardrailConfigSchema = v.InferOutput<typeof GuardrailConfigSchema>

export const AgentSchema = v.strictObject({
  instructions: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Instruction prompt the model will follow during the conversation.'),
    ),
  ),
  tools: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
          v.intersect([
            WebSearchPremiumToolSchema,
            v.object({ type: v.literal('web_search_premium') }),
          ]),
          v.intersect([
            CodeInterpreterToolSchema,
            v.object({ type: v.literal('code_interpreter') }),
          ]),
          v.intersect([
            ImageGenerationToolSchema,
            v.object({ type: v.literal('image_generation') }),
          ]),
          v.intersect([
            DocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
        ]),
      ),
      v.description('List of tools which are available to the model during the conversation.'),
    ),
  ),
  completion_args: v.optional(
    v.pipe(
      CompletionArgsSchema,
      v.description(
        'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
      ),
    ),
  ),
  guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
  model: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  handoffs: v.optional(v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()])),
  metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
  object: v.optional(v.literal('agent'), 'agent'),
  id: v.string(),
  version: v.pipe(v.number(), v.integer()),
  versions: v.array(v.pipe(v.number(), v.integer())),
  owner_id: v.optional(v.union([v.string(), v.null()])),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deployment_chat: v.boolean(),
  source: v.string(),
  version_message: v.optional(v.union([v.string(), v.null()])),
})

export type AgentSchema = v.InferOutput<typeof AgentSchema>

export const AgentAliasResponseSchema = v.strictObject({
  alias: v.string(),
  version: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type AgentAliasResponseSchema = v.InferOutput<typeof AgentAliasResponseSchema>

export const AgentConversationSchema = v.strictObject({
  name: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Name given to the conversation.')),
  ),
  description: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Description of the what the conversation is about.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.union([MetadataDictSchema, v.null()]),
      v.description('Custom metadata for the conversation.'),
    ),
  ),
  object: v.optional(v.literal('conversation'), 'conversation'),
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  agent_id: v.string(),
  agent_version: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer()), v.null()])),
})

export type AgentConversationSchema = v.InferOutput<typeof AgentConversationSchema>

export const AgentHandoffEntrySchema = v.strictObject({
  object: v.optional(v.literal('entry'), 'entry'),
  type: v.optional(v.literal('agent.handoff'), 'agent.handoff'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  id: v.optional(v.string()),
  previous_agent_id: v.string(),
  previous_agent_name: v.string(),
  next_agent_id: v.string(),
  next_agent_name: v.string(),
})

export type AgentHandoffEntrySchema = v.InferOutput<typeof AgentHandoffEntrySchema>

export const AgentListPageSchema = v.strictObject({
  object: v.optional(v.literal('list'), 'list'),
  data: v.array(AgentSchema),
  next_page_token: v.optional(v.union([v.string(), v.null()])),
})

export type AgentListPageSchema = v.InferOutput<typeof AgentListPageSchema>

export const BuiltInConnectorsSchema = v.picklist([
  'web_search',
  'web_search_premium',
  'code_interpreter',
  'image_generation',
  'document_library',
  'mistral_mcp',
])

export type BuiltInConnectorsSchema = v.InferOutput<typeof BuiltInConnectorsSchema>

export const TextChunkSchema = v.strictObject({
  type: v.optional(v.literal('text'), 'text'),
  text: v.string(),
})

export type TextChunkSchema = v.InferOutput<typeof TextChunkSchema>

export const ImageDetailSchema = v.picklist(['low', 'auto', 'high'])

export type ImageDetailSchema = v.InferOutput<typeof ImageDetailSchema>

export const ImageURLSchema = v.strictObject({
  url: v.string(),
  detail: v.optional(v.union([ImageDetailSchema, v.null()])),
})

export type ImageURLSchema = v.InferOutput<typeof ImageURLSchema>

export const ImageURLChunkSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('image_url'), 'image_url'),
    image_url: v.union([ImageURLSchema, v.string()]),
  }),
  v.description('{"type":"image_url","image_url":"data:image/png;base64,iVBORw0"}'),
)

export type ImageURLChunkSchema = v.InferOutput<typeof ImageURLChunkSchema>

export const ToolFileChunkSchema = v.strictObject({
  type: v.optional(v.literal('tool_file'), 'tool_file'),
  tool: v.union([BuiltInConnectorsSchema, v.string()]),
  file_id: v.string(),
  file_name: v.optional(v.union([v.string(), v.null()])),
  file_type: v.optional(v.union([v.string(), v.null()])),
})

export type ToolFileChunkSchema = v.InferOutput<typeof ToolFileChunkSchema>

export const DocumentURLChunkSchema = v.strictObject({
  type: v.optional(v.literal('document_url'), 'document_url'),
  document_url: v.string(),
  document_name: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The filename of the document')),
  ),
})

export type DocumentURLChunkSchema = v.InferOutput<typeof DocumentURLChunkSchema>

export const ToolReferenceChunkSchema = v.strictObject({
  type: v.optional(v.literal('tool_reference'), 'tool_reference'),
  tool: v.union([BuiltInConnectorsSchema, v.string()]),
  title: v.string(),
  url: v.optional(v.union([v.string(), v.null()])),
  favicon: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
})

export type ToolReferenceChunkSchema = v.InferOutput<typeof ToolReferenceChunkSchema>

export const ReferenceChunkSchema = v.strictObject({
  type: v.optional(v.literal('reference'), 'reference'),
  reference_ids: v.array(v.union([v.pipe(v.number(), v.integer()), v.string()])),
})

export type ReferenceChunkSchema = v.InferOutput<typeof ReferenceChunkSchema>

export const ThinkChunkSchema = v.strictObject({
  type: v.optional(v.literal('thinking'), 'thinking'),
  thinking: v.array(v.union([TextChunkSchema, ToolReferenceChunkSchema, ReferenceChunkSchema])),
  signature: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Signature to replay some reasoning blocks across turns.'),
    ),
  ),
  closed: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether the thinking chunk is closed or not. Currently only used for prefixing.',
    ),
  ),
})

export type ThinkChunkSchema = v.InferOutput<typeof ThinkChunkSchema>

export const MessageInputContentChunksSchema = v.array(
  v.union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
  ]),
)

export type MessageInputContentChunksSchema = v.InferOutput<typeof MessageInputContentChunksSchema>

export const MessageInputEntrySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('entry'), 'entry'),
    type: v.optional(v.literal('message.input'), 'message.input'),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    id: v.optional(v.string()),
    role: v.picklist(['assistant', 'user']),
    content: v.union([v.string(), MessageInputContentChunksSchema]),
    prefix: v.optional(v.boolean(), false),
  }),
  v.description('Representation of an input message inside the conversation.'),
)

export type MessageInputEntrySchema = v.InferOutput<typeof MessageInputEntrySchema>

export const MessageOutputContentChunksSchema = v.array(
  v.union([
    TextChunkSchema,
    ImageURLChunkSchema,
    ToolFileChunkSchema,
    DocumentURLChunkSchema,
    ThinkChunkSchema,
    ToolReferenceChunkSchema,
  ]),
)

export type MessageOutputContentChunksSchema = v.InferOutput<
  typeof MessageOutputContentChunksSchema
>

export const MessageOutputEntrySchema = v.strictObject({
  object: v.optional(v.literal('entry'), 'entry'),
  type: v.optional(v.literal('message.output'), 'message.output'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  agent_id: v.optional(v.union([v.string(), v.null()])),
  model: v.optional(v.union([v.string(), v.null()])),
  id: v.optional(v.string()),
  role: v.optional(v.literal('assistant'), 'assistant'),
  content: v.union([v.string(), MessageOutputContentChunksSchema]),
})

export type MessageOutputEntrySchema = v.InferOutput<typeof MessageOutputEntrySchema>

export const FunctionResultEntrySchema = v.strictObject({
  object: v.optional(v.literal('entry'), 'entry'),
  type: v.optional(v.literal('function.result'), 'function.result'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  id: v.optional(v.string()),
  tool_call_id: v.string(),
  result: v.string(),
})

export type FunctionResultEntrySchema = v.InferOutput<typeof FunctionResultEntrySchema>

export const FunctionCallEntryArgumentsSchema = v.union([v.any(), v.string()])

export type FunctionCallEntryArgumentsSchema = v.InferOutput<
  typeof FunctionCallEntryArgumentsSchema
>

export const FunctionCallEntrySchema = v.strictObject({
  object: v.optional(v.literal('entry'), 'entry'),
  type: v.optional(v.literal('function.call'), 'function.call'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  agent_id: v.optional(v.union([v.string(), v.null()])),
  model: v.optional(v.union([v.string(), v.null()])),
  id: v.optional(v.string()),
  tool_call_id: v.string(),
  name: v.string(),
  arguments: FunctionCallEntryArgumentsSchema,
  confirmation_status: v.optional(
    v.union([v.picklist(['pending', 'allowed', 'denied']), v.null()]),
  ),
})

export type FunctionCallEntrySchema = v.InferOutput<typeof FunctionCallEntrySchema>

export const ToolExecutionInfoSchema = v.any()

export type ToolExecutionInfoSchema = v.InferOutput<typeof ToolExecutionInfoSchema>

export const ToolExecutionEntrySchema = v.strictObject({
  object: v.optional(v.literal('entry'), 'entry'),
  type: v.optional(v.literal('tool.execution'), 'tool.execution'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  agent_id: v.optional(v.union([v.string(), v.null()])),
  model: v.optional(v.union([v.string(), v.null()])),
  id: v.optional(v.string()),
  name: v.union([BuiltInConnectorsSchema, v.string()]),
  arguments: v.string(),
  info: v.optional(ToolExecutionInfoSchema),
})

export type ToolExecutionEntrySchema = v.InferOutput<typeof ToolExecutionEntrySchema>

export const InputEntriesSchema = v.array(
  v.union([
    MessageInputEntrySchema,
    MessageOutputEntrySchema,
    FunctionResultEntrySchema,
    FunctionCallEntrySchema,
    ToolExecutionEntrySchema,
    AgentHandoffEntrySchema,
  ]),
)

export type InputEntriesSchema = v.InferOutput<typeof InputEntriesSchema>

export const ConversationInputsSchema = v.union([v.string(), InputEntriesSchema])

export type ConversationInputsSchema = v.InferOutput<typeof ConversationInputsSchema>

export const ToolCallConfirmationSchema = v.strictObject({
  tool_call_id: v.string(),
  confirmation: v.picklist(['allow', 'deny']),
})

export type ToolCallConfirmationSchema = v.InferOutput<typeof ToolCallConfirmationSchema>

export const AppendConversationRequestSchema = v.strictObject({
  inputs: v.optional(ConversationInputsSchema),
  stream: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    ),
  ),
  store: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to store the results into our servers or not.'),
  ),
  handoff_execution: v.optional(v.picklist(['client', 'server']), 'server'),
  completion_args: v.optional(
    v.pipe(
      CompletionArgsSchema,
      v.description(
        'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
      ),
    ),
  ),
  tool_confirmations: v.optional(v.union([v.array(ToolCallConfirmationSchema), v.null()])),
})

export type AppendConversationRequestSchema = v.InferOutput<typeof AppendConversationRequestSchema>

export const ConversationAppendRequestSchema = v.intersect([
  AppendConversationRequestSchema,
  v.object({ stream: v.optional(v.literal(false), false) }),
])

export type ConversationAppendRequestSchema = v.InferOutput<typeof ConversationAppendRequestSchema>

export const ConversationHistorySchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('conversation.history'), 'conversation.history'),
    conversation_id: v.string(),
    entries: v.array(
      v.union([
        MessageInputEntrySchema,
        MessageOutputEntrySchema,
        FunctionResultEntrySchema,
        FunctionCallEntrySchema,
        ToolExecutionEntrySchema,
        AgentHandoffEntrySchema,
      ]),
    ),
  }),
  v.description('Retrieve all entries in a conversation.'),
)

export type ConversationHistorySchema = v.InferOutput<typeof ConversationHistorySchema>

export const MessageEntriesSchema = v.array(
  v.union([MessageInputEntrySchema, MessageOutputEntrySchema]),
)

export type MessageEntriesSchema = v.InferOutput<typeof MessageEntriesSchema>

export const ConversationMessagesSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('conversation.messages'), 'conversation.messages'),
    conversation_id: v.string(),
    messages: MessageEntriesSchema,
  }),
  v.description('Similar to the conversation history but only keep the messages'),
)

export type ConversationMessagesSchema = v.InferOutput<typeof ConversationMessagesSchema>

export const RestartConversationRequestSchema = v.pipe(
  v.strictObject({
    inputs: v.optional(ConversationInputsSchema),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
      ),
    ),
    store: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to store the results into our servers or not.'),
    ),
    handoff_execution: v.optional(v.picklist(['client', 'server']), 'server'),
    completion_args: v.optional(
      v.pipe(
        CompletionArgsSchema,
        v.description(
          'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        ),
      ),
    ),
    guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
    metadata: v.optional(
      v.pipe(
        v.union([MetadataDictSchema, v.null()]),
        v.description('Custom metadata for the conversation.'),
      ),
    ),
    from_entry_id: v.string(),
    agent_version: v.optional(
      v.pipe(
        v.union([v.string(), v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Specific version of the agent to use when restarting. If not provided, uses the current version.',
        ),
      ),
    ),
  }),
  v.description('Request to restart a new conversation from a given entry in the conversation.'),
)

export type RestartConversationRequestSchema = v.InferOutput<
  typeof RestartConversationRequestSchema
>

export const ConversationRestartRequestSchema = v.intersect([
  RestartConversationRequestSchema,
  v.object({ stream: v.optional(v.literal(false), false) }),
])

export type ConversationRestartRequestSchema = v.InferOutput<
  typeof ConversationRestartRequestSchema
>

export const ModelConversationSchema = v.strictObject({
  instructions: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Instruction prompt the model will follow during the conversation.'),
    ),
  ),
  tools: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
          v.intersect([
            WebSearchPremiumToolSchema,
            v.object({ type: v.literal('web_search_premium') }),
          ]),
          v.intersect([
            CodeInterpreterToolSchema,
            v.object({ type: v.literal('code_interpreter') }),
          ]),
          v.intersect([
            ImageGenerationToolSchema,
            v.object({ type: v.literal('image_generation') }),
          ]),
          v.intersect([
            DocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
        ]),
      ),
      v.description('List of tools which are available to the model during the conversation.'),
    ),
  ),
  completion_args: v.optional(
    v.pipe(
      CompletionArgsSchema,
      v.description(
        'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
      ),
    ),
  ),
  guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
  name: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Name given to the conversation.')),
  ),
  description: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Description of the what the conversation is about.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.union([MetadataDictSchema, v.null()]),
      v.description('Custom metadata for the conversation.'),
    ),
  ),
  object: v.optional(v.literal('conversation'), 'conversation'),
  id: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  model: v.string(),
})

export type ModelConversationSchema = v.InferOutput<typeof ModelConversationSchema>

export const RequestSourceSchema = v.picklist(['api', 'playground', 'agent_builder_v1'])

export type RequestSourceSchema = v.InferOutput<typeof RequestSourceSchema>

export const ConversationUsageInfoSchema = v.strictObject({
  prompt_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  completion_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  total_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  connector_tokens: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()]), null),
  connectors: v.optional(
    v.union([v.record(v.string(), v.pipe(v.number(), v.integer())), v.null()]),
    null,
  ),
})

export type ConversationUsageInfoSchema = v.InferOutput<typeof ConversationUsageInfoSchema>

export const ConversationResponseSchema = v.pipe(
  v.strictObject({
    object: v.optional(v.literal('conversation.response'), 'conversation.response'),
    conversation_id: v.string(),
    outputs: v.array(
      v.union([
        MessageOutputEntrySchema,
        ToolExecutionEntrySchema,
        FunctionCallEntrySchema,
        AgentHandoffEntrySchema,
      ]),
    ),
    usage: ConversationUsageInfoSchema,
    guardrails: v.optional(v.union([v.array(v.any()), v.null()]), null),
  }),
  v.description('The response after appending new entries to the conversation.'),
)

export type ConversationResponseSchema = v.InferOutput<typeof ConversationResponseSchema>

export const ConversationRequestBaseSchema = v.object({
  inputs: ConversationInputsSchema,
  stream: v.optional(v.union([v.boolean(), v.null()]), null),
  store: v.optional(v.union([v.boolean(), v.null()]), null),
  handoff_execution: v.optional(v.union([v.picklist(['client', 'server']), v.null()]), null),
  instructions: v.optional(v.union([v.string(), v.null()]), null),
  tools: v.optional(
    v.union([
      v.array(
        v.union([
          v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
          v.intersect([
            WebSearchPremiumToolSchema,
            v.object({ type: v.literal('web_search_premium') }),
          ]),
          v.intersect([
            CodeInterpreterToolSchema,
            v.object({ type: v.literal('code_interpreter') }),
          ]),
          v.intersect([
            ImageGenerationToolSchema,
            v.object({ type: v.literal('image_generation') }),
          ]),
          v.intersect([
            DocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
        ]),
      ),
      v.null(),
    ]),
    null,
  ),
  completion_args: v.optional(v.union([CompletionArgsSchema, v.null()]), null),
  guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()]), null),
  name: v.optional(v.union([v.string(), v.null()]), null),
  description: v.optional(v.union([v.string(), v.null()]), null),
  metadata: v.optional(v.union([MetadataDictSchema, v.null()]), null),
  agent_id: v.optional(v.union([v.string(), v.null()]), null),
  agent_version: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer()), v.null()]), null),
  model: v.optional(v.union([v.string(), v.null()]), null),
})

export type ConversationRequestBaseSchema = v.InferOutput<typeof ConversationRequestBaseSchema>

export const ConversationRequestSchema = v.intersect([
  ConversationRequestBaseSchema,
  v.object({ stream: v.optional(v.literal(false), false) }),
])

export type ConversationRequestSchema = v.InferOutput<typeof ConversationRequestSchema>

export const AgentHandoffDoneEventSchema = v.strictObject({
  type: v.optional(v.literal('agent.handoff.done'), 'agent.handoff.done'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  next_agent_id: v.string(),
  next_agent_name: v.string(),
})

export type AgentHandoffDoneEventSchema = v.InferOutput<typeof AgentHandoffDoneEventSchema>

export const AgentHandoffStartedEventSchema = v.strictObject({
  type: v.optional(v.literal('agent.handoff.started'), 'agent.handoff.started'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  previous_agent_id: v.string(),
  previous_agent_name: v.string(),
})

export type AgentHandoffStartedEventSchema = v.InferOutput<typeof AgentHandoffStartedEventSchema>

export const FunctionCallEventSchema = v.strictObject({
  type: v.optional(v.literal('function.call.delta'), 'function.call.delta'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  model: v.optional(v.union([v.string(), v.null()]), null),
  agent_id: v.optional(v.union([v.string(), v.null()]), null),
  name: v.string(),
  tool_call_id: v.string(),
  arguments: v.string(),
  confirmation_status: v.optional(
    v.union([v.picklist(['pending', 'allowed', 'denied']), v.null()]),
    null,
  ),
})

export type FunctionCallEventSchema = v.InferOutput<typeof FunctionCallEventSchema>

export const OutputContentChunksSchema = v.union([
  TextChunkSchema,
  ImageURLChunkSchema,
  ToolFileChunkSchema,
  DocumentURLChunkSchema,
  ThinkChunkSchema,
  ToolReferenceChunkSchema,
])

export type OutputContentChunksSchema = v.InferOutput<typeof OutputContentChunksSchema>

export const MessageOutputEventSchema = v.strictObject({
  type: v.optional(v.literal('message.output.delta'), 'message.output.delta'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  content_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  model: v.optional(v.union([v.string(), v.null()]), null),
  agent_id: v.optional(v.union([v.string(), v.null()]), null),
  role: v.optional(v.literal('assistant'), 'assistant'),
  content: v.union([v.string(), OutputContentChunksSchema]),
})

export type MessageOutputEventSchema = v.InferOutput<typeof MessageOutputEventSchema>

export const ResponseDoneEventSchema = v.strictObject({
  type: v.optional(v.literal('conversation.response.done'), 'conversation.response.done'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  usage: ConversationUsageInfoSchema,
})

export type ResponseDoneEventSchema = v.InferOutput<typeof ResponseDoneEventSchema>

export const ResponseErrorEventSchema = v.strictObject({
  type: v.optional(v.literal('conversation.response.error'), 'conversation.response.error'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  message: v.string(),
  code: v.pipe(v.number(), v.integer()),
})

export type ResponseErrorEventSchema = v.InferOutput<typeof ResponseErrorEventSchema>

export const ResponseStartedEventSchema = v.strictObject({
  type: v.optional(v.literal('conversation.response.started'), 'conversation.response.started'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  conversation_id: v.string(),
})

export type ResponseStartedEventSchema = v.InferOutput<typeof ResponseStartedEventSchema>

export const SSETypesSchema = v.pipe(
  v.picklist([
    'conversation.response.started',
    'conversation.response.done',
    'conversation.response.error',
    'message.output.delta',
    'tool.execution.started',
    'tool.execution.delta',
    'tool.execution.done',
    'agent.handoff.started',
    'agent.handoff.done',
    'function.call.delta',
  ]),
  v.description('Server side events sent when streaming a conversation response.'),
)

export type SSETypesSchema = v.InferOutput<typeof SSETypesSchema>

export const ToolExecutionDeltaEventSchema = v.strictObject({
  type: v.optional(v.literal('tool.execution.delta'), 'tool.execution.delta'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  name: v.union([BuiltInConnectorsSchema, v.string()]),
  arguments: v.string(),
})

export type ToolExecutionDeltaEventSchema = v.InferOutput<typeof ToolExecutionDeltaEventSchema>

export const ToolExecutionDoneEventSchema = v.strictObject({
  type: v.optional(v.literal('tool.execution.done'), 'tool.execution.done'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  name: v.union([BuiltInConnectorsSchema, v.string()]),
  info: v.optional(ToolExecutionInfoSchema),
})

export type ToolExecutionDoneEventSchema = v.InferOutput<typeof ToolExecutionDoneEventSchema>

export const ToolExecutionStartedEventSchema = v.strictObject({
  type: v.optional(v.literal('tool.execution.started'), 'tool.execution.started'),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  output_index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.string(),
  model: v.optional(v.union([v.string(), v.null()]), null),
  agent_id: v.optional(v.union([v.string(), v.null()]), null),
  name: v.union([BuiltInConnectorsSchema, v.string()]),
  arguments: v.string(),
})

export type ToolExecutionStartedEventSchema = v.InferOutput<typeof ToolExecutionStartedEventSchema>

export const ConversationEventsSchema = v.object({
  event: SSETypesSchema,
  data: v.union([
    v.intersect([
      ResponseStartedEventSchema,
      v.object({ type: v.literal('conversation.response.started') }),
    ]),
    v.intersect([
      ResponseDoneEventSchema,
      v.object({ type: v.literal('conversation.response.done') }),
    ]),
    v.intersect([
      ResponseErrorEventSchema,
      v.object({ type: v.literal('conversation.response.error') }),
    ]),
    v.intersect([
      ToolExecutionStartedEventSchema,
      v.object({ type: v.literal('tool.execution.started') }),
    ]),
    v.intersect([
      ToolExecutionDeltaEventSchema,
      v.object({ type: v.literal('tool.execution.delta') }),
    ]),
    v.intersect([
      ToolExecutionDoneEventSchema,
      v.object({ type: v.literal('tool.execution.done') }),
    ]),
    v.intersect([MessageOutputEventSchema, v.object({ type: v.literal('message.output.delta') })]),
    v.intersect([FunctionCallEventSchema, v.object({ type: v.literal('function.call.delta') })]),
    v.intersect([
      AgentHandoffStartedEventSchema,
      v.object({ type: v.literal('agent.handoff.started') }),
    ]),
    v.intersect([AgentHandoffDoneEventSchema, v.object({ type: v.literal('agent.handoff.done') })]),
  ]),
})

export type ConversationEventsSchema = v.InferOutput<typeof ConversationEventsSchema>

export const ConversationStreamRequestSchema = v.intersect([
  ConversationRequestBaseSchema,
  v.object({ stream: v.optional(v.literal(true), true) }),
])

export type ConversationStreamRequestSchema = v.InferOutput<typeof ConversationStreamRequestSchema>

export const ConversationAppendStreamRequestSchema = v.intersect([
  AppendConversationRequestSchema,
  v.object({ stream: v.optional(v.literal(true), true) }),
])

export type ConversationAppendStreamRequestSchema = v.InferOutput<
  typeof ConversationAppendStreamRequestSchema
>

export const ConversationRestartStreamRequestSchema = v.intersect([
  RestartConversationRequestSchema,
  v.object({ stream: v.optional(v.literal(true), true) }),
])

export type ConversationRestartStreamRequestSchema = v.InferOutput<
  typeof ConversationRestartStreamRequestSchema
>

export const FilePurposeSchema = v.picklist(['fine-tune', 'batch', 'ocr', 'agentic_safety'])

export type FilePurposeSchema = v.InferOutput<typeof FilePurposeSchema>

export const FileVisibilitySchema = v.picklist(['workspace', 'user'])

export type FileVisibilitySchema = v.InferOutput<typeof FileVisibilitySchema>

export const SampleTypeSchema = v.picklist([
  'pretrain',
  'instruct',
  'batch_request',
  'batch_result',
  'batch_error',
])

export type SampleTypeSchema = v.InferOutput<typeof SampleTypeSchema>

export const SourceSchema = v.picklist(['upload', 'repository', 'mistral'])

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const FileSchemaSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the file.'),
    v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
  ),
  object: v.pipe(
    v.string(),
    v.description('The object type, which is always "file".'),
    v.metadata({ examples: ['file'] }),
  ),
  bytes: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The size of the file, in bytes.'),
    v.metadata({ examples: [13000] }),
  ),
  created_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The UNIX timestamp (in seconds) of the event.'),
    v.metadata({ examples: [1716963433] }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('The name of the uploaded file.'),
    v.metadata({ examples: ['files_upload.jsonl'] }),
  ),
  purpose: v.pipe(
    FilePurposeSchema,
    v.description(
      'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
    ),
    v.metadata({ examples: ['fine-tune', 'ocr', 'batch', 'audio'] }),
  ),
  sample_type: SampleTypeSchema,
  num_lines: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  mimetype: v.optional(v.union([v.string(), v.null()])),
  source: SourceSchema,
  signature: v.optional(v.union([v.string(), v.null()])),
  expires_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  visibility: v.optional(v.union([FileVisibilitySchema, v.null()])),
})

export type FileSchemaSchema = v.InferOutput<typeof FileSchemaSchema>

export const FTClassifierLossFunctionSchema = v.picklist(['single_class', 'multi_class'])

export type FTClassifierLossFunctionSchema = v.InferOutput<typeof FTClassifierLossFunctionSchema>

export const BatchJobStatusSchema = v.picklist([
  'QUEUED',
  'RUNNING',
  'SUCCESS',
  'FAILED',
  'TIMEOUT_EXCEEDED',
  'CANCELLATION_REQUESTED',
  'CANCELLED',
])

export type BatchJobStatusSchema = v.InferOutput<typeof BatchJobStatusSchema>

export const BatchErrorSchema = v.object({
  message: v.string(),
  count: v.optional(v.pipe(v.number(), v.integer()), 1),
})

export type BatchErrorSchema = v.InferOutput<typeof BatchErrorSchema>

export const ApiEndpointSchema = v.picklist([
  '/v1/chat/completions',
  '/v1/embeddings',
  '/v1/fim/completions',
  '/v1/moderations',
  '/v1/chat/moderations',
  '/v1/ocr',
  '/v1/classifications',
  '/v1/chat/classifications',
  '/v1/conversations',
  '/v1/audio/transcriptions',
])

export type ApiEndpointSchema = v.InferOutput<typeof ApiEndpointSchema>

export const BatchRequestSchema = v.object({
  custom_id: v.optional(v.union([v.string(), v.null()])),
  body: v.any(),
})

export type BatchRequestSchema = v.InferOutput<typeof BatchRequestSchema>

export const FileChunkSchema = v.strictObject({
  type: v.optional(v.literal('file'), 'file'),
  file_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type FileChunkSchema = v.InferOutput<typeof FileChunkSchema>

export const AudioChunkSchema = v.strictObject({
  type: v.optional(v.literal('input_audio'), 'input_audio'),
  input_audio: v.union([v.string(), v.string()]),
})

export type AudioChunkSchema = v.InferOutput<typeof AudioChunkSchema>

export const ResourceChunkSchema = v.strictObject({
  type: v.optional(v.literal('resource'), 'resource'),
  uri: v.string(),
  content: v.union([
    v.intersect([TextChunkSchema, v.object({ type: v.literal('text') })]),
    v.intersect([ImageURLChunkSchema, v.object({ type: v.literal('image_url') })]),
  ]),
})

export type ResourceChunkSchema = v.InferOutput<typeof ResourceChunkSchema>

export const ResourceLinkChunkSchema = v.strictObject({
  type: v.optional(v.literal('resource_link'), 'resource_link'),
  uri: v.string(),
  metadata: v.optional(
    v.union([
      v.record(
        v.string(),
        v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()]),
      ),
      v.null(),
    ]),
  ),
})

export type ResourceLinkChunkSchema = v.InferOutput<typeof ResourceLinkChunkSchema>

export const ContentChunkSchema = v.union([
  v.intersect([TextChunkSchema, v.object({ type: v.literal('text') })]),
  v.intersect([ImageURLChunkSchema, v.object({ type: v.literal('image_url') })]),
  v.intersect([DocumentURLChunkSchema, v.object({ type: v.literal('document_url') })]),
  v.intersect([ReferenceChunkSchema, v.object({ type: v.literal('reference') })]),
  v.intersect([FileChunkSchema, v.object({ type: v.literal('file') })]),
  v.intersect([ThinkChunkSchema, v.object({ type: v.literal('thinking') })]),
  v.intersect([AudioChunkSchema, v.object({ type: v.literal('input_audio') })]),
  v.intersect([ResourceChunkSchema, v.object({ type: v.literal('resource') })]),
  v.intersect([ResourceLinkChunkSchema, v.object({ type: v.literal('resource_link') })]),
])

export type ContentChunkSchema = v.InferOutput<typeof ContentChunkSchema>

export const ToolTypesSchema = v.literal('function')

export type ToolTypesSchema = v.InferOutput<typeof ToolTypesSchema>

export const FunctionCallSchema = v.strictObject({
  name: v.string(),
  arguments: v.union([v.any(), v.string()]),
})

export type FunctionCallSchema = v.InferOutput<typeof FunctionCallSchema>

export const ToolCallSchema = v.strictObject({
  type: v.optional(ToolTypesSchema, 'function'),
  function: FunctionCallSchema,
  index: v.optional(v.pipe(v.number(), v.integer()), 0),
  id: v.optional(v.string()),
})

export type ToolCallSchema = v.InferOutput<typeof ToolCallSchema>

export const AssistantMessageSchema = v.strictObject({
  role: v.optional(v.literal('assistant'), 'assistant'),
  content: v.optional(v.union([v.string(), v.null(), v.array(ContentChunkSchema)])),
  tool_calls: v.optional(v.union([v.array(ToolCallSchema), v.null()])),
  prefix: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message.',
    ),
  ),
})

export type AssistantMessageSchema = v.InferOutput<typeof AssistantMessageSchema>

export const SystemMessageContentChunksSchema = v.union([
  v.intersect([TextChunkSchema, v.object({ type: v.literal('text') })]),
  v.intersect([ThinkChunkSchema, v.object({ type: v.literal('thinking') })]),
])

export type SystemMessageContentChunksSchema = v.InferOutput<
  typeof SystemMessageContentChunksSchema
>

export const SystemMessageSchema = v.strictObject({
  role: v.optional(v.literal('system'), 'system'),
  content: v.union([v.string(), v.array(SystemMessageContentChunksSchema)]),
})

export type SystemMessageSchema = v.InferOutput<typeof SystemMessageSchema>

export const UserMessageSchema = v.strictObject({
  role: v.optional(v.literal('user'), 'user'),
  content: v.union([v.string(), v.null(), v.array(ContentChunkSchema)]),
})

export type UserMessageSchema = v.InferOutput<typeof UserMessageSchema>

export const ToolMessageSchema = v.strictObject({
  role: v.optional(v.literal('tool'), 'tool'),
  content: v.union([v.string(), v.null(), v.array(ContentChunkSchema)]),
  tool_call_id: v.optional(v.union([v.string(), v.null()])),
  name: v.optional(v.union([v.string(), v.null()])),
})

export type ToolMessageSchema = v.InferOutput<typeof ToolMessageSchema>

export const ToolSchema = v.strictObject({
  type: v.optional(ToolTypesSchema, 'function'),
  function: FunctionSchema,
})

export type ToolSchema = v.InferOutput<typeof ToolSchema>

export const FunctionNameSchema = v.pipe(
  v.strictObject({ name: v.string() }),
  v.description('this restriction of `Function` is used to select a specific function to call'),
)

export type FunctionNameSchema = v.InferOutput<typeof FunctionNameSchema>

export const NamedToolChoiceSchema = v.strictObject({
  type: v.optional(ToolTypesSchema, 'function'),
  function: FunctionNameSchema,
})

export type NamedToolChoiceSchema = v.InferOutput<typeof NamedToolChoiceSchema>

export const MistralPromptModeSchema = v.pipe(
  v.literal('reasoning'),
  v.description(
    'Available options to the prompt_mode argument on the chat completion endpoint.\nValues represent high-level intent. Assignment to actual SPs is handled internally.\nSystem prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc.',
  ),
)

export type MistralPromptModeSchema = v.InferOutput<typeof MistralPromptModeSchema>

export const RequestedServiceTierSchema = v.picklist(['auto', 'priority', 'fast', 'standard_only'])

export type RequestedServiceTierSchema = v.InferOutput<typeof RequestedServiceTierSchema>

export const ChatCompletionRequestSchema = v.strictObject({
  model: v.pipe(
    v.string(),
    v.description(
      'ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions.',
    ),
    v.metadata({ examples: ['mistral-large-latest'] }),
  ),
  temperature: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
      v.description(
        'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
      ),
    ),
  ),
  top_p: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
      v.description(
        'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
      ),
    ),
  ),
  max_tokens: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description(
        "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      ),
    ),
  ),
  stream: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    ),
  ),
  stop: v.optional(
    v.pipe(
      v.union([v.string(), v.array(v.string()), v.null()]),
      v.description(
        'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      ),
    ),
  ),
  random_seed: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        v.null(),
      ]),
      v.description(
        'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      ),
    ),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  messages: v.pipe(
    v.array(
      v.union([
        v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
        v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
        v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
        v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
      ]),
    ),
    v.description(
      'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
    ),
    v.metadata({
      examples: [
        [
          {
            role: 'user',
            content: 'Who is the best French painter? Answer in one short sentence.',
          },
        ],
      ],
    }),
  ),
  response_format: v.optional(ResponseFormatSchema),
  tools: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([ToolSchema, v.object({ type: v.literal('function') })]),
            v.intersect([
              ImageGenerationToolSchema,
              v.object({ type: v.literal('image_generation') }),
            ]),
            v.intersect([
              DocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
          ]),
        ),
        v.null(),
      ]),
      v.description(
        'A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for.',
      ),
    ),
  ),
  tool_choice: v.pipe(
    v.optional(v.union([ToolChoiceEnumSchema, NamedToolChoiceSchema]), 'auto'),
    v.description(
      'Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool.',
    ),
  ),
  presence_penalty: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
      v.description(
        'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
      ),
    ),
  ),
  frequency_penalty: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
      v.description(
        'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
      ),
    ),
  ),
  min_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
  repetition_penalty: v.optional(
    v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), v.null()]),
  ),
  top_k: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(-1)), v.null()])),
  logprobs: v.optional(v.union([v.boolean(), v.null()])),
  top_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  prompt_logprobs: v.optional(v.union([v.boolean(), v.null()])),
  top_prompt_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  n: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
      v.description(
        'Number of completions to return for each request, input tokens are only billed once.',
      ),
    ),
  ),
  prediction: v.optional(
    v.pipe(
      PredictionSchema,
      v.description(
        'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  parallel_tool_calls: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel.',
    ),
  ),
  reasoning_effort: v.optional(v.union([ReasoningEffortSchema, v.null()])),
  prompt_mode: v.optional(
    v.pipe(
      v.union([MistralPromptModeSchema, v.null()]),
      v.description(
        'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
      ),
    ),
  ),
  guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
  prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
  service_tier: v.optional(
    v.pipe(
      v.union([RequestedServiceTierSchema, v.null()]),
      v.description(
        'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
      ),
    ),
  ),
  safe_prompt: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to inject a safety prompt before all conversations.'),
  ),
})

export type ChatCompletionRequestSchema = v.InferOutput<typeof ChatCompletionRequestSchema>

export const ChatModerationRequestSchema = v.strictObject({
  input: v.pipe(
    v.union([
      v.array(
        v.union([
          v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
          v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
          v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
          v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
        ]),
      ),
      v.array(
        v.array(
          v.union([
            v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
            v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
            v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
            v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
          ]),
        ),
      ),
    ]),
    v.description('Chat to classify.'),
  ),
  model: v.string(),
})

export type ChatModerationRequestSchema = v.InferOutput<typeof ChatModerationRequestSchema>

export const ClassificationRequestSchema = v.strictObject({
  model: v.pipe(
    v.string(),
    v.description('ID of the model to use.'),
    v.metadata({ examples: ['mistral-moderation-latest'] }),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  input: v.pipe(v.union([v.string(), v.array(v.string())]), v.description('Text to classify.')),
})

export type ClassificationRequestSchema = v.InferOutput<typeof ClassificationRequestSchema>

export const EmbeddingDtypeSchema = v.picklist(['float', 'int8', 'uint8', 'binary', 'ubinary'])

export type EmbeddingDtypeSchema = v.InferOutput<typeof EmbeddingDtypeSchema>

export const EncodingFormatSchema = v.picklist(['float', 'base64'])

export type EncodingFormatSchema = v.InferOutput<typeof EncodingFormatSchema>

export const EmbeddingInputSchema = v.union([v.string(), ImageURLChunkSchema, AudioChunkSchema])

export type EmbeddingInputSchema = v.InferOutput<typeof EmbeddingInputSchema>

export const EmbeddingRequestSchema = v.strictObject({
  model: v.pipe(
    v.string(),
    v.description('ID of the model to use.'),
    v.metadata({ examples: ['mistral-embed'] }),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  output_dimension: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
      v.description(
        'The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used.',
      ),
    ),
  ),
  output_dtype: v.pipe(
    v.optional(EmbeddingDtypeSchema, 'float'),
    v.description(
      'The data type of the output embeddings when feature available. If not provided, a default output data type will be used.',
    ),
  ),
  encoding_format: v.pipe(
    v.optional(EncodingFormatSchema, 'float'),
    v.description('The format of embeddings in the response.'),
  ),
  input: v.pipe(
    v.union([
      v.string(),
      ImageURLChunkSchema,
      AudioChunkSchema,
      v.array(v.string()),
      v.pipe(v.array(EmbeddingInputSchema), v.minLength(1)),
    ]),
    v.description('Text to embed.'),
    v.metadata({ examples: [['Embed this sentence.', 'As well as this one.']] }),
  ),
})

export type EmbeddingRequestSchema = v.InferOutput<typeof EmbeddingRequestSchema>

export const FIMCompletionRequestSchema = v.strictObject({
  model: v.pipe(
    v.optional(v.string(), 'codestral-2404'),
    v.description('ID of the model with FIM to use.'),
    v.metadata({ examples: ['codestral-latest'] }),
  ),
  temperature: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
      v.description(
        'What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value.',
      ),
    ),
  ),
  top_p: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
      v.description(
        'Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both.',
      ),
    ),
  ),
  max_tokens: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description(
        "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      ),
    ),
  ),
  stream: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    ),
  ),
  stop: v.optional(
    v.pipe(
      v.union([v.string(), v.array(v.string()), v.null()]),
      v.description(
        'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      ),
    ),
  ),
  random_seed: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        v.null(),
      ]),
      v.description(
        'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      ),
    ),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  prompt: v.pipe(
    v.string(),
    v.description('The text/code to complete.'),
    v.metadata({ examples: ['def'] }),
  ),
  suffix: v.pipe(
    v.optional(v.union([v.string(), v.null()]), ''),
    v.description(
      'Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`.',
    ),
    v.metadata({ examples: ['return a+b'] }),
  ),
  min_tokens: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description('The minimum number of tokens to generate in the completion.'),
    ),
  ),
  prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
})

export type FIMCompletionRequestSchema = v.InferOutput<typeof FIMCompletionRequestSchema>

export const ModerationRequestSchema = v.strictObject({
  model: v.pipe(
    v.string(),
    v.description('ID of the model to use.'),
    v.metadata({ examples: ['mistral-moderation-latest'] }),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  queries: v.optional(
    v.pipe(
      v.union([v.record(v.string(), v.string()), v.null()]),
      v.description('Named moderation queries to evaluate.'),
    ),
  ),
  input: v.pipe(v.union([v.string(), v.array(v.string())]), v.description('Text to moderate.')),
})

export type ModerationRequestSchema = v.InferOutput<typeof ModerationRequestSchema>

export const OCRBlockConfidenceScoresSchema = v.pipe(
  v.partial(
    v.object({
      average_content_confidence_score: v.pipe(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
        v.description(
          "Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry).",
        ),
      ),
      minimum_content_confidence_score: v.pipe(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
        v.description(
          'Minimum per-word content confidence in the block. None when the block has no textual content.',
        ),
      ),
      block_type_confidence_score: v.pipe(
        v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
        v.description(
          "Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located.",
        ),
      ),
    }),
  ),
  v.description(
    "Per-block confidence scores, computed per-word from model logprobs.\n\nAll fields ``None`` when the block couldn't be scored.\nIndividual fields ``None`` when that signal is absent — e.g. an image-only block has\nno caption, so content scores are ``None``.",
  ),
)

export type OCRBlockConfidenceScoresSchema = v.InferOutput<typeof OCRBlockConfidenceScoresSchema>

export const OCRAsideTextBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('aside_text'), 'aside_text'),
})

export type OCRAsideTextBlockSchema = v.InferOutput<typeof OCRAsideTextBlockSchema>

export const OCRCaptionBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('caption'), 'caption'),
})

export type OCRCaptionBlockSchema = v.InferOutput<typeof OCRCaptionBlockSchema>

export const OCRCodeBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('code'), 'code'),
})

export type OCRCodeBlockSchema = v.InferOutput<typeof OCRCodeBlockSchema>

export const OCRConfidenceScoreSchema = v.pipe(
  v.object({
    text: v.pipe(v.string(), v.description('The word or text segment')),
    confidence: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Confidence score (0-1)'),
    ),
    start_index: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Start index of the text in the page markdown string'),
    ),
  }),
  v.description('Confidence score for a token or word in OCR output.'),
)

export type OCRConfidenceScoreSchema = v.InferOutput<typeof OCRConfidenceScoreSchema>

export const OCREquationBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('equation'), 'equation'),
})

export type OCREquationBlockSchema = v.InferOutput<typeof OCREquationBlockSchema>

export const OCRFooterBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('footer'), 'footer'),
})

export type OCRFooterBlockSchema = v.InferOutput<typeof OCRFooterBlockSchema>

export const OCRHeaderBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('header'), 'header'),
})

export type OCRHeaderBlockSchema = v.InferOutput<typeof OCRHeaderBlockSchema>

export const OCRImageBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('image'), 'image'),
  image_id: v.pipe(
    v.string(),
    v.description('References the corresponding entry in OCRPageObject.images'),
  ),
})

export type OCRImageBlockSchema = v.InferOutput<typeof OCRImageBlockSchema>

export const OCRImageObjectSchema = v.object({
  id: v.pipe(v.string(), v.description('Image ID for extracted image in a page')),
  top_left_x: v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    v.description('X coordinate of top-left corner of the extracted image'),
  ),
  top_left_y: v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    v.description('Y coordinate of top-left corner of the extracted image'),
  ),
  bottom_right_x: v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    v.description('X coordinate of bottom-right corner of the extracted image'),
  ),
  bottom_right_y: v.pipe(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    v.description('Y coordinate of bottom-right corner of the extracted image'),
  ),
  image_base64: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Base64 string of the extracted image')),
  ),
  image_annotation: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Annotation of the extracted image in json str'),
    ),
  ),
})

export type OCRImageObjectSchema = v.InferOutput<typeof OCRImageObjectSchema>

export const OCRListBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('list'), 'list'),
})

export type OCRListBlockSchema = v.InferOutput<typeof OCRListBlockSchema>

export const OCRPageConfidenceScoresSchema = v.pipe(
  v.object({
    word_confidence_scores: v.optional(
      v.pipe(
        v.array(OCRConfidenceScoreSchema),
        v.description("Word-level confidence scores (populated only for 'word' granularity)"),
      ),
    ),
    average_page_confidence_score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Average confidence score for the page'),
    ),
    minimum_page_confidence_score: v.pipe(
      v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      v.description('Minimum confidence score for the page'),
    ),
  }),
  v.description(
    "Confidence scores for an OCR page at various granularities.\n\nNote on page-level stats:\n- For 'page' and 'block' granularity: average/minimum are computed from per-token\n  exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.\n  Per-block scores are attached to response blocks separately for 'block' granularity.\n- For 'word' granularity: average/minimum are computed from per-word confidence, where\n  each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the\n  word's subword tokens. ``word_confidence_scores`` is populated.\n- For 'token' granularity (internal): average/minimum are computed from\n  ``token_scores``; ``token_scores`` is populated.",
  ),
)

export type OCRPageConfidenceScoresSchema = v.InferOutput<typeof OCRPageConfidenceScoresSchema>

export const OCRPageDimensionsSchema = v.object({
  dpi: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Dots per inch of the page-image'),
  ),
  height: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Height of the image in pixels'),
  ),
  width: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Width of the image in pixels'),
  ),
})

export type OCRPageDimensionsSchema = v.InferOutput<typeof OCRPageDimensionsSchema>

export const OCRTableObjectSchema = v.object({
  id: v.pipe(v.string(), v.description('Table ID for extracted table in a page')),
  content: v.pipe(v.string(), v.description('Content of the table in the given format')),
  format: v.pipe(v.picklist(['markdown', 'html']), v.description('Format of the table')),
  word_confidence_scores: v.optional(
    v.pipe(
      v.union([v.array(OCRConfidenceScoreSchema), v.null()]),
      v.description(
        "Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'.",
      ),
    ),
  ),
})

export type OCRTableObjectSchema = v.InferOutput<typeof OCRTableObjectSchema>

export const OCRTextBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('text'), 'text'),
})

export type OCRTextBlockSchema = v.InferOutput<typeof OCRTextBlockSchema>

export const OCRTableBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('table'), 'table'),
  table_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'References the corresponding entry in OCRPageObject.tables, when tables are extracted',
      ),
    ),
  ),
})

export type OCRTableBlockSchema = v.InferOutput<typeof OCRTableBlockSchema>

export const OCRTitleBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('title'), 'title'),
})

export type OCRTitleBlockSchema = v.InferOutput<typeof OCRTitleBlockSchema>

export const OCRReferencesBlockSchema = v.object({
  top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
  bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
  content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRBlockConfidenceScoresSchema, v.null()]),
      v.description(
        "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
      ),
    ),
  ),
  type: v.optional(v.literal('references'), 'references'),
})

export type OCRReferencesBlockSchema = v.InferOutput<typeof OCRReferencesBlockSchema>

export const OCRSignatureBlockSchema = v.pipe(
  v.object({
    top_left_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    top_left_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_x: v.pipe(v.number(), v.integer(), v.minValue(0)),
    bottom_right_y: v.pipe(v.number(), v.integer(), v.minValue(0)),
    content: v.pipe(v.string(), v.description('Text/markdown/html content of this block')),
    confidence_scores: v.optional(
      v.pipe(
        v.union([OCRBlockConfidenceScoresSchema, v.null()]),
        v.description(
          "Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'.",
        ),
      ),
    ),
    type: v.optional(v.literal('signature'), 'signature'),
  }),
  v.description('Signature region. ``content`` is the transcribed name when legible, else ``""``.'),
)

export type OCRSignatureBlockSchema = v.InferOutput<typeof OCRSignatureBlockSchema>

export const OCRPageObjectSchema = v.object({
  index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('The page index in a pdf document starting from 0'),
  ),
  markdown: v.pipe(v.string(), v.description('The markdown string response of the page')),
  images: v.pipe(
    v.array(OCRImageObjectSchema),
    v.description('List of all extracted images in the page'),
  ),
  tables: v.optional(
    v.pipe(
      v.array(OCRTableObjectSchema),
      v.description('List of all extracted tables in the page'),
    ),
  ),
  hyperlinks: v.optional(
    v.pipe(v.array(v.string()), v.description('List of all hyperlinks in the page')),
  ),
  header: v.optional(v.pipe(v.union([v.string(), v.null()]), v.description('Header of the page'))),
  footer: v.optional(v.pipe(v.union([v.string(), v.null()]), v.description('Footer of the page'))),
  dimensions: v.pipe(
    v.union([OCRPageDimensionsSchema, v.null()]),
    v.description("The dimensions of the PDF Page's screenshot image"),
  ),
  confidence_scores: v.optional(
    v.pipe(
      v.union([OCRPageConfidenceScoresSchema, v.null()]),
      v.description(
        'Confidence scores for the OCR page (populated when confidence_scores_granularity is set)',
      ),
    ),
  ),
  blocks: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([OCRTextBlockSchema, v.object({ type: v.literal('text') })]),
            v.intersect([OCRListBlockSchema, v.object({ type: v.literal('list') })]),
            v.intersect([OCRImageBlockSchema, v.object({ type: v.literal('image') })]),
            v.intersect([OCRTableBlockSchema, v.object({ type: v.literal('table') })]),
            v.intersect([OCRTitleBlockSchema, v.object({ type: v.literal('title') })]),
            v.intersect([OCREquationBlockSchema, v.object({ type: v.literal('equation') })]),
            v.intersect([OCRCaptionBlockSchema, v.object({ type: v.literal('caption') })]),
            v.intersect([OCRCodeBlockSchema, v.object({ type: v.literal('code') })]),
            v.intersect([OCRReferencesBlockSchema, v.object({ type: v.literal('references') })]),
            v.intersect([OCRAsideTextBlockSchema, v.object({ type: v.literal('aside_text') })]),
            v.intersect([OCRHeaderBlockSchema, v.object({ type: v.literal('header') })]),
            v.intersect([OCRFooterBlockSchema, v.object({ type: v.literal('footer') })]),
            v.intersect([OCRSignatureBlockSchema, v.object({ type: v.literal('signature') })]),
          ]),
        ),
        v.null(),
      ]),
      v.description(
        'Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True)',
      ),
    ),
  ),
})

export type OCRPageObjectSchema = v.InferOutput<typeof OCRPageObjectSchema>

export const OCRRequestSchema = v.strictObject({
  model: v.union([v.string(), v.null()]),
  document: v.pipe(
    v.union([FileChunkSchema, DocumentURLChunkSchema, ImageURLChunkSchema]),
    v.description('Document to run OCR on'),
  ),
  pages: v.optional(
    v.pipe(
      v.union([v.string(), v.array(v.pipe(v.number(), v.integer())), v.null()]),
      v.description(
        "Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0.",
      ),
    ),
  ),
  include_image_base64: v.optional(
    v.pipe(v.union([v.boolean(), v.null()]), v.description('Include image URLs in response')),
  ),
  image_limit: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Max images to extract'),
    ),
  ),
  image_min_size: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Minimum height and width of image to extract'),
    ),
  ),
  bbox_annotation_format: v.optional(
    v.pipe(
      v.union([ResponseFormatSchema, v.null()]),
      v.description(
        'Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field',
      ),
    ),
  ),
  document_annotation_format: v.optional(
    v.pipe(
      v.union([ResponseFormatSchema, v.null()]),
      v.description(
        'Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field',
      ),
    ),
  ),
  document_annotation_prompt: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided.',
      ),
    ),
  ),
  table_format: v.optional(v.union([v.picklist(['markdown', 'html']), v.null()])),
  extract_header: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Extract the page header into the response's `header` field and remove it from the markdown content",
    ),
  ),
  extract_footer: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Extract the page footer into the response's `footer` field and remove it from the markdown content",
    ),
  ),
  include_blocks: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Return paragraph-level bounding boxes for all content blocks in the response'),
  ),
  confidence_scores_granularity: v.optional(
    v.pipe(
      v.union([v.picklist(['word', 'page', 'block']), v.null()]),
      v.description(
        "Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small.",
      ),
    ),
  ),
})

export type OCRRequestSchema = v.InferOutput<typeof OCRRequestSchema>

export const OCRUsageInfoSchema = v.object({
  pages_processed: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Number of pages processed'),
  ),
  doc_size_bytes: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Document size in bytes'),
    ),
  ),
})

export type OCRUsageInfoSchema = v.InferOutput<typeof OCRUsageInfoSchema>

export const OCRResponseSchema = v.object({
  pages: v.pipe(v.array(OCRPageObjectSchema), v.description('List of OCR info for pages.')),
  model: v.pipe(v.string(), v.description('The model used to generate the OCR.')),
  document_annotation: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Formatted response in the request_format if provided in json str'),
    ),
  ),
  usage_info: v.pipe(OCRUsageInfoSchema, v.description('Usage info for the OCR request.')),
})

export type OCRResponseSchema = v.InferOutput<typeof OCRResponseSchema>

export const PromptTokensDetailsSchema = v.pipe(
  v.strictObject({
    cached_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
    audio_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  }),
  v.description('Token usage details for the prompt.'),
)

export type PromptTokensDetailsSchema = v.InferOutput<typeof PromptTokensDetailsSchema>

export const TranscriptionSegmentChunkSchema = v.strictObject({
  type: v.optional(v.literal('transcription_segment'), 'transcription_segment'),
  text: v.string(),
  start: v.union([v.number(), v.null()]),
  end: v.union([v.number(), v.null()]),
  score: v.optional(v.union([v.number(), v.null()])),
  speaker_id: v.optional(v.union([v.string(), v.null()])),
})

export type TranscriptionSegmentChunkSchema = v.InferOutput<typeof TranscriptionSegmentChunkSchema>

export const UsageInfoSchema = v.strictObject({
  prompt_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  completion_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  total_tokens: v.optional(v.pipe(v.number(), v.integer()), 0),
  prompt_audio_seconds: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  prompt_tokens_details: v.optional(v.union([PromptTokensDetailsSchema, v.null()])),
  service_tier: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The service tier at which the request was processed: standard or priority.'),
    ),
  ),
})

export type UsageInfoSchema = v.InferOutput<typeof UsageInfoSchema>

export const TranscriptionResponseSchema = v.strictObject({
  model: v.string(),
  text: v.string(),
  language: v.union([
    v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
    v.null(),
  ]),
  segments: v.optional(v.array(TranscriptionSegmentChunkSchema)),
  usage: UsageInfoSchema,
})

export type TranscriptionResponseSchema = v.InferOutput<typeof TranscriptionResponseSchema>

export const FileSchema = v.pipe(
  v.file(),
  v.description(
    'The File object (not file name) to be uploaded.\n To upload a file and specify a custom file name you should format your request as such:\n ```bash\n file=@path/to/your/file.jsonl;filename=custom_name.jsonl\n ```\n Otherwise, you can just keep the original file name:\n ```bash\n file=@path/to/your/file.jsonl\n ```',
  ),
)

export type FileSchema = v.InferOutput<typeof FileSchema>

export const TimestampGranularitySchema = v.picklist(['segment', 'word'])

export type TimestampGranularitySchema = v.InferOutput<typeof TimestampGranularitySchema>

export const AudioTranscriptionRequestSchema = v.object({
  model: v.pipe(
    v.string(),
    v.description('ID of the model to be used.'),
    v.metadata({ examples: ['voxtral-mini-latest', 'voxtral-mini-2507'] }),
  ),
  file: v.optional(v.union([FileSchema, v.null()]), null),
  file_url: v.pipe(
    v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
      null,
    ),
    v.description('Url of a file to be transcribed'),
  ),
  file_id: v.pipe(
    v.optional(v.union([v.string(), v.null()]), null),
    v.description('ID of a file uploaded to /v1/files'),
  ),
  language: v.pipe(
    v.optional(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)), v.null()]),
      null,
    ),
    v.description("Language of the audio, e.g. 'en'. Providing the language can boost accuracy."),
  ),
  temperature: v.optional(v.union([v.number(), v.null()]), null),
  stream: v.optional(v.literal(false), false),
  diarize: v.optional(v.boolean(), false),
  context_bias: v.optional(v.array(v.string()), []),
  speaker_references: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      ),
    ),
  ),
  timestamp_granularities: v.optional(
    v.pipe(
      v.array(TimestampGranularitySchema),
      v.description('Granularities of timestamps to include in the response.'),
    ),
  ),
})

export type AudioTranscriptionRequestSchema = v.InferOutput<typeof AudioTranscriptionRequestSchema>

export const AudioTranscriptionRequestStreamSchema = v.object({
  model: v.string(),
  file: v.optional(v.union([FileSchema, v.null()]), null),
  file_url: v.pipe(
    v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
      null,
    ),
    v.description('Url of a file to be transcribed'),
  ),
  file_id: v.pipe(
    v.optional(v.union([v.string(), v.null()]), null),
    v.description('ID of a file uploaded to /v1/files'),
  ),
  language: v.pipe(
    v.optional(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)), v.null()]),
      null,
    ),
    v.description("Language of the audio, e.g. 'en'. Providing the language can boost accuracy."),
  ),
  temperature: v.optional(v.union([v.number(), v.null()]), null),
  stream: v.optional(v.literal(true), true),
  diarize: v.optional(v.boolean(), false),
  context_bias: v.optional(v.array(v.string()), []),
  speaker_references: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Dictionary of speaker names and reference audios for speakers who are known to appear in the audio. When enabled, diarize must be true. Predicted speakers will be matched against reference speakers from this dictionary.',
      ),
    ),
  ),
  timestamp_granularities: v.optional(
    v.pipe(
      v.array(TimestampGranularitySchema),
      v.description('Granularities of timestamps to include in the response.'),
    ),
  ),
})

export type AudioTranscriptionRequestStreamSchema = v.InferOutput<
  typeof AudioTranscriptionRequestStreamSchema
>

export const TranscriptionStreamLanguageSchema = v.strictObject({
  type: v.optional(v.literal('transcription.language'), 'transcription.language'),
  audio_language: v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
})

export type TranscriptionStreamLanguageSchema = v.InferOutput<
  typeof TranscriptionStreamLanguageSchema
>

export const TranscriptionStreamSegmentDeltaSchema = v.strictObject({
  type: v.optional(v.literal('transcription.segment'), 'transcription.segment'),
  text: v.string(),
  start: v.union([v.number(), v.null()]),
  end: v.union([v.number(), v.null()]),
  speaker_id: v.optional(v.union([v.string(), v.null()]), null),
})

export type TranscriptionStreamSegmentDeltaSchema = v.InferOutput<
  typeof TranscriptionStreamSegmentDeltaSchema
>

export const TranscriptionStreamTextDeltaSchema = v.strictObject({
  type: v.optional(v.literal('transcription.text.delta'), 'transcription.text.delta'),
  text: v.string(),
})

export type TranscriptionStreamTextDeltaSchema = v.InferOutput<
  typeof TranscriptionStreamTextDeltaSchema
>

export const TranscriptionStreamDoneSchema = v.strictObject({
  model: v.string(),
  text: v.string(),
  language: v.union([
    v.pipe(v.string(), v.regex(/^[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*$/)),
    v.null(),
  ]),
  segments: v.optional(v.array(TranscriptionSegmentChunkSchema)),
  usage: UsageInfoSchema,
  type: v.optional(v.literal('transcription.done'), 'transcription.done'),
})

export type TranscriptionStreamDoneSchema = v.InferOutput<typeof TranscriptionStreamDoneSchema>

export const TranscriptionStreamEventTypesSchema = v.picklist([
  'transcription.language',
  'transcription.segment',
  'transcription.text.delta',
  'transcription.done',
  'turn.start',
  'turn.eager_end',
  'turn.resume',
  'turn.end',
])

export type TranscriptionStreamEventTypesSchema = v.InferOutput<
  typeof TranscriptionStreamEventTypesSchema
>

export const TurnDetectionStartEventSchema = v.strictObject({
  time_s: v.pipe(v.number(), v.minValue(0)),
  type: v.optional(v.literal('turn.start'), 'turn.start'),
})

export type TurnDetectionStartEventSchema = v.InferOutput<typeof TurnDetectionStartEventSchema>

export const TurnDetectionEagerEndEventSchema = v.strictObject({
  time_s: v.pipe(v.number(), v.minValue(0)),
  type: v.optional(v.literal('turn.eager_end'), 'turn.eager_end'),
})

export type TurnDetectionEagerEndEventSchema = v.InferOutput<
  typeof TurnDetectionEagerEndEventSchema
>

export const TurnDetectionResumeEventSchema = v.strictObject({
  time_s: v.pipe(v.number(), v.minValue(0)),
  type: v.optional(v.literal('turn.resume'), 'turn.resume'),
})

export type TurnDetectionResumeEventSchema = v.InferOutput<typeof TurnDetectionResumeEventSchema>

export const TurnDetectionEndReasonSchema = v.picklist(['threshold', 'timeout'])

export type TurnDetectionEndReasonSchema = v.InferOutput<typeof TurnDetectionEndReasonSchema>

export const TurnDetectionEndEventSchema = v.strictObject({
  time_s: v.pipe(v.number(), v.minValue(0)),
  type: v.optional(v.literal('turn.end'), 'turn.end'),
  end_reason: TurnDetectionEndReasonSchema,
})

export type TurnDetectionEndEventSchema = v.InferOutput<typeof TurnDetectionEndEventSchema>

export const TranscriptionStreamEventsSchema = v.strictObject({
  event: TranscriptionStreamEventTypesSchema,
  data: v.union([
    v.intersect([
      TranscriptionStreamTextDeltaSchema,
      v.object({ type: v.literal('transcription.text.delta') }),
    ]),
    v.intersect([
      TranscriptionStreamLanguageSchema,
      v.object({ type: v.literal('transcription.language') }),
    ]),
    v.intersect([
      TranscriptionStreamSegmentDeltaSchema,
      v.object({ type: v.literal('transcription.segment') }),
    ]),
    v.intersect([
      TranscriptionStreamDoneSchema,
      v.object({ type: v.literal('transcription.done') }),
    ]),
    v.intersect([TurnDetectionStartEventSchema, v.object({ type: v.literal('turn.start') })]),
    v.intersect([
      TurnDetectionEagerEndEventSchema,
      v.object({ type: v.literal('turn.eager_end') }),
    ]),
    v.intersect([TurnDetectionResumeEventSchema, v.object({ type: v.literal('turn.resume') })]),
    v.intersect([TurnDetectionEndEventSchema, v.object({ type: v.literal('turn.end') })]),
  ]),
})

export type TranscriptionStreamEventsSchema = v.InferOutput<typeof TranscriptionStreamEventsSchema>

export const SpeechStreamAudioDeltaSchema = v.strictObject({
  type: v.optional(v.literal('speech.audio.delta'), 'speech.audio.delta'),
  audio_data: v.string(),
})

export type SpeechStreamAudioDeltaSchema = v.InferOutput<typeof SpeechStreamAudioDeltaSchema>

export const SpeechStreamDoneSchema = v.strictObject({
  type: v.optional(v.literal('speech.audio.done'), 'speech.audio.done'),
  usage: UsageInfoSchema,
})

export type SpeechStreamDoneSchema = v.InferOutput<typeof SpeechStreamDoneSchema>

export const InstructRequestSchema = v.strictObject({
  messages: v.array(
    v.union([
      v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
      v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
      v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
      v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
    ]),
  ),
})

export type InstructRequestSchema = v.InferOutput<typeof InstructRequestSchema>

export const AgentsCompletionRequestSchema = v.strictObject({
  max_tokens: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description(
        "The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length.",
      ),
    ),
  ),
  stream: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON.',
    ),
  ),
  stop: v.optional(
    v.pipe(
      v.union([v.string(), v.array(v.string()), v.null()]),
      v.description(
        'Stop generation if this token is detected. Or if one of these tokens is detected when providing an array',
      ),
    ),
  ),
  random_seed: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        v.null(),
      ]),
      v.description(
        'The seed to use for random sampling. If set, different calls will generate deterministic results.',
      ),
    ),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  messages: v.pipe(
    v.array(
      v.union([
        v.intersect([SystemMessageSchema, v.object({ role: v.literal('system') })]),
        v.intersect([UserMessageSchema, v.object({ role: v.literal('user') })]),
        v.intersect([AssistantMessageSchema, v.object({ role: v.literal('assistant') })]),
        v.intersect([ToolMessageSchema, v.object({ role: v.literal('tool') })]),
      ]),
    ),
    v.description(
      'The prompt(s) to generate completions for, encoded as a list of dict with role and content.',
    ),
    v.metadata({
      examples: [
        [
          {
            role: 'user',
            content: 'Who is the best French painter? Answer in one short sentence.',
          },
        ],
      ],
    }),
  ),
  response_format: v.optional(ResponseFormatSchema),
  tools: v.optional(
    v.union([
      v.array(
        v.union([
          v.intersect([ToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([
            ImageGenerationToolSchema,
            v.object({ type: v.literal('image_generation') }),
          ]),
          v.intersect([
            DocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
        ]),
      ),
      v.null(),
    ]),
  ),
  tool_choice: v.optional(v.union([ToolChoiceEnumSchema, NamedToolChoiceSchema]), 'auto'),
  presence_penalty: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
      v.description(
        'The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative.',
      ),
    ),
  ),
  frequency_penalty: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), v.null()]),
      v.description(
        'The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition.',
      ),
    ),
  ),
  min_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
  repetition_penalty: v.optional(
    v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), v.null()]),
  ),
  top_k: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(-1)), v.null()])),
  logprobs: v.optional(v.union([v.boolean(), v.null()])),
  top_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  prompt_logprobs: v.optional(v.union([v.boolean(), v.null()])),
  top_prompt_logprobs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  n: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
      v.description(
        'Number of completions to return for each request, input tokens are only billed once.',
      ),
    ),
  ),
  prediction: v.optional(
    v.pipe(
      PredictionSchema,
      v.description(
        'Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  parallel_tool_calls: v.optional(v.boolean(), true),
  reasoning_effort: v.optional(v.union([ReasoningEffortSchema, v.null()])),
  prompt_mode: v.optional(
    v.pipe(
      v.union([MistralPromptModeSchema, v.null()]),
      v.description(
        'Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used.',
      ),
    ),
  ),
  guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
  prompt_cache_key: v.optional(v.union([v.string(), v.null()])),
  service_tier: v.optional(
    v.pipe(
      v.union([RequestedServiceTierSchema, v.null()]),
      v.description(
        'Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto.',
      ),
    ),
  ),
  agent_id: v.pipe(v.string(), v.description('The ID of the agent to use for this completion.')),
})

export type AgentsCompletionRequestSchema = v.InferOutput<typeof AgentsCompletionRequestSchema>

export const ChatClassificationRequestInputsSchema = v.pipe(
  v.union([InstructRequestSchema, v.array(InstructRequestSchema)]),
  v.description('Chat to classify'),
)

export type ChatClassificationRequestInputsSchema = v.InferOutput<
  typeof ChatClassificationRequestInputsSchema
>

export const ChatClassificationRequestSchema = v.strictObject({
  model: v.string(),
  input: ChatClassificationRequestInputsSchema,
})

export type ChatClassificationRequestSchema = v.InferOutput<typeof ChatClassificationRequestSchema>

export const ClassificationTargetResultSchema = v.object({
  scores: v.record(v.string(), v.number()),
})

export type ClassificationTargetResultSchema = v.InferOutput<
  typeof ClassificationTargetResultSchema
>

export const ClassificationResponseSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] })),
  model: v.string(),
  results: v.array(v.record(v.string(), ClassificationTargetResultSchema)),
})

export type ClassificationResponseSchema = v.InferOutput<typeof ClassificationResponseSchema>

export const ModerationObjectSchema = v.partial(
  v.object({
    categories: v.pipe(
      v.record(v.string(), v.boolean()),
      v.description('Moderation result thresholds'),
    ),
    category_scores: v.pipe(v.record(v.string(), v.number()), v.description('Moderation result')),
  }),
)

export type ModerationObjectSchema = v.InferOutput<typeof ModerationObjectSchema>

export const ModerationResponseSchema = v.object({
  id: v.pipe(v.string(), v.metadata({ examples: ['mod-e5cc70bb28c444948073e77776eb30ef'] })),
  model: v.string(),
  results: v.array(ModerationObjectSchema),
})

export type ModerationResponseSchema = v.InferOutput<typeof ModerationResponseSchema>

export const DocumentTextContentSchema = v.object({ text: v.string() })

export type DocumentTextContentSchema = v.InferOutput<typeof DocumentTextContentSchema>

export const PaginationInfoSchema = v.object({
  total_items: v.pipe(v.number(), v.integer()),
  total_pages: v.pipe(v.number(), v.integer()),
  current_page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  has_more: v.boolean(),
})

export type PaginationInfoSchema = v.InferOutput<typeof PaginationInfoSchema>

export const ProcessStatusSchema = v.picklist([
  'self_managed',
  'missing_content',
  'noop',
  'done',
  'todo',
  'in_progress',
  'error',
  'waiting_for_capacity',
])

export type ProcessStatusSchema = v.InferOutput<typeof ProcessStatusSchema>

export const ShareEnumSchema = v.picklist(['Viewer', 'Editor'])

export type ShareEnumSchema = v.InferOutput<typeof ShareEnumSchema>

export const EntityTypeSchema = v.pipe(
  v.picklist(['User', 'Workspace']),
  v.description('The type of entity, used to share a library.'),
)

export type EntityTypeSchema = v.InferOutput<typeof EntityTypeSchema>

export const SharingDeleteSchema = v.pipe(
  v.looseObject({
    org_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.metadata({ deprecated: true }),
      ),
    ),
    share_with_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the entity to stop sharing with, as returned by the list endpoint'),
    ),
    share_with_type: EntityTypeSchema,
  }),
  v.check((input) => ['level'].every((key) => key in input)),
)

export type SharingDeleteSchema = v.InferOutput<typeof SharingDeleteSchema>

export const AggregationMetaSchema = v.object({
  from_timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to_timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  granularity_seconds: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type AggregationMetaSchema = v.InferOutput<typeof AggregationMetaSchema>

export const AggregationRowSchema = v.object({
  time_bucket: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  dimensions: v.optional(v.any()),
  metric_name: v.string(),
  metric_value: v.optional(
    v.union([
      v.number(),
      v.pipe(v.number(), v.integer()),
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
})

export type AggregationRowSchema = v.InferOutput<typeof AggregationRowSchema>

export const AggregationSchema = v.object({
  data: v.array(AggregationRowSchema),
  meta: AggregationMetaSchema,
})

export type AggregationSchema = v.InferOutput<typeof AggregationSchema>

export const AttributeHashSamplingSchema = v.object({
  type: v.optional(v.literal('attribute_hash'), 'attribute_hash'),
  attribute: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  percentage: v.pipe(v.number(), v.gtValue(0), v.maxValue(100)),
})

export type AttributeHashSamplingSchema = v.InferOutput<typeof AttributeHashSamplingSchema>

export const BaseTaskStatusSchema = v.picklist([
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'TERMINATED',
  'CONTINUED_AS_NEW',
  'TIMED_OUT',
  'UNKNOWN',
])

export type BaseTaskStatusSchema = v.InferOutput<typeof BaseTaskStatusSchema>

export const ScalarStatisticValueSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('scalar'), 'scalar'),
    id: v.string(),
    value: v.optional(v.union([v.number(), v.null()])),
    sample_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  }),
  v.description(
    'A single scalar computed run-level statistic: its canonical id and numeric value.\n\n``value`` is ``None`` when the statistic is not evaluable (e.g. a ``sum`` or percentile over an\nempty numeric sample). A declared ``count`` is always evaluable and is ``0`` on an empty sample.\n\nThe ``type`` discriminator lets future result shapes (e.g. a categorical ``categories`` or a\n``distribution``) join a union without overloading this model; consumers dispatch on ``type``.',
  ),
)

export type ScalarStatisticValueSchema = v.InferOutput<typeof ScalarStatisticValueSchema>

export const ConfusionMatrixSchema = v.pipe(
  v.object({
    labels: v.array(v.string()),
    matrix: v.array(v.array(v.pipe(v.number(), v.integer()))),
  }),
  v.description(
    'A confusion matrix over ``(expected, predicted)`` label pairs.\n\n``matrix[i][j]`` is the number of samples whose expected label is ``labels[i]`` and predicted\nlabel is ``labels[j]``. It is the complete, aggregatable representation: precision/recall/f1 for\nany class derive from it, and matrices from several runs merge by element-wise sum.',
  ),
)

export type ConfusionMatrixSchema = v.InferOutput<typeof ConfusionMatrixSchema>

export const CategoricalStatisticsSchema = v.object({
  type: v.optional(v.literal('categorical'), 'categorical'),
  frequencies: v.record(v.string(), v.pipe(v.number(), v.integer())),
  mode: v.array(v.string()),
  count: v.pipe(v.number(), v.integer()),
  values: v.optional(v.union([v.array(ScalarStatisticValueSchema), v.null()])),
  excluded_count: v.optional(v.pipe(v.number(), v.integer()), 0),
  confusion_matrix: v.optional(v.union([ConfusionMatrixSchema, v.null()])),
  expected_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  task_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  scorer_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type CategoricalStatisticsSchema = v.InferOutput<typeof CategoricalStatisticsSchema>

export const JsonValueSchema = v.any()

export type JsonValueSchema = v.InferOutput<typeof JsonValueSchema>

export const GoalSpecSchema = v.partial(
  v.object({
    operator: v.union([v.string(), v.null()]),
    value: v.union([JsonValueSchema, v.null()]),
    min: v.union([v.number(), v.null()]),
    max: v.union([v.number(), v.null()]),
    values: v.union([v.array(JsonValueSchema), v.null()]),
    metric: v.union([v.string(), v.null()]),
    min_coverage: v.union([v.number(), v.null()]),
  }),
)

export type GoalSpecSchema = v.InferOutput<typeof GoalSpecSchema>

export const ClassificationStatisticSpecSchema = v.pipe(
  v.object({
    kind: v.picklist(['precision', 'recall', 'f1']),
    positive_label: v.optional(v.union([v.string(), v.null()])),
    average: v.optional(v.union([v.picklist(['macro', 'micro', 'weighted']), v.null()])),
    expected_key: v.optional(v.string(), 'expected'),
    labels: v.optional(v.union([v.array(v.string()), v.null()])),
    goal: v.optional(v.union([GoalSpecSchema, v.null()])),
  }),
  v.description(
    'A classification metric (``precision``/``recall``/``f1``) over ``(expected, predicted)`` pairs.\n\nThe predicted label is the score ``value``; the expected label is read from the score ``metadata``\nunder ``expected_key`` (default ``"expected"``). Provide **exactly one** of ``positive_label`` (a\nbinary metric scored against that one class) or ``average`` (a multi-class averaging scheme).\n\n``labels`` pins the class universe so filtered views keep a stable, comparable denominator.',
  ),
)

export type ClassificationStatisticSpecSchema = v.InferOutput<
  typeof ClassificationStatisticSpecSchema
>

export const ContentSearchOperatorSchema = v.picklist(['contains', 'equals'])

export type ContentSearchOperatorSchema = v.InferOutput<typeof ContentSearchOperatorSchema>

export const ContentSearchFilterSchema = v.object({
  path: v.optional(v.union([v.string(), v.null()])),
  value: v.string(),
  operator: v.optional(ContentSearchOperatorSchema, 'contains'),
})

export type ContentSearchFilterSchema = v.InferOutput<typeof ContentSearchFilterSchema>

export const FilterCombinatorSchema = v.picklist(['and', 'or'])

export type FilterCombinatorSchema = v.InferOutput<typeof FilterCombinatorSchema>

export const ContentSearchFilterGroupSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  filters: v.optional(v.array(ContentSearchFilterSchema), []),
})

export type ContentSearchFilterGroupSchema = v.InferOutput<typeof ContentSearchFilterGroupSchema>

export const SourceKindSchema = v.picklist(['span', 'log', 'metric'])

export type SourceKindSchema = v.InferOutput<typeof SourceKindSchema>

export const PipelineConfigSelectorSchema = v.object({
  source_kind: SourceKindSchema,
  filter: v.optional(v.union([v.string(), v.null()])),
})

export type PipelineConfigSelectorSchema = v.InferOutput<typeof PipelineConfigSelectorSchema>

export const ProbabilisticSamplingSchema = v.object({
  type: v.optional(v.literal('probabilistic'), 'probabilistic'),
  percentage: v.pipe(v.number(), v.gtValue(0), v.maxValue(100)),
})

export type ProbabilisticSamplingSchema = v.InferOutput<typeof ProbabilisticSamplingSchema>

export const PipelineConfigSamplingSchema = v.union([
  v.intersect([ProbabilisticSamplingSchema, v.object({ type: v.literal('probabilistic') })]),
  v.intersect([AttributeHashSamplingSchema, v.object({ type: v.literal('attribute_hash') })]),
])

export type PipelineConfigSamplingSchema = v.InferOutput<typeof PipelineConfigSamplingSchema>

export const LlmJudgeReferenceSchema = v.pipe(
  v.strictObject({
    slug: v.pipe(
      v.string(),
      v.regex(/^[a-z0-9][a-z0-9-]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(200),
    ),
    mapping: v.optional(v.record(v.string(), v.string())),
    sampling: v.optional(v.union([PipelineConfigSamplingSchema, v.null()])),
  }),
  v.description('The scorer selected to build a judge pipeline configuration.'),
)

export type LlmJudgeReferenceSchema = v.InferOutput<typeof LlmJudgeReferenceSchema>

export const CreatePipelineRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
  selectors: v.pipe(v.array(PipelineConfigSelectorSchema), v.minLength(1)),
  definitions: v.pipe(v.array(LlmJudgeReferenceSchema), v.minLength(1)),
  enabled: v.optional(v.boolean(), true),
})

export type CreatePipelineRequestSchema = v.InferOutput<typeof CreatePipelineRequestSchema>

export const ScorerKindSchema = v.literal('llm_judge')

export type ScorerKindSchema = v.InferOutput<typeof ScorerKindSchema>

export const LlmJudgeParamsSchema = v.partial(
  v.strictObject({
    temperature: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
    top_p: v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()]),
    max_tokens: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    random_seed: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
  }),
)

export type LlmJudgeParamsSchema = v.InferOutput<typeof LlmJudgeParamsSchema>

export const EvaluationBooleanResultSpecSchema = v.object({
  type: v.optional(v.literal('boolean'), 'boolean'),
})

export type EvaluationBooleanResultSpecSchema = v.InferOutput<
  typeof EvaluationBooleanResultSpecSchema
>

export const EvaluationCategoricalResultSpecSchema = v.object({
  type: v.optional(v.literal('categorical'), 'categorical'),
  labels: v.pipe(v.array(v.string()), v.minLength(1)),
})

export type EvaluationCategoricalResultSpecSchema = v.InferOutput<
  typeof EvaluationCategoricalResultSpecSchema
>

export const EvaluationNumericResultSpecSchema = v.object({
  type: v.optional(v.literal('numeric'), 'numeric'),
  min: v.number(),
  max: v.number(),
})

export type EvaluationNumericResultSpecSchema = v.InferOutput<
  typeof EvaluationNumericResultSpecSchema
>

export const EvaluationResultSpecSchema = v.union([
  v.intersect([EvaluationBooleanResultSpecSchema, v.object({ type: v.literal('boolean') })]),
  v.intersect([
    EvaluationCategoricalResultSpecSchema,
    v.object({ type: v.literal('categorical') }),
  ]),
  v.intersect([EvaluationNumericResultSpecSchema, v.object({ type: v.literal('numeric') })]),
])

export type EvaluationResultSpecSchema = v.InferOutput<typeof EvaluationResultSpecSchema>

export const LlmJudgeConfigSchema = v.strictObject({
  model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  params: v.optional(v.union([LlmJudgeParamsSchema, v.null()])),
  prompt_template: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20000)),
  output_spec: EvaluationResultSpecSchema,
})

export type LlmJudgeConfigSchema = v.InferOutput<typeof LlmJudgeConfigSchema>

export const CreateScorerRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
  kind: ScorerKindSchema,
  config: LlmJudgeConfigSchema,
})

export type CreateScorerRequestSchema = v.InferOutput<typeof CreateScorerRequestSchema>

export const DatasetImportResultSchema = v.pipe(
  v.object({
    requested_record_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    imported_record_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
    skipped_record_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
  v.description('Source-agnostic counts for a completed dataset import.'),
)

export type DatasetImportResultSchema = v.InferOutput<typeof DatasetImportResultSchema>

export const PrincipalTypeSchema = v.picklist(['api_key', 'service_account', 'user'])

export type PrincipalTypeSchema = v.InferOutput<typeof PrincipalTypeSchema>

export const DatasetImportTaskSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  dataset_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: BaseTaskStatusSchema,
  progress: v.optional(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), v.null()]),
  ),
  message: v.optional(v.union([v.string(), v.null()])),
  result: v.optional(v.union([DatasetImportResultSchema, v.null()])),
})

export type DatasetImportTaskSchema = v.InferOutput<typeof DatasetImportTaskSchema>

export const DatasetSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  name: v.string(),
  slug: v.string(),
  description: v.string(),
  owner_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  owner_type: v.optional(PrincipalTypeSchema, 'user'),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  metadata: v.optional(v.record(v.string(), JsonValueSchema)),
})

export type DatasetSchema = v.InferOutput<typeof DatasetSchema>

export const DatasetPreviewSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  name: v.string(),
  slug: v.string(),
  description: v.string(),
  owner_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  owner_type: v.optional(PrincipalTypeSchema, 'user'),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  metadata: v.optional(v.record(v.string(), JsonValueSchema)),
})

export type DatasetPreviewSchema = v.InferOutput<typeof DatasetPreviewSchema>

export const DatasetQuerySplitSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The split the selected records carry as their label, e.g. `test`.'),
    ),
    path: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(512)), 'properties.split'),
      v.description(
        'Where the label is read in each record: `payload` or `properties`, then the nested keys.',
      ),
    ),
    record_count: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description('Records in the split when the run started. Set by the server.'),
      ),
    ),
  }),
  v.description('The split a run evaluated: the records whose label at `path` equals `key`.'),
)

export type DatasetQuerySplitSchema = v.InferOutput<typeof DatasetQuerySplitSchema>

export const DatasetQuerySchema = v.pipe(
  v.partial(
    v.object({
      offset: v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description(
          'Range selection: index of the first record, in the order the dataset lists its records (within the split when there is one).',
        ),
      ),
      limit: v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
        v.description(
          'Range selection: most records selected from `offset`. Null means up to the end of the dataset.',
        ),
      ),
      record_ids: v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(10000),
          ),
          v.null(),
        ]),
        v.description(
          'Record selection: the dataset records the run evaluated, in the order it evaluated them.',
        ),
      ),
      split: v.pipe(
        v.union([DatasetQuerySplitSchema, v.null()]),
        v.description(
          'Split selection: the records whose label at `split.path` equals `split.key`.',
        ),
      ),
      dataset_record_count: v.pipe(
        v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
        v.description(
          'Range or split selection: records in the dataset when the run started. Set by the server.',
        ),
      ),
    }),
  ),
  v.description(
    'The part of its dataset a run evaluated: a `split`, a range (`offset`, `limit`), both (a range\nwithin the split), or a list of `record_ids`.\n\nNull on a run that covers the whole dataset, or that has no dataset.',
  ),
)

export type DatasetQuerySchema = v.InferOutput<typeof DatasetQuerySchema>

export const DatasetRecordPayloadSchema = v.pipe(
  v.any(),
  v.description('Caller-authored input object stored on a dataset record.'),
)

export type DatasetRecordPayloadSchema = v.InferOutput<typeof DatasetRecordPayloadSchema>

export const DatasetRecordSourceSchema = v.picklist([
  'EXPLORER',
  'UPLOADED_FILE',
  'DIRECT_INPUT',
  'PLAYGROUND',
  'TELEMETRY_SPAN',
])

export type DatasetRecordSourceSchema = v.InferOutput<typeof DatasetRecordSourceSchema>

export const DatasetRecordSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  dataset_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  payload: DatasetRecordPayloadSchema,
  properties: v.any(),
  source: DatasetRecordSourceSchema,
})

export type DatasetRecordSchema = v.InferOutput<typeof DatasetRecordSchema>

export const DetectionPatternSchema = v.strictObject({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  regex: v.pipe(v.string(), v.minCodePoints(1)),
  category: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
  confidence: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
})

export type DetectionPatternSchema = v.InferOutput<typeof DetectionPatternSchema>

export const DetectionDefinitionV1Schema = v.strictObject({
  target_attributes: v.pipe(v.array(v.string()), v.minLength(1)),
  patterns: v.pipe(v.array(DetectionPatternSchema), v.minLength(1)),
})

export type DetectionDefinitionV1Schema = v.InferOutput<typeof DetectionDefinitionV1Schema>

export const DisplayFormatSchema = v.pipe(
  v.picklist(['number', 'percent', 'integer']),
  v.description(
    "How an evaluator's numeric values render: ``percent``, ``integer`` or ``number``.",
  ),
)

export type DisplayFormatSchema = v.InferOutput<typeof DisplayFormatSchema>

export const DisplaySpecSchema = v.pipe(
  v.partial(
    v.object({
      format: v.union([DisplayFormatSchema, v.null()]),
      unit: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)), v.null()]),
      decimals: v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)), v.null()]),
      metric: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)), v.null()]),
    }),
  ),
  v.description(
    'How the UI renders an evaluator\'s numeric values (scores, score-scale statistics, goal thresholds).\n\nDisplay only: stored values and computed statistics never change. ``percent`` reads the value as a\nfraction (0.63 renders as 63%), ``integer`` rounds it, ``number`` renders ``decimals`` decimals.\n``unit`` is a free suffix ("s", "ms", "chars"), not allowed with ``percent`` (its ``%`` is the unit).\nAll fields unset = the default rendering.\n\n``metric`` (run evaluators only) names the run evaluator metric this format applies to. Without it, the\nspec formats the main value and is the default format of every metric.',
  ),
)

export type DisplaySpecSchema = v.InferOutput<typeof DisplaySpecSchema>

export const EditScorerRequestSchema = v.partial(
  v.object({
    name: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)), v.null()]),
    description: v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()]),
    config: v.union([LlmJudgeConfigSchema, v.null()]),
  }),
)

export type EditScorerRequestSchema = v.InferOutput<typeof EditScorerRequestSchema>

export const EnumConstraintsSchema = v.partial(
  v.object({ options: v.union([v.array(v.string()), v.null()]) }),
)

export type EnumConstraintsSchema = v.InferOutput<typeof EnumConstraintsSchema>

export const RunOwnershipFilterSchema = v.pipe(
  v.object({
    combinator: v.optional(FilterCombinatorSchema, 'or'),
    creator_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      [],
    ),
    project_ids: v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      [],
    ),
    starred_by_me: v.optional(v.boolean(), false),
  }),
  v.description(
    'OR-able group isolating the "runs I care about" default (created by me OR in my starred projects).\n\nKept separate from the plain generic filters so it can OR internally while still AND-ing with\neverything else. The UI drives it via two sugar chips: "Created by me" writes `creator_ids`, and\n"Starred projects" sets `starred_by_me`. Dropping a chip clears its term and the OR collapses to the\nremaining one; dropping both leaves the group empty (no ownership scoping).\n\n`starred_by_me` is resolved server-side against the caller\'s favorites, so the client never has to\npage through projects to collect starred ids — and a caller with zero starred projects correctly\nmatches no runs (rather than falling through to the whole workspace). `project_ids` remains for\nexplicit, caller-supplied project scoping.',
  ),
)

export type RunOwnershipFilterSchema = v.InferOutput<typeof RunOwnershipFilterSchema>

export const TagFilterSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  values: v.optional(v.array(v.string()), []),
})

export type TagFilterSchema = v.InferOutput<typeof TagFilterSchema>

export const ScoreOperatorSchema = v.picklist(['gt', 'gte', 'lt', 'lte', 'eq'])

export type ScoreOperatorSchema = v.InferOutput<typeof ScoreOperatorSchema>

export const ScoreFilterSchema = v.object({
  evaluator_name: v.string(),
  metric: v.string(),
  operator: ScoreOperatorSchema,
  value: v.union([v.number(), v.string()]),
})

export type ScoreFilterSchema = v.InferOutput<typeof ScoreFilterSchema>

export const ScoreFilterGroupSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  filters: v.optional(v.array(ScoreFilterSchema), []),
})

export type ScoreFilterGroupSchema = v.InferOutput<typeof ScoreFilterGroupSchema>

export const GoalStatusSchema = v.picklist(['passed', 'failed', 'not_evaluated'])

export type GoalStatusSchema = v.InferOutput<typeof GoalStatusSchema>

export const GoalStatusFilterSchema = v.object({
  evaluator_name: v.optional(v.union([v.string(), v.null()])),
  values: v.pipe(v.array(GoalStatusSchema), v.minLength(1)),
})

export type GoalStatusFilterSchema = v.InferOutput<typeof GoalStatusFilterSchema>

export const GoalStatusFilterGroupSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  filters: v.optional(v.array(GoalStatusFilterSchema), []),
})

export type GoalStatusFilterGroupSchema = v.InferOutput<typeof GoalStatusFilterGroupSchema>

export const SystemNameFilterSchema = v.object({
  value: v.string(),
  operator: v.optional(ContentSearchOperatorSchema, 'equals'),
})

export type SystemNameFilterSchema = v.InferOutput<typeof SystemNameFilterSchema>

export const SystemNameFilterGroupSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  filters: v.optional(v.array(SystemNameFilterSchema), []),
})

export type SystemNameFilterGroupSchema = v.InferOutput<typeof SystemNameFilterGroupSchema>

export const SystemParamOperatorSchema = v.picklist(['eq', 'contains', 'gt', 'gte', 'lt', 'lte'])

export type SystemParamOperatorSchema = v.InferOutput<typeof SystemParamOperatorSchema>

export const SystemParamFilterSchema = v.object({
  key: v.string(),
  operator: SystemParamOperatorSchema,
  value: v.union([v.number(), v.string(), v.boolean()]),
})

export type SystemParamFilterSchema = v.InferOutput<typeof SystemParamFilterSchema>

export const SystemParamFilterGroupSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  filters: v.optional(v.array(SystemParamFilterSchema), []),
})

export type SystemParamFilterGroupSchema = v.InferOutput<typeof SystemParamFilterGroupSchema>

export const SystemFilterSchema = v.partial(
  v.object({
    name: v.union([SystemNameFilterGroupSchema, v.null()]),
    params: v.union([SystemParamFilterGroupSchema, v.null()]),
  }),
)

export type SystemFilterSchema = v.InferOutput<typeof SystemFilterSchema>

export const MetadataFilterSchema = v.object({
  key: v.string(),
  operator: SystemParamOperatorSchema,
  value: v.union([v.number(), v.string(), v.boolean()]),
})

export type MetadataFilterSchema = v.InferOutput<typeof MetadataFilterSchema>

export const MetadataFilterGroupSchema = v.object({
  combinator: v.optional(FilterCombinatorSchema, 'and'),
  filters: v.optional(v.array(MetadataFilterSchema), []),
})

export type MetadataFilterGroupSchema = v.InferOutput<typeof MetadataFilterGroupSchema>

export const EvaluationRunFilterInputSchema = v.partial(
  v.object({
    run_ids: v.union([
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.null(),
    ]),
    evaluation_ids: v.union([
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.null(),
    ]),
    creator_ids: v.union([
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.null(),
    ]),
    project_ids: v.union([
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.null(),
    ]),
    ownership: v.union([RunOwnershipFilterSchema, v.null()]),
    tags: v.union([TagFilterSchema, v.null()]),
    score_filters: v.union([ScoreFilterGroupSchema, v.null()]),
    goal_filters: v.union([GoalStatusFilterGroupSchema, v.null()]),
    system: v.union([SystemFilterSchema, v.null()]),
    metadata: v.union([MetadataFilterGroupSchema, v.null()]),
  }),
)

export type EvaluationRunFilterInputSchema = v.InferOutput<typeof EvaluationRunFilterInputSchema>

export const EvaluationRunScoreV2Schema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  value: v.union([JsonValueSchema, v.null()]),
  rationale: v.optional(v.union([v.string(), v.null()])),
  metadata_: v.record(v.string(), JsonValueSchema),
  status: v.string(),
  error: v.optional(v.union([v.string(), v.null()])),
})

export type EvaluationRunScoreV2Schema = v.InferOutput<typeof EvaluationRunScoreV2Schema>

export const NumericStatisticsSchema = v.object({
  type: v.optional(v.literal('numeric'), 'numeric'),
  values: v.optional(v.union([v.array(ScalarStatisticValueSchema), v.null()])),
  sample_count: v.optional(v.pipe(v.number(), v.integer()), 0),
  avg: v.optional(v.union([v.number(), v.null()])),
  min: v.optional(v.union([v.number(), v.null()])),
  max: v.optional(v.union([v.number(), v.null()])),
  std: v.optional(v.union([v.number(), v.null()])),
  count: v.optional(v.pipe(v.number(), v.integer()), 0),
  expected_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  task_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  scorer_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  std_error: v.optional(v.union([v.number(), v.null()])),
})

export type NumericStatisticsSchema = v.InferOutput<typeof NumericStatisticsSchema>

export const UnsupportedStatisticsSchema = v.object({
  type: v.optional(v.literal('unsupported'), 'unsupported'),
  count: v.pipe(v.number(), v.integer()),
  expected_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  task_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  scorer_error_count: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type UnsupportedStatisticsSchema = v.InferOutput<typeof UnsupportedStatisticsSchema>

export const EvaluatorStatisticsSchema = v.union([
  NumericStatisticsSchema,
  CategoricalStatisticsSchema,
  UnsupportedStatisticsSchema,
])

export type EvaluatorStatisticsSchema = v.InferOutput<typeof EvaluatorStatisticsSchema>

export const GoalResultItemSchema = v.object({
  metric: v.string(),
  operator: v.string(),
  target: v.optional(v.union([v.number(), v.null()])),
  target_min: v.optional(v.union([v.number(), v.null()])),
  target_max: v.optional(v.union([v.number(), v.null()])),
  actual: v.number(),
  passed: v.boolean(),
  direction: v.optional(v.union([v.picklist(['higher_is_better', 'lower_is_better']), v.null()])),
  coverage: v.optional(v.union([v.number(), v.null()])),
  min_coverage: v.optional(v.union([v.number(), v.null()])),
})

export type GoalResultItemSchema = v.InferOutput<typeof GoalResultItemSchema>

export const MissingGoalItemSchema = v.pipe(
  v.object({
    metric: v.string(),
    operator: v.string(),
    target: v.optional(v.union([v.number(), v.null()])),
    target_min: v.optional(v.union([v.number(), v.null()])),
    target_max: v.optional(v.union([v.number(), v.null()])),
    message: v.string(),
  }),
  v.description(
    'A goal that fails with no number to show: a run evaluator goal on a metric the scorer did not return,\nor a goal whose statistic has no value and whose coverage is below its ``min_coverage``.\n\nKept out of ``results`` so ``GoalResultItem.actual`` stays a number for clients that require one.',
  ),
)

export type MissingGoalItemSchema = v.InferOutput<typeof MissingGoalItemSchema>

export const GoalResultSchema = v.object({
  passed: v.union([v.boolean(), v.null()]),
  results: v.array(GoalResultItemSchema),
  missing: v.optional(v.array(MissingGoalItemSchema), []),
})

export type GoalResultSchema = v.InferOutput<typeof GoalResultSchema>

export const EvaluationRunGenerationV2Schema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  output: v.union([JsonValueSchema, v.null()]),
  metadata_: v.record(v.string(), JsonValueSchema),
  status: v.string(),
  error: v.optional(v.union([v.string(), v.null()])),
  scores: v.optional(v.record(v.string(), v.array(EvaluationRunScoreV2Schema)), {}),
  statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
  goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
})

export type EvaluationRunGenerationV2Schema = v.InferOutput<typeof EvaluationRunGenerationV2Schema>

export const EvaluationRunOutputRecordV2Schema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  metadata_: v.record(v.string(), JsonValueSchema),
  record_info: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  generations: v.optional(v.array(EvaluationRunGenerationV2Schema), []),
  statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
  goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
})

export type EvaluationRunOutputRecordV2Schema = v.InferOutput<
  typeof EvaluationRunOutputRecordV2Schema
>

export const RecordSortFieldSchema = v.literal('created_at')

export type RecordSortFieldSchema = v.InferOutput<typeof RecordSortFieldSchema>

export const SortDirectionSchema = v.picklist(['asc', 'desc'])

export type SortDirectionSchema = v.InferOutput<typeof SortDirectionSchema>

export const FieldSortInputSchema = v.object({
  kind: v.optional(v.literal('field'), 'field'),
  field: RecordSortFieldSchema,
  direction: v.optional(SortDirectionSchema, 'asc'),
})

export type FieldSortInputSchema = v.InferOutput<typeof FieldSortInputSchema>

export const NumericScoreMetricSchema = v.picklist(['avg', 'min', 'max', 'std'])

export type NumericScoreMetricSchema = v.InferOutput<typeof NumericScoreMetricSchema>

export const ScoreSortInputSchema = v.object({
  kind: v.optional(v.literal('score'), 'score'),
  evaluator_name: v.string(),
  metric: v.optional(NumericScoreMetricSchema, 'avg'),
  direction: v.optional(SortDirectionSchema, 'asc'),
})

export type ScoreSortInputSchema = v.InferOutput<typeof ScoreSortInputSchema>

export const EvaluationRunRecordFilterInputSchema = v.partial(
  v.object({
    input_filters: v.union([ContentSearchFilterGroupSchema, v.null()]),
    output_filters: v.union([ContentSearchFilterGroupSchema, v.null()]),
    score_filters: v.union([ScoreFilterGroupSchema, v.null()]),
    goal_filters: v.union([GoalStatusFilterGroupSchema, v.null()]),
    sort: v.union([
      v.union([
        v.intersect([FieldSortInputSchema, v.object({ kind: v.literal('field') })]),
        v.intersect([ScoreSortInputSchema, v.object({ kind: v.literal('score') })]),
      ]),
      v.null(),
    ]),
  }),
)

export type EvaluationRunRecordFilterInputSchema = v.InferOutput<
  typeof EvaluationRunRecordFilterInputSchema
>

export const EvaluationRunRecordV2ResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  input: JsonValueSchema,
  dataset_record_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  output_record: v.optional(v.union([EvaluationRunOutputRecordV2Schema, v.null()])),
})

export type EvaluationRunRecordV2ResponseSchema = v.InferOutput<
  typeof EvaluationRunRecordV2ResponseSchema
>

export const ScoreMetricSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    value: v.union([v.pipe(v.number(), v.integer()), v.number()]),
  }),
  v.description(
    'One named number of a run evaluator score. Stored and sent as an ordered list (JSONB keeps no key order).',
  ),
)

export type ScoreMetricSchema = v.InferOutput<typeof ScoreMetricSchema>

export const EvaluationRunRunScoreV2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    deleted_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    value: v.union([JsonValueSchema, v.null()]),
    rationale: v.optional(v.union([v.string(), v.null()])),
    metadata_: v.record(v.string(), JsonValueSchema),
    status: v.string(),
    error: v.optional(v.union([v.string(), v.null()])),
    metrics: v.optional(v.array(ScoreMetricSchema), []),
  }),
  v.description("A run evaluator's score: a per-record score plus its metrics."),
)

export type EvaluationRunRunScoreV2Schema = v.InferOutput<typeof EvaluationRunRunScoreV2Schema>

export const SimpleNumericStatisticSpecSchema = v.pipe(
  v.object({
    kind: v.picklist(['avg', 'sum', 'min', 'max', 'std', 'count']),
    weight_key: v.optional(v.union([v.string(), v.null()])),
    goal: v.optional(v.union([GoalSpecSchema, v.null()])),
  }),
  v.description(
    "A scalar numeric reduction (``avg``/``sum``/``min``/``max``/``std``/``count``).\n\n``weight_key`` (``avg`` only) turns the mean into a weighted mean, ``sum(w * x) / sum(w)``, where\neach score's weight ``w`` is read from its ``metadata`` under that key. Scores whose weight is\nmissing, non-numeric or negative are left out of that statistic.",
  ),
)

export type SimpleNumericStatisticSpecSchema = v.InferOutput<
  typeof SimpleNumericStatisticSpecSchema
>

export const PercentileStatisticSpecSchema = v.pipe(
  v.object({
    kind: v.optional(v.literal('percentile'), 'percentile'),
    percentile: v.union([v.number(), v.pipe(v.number(), v.integer())]),
    goal: v.optional(v.union([GoalSpecSchema, v.null()])),
  }),
  v.description(
    'The ``p``-th percentile (``0 &lt;= p &lt;= 100``), computed with the type-7 algorithm.',
  ),
)

export type PercentileStatisticSpecSchema = v.InferOutput<typeof PercentileStatisticSpecSchema>

export const PassStatisticSpecSchema = v.pipe(
  v.object({
    kind: v.picklist(['pass_at', 'pass_k']),
    k: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    threshold: v.union([v.number(), v.pipe(v.number(), v.integer())]),
    goal: v.optional(v.union([GoalSpecSchema, v.null()])),
  }),
  v.description(
    'A pass statistic over the generations of each output record (``pass_at`` = pass@k,\n``pass_k`` = pass^k).\n\nA pass statistic counts GENERATIONS, not scores (the recompute path carries each score\'s\n``output_record_id`` and its generation id). A generation scored several times\n(``num_scores > 1``) takes the mean of its successful numeric scores and passes when that mean is\n``>= threshold``. With ``n`` generations that have a successful score and ``c`` passing ones on\none record, ``pass_at`` contributes ``1 - C(n-c, k)/C(n, k)`` and ``pass_k`` contributes\n``C(c, k)/C(n, k)`` (the unbiased Codex / tau-bench estimators; with ``n = k`` they reduce to\n"any passed" / "all passed"). Records with ``n &lt; k`` are excluded, so a record with an errored\ngeneration (no successful score) drops out when ``k = num_generations``. The value is the mean\nover the included records, with ``sample_count`` = their number (``None`` when none).\n\n``k`` must be an explicit integer >= 1: the SDKs resolve ``k=None`` (the run\'s\n``num_generations``) before the declaration reaches the backend.',
  ),
)

export type PassStatisticSpecSchema = v.InferOutput<typeof PassStatisticSpecSchema>

export const MetricDirectionSpecSchema = v.pipe(
  v.object({
    metric: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    direction: v.picklist(['maximize', 'minimize']),
  }),
  v.description(
    "Which way a run evaluator metric improves. The main value's direction stays the evaluator's ``direction``.",
  ),
)

export type MetricDirectionSpecSchema = v.InferOutput<typeof MetricDirectionSpecSchema>

export const EvaluatorV2Schema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  tags: v.array(v.string()),
  num_scores: v.pipe(v.number(), v.integer()),
  goal: v.optional(v.union([GoalSpecSchema, v.null()])),
  aggregate_goal: v.optional(v.union([GoalSpecSchema, v.null()])),
  statistics: v.optional(
    v.union([
      v.array(
        v.union([
          v.intersect([
            SimpleNumericStatisticSpecSchema,
            v.object({ kind: v.picklist(['avg', 'count', 'max', 'min', 'std', 'sum']) }),
          ]),
          v.intersect([PercentileStatisticSpecSchema, v.object({ kind: v.literal('percentile') })]),
          v.intersect([
            ClassificationStatisticSpecSchema,
            v.object({ kind: v.picklist(['f1', 'precision', 'recall']) }),
          ]),
          v.intersect([
            PassStatisticSpecSchema,
            v.object({ kind: v.picklist(['pass_at', 'pass_k']) }),
          ]),
        ]),
      ),
      v.null(),
    ]),
  ),
  weight: v.optional(v.number(), 1),
  direction: v.optional(v.union([v.picklist(['maximize', 'minimize']), v.null()])),
  min_value: v.optional(v.union([v.number(), v.null()])),
  max_value: v.optional(v.union([v.number(), v.null()])),
  display: v.optional(v.union([v.array(DisplaySpecSchema), v.null()])),
  goals: v.optional(v.union([v.array(GoalSpecSchema), v.null()])),
  metric_directions: v.optional(v.union([v.array(MetricDirectionSpecSchema), v.null()])),
})

export type EvaluatorV2Schema = v.InferOutput<typeof EvaluatorV2Schema>

export const SystemV2Schema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  name: v.string(),
  params: v.record(
    v.string(),
    v.union([v.string(), v.pipe(v.number(), v.integer()), v.number(), v.boolean()]),
  ),
  kind: v.optional(v.string(), 'custom'),
  spec: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
})

export type SystemV2Schema = v.InferOutput<typeof SystemV2Schema>

export const RunOptimizationRefSchema = v.pipe(
  v.object({
    optimization_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
  }),
  v.description(
    'Typed run→optimization back-ref, derived at read from the optimization_run link.\n\nNot stored on the run (single source of truth = optimization_run); lets a run row show\nits optimization (id + name) without an extra request per run.',
  ),
)

export type RunOptimizationRefSchema = v.InferOutput<typeof RunOptimizationRefSchema>

export const EvaluationRunV2ResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  evaluation_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  tags: v.array(v.string()),
  metadata_: v.record(v.string(), JsonValueSchema),
  num_generations: v.pipe(v.number(), v.integer()),
  run_info: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  status: v.optional(v.string(), 'completed'),
  record_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
      ),
    ),
  ),
  failed_record_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
      ),
    ),
  ),
  dataset_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  dataset_query: v.optional(v.union([DatasetQuerySchema, v.null()])),
  evaluators: v.array(EvaluatorV2Schema),
  run_evaluators: v.optional(v.array(EvaluatorV2Schema), []),
  system: v.optional(v.union([SystemV2Schema, v.null()])),
  statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
  goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
  passed: v.optional(v.union([v.boolean(), v.null()])),
  run_scores: v.optional(v.record(v.string(), EvaluationRunRunScoreV2Schema), {}),
  optimization: v.optional(v.union([RunOptimizationRefSchema, v.null()])),
})

export type EvaluationRunV2ResponseSchema = v.InferOutput<typeof EvaluationRunV2ResponseSchema>

export const RunEvaluationSummarySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  slug: v.string(),
})

export type RunEvaluationSummarySchema = v.InferOutput<typeof RunEvaluationSummarySchema>

export const RunProjectSummarySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  slug: v.string(),
})

export type RunProjectSummarySchema = v.InferOutput<typeof RunProjectSummarySchema>

export const EvaluationRunV2WithRefsResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  evaluation_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  tags: v.array(v.string()),
  metadata_: v.record(v.string(), JsonValueSchema),
  num_generations: v.pipe(v.number(), v.integer()),
  run_info: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  status: v.optional(v.string(), 'completed'),
  record_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Records whose results were uploaded so far, failed or not. Null for runs created before this counter existed.',
      ),
    ),
  ),
  failed_record_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'Records whose task or at least one score failed, out of `record_count`. Failed tasks and scores are left out of `statistics`, `goal_results` and `passed`. Null for runs created before this counter existed.',
      ),
    ),
  ),
  dataset_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  dataset_query: v.optional(v.union([DatasetQuerySchema, v.null()])),
  evaluators: v.array(EvaluatorV2Schema),
  run_evaluators: v.optional(v.array(EvaluatorV2Schema), []),
  system: v.optional(v.union([SystemV2Schema, v.null()])),
  statistics: v.optional(v.record(v.string(), EvaluatorStatisticsSchema), {}),
  goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
  passed: v.optional(v.union([v.boolean(), v.null()])),
  run_scores: v.optional(v.record(v.string(), EvaluationRunRunScoreV2Schema), {}),
  optimization: v.optional(v.union([RunOptimizationRefSchema, v.null()])),
  evaluation: v.optional(v.union([RunEvaluationSummarySchema, v.null()])),
  project: v.optional(v.union([RunProjectSummarySchema, v.null()])),
})

export type EvaluationRunV2WithRefsResponseSchema = v.InferOutput<
  typeof EvaluationRunV2WithRefsResponseSchema
>

export const EvaluationV2Schema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  slug: v.string(),
  description: v.union([v.string(), v.null()]),
  tags: v.array(v.string()),
  metadata_: v.record(v.string(), JsonValueSchema),
  is_favorite: v.optional(v.boolean(), false),
})

export type EvaluationV2Schema = v.InferOutput<typeof EvaluationV2Schema>

export const PaginatedResultEvaluationV2Schema = v.object({
  results: v.optional(v.array(EvaluationV2Schema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultEvaluationV2Schema = v.InferOutput<
  typeof PaginatedResultEvaluationV2Schema
>

export const EvaluationsV2Schema = v.object({ evaluations: PaginatedResultEvaluationV2Schema })

export type EvaluationsV2Schema = v.InferOutput<typeof EvaluationsV2Schema>

export const PipelineConfigHeaderSchema = v.partial(
  v.strictObject({ value: v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]) }),
)

export type PipelineConfigHeaderSchema = v.InferOutput<typeof PipelineConfigHeaderSchema>

export const OTLPDestinationSchema = v.strictObject({
  protocol: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
  endpoint: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  insecure: v.optional(v.boolean(), false),
  headers: v.optional(v.record(v.string(), PipelineConfigHeaderSchema)),
})

export type OTLPDestinationSchema = v.InferOutput<typeof OTLPDestinationSchema>

export const ExportDefinitionV1Schema = v.strictObject({ destination: OTLPDestinationSchema })

export type ExportDefinitionV1Schema = v.InferOutput<typeof ExportDefinitionV1Schema>

export const FloatConstraintsSchema = v.partial(
  v.object({ min: v.union([v.number(), v.null()]), max: v.union([v.number(), v.null()]) }),
)

export type FloatConstraintsSchema = v.InferOutput<typeof FloatConstraintsSchema>

export const GetLogFieldOptionsSchema = v.object({
  options: v.union([v.array(v.string()), v.null()]),
})

export type GetLogFieldOptionsSchema = v.InferOutput<typeof GetLogFieldOptionsSchema>

export const MetricAggregationSchema = v.picklist([
  'count',
  'count_distinct',
  'sum',
  'avg',
  'min',
  'max',
  'p50',
  'p90',
  'p95',
  'p99',
])

export type MetricAggregationSchema = v.InferOutput<typeof MetricAggregationSchema>

export const OtelFieldDefinitionSchema = v.object({
  name: v.string(),
  label: v.string(),
  type: v.picklist(['ENUM', 'TEXT', 'INT', 'FLOAT', 'BOOL', 'TIMESTAMP', 'ARRAY', 'MAP']),
  group: v.optional(v.union([v.string(), v.null()])),
  source_attribute_key: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      ),
    ),
  ),
  supported_operators: v.pipe(
    v.array(
      v.picklist([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'like',
        'ilike',
        'not_like',
        'not_ilike',
        'between',
        'not_between',
        'in',
        'not_in',
        'exists',
        'not_exists',
        'regexp',
        'not_regexp',
        'contains',
        'not_contains',
        'has',
        'hasAny',
        'hasAll',
        'hasToken',
      ]),
    ),
    v.metadata({ readOnly: true }),
  ),
  supported_aggregations: v.pipe(v.array(MetricAggregationSchema), v.metadata({ readOnly: true })),
})

export type OtelFieldDefinitionSchema = v.InferOutput<typeof OtelFieldDefinitionSchema>

export const GetLogFieldsSchema = v.object({
  field_definitions: v.array(OtelFieldDefinitionSchema),
})

export type GetLogFieldsSchema = v.InferOutput<typeof GetLogFieldsSchema>

export const GetLogSchema = v.object({
  customer_id: v.string(),
  organization_id: v.string(),
  workspace_id: v.string(),
  user_id: v.string(),
  service_account_id: v.optional(v.string(), ''),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trace_id: v.string(),
  span_id: v.string(),
  trace_flags: v.pipe(v.number(), v.integer()),
  severity_text: v.string(),
  severity_number: v.pipe(v.number(), v.integer()),
  service_name: v.string(),
  body: v.string(),
  event_name: v.string(),
  resource_schema_url: v.string(),
  resource_attributes: v.record(v.string(), v.string()),
  scope_schema_url: v.string(),
  scope_name: v.string(),
  scope_version: v.string(),
  scope_attributes: v.record(v.string(), v.string()),
  log_attributes: v.record(v.string(), v.string()),
})

export type GetLogSchema = v.InferOutput<typeof GetLogSchema>

export const FeedResultGetLogSchema = v.partial(
  v.object({
    results: v.array(GetLogSchema),
    next: v.union([v.string(), v.null()]),
    cursor: v.union([v.string(), v.null()]),
  }),
)

export type FeedResultGetLogSchema = v.InferOutput<typeof FeedResultGetLogSchema>

export const GetLogsSchema = v.object({ logs: FeedResultGetLogSchema })

export type GetLogsSchema = v.InferOutput<typeof GetLogsSchema>

export const OtelEnumFieldDefinitionSchema = v.object({
  name: v.string(),
  label: v.string(),
  type: v.optional(v.literal('ENUM'), 'ENUM'),
  group: v.optional(v.union([v.string(), v.null()])),
  source_attribute_key: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      ),
    ),
  ),
  constraints: v.optional(v.union([EnumConstraintsSchema, v.null()])),
  supported_operators: v.pipe(
    v.array(
      v.picklist([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'like',
        'ilike',
        'not_like',
        'not_ilike',
        'between',
        'not_between',
        'in',
        'not_in',
        'exists',
        'not_exists',
        'regexp',
        'not_regexp',
        'contains',
        'not_contains',
        'has',
        'hasAny',
        'hasAll',
        'hasToken',
      ]),
    ),
    v.metadata({ readOnly: true }),
  ),
  supported_aggregations: v.pipe(v.array(MetricAggregationSchema), v.metadata({ readOnly: true })),
})

export type OtelEnumFieldDefinitionSchema = v.InferOutput<typeof OtelEnumFieldDefinitionSchema>

export const OtelFloatFieldDefinitionSchema = v.object({
  name: v.string(),
  label: v.string(),
  type: v.optional(v.literal('FLOAT'), 'FLOAT'),
  group: v.optional(v.union([v.string(), v.null()])),
  source_attribute_key: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Raw OpenTelemetry attribute key this field is projected from, whether a span attribute (e.g. `gen_ai.request.model` for `request_model`) or a resource attribute (e.g. `service.name` for `service_name`). None when the field is a native OTLP field (like `span_name` or `trace_id`) or a nested attribute map (like `span_attributes`).',
      ),
    ),
  ),
  constraints: v.optional(v.union([FloatConstraintsSchema, v.null()])),
  supported_operators: v.pipe(
    v.array(
      v.picklist([
        'eq',
        'neq',
        'lt',
        'lte',
        'gt',
        'gte',
        'like',
        'ilike',
        'not_like',
        'not_ilike',
        'between',
        'not_between',
        'in',
        'not_in',
        'exists',
        'not_exists',
        'regexp',
        'not_regexp',
        'contains',
        'not_contains',
        'has',
        'hasAny',
        'hasAll',
        'hasToken',
      ]),
    ),
    v.metadata({ readOnly: true }),
  ),
  supported_aggregations: v.pipe(v.array(MetricAggregationSchema), v.metadata({ readOnly: true })),
})

export type OtelFloatFieldDefinitionSchema = v.InferOutput<typeof OtelFloatFieldDefinitionSchema>

export const GetPipelineResultFieldsSchema = v.object({
  field_definitions: v.array(
    v.union([
      v.intersect([OtelEnumFieldDefinitionSchema, v.object({ type: v.literal('ENUM') })]),
      v.intersect([OtelFloatFieldDefinitionSchema, v.object({ type: v.literal('FLOAT') })]),
    ]),
  ),
})

export type GetPipelineResultFieldsSchema = v.InferOutput<typeof GetPipelineResultFieldsSchema>

export const PipelineResultSchema = v.object({
  trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
  span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
  span_name: v.string(),
  operation_name: v.string(),
  tool_name: v.string(),
  duration_ns: v.pipe(v.number(), v.integer()),
  evaluated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  judge_scores: v.record(v.string(), v.number()),
  judge_labels: v.record(v.string(), v.string()),
  judge_explanations: v.record(v.string(), v.string()),
})

export type PipelineResultSchema = v.InferOutput<typeof PipelineResultSchema>

export const FeedResultGetPipelineResultSchema = v.partial(
  v.object({
    results: v.array(PipelineResultSchema),
    next: v.union([v.string(), v.null()]),
    cursor: v.union([v.string(), v.null()]),
  }),
)

export type FeedResultGetPipelineResultSchema = v.InferOutput<
  typeof FeedResultGetPipelineResultSchema
>

export const GetPipelineResultsSchema = v.object({
  pipeline_results: FeedResultGetPipelineResultSchema,
})

export type GetPipelineResultsSchema = v.InferOutput<typeof GetPipelineResultsSchema>

export const GetSpanEvaluationFieldOptionsSchema = v.object({
  options: v.union([v.array(v.string()), v.null()]),
})

export type GetSpanEvaluationFieldOptionsSchema = v.InferOutput<
  typeof GetSpanEvaluationFieldOptionsSchema
>

export const GetSpanEvaluationFieldsSchema = v.object({
  field_definitions: v.array(OtelFieldDefinitionSchema),
})

export type GetSpanEvaluationFieldsSchema = v.InferOutput<typeof GetSpanEvaluationFieldsSchema>

export const GetSpanEvaluationSchema = v.object({
  customer_id: v.string(),
  organization_id: v.string(),
  workspace_id: v.string(),
  user_id: v.string(),
  service_account_id: v.optional(v.string(), ''),
  trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
  span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
  response_id: v.string(),
  conversation_id: v.string(),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  evaluation_name: v.string(),
  score_value: v.number(),
  score_label: v.string(),
  explanation: v.string(),
  metadata: v.record(v.string(), v.string()),
})

export type GetSpanEvaluationSchema = v.InferOutput<typeof GetSpanEvaluationSchema>

export const FeedResultGetSpanEvaluationSchema = v.partial(
  v.object({
    results: v.array(GetSpanEvaluationSchema),
    next: v.union([v.string(), v.null()]),
    cursor: v.union([v.string(), v.null()]),
  }),
)

export type FeedResultGetSpanEvaluationSchema = v.InferOutput<
  typeof FeedResultGetSpanEvaluationSchema
>

export const GetSpanEvaluationsSchema = v.object({
  span_evaluations: FeedResultGetSpanEvaluationSchema,
})

export type GetSpanEvaluationsSchema = v.InferOutput<typeof GetSpanEvaluationsSchema>

export const GetSpanFieldOptionsSchema = v.object({
  options: v.union([v.array(v.string()), v.null()]),
})

export type GetSpanFieldOptionsSchema = v.InferOutput<typeof GetSpanFieldOptionsSchema>

export const GetSpanFieldsSchema = v.object({
  field_definitions: v.array(OtelFieldDefinitionSchema),
})

export type GetSpanFieldsSchema = v.InferOutput<typeof GetSpanFieldsSchema>

export const GetSpanSchema = v.object({
  customer_id: v.string(),
  organization_id: v.string(),
  workspace_id: v.string(),
  user_id: v.string(),
  service_account_id: v.optional(v.string(), ''),
  trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
  span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
  parent_span_id: v.string(),
  trace_state: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  duration_ns: v.pipe(v.number(), v.integer()),
  span_name: v.string(),
  span_kind: v.string(),
  service_name: v.string(),
  status_code: v.picklist(['Error', 'Ok', 'Unset']),
  status_message: v.string(),
  error_type: v.string(),
  operation_name: v.string(),
  provider_name: v.string(),
  request_model: v.string(),
  response_model: v.string(),
  response_id: v.string(),
  output_type: v.string(),
  conversation_id: v.string(),
  data_source_id: v.string(),
  agent_id: v.string(),
  agent_name: v.string(),
  agent_version: v.string(),
  agent_description: v.string(),
  workflow_name: v.string(),
  prompt_name: v.string(),
  tool_name: v.string(),
  tool_type: v.string(),
  tool_call_id: v.string(),
  input_messages: v.string(),
  output_messages: v.string(),
  system_instructions: v.string(),
  tool_definitions: v.string(),
  tool_call_arguments: v.string(),
  tool_call_result: v.string(),
  request_choice_count: v.pipe(v.number(), v.integer()),
  request_max_tokens: v.pipe(v.number(), v.integer()),
  request_temperature: v.union([v.number(), v.null()]),
  request_top_p: v.union([v.number(), v.null()]),
  request_top_k: v.union([v.number(), v.null()]),
  request_presence_penalty: v.union([v.number(), v.null()]),
  request_frequency_penalty: v.union([v.number(), v.null()]),
  request_seed: v.pipe(v.number(), v.integer()),
  request_stop_sequences: v.array(v.string()),
  request_encoding_formats: v.array(v.string()),
  response_finish_reasons: v.array(v.string()),
  usage_input_tokens: v.pipe(v.number(), v.integer()),
  usage_output_tokens: v.pipe(v.number(), v.integer()),
  usage_cache_read_input_tokens: v.pipe(v.number(), v.integer()),
  usage_cache_creation_input_tokens: v.pipe(v.number(), v.integer()),
  resource_attributes: v.record(v.string(), v.string()),
  span_attributes: v.record(v.string(), v.string()),
  scope_name: v.string(),
  scope_version: v.string(),
})

export type GetSpanSchema = v.InferOutput<typeof GetSpanSchema>

export const FeedResultGetSpanSchema = v.partial(
  v.object({
    results: v.array(GetSpanSchema),
    next: v.union([v.string(), v.null()]),
    cursor: v.union([v.string(), v.null()]),
  }),
)

export type FeedResultGetSpanSchema = v.InferOutput<typeof FeedResultGetSpanSchema>

export const GetSpansSchema = v.object({ spans: FeedResultGetSpanSchema })

export type GetSpansSchema = v.InferOutput<typeof GetSpansSchema>

export const GetTraceFieldOptionsSchema = v.object({
  options: v.union([v.array(v.string()), v.null()]),
})

export type GetTraceFieldOptionsSchema = v.InferOutput<typeof GetTraceFieldOptionsSchema>

export const GetTraceFieldsSchema = v.object({
  field_definitions: v.array(OtelFieldDefinitionSchema),
})

export type GetTraceFieldsSchema = v.InferOutput<typeof GetTraceFieldsSchema>

export const GetTraceSchema = v.object({
  customer_id: v.string(),
  organization_id: v.string(),
  workspace_id: v.string(),
  user_id: v.string(),
  service_account_id: v.optional(v.string(), ''),
  trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
  root_span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
  root_span_name: v.string(),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  duration_ns: v.pipe(v.number(), v.integer()),
  service_name: v.string(),
  environment: v.string(),
  conversation_id: v.string(),
  workflow_name: v.string(),
  agent_id: v.string(),
  agent_name: v.string(),
  status_code: v.picklist(['Error', 'Unset']),
  error_count: v.pipe(v.number(), v.integer()),
  span_count: v.pipe(v.number(), v.integer()),
  gen_ai_span_count: v.pipe(v.number(), v.integer()),
  llm_call_count: v.pipe(v.number(), v.integer()),
  tool_call_count: v.pipe(v.number(), v.integer()),
  retrieval_count: v.pipe(v.number(), v.integer()),
  evaluation_count: v.pipe(v.number(), v.integer()),
  input_tokens: v.pipe(v.number(), v.integer()),
  output_tokens: v.pipe(v.number(), v.integer()),
  cache_read_input_tokens: v.pipe(v.number(), v.integer()),
  cache_creation_input_tokens: v.pipe(v.number(), v.integer()),
  models_used: v.array(v.string()),
  tools_used: v.array(v.string()),
  first_turn_last_input_message: v.string(),
  first_turn_last_output_message: v.string(),
  last_turn_last_input_message: v.string(),
  last_turn_last_output_message: v.string(),
})

export type GetTraceSchema = v.InferOutput<typeof GetTraceSchema>

export const FeedResultGetTraceSchema = v.partial(
  v.object({
    results: v.array(GetTraceSchema),
    next: v.union([v.string(), v.null()]),
    cursor: v.union([v.string(), v.null()]),
  }),
)

export type FeedResultGetTraceSchema = v.InferOutput<typeof FeedResultGetTraceSchema>

export const GetTracesSchema = v.object({ traces: FeedResultGetTraceSchema })

export type GetTracesSchema = v.InferOutput<typeof GetTracesSchema>

export const GranularitySchema = v.picklist([
  'auto',
  'second',
  'minute',
  'hour',
  'day',
  'week',
  'month',
])

export type GranularitySchema = v.InferOutput<typeof GranularitySchema>

export const JudgeDefinitionV1Schema = v.pipe(
  v.strictObject({
    model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    prompt: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20000)),
    temperature: v.optional(
      v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1.5)), v.null()]),
    ),
    top_p: v.optional(v.union([v.pipe(v.number(), v.gtValue(0), v.maxValue(1)), v.null()])),
    max_tokens: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    random_seed: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()])),
    result_spec: EvaluationResultSpecSchema,
    mapping: v.optional(v.record(v.string(), v.string())),
    use_cache: v.optional(v.boolean(), true),
  }),
  v.description('The fully materialized LLM judge behavior stored in a pipeline config.'),
)

export type JudgeDefinitionV1Schema = v.InferOutput<typeof JudgeDefinitionV1Schema>

export const PaginatedResultEvaluationRunRecordV2ResponseSchema = v.object({
  results: v.optional(v.array(EvaluationRunRecordV2ResponseSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultEvaluationRunRecordV2ResponseSchema = v.InferOutput<
  typeof PaginatedResultEvaluationRunRecordV2ResponseSchema
>

export const ListEvaluationRunRecordsResponseSchema = v.object({
  records: PaginatedResultEvaluationRunRecordV2ResponseSchema,
})

export type ListEvaluationRunRecordsResponseSchema = v.InferOutput<
  typeof ListEvaluationRunRecordsResponseSchema
>

export const PaginatedResultEvaluationRunV2ResponseSchema = v.object({
  results: v.optional(v.array(EvaluationRunV2ResponseSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultEvaluationRunV2ResponseSchema = v.InferOutput<
  typeof PaginatedResultEvaluationRunV2ResponseSchema
>

export const ListEvaluationRunsResponseSchema = v.object({
  runs: PaginatedResultEvaluationRunV2ResponseSchema,
})

export type ListEvaluationRunsResponseSchema = v.InferOutput<
  typeof ListEvaluationRunsResponseSchema
>

export const OptimizationTrialObservationSchema = v.object({
  observation_type: v.optional(v.union([v.string(), v.null()])),
  score: v.optional(v.union([v.number(), v.null()])),
  metadata: v.optional(v.record(v.string(), JsonValueSchema), {}),
  run: EvaluationRunV2ResponseSchema,
})

export type OptimizationTrialObservationSchema = v.InferOutput<
  typeof OptimizationTrialObservationSchema
>

export const OptimizationTrialWithObservationsSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  optimization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  algorithm_trial_key: v.string(),
  status: v.string(),
  parent_trial_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  hypothesis: v.optional(v.union([v.string(), v.null()])),
  resolution: v.optional(v.union([v.string(), v.null()])),
  metadata_: v.record(v.string(), JsonValueSchema),
  observations: v.optional(v.array(OptimizationTrialObservationSchema), []),
})

export type OptimizationTrialWithObservationsSchema = v.InferOutput<
  typeof OptimizationTrialWithObservationsSchema
>

export const PaginatedResultOptimizationTrialWithObservationsSchema = v.object({
  results: v.optional(v.array(OptimizationTrialWithObservationsSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultOptimizationTrialWithObservationsSchema = v.InferOutput<
  typeof PaginatedResultOptimizationTrialWithObservationsSchema
>

export const ListOptimizationTrialsResponseSchema = v.object({
  trials: PaginatedResultOptimizationTrialWithObservationsSchema,
})

export type ListOptimizationTrialsResponseSchema = v.InferOutput<
  typeof ListOptimizationTrialsResponseSchema
>

export const OptimizationSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  evaluation_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  steer: v.optional(v.union([v.string(), v.null()])),
  tags: v.optional(v.array(v.string()), []),
  algorithm: v.string(),
  status: v.string(),
  source: v.string(),
  workflow_execution_id: v.optional(v.union([v.string(), v.null()])),
  workflow_run_id: v.optional(v.union([v.string(), v.null()])),
  objective_spec: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  config: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  outcome: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
})

export type OptimizationSchema = v.InferOutput<typeof OptimizationSchema>

export const PaginatedResultOptimizationSchema = v.object({
  results: v.optional(v.array(OptimizationSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultOptimizationSchema = v.InferOutput<
  typeof PaginatedResultOptimizationSchema
>

export const ListOptimizationsResponseSchema = v.object({
  optimizations: PaginatedResultOptimizationSchema,
})

export type ListOptimizationsResponseSchema = v.InferOutput<typeof ListOptimizationsResponseSchema>

export const ScorerSummarySchema = v.object({
  slug: v.string(),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  kind: ScorerKindSchema,
  is_ootb: v.boolean(),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ScorerSummarySchema = v.InferOutput<typeof ScorerSummarySchema>

export const PaginatedResultScorerSummarySchema = v.object({
  results: v.optional(v.array(ScorerSummarySchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultScorerSummarySchema = v.InferOutput<
  typeof PaginatedResultScorerSummarySchema
>

export const ListScorersResponseSchema = v.object({ scorers: PaginatedResultScorerSummarySchema })

export type ListScorersResponseSchema = v.InferOutput<typeof ListScorersResponseSchema>

export const MetricDefinitionSchema = v.object({
  measure: v.string(),
  aggregation: MetricAggregationSchema,
})

export type MetricDefinitionSchema = v.InferOutput<typeof MetricDefinitionSchema>

export const ModerationDefinitionV1Schema = v.strictObject({
  model: v.optional(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    'mistral-moderation-latest',
  ),
  target_attributes: v.optional(v.pipe(v.array(v.string()), v.minLength(1)), [
    'gen_ai.input.messages',
    'gen_ai.output.messages',
  ]),
})

export type ModerationDefinitionV1Schema = v.InferOutput<typeof ModerationDefinitionV1Schema>

export const ObservabilityErrorCodeSchema = v.picklist([
  'UNKNOWN_ERROR',
  'VALIDATION_ERROR',
  'AUTH_FORBIDDEN',
  'AUTH_FORBIDDEN_NOT_WORKSPACE_ADMIN',
  'AUTH_FORBIDDEN_WORKSPACE_NOT_FOUND',
  'AUTH_FORBIDDEN_ROLE_NOT_FOUND',
  'AUTH_UNAUTHORIZED',
  'FEATURE_NOT_SUPPORTED',
  'FIELDS_BAD_REQUEST',
  'SEARCH_BAD_REQUEST',
  'DATABASE_ERROR',
  'DATABASE_TIMEOUT',
  'DATABASE_UNAVAILABLE',
  'DATABASE_QUERY_ERROR',
  'SEARCH_FILTER_TO_SQL_CONVERSION_ERROR',
  'JUDGE_CONVERSATION_FORMAT_ERROR',
  'JUDGE_MISTRAL_API_ERROR',
  'JUDGE_MISTRAL_API_TIMEOUT',
  'JUDGE_NAME_ALREADY_EXISTS',
  'JUDGE_NOT_FOUND',
  'JUDGE_DID_NOT_CHANGE',
  'JUDGE_WRITES_FROZEN',
  'DATASET_NOT_FOUND',
  'DATASET_TASK_NOT_FOUND',
  'DATASET_RECORD_NOT_FOUND',
  'DATASET_RECORD_ID_CONFLICT',
  'DATASET_RECORD_FORMAT_ERROR',
  'AGENT_NOT_FOUND',
  'AGENT_MISTRAL_API_ERROR',
  'EVALUATION_NOT_FOUND',
  'EVALUATION_CURRENTLY_RUNNING',
  'EVALUATION_RECORD_NOT_FOUND',
  'EVALUATION_RUN_NOT_FOUND',
  'EVALUATION_RUN_TRANSITION_IS_INVALID',
  'EVALUATION_RUN_TRANSITION_IS_RUNNING_ALREADY',
  'EVALUATION_RUN_TRANSITION_ERROR',
  'EVALUATION_RUN_OUTPUT_RECORD_CONFLICT',
  'EVALUATION_RUN_INPUT_RECORD_CONFLICT',
  'TEMPLATE_ERROR',
  'TEMPLATE_SYNTAX_ERROR',
  'PROJECT_NOT_FOUND',
  'PROJECT_NAME_ALREADY_EXISTS',
  'PIPELINE_CONFIG_NOT_FOUND',
  'PIPELINE_CONFIG_ALREADY_EXISTS',
  'DESTINATION_NOT_FOUND',
  'DESTINATION_ALREADY_EXISTS',
  'PIPELINE_NOT_FOUND',
  'PIPELINE_ALREADY_EXISTS',
  'SCORER_NOT_FOUND',
  'SCORER_ALREADY_EXISTS',
  'SCORER_CONFIG_KIND_MISMATCH',
  'EVALUATION_NAME_ALREADY_EXISTS',
  'OPTIMIZATION_NOT_FOUND',
  'OPTIMIZATION_TRIAL_KEY_ALREADY_EXISTS',
  'OPTIMIZATION_TRIAL_OBSERVATION_ALREADY_EXISTS',
  'TRACES_FILTER_QUERY_PARSE_ERROR',
  'TRACE_NOT_FOUND',
  'SPAN_NOT_FOUND',
  'OCSF_NOT_ENABLED',
])

export type ObservabilityErrorCodeSchema = v.InferOutput<typeof ObservabilityErrorCodeSchema>

export const ObservabilityErrorDetailSchema = v.object({
  message: v.string(),
  error_code: v.union([ObservabilityErrorCodeSchema, v.null()]),
})

export type ObservabilityErrorDetailSchema = v.InferOutput<typeof ObservabilityErrorDetailSchema>

export const ObservabilityErrorSchema = v.object({ detail: ObservabilityErrorDetailSchema })

export type ObservabilityErrorSchema = v.InferOutput<typeof ObservabilityErrorSchema>

export const OptimizationReferenceSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  slug: v.string(),
  name: v.string(),
})

export type OptimizationReferenceSchema = v.InferOutput<typeof OptimizationReferenceSchema>

export const OptimizationDetailSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  evaluation_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  steer: v.optional(v.union([v.string(), v.null()])),
  tags: v.optional(v.array(v.string()), []),
  algorithm: v.string(),
  status: v.string(),
  source: v.string(),
  workflow_execution_id: v.optional(v.union([v.string(), v.null()])),
  workflow_run_id: v.optional(v.union([v.string(), v.null()])),
  objective_spec: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  config: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  outcome: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
  evaluation: v.optional(v.union([OptimizationReferenceSchema, v.null()])),
  project: v.optional(v.union([OptimizationReferenceSchema, v.null()])),
})

export type OptimizationDetailSchema = v.InferOutput<typeof OptimizationDetailSchema>

export const OrderByClauseSchema = v.object({
  field: v.string(),
  direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
})

export type OrderByClauseSchema = v.InferOutput<typeof OrderByClauseSchema>

export const PipelineConfigScopeSchema = v.picklist(['workspace', 'shared'])

export type PipelineConfigScopeSchema = v.InferOutput<typeof PipelineConfigScopeSchema>

export const PipelineKindSchema = v.picklist([
  'detection-v1',
  'moderation-v1',
  'judge-v1',
  'export-v1',
])

export type PipelineKindSchema = v.InferOutput<typeof PipelineKindSchema>

export const PipelineConfigDefinitionSchema = v.union([
  DetectionDefinitionV1Schema,
  ModerationDefinitionV1Schema,
  JudgeDefinitionV1Schema,
  ExportDefinitionV1Schema,
])

export type PipelineConfigDefinitionSchema = v.InferOutput<typeof PipelineConfigDefinitionSchema>

export const PipelineConfigSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  scope: PipelineConfigScopeSchema,
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  slug: v.string(),
  pipeline_kind: PipelineKindSchema,
  selectors: v.array(PipelineConfigSelectorSchema),
  sampling: v.optional(v.union([PipelineConfigSamplingSchema, v.null()])),
  enabled: v.boolean(),
  definition: PipelineConfigDefinitionSchema,
  scorer_slug: v.optional(v.union([v.string(), v.null()])),
  scorer_version: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type PipelineConfigSchema = v.InferOutput<typeof PipelineConfigSchema>

export const PipelineSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    slug: v.string(),
    description: v.union([v.string(), v.null()]),
    selectors: v.array(PipelineConfigSelectorSchema),
    enabled: v.boolean(),
    creator_id: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    pipeline_configs: v.array(PipelineConfigSchema),
  }),
  v.description('Pipeline response schema. Pipelines are hard-deleted — no deleted_at field.'),
)

export type PipelineSchema = v.InferOutput<typeof PipelineSchema>

export const PaginatedResultPipelineSchema = v.object({
  results: v.optional(v.array(PipelineSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultPipelineSchema = v.InferOutput<typeof PaginatedResultPipelineSchema>

export const PipelinesResponseSchema = v.object({ pipelines: PaginatedResultPipelineSchema })

export type PipelinesResponseSchema = v.InferOutput<typeof PipelinesResponseSchema>

export const ProjectEvaluationSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    slug: v.string(),
  }),
  v.description(
    "A lightweight evaluation reference embedded in the projects listing, so the client can render a\nproject's evaluations without firing one request per project.",
  ),
)

export type ProjectEvaluationSummarySchema = v.InferOutput<typeof ProjectEvaluationSummarySchema>

export const ProjectSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  name: v.string(),
  slug: v.string(),
  description: v.union([v.string(), v.null()]),
  is_favorite: v.optional(v.boolean(), false),
  evaluations: v.optional(v.array(ProjectEvaluationSummarySchema), []),
})

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const PaginatedResultProjectSchema = v.object({
  results: v.optional(v.array(ProjectSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultProjectSchema = v.InferOutput<typeof PaginatedResultProjectSchema>

export const ProjectsSchema = v.object({ projects: PaginatedResultProjectSchema })

export type ProjectsSchema = v.InferOutput<typeof ProjectsSchema>

export const RunStatisticsResponseSchema = v.object({
  run_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  statistics: v.record(v.string(), EvaluatorStatisticsSchema),
  goal_results: v.optional(v.record(v.string(), GoalResultSchema), {}),
  passed: v.optional(v.union([v.boolean(), v.null()])),
})

export type RunStatisticsResponseSchema = v.InferOutput<typeof RunStatisticsResponseSchema>

export const PaginatedResultEvaluationRunV2WithRefsResponseSchema = v.object({
  results: v.optional(v.array(EvaluationRunV2WithRefsResponseSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultEvaluationRunV2WithRefsResponseSchema = v.InferOutput<
  typeof PaginatedResultEvaluationRunV2WithRefsResponseSchema
>

export const SearchAllEvaluationRunsResponseSchema = v.object({
  runs: PaginatedResultEvaluationRunV2WithRefsResponseSchema,
})

export type SearchAllEvaluationRunsResponseSchema = v.InferOutput<
  typeof SearchAllEvaluationRunsResponseSchema
>

export const SpanDatasetSourceNamespaceSchema = v.pipe(
  v.picklist(['span_attributes', 'resource_attributes']),
  v.description('Attribute maps that may supply dataset payload values.'),
)

export type SpanDatasetSourceNamespaceSchema = v.InferOutput<
  typeof SpanDatasetSourceNamespaceSchema
>

export const SpanDatasetSourceReferenceSchema = v.object({
  namespace: SpanDatasetSourceNamespaceSchema,
  key: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Literal attribute dictionary key; dots do not denote a nested path.'),
  ),
})

export type SpanDatasetSourceReferenceSchema = v.InferOutput<
  typeof SpanDatasetSourceReferenceSchema
>

export const SpanDatasetMappingSchema = v.object({
  target_field: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Literal top-level key to create in the dataset record payload.'),
  ),
  source_field: SpanDatasetSourceReferenceSchema,
})

export type SpanDatasetMappingSchema = v.InferOutput<typeof SpanDatasetMappingSchema>

export const SpanDatasetMappingContractSchema = v.pipe(
  v.object({ version: v.literal(1), mappings: v.array(SpanDatasetMappingSchema) }),
  v.description(
    'Mapping rules applied independently to every requested telemetry span.\n\nVersion 1 mappings are optional per span: a missing, null, blank-string, or empty-array\nsource omits the target key. JSON object and array strings become structured values;\nscalar-looking and malformed JSON strings remain strings.',
  ),
)

export type SpanDatasetMappingContractSchema = v.InferOutput<
  typeof SpanDatasetMappingContractSchema
>

export const TelemetrySpanReferenceSchema = v.pipe(
  v.object({
    trace_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
    span_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{16}$/)),
  }),
  v.description('Immutable provenance used to identify a telemetry span.'),
)

export type TelemetrySpanReferenceSchema = v.InferOutput<typeof TelemetrySpanReferenceSchema>

export const TimeDimensionSchema = v.object({ granularity: v.optional(GranularitySchema, 'auto') })

export type TimeDimensionSchema = v.InferOutput<typeof TimeDimensionSchema>

export const UpdatePipelineRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    description: v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()]),
    selectors: v.pipe(v.array(PipelineConfigSelectorSchema), v.minLength(1)),
    definitions: v.pipe(v.array(LlmJudgeReferenceSchema), v.minLength(1)),
    enabled: v.boolean(),
  }),
)

export type UpdatePipelineRequestSchema = v.InferOutput<typeof UpdatePipelineRequestSchema>

export const AnnotationsSchema = v.pipe(
  v.partial(
    v.object({
      audience: v.union([v.array(v.picklist(['user', 'assistant'])), v.null()]),
      priority: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
      lastModified: v.union([v.string(), v.null()]),
    }),
  ),
  v.description(
    'Optional annotations the client can use to inform how objects are used or displayed.',
  ),
)

export type AnnotationsSchema = v.InferOutput<typeof AnnotationsSchema>

export const AudioContentSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('audio'), 'audio'),
    data: v.string(),
    mimeType: v.string(),
    annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.description('Audio provided to or from an LLM.'),
)

export type AudioContentSchema = v.InferOutput<typeof AudioContentSchema>

export const AuthDataSchema = v.object({
  client_id: v.string(),
  client_secret: v.optional(
    v.union([v.pipe(v.string(), v.metadata({ writeOnly: true })), v.null()]),
  ),
  client_scopes: v.optional(v.union([v.array(v.string()), v.null()])),
})

export type AuthDataSchema = v.InferOutput<typeof AuthDataSchema>

export const AuthStatusSchema = v.picklist(['valid', 'invalid', 'error'])

export type AuthStatusSchema = v.InferOutput<typeof AuthStatusSchema>

export const AuthUrlResponseSchema = v.object({
  auth_url: v.string(),
  ttl: v.pipe(v.number(), v.integer()),
})

export type AuthUrlResponseSchema = v.InferOutput<typeof AuthUrlResponseSchema>

export const AuthenticationTypeSchema = v.picklist([
  'oauth2',
  'bearer',
  'none',
  'github_app',
  'slack_app',
])

export type AuthenticationTypeSchema = v.InferOutput<typeof AuthenticationTypeSchema>

export const ConsumerTypeSchema = v.picklist(['user', 'org', 'workspace', 'system'])

export type ConsumerTypeSchema = v.InferOutput<typeof ConsumerTypeSchema>

export const HTTPStatusSchema = v.pipe(
  v.union([
    v.literal(100),
    v.literal(101),
    v.literal(102),
    v.literal(103),
    v.literal(200),
    v.literal(201),
    v.literal(202),
    v.literal(203),
    v.literal(204),
    v.literal(205),
    v.literal(206),
    v.literal(207),
    v.literal(208),
    v.literal(226),
    v.literal(300),
    v.literal(301),
    v.literal(302),
    v.literal(303),
    v.literal(304),
    v.literal(305),
    v.literal(307),
    v.literal(308),
    v.literal(400),
    v.literal(401),
    v.literal(402),
    v.literal(403),
    v.literal(404),
    v.literal(405),
    v.literal(406),
    v.literal(407),
    v.literal(408),
    v.literal(409),
    v.literal(410),
    v.literal(411),
    v.literal(412),
    v.literal(413),
    v.literal(414),
    v.literal(415),
    v.literal(416),
    v.literal(417),
    v.literal(418),
    v.literal(421),
    v.literal(422),
    v.literal(423),
    v.literal(424),
    v.literal(425),
    v.literal(426),
    v.literal(428),
    v.literal(429),
    v.literal(431),
    v.literal(451),
    v.literal(500),
    v.literal(501),
    v.literal(502),
    v.literal(503),
    v.literal(504),
    v.literal(505),
    v.literal(506),
    v.literal(507),
    v.literal(508),
    v.literal(510),
    v.literal(511),
  ]),
  v.description(
    'HTTP status codes and reason phrases\n\nStatus codes from the following RFCs are all observed:\n\n    * RFC 7231: Hypertext Transfer Protocol (HTTP/1.1), obsoletes 2616\n    * RFC 6585: Additional HTTP Status Codes\n    * RFC 3229: Delta encoding in HTTP\n    * RFC 4918: HTTP Extensions for WebDAV, obsoletes 2518\n    * RFC 5842: Binding Extensions to WebDAV\n    * RFC 7238: Permanent Redirect\n    * RFC 2295: Transparent Content Negotiation in HTTP\n    * RFC 2774: An HTTP Extension Framework\n    * RFC 7725: An HTTP Status Code to Report Legal Obstacles\n    * RFC 7540: Hypertext Transfer Protocol Version 2 (HTTP/2)\n    * RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)\n    * RFC 8297: An HTTP Status Code for Indicating Hints\n    * RFC 8470: Using Early Data in HTTP',
  ),
)

export type HTTPStatusSchema = v.InferOutput<typeof HTTPStatusSchema>

export const CredentialsStatusErrorReasonSchema = v.picklist([
  'oauth expired',
  'oauth near expiry',
  'empty credentials',
  'blank bearer token',
  'unparsable credentials',
  'you need to reconnect',
  'oauth refresh error',
  'MCP server unreachable',
  'MCP server timed out',
  'MCP server error',
  'unknown error',
])

export type CredentialsStatusErrorReasonSchema = v.InferOutput<
  typeof CredentialsStatusErrorReasonSchema
>

export const CredentialsStatusSchema = v.object({
  status_type: AuthStatusSchema,
  last_checked_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  error_http_code: v.optional(v.union([HTTPStatusSchema, v.null()])),
  error_message: v.optional(v.union([CredentialsStatusErrorReasonSchema, v.null()])),
})

export type CredentialsStatusSchema = v.InferOutput<typeof CredentialsStatusSchema>

export const AuthenticationConfigurationSchema = v.object({
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  authentication_type: AuthenticationTypeSchema,
  scope: ConsumerTypeSchema,
  status: v.optional(v.union([CredentialsStatusSchema, v.null()])),
  is_default: v.optional(v.boolean(), false),
  creator_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
})

export type AuthenticationConfigurationSchema = v.InferOutput<
  typeof AuthenticationConfigurationSchema
>

export const ConnectorAuthenticationHeaderSchema = v.object({
  name: v.string(),
  is_required: v.optional(v.boolean(), true),
  is_secret: v.optional(v.boolean(), true),
})

export type ConnectorAuthenticationHeaderSchema = v.InferOutput<
  typeof ConnectorAuthenticationHeaderSchema
>

export const GlobalHeaderValueSchema = v.pipe(
  v.object({ is_secret: v.optional(v.boolean(), true), value: v.string() }),
  v.description(
    'Value of a connector-wide header. ``value`` is plaintext in memory so create\nround-trips and encryption-at-rest keep the real value; secrets are redacted only\non JSON serialization (API responses).',
  ),
)

export type GlobalHeaderValueSchema = v.InferOutput<typeof GlobalHeaderValueSchema>

export const Oauth2MetadataSecretsSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.union([v.string(), v.null()]),
      client_secret: v.union([v.pipe(v.string(), v.metadata({ writeOnly: true })), v.null()]),
      client_id_issued_at: v.union([v.pipe(v.number(), v.integer()), v.null()]),
      client_secret_expires_at: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    }),
  ),
  v.description(
    "OAuth2 client credentials stored alongside a connector's authentication method.\n\nUsed by OAuth2 and Slack App auth types for token exchange and refresh flows.\nContains the client credentials obtained during OAuth2 Dynamic Client Registration\nor provided at connector creation time.",
  ),
)

export type Oauth2MetadataSecretsSchema = v.InferOutput<typeof Oauth2MetadataSecretsSchema>

export const OAuthMetadataSourceSchema = v.pipe(
  v.picklist(['autodiscovery', 'provided']),
  v.description("How a connector's OAuth server metadata was obtained."),
)

export type OAuthMetadataSourceSchema = v.InferOutput<typeof OAuthMetadataSourceSchema>

export const ExtendedOAuthServerMetadataSchema = v.pipe(
  v.object({
    issuer: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
    authorization_endpoint: v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
    ),
    token_endpoint: v.pipe(v.string(), v.url(), v.minCodePoints(1)),
    registration_endpoint: v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
    ),
    scopes_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    response_types_supported: v.optional(v.array(v.string()), ['code']),
    response_modes_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    grant_types_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    token_endpoint_auth_methods_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    token_endpoint_auth_signing_alg_values_supported: v.optional(
      v.union([v.array(v.string()), v.null()]),
    ),
    service_documentation: v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
    ),
    ui_locales_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    op_policy_uri: v.optional(v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()])),
    op_tos_uri: v.optional(v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()])),
    revocation_endpoint: v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
    ),
    revocation_endpoint_auth_methods_supported: v.optional(
      v.union([v.array(v.string()), v.null()]),
    ),
    revocation_endpoint_auth_signing_alg_values_supported: v.optional(
      v.union([v.array(v.string()), v.null()]),
    ),
    introspection_endpoint: v.optional(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.null()]),
    ),
    introspection_endpoint_auth_methods_supported: v.optional(
      v.union([v.array(v.string()), v.null()]),
    ),
    introspection_endpoint_auth_signing_alg_values_supported: v.optional(
      v.union([v.array(v.string()), v.null()]),
    ),
    code_challenge_methods_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    client_id_metadata_document_supported: v.optional(v.union([v.boolean(), v.null()])),
    authorization_response_iss_parameter_supported: v.optional(v.union([v.boolean(), v.null()])),
    authorization_grant_profiles_supported: v.optional(v.union([v.array(v.string()), v.null()])),
    x_source: v.optional(v.union([OAuthMetadataSourceSchema, v.null()])),
    x_resource_url: v.optional(v.union([v.string(), v.null()])),
    x_scope: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description(
    'Custom superset of RFC 8414 OAuth 2.0 Authorization Server Metadata.\n\nStored at connector creation time (provided for HTTP connectors, discovered via .well-known for MCP).\nMirrors the shape of .well-known/oauth-authorization-server responses.',
  ),
)

export type ExtendedOAuthServerMetadataSchema = v.InferOutput<
  typeof ExtendedOAuthServerMetadataSchema
>

export const AuthenticationMethodCreateOrUpdateRequestSchema = v.object({
  method_type: v.pipe(
    AuthenticationTypeSchema,
    v.description('The type of authentication method (e.g. oauth2, bearer, none).'),
  ),
  headers: v.optional(
    v.pipe(
      v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
      v.description('Set of headers to connect to the connector'),
    ),
  ),
  global_headers: v.pipe(
    v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
    v.description(
      'Connector-wide headers keyed by header name, applied to every credential. Secret values are encrypted at rest and never returned in clear.',
    ),
  ),
  oauth2_metadata_secrets: v.optional(
    v.pipe(
      v.union([Oauth2MetadataSecretsSchema, v.null()]),
      v.description('New OAuth2 client credentials (client_id and client_secret).'),
    ),
  ),
  oauth2_server_metadata: v.optional(
    v.pipe(
      v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
      v.description('New OAuth2 authorization server metadata.'),
    ),
  ),
})

export type AuthenticationMethodCreateOrUpdateRequestSchema = v.InferOutput<
  typeof AuthenticationMethodCreateOrUpdateRequestSchema
>

export const BearerAuthMethodSchema = v.strictObject({
  method_type: v.optional(v.literal('bearer'), 'bearer'),
  headers: v.optional(
    v.pipe(
      v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
      v.description('Optional additional headers sent with requests.'),
    ),
  ),
})

export type BearerAuthMethodSchema = v.InferOutput<typeof BearerAuthMethodSchema>

export const BlobResourceContentsSchema = v.pipe(
  v.object({
    uri: v.string(),
    mimeType: v.optional(v.union([v.string(), v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
    blob: v.string(),
  }),
  v.description('Binary contents of a resource.'),
)

export type BlobResourceContentsSchema = v.InferOutput<typeof BlobResourceContentsSchema>

export const SamplingContextCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Capability for context inclusion during sampling.\n\nIndicates support for non-'none' values in the includeContext parameter.\nSOFT-DEPRECATED: New implementations should use tools parameter instead.",
  ),
)

export type SamplingContextCapabilitySchema = v.InferOutput<typeof SamplingContextCapabilitySchema>

export const SamplingToolsCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Capability indicating support for tool calling during sampling.\n\nWhen present in ClientCapabilities.sampling, indicates that the client\nsupports the tools and toolChoice parameters in sampling requests.',
  ),
)

export type SamplingToolsCapabilitySchema = v.InferOutput<typeof SamplingToolsCapabilitySchema>

export const SamplingCapabilitySchema = v.pipe(
  v.partial(
    v.object({
      context: v.union([SamplingContextCapabilitySchema, v.null()]),
      tools: v.union([SamplingToolsCapabilitySchema, v.null()]),
    }),
  ),
  v.description(
    'Sampling capability structure. Deprecated in 2026-07-28 (SEP-2577); shape unchanged.',
  ),
)

export type SamplingCapabilitySchema = v.InferOutput<typeof SamplingCapabilitySchema>

export const FormElicitationCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for form mode elicitation.'),
)

export type FormElicitationCapabilitySchema = v.InferOutput<typeof FormElicitationCapabilitySchema>

export const UrlElicitationCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for URL mode elicitation (2025-11-25+).'),
)

export type UrlElicitationCapabilitySchema = v.InferOutput<typeof UrlElicitationCapabilitySchema>

export const ElicitationCapabilitySchema = v.pipe(
  v.partial(
    v.object({
      form: v.union([FormElicitationCapabilitySchema, v.null()]),
      url: v.union([UrlElicitationCapabilitySchema, v.null()]),
    }),
  ),
  v.description(
    'Capability for elicitation operations.\n\nClients must support at least one mode (form or url).',
  ),
)

export type ElicitationCapabilitySchema = v.InferOutput<typeof ElicitationCapabilitySchema>

export const RootsCapabilitySchema = v.pipe(
  v.partial(v.object({ listChanged: v.union([v.boolean(), v.null()]) })),
  v.description(
    'Capability for root operations.\n\nDeprecated in protocol 2026-07-28 (SEP-2577) but still carried there as an\nempty object (`list_changed` exists only through 2025-11-25).',
  ),
)

export type RootsCapabilitySchema = v.InferOutput<typeof RootsCapabilitySchema>

export const TasksListCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for tasks listing operations (2025-11-25 only).'),
)

export type TasksListCapabilitySchema = v.InferOutput<typeof TasksListCapabilitySchema>

export const TasksCancelCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for tasks cancel operations (2025-11-25 only).'),
)

export type TasksCancelCapabilitySchema = v.InferOutput<typeof TasksCancelCapabilitySchema>

export const TasksCreateMessageCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for task-augmented sampling/createMessage requests (2025-11-25 only).'),
)

export type TasksCreateMessageCapabilitySchema = v.InferOutput<
  typeof TasksCreateMessageCapabilitySchema
>

export const TasksSamplingCapabilitySchema = v.pipe(
  v.partial(v.object({ createMessage: v.union([TasksCreateMessageCapabilitySchema, v.null()]) })),
  v.description('Capability for task-augmented sampling operations (2025-11-25 only).'),
)

export type TasksSamplingCapabilitySchema = v.InferOutput<typeof TasksSamplingCapabilitySchema>

export const TasksCreateElicitationCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for task-augmented elicitation/create requests (2025-11-25 only).'),
)

export type TasksCreateElicitationCapabilitySchema = v.InferOutput<
  typeof TasksCreateElicitationCapabilitySchema
>

export const TasksElicitationCapabilitySchema = v.pipe(
  v.partial(v.object({ create: v.union([TasksCreateElicitationCapabilitySchema, v.null()]) })),
  v.description('Capability for task-augmented elicitation operations (2025-11-25 only).'),
)

export type TasksElicitationCapabilitySchema = v.InferOutput<
  typeof TasksElicitationCapabilitySchema
>

export const ClientTasksRequestsCapabilitySchema = v.pipe(
  v.partial(
    v.object({
      sampling: v.union([TasksSamplingCapabilitySchema, v.null()]),
      elicitation: v.union([TasksElicitationCapabilitySchema, v.null()]),
    }),
  ),
  v.description(
    'Specifies which request types the client can augment with tasks (2025-11-25 only).',
  ),
)

export type ClientTasksRequestsCapabilitySchema = v.InferOutput<
  typeof ClientTasksRequestsCapabilitySchema
>

export const ClientTasksCapabilitySchema = v.pipe(
  v.partial(
    v.object({
      list: v.union([TasksListCapabilitySchema, v.null()]),
      cancel: v.union([TasksCancelCapabilitySchema, v.null()]),
      requests: v.union([ClientTasksRequestsCapabilitySchema, v.null()]),
    }),
  ),
  v.description('Capability for client tasks operations (2025-11-25 only).'),
)

export type ClientTasksCapabilitySchema = v.InferOutput<typeof ClientTasksCapabilitySchema>

export const ClientCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      experimental: v.union([v.record(v.string(), v.any()), v.null()]),
      sampling: v.union([SamplingCapabilitySchema, v.null()]),
      elicitation: v.union([ElicitationCapabilitySchema, v.null()]),
      roots: v.union([RootsCapabilitySchema, v.null()]),
      extensions: v.union([v.record(v.string(), v.any()), v.null()]),
      tasks: v.union([ClientTasksCapabilitySchema, v.null()]),
    }),
  ),
  v.description(
    'Capabilities a client may support.\n\nNot a closed set: any client can define additional capabilities. Sent once in\n`initialize` through 2025-11-25; per-request in `_meta` on 2026-07-28.',
  ),
)

export type ClientCapabilitiesSchema = v.InferOutput<typeof ClientCapabilitiesSchema>

export const CompletionsCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for completions operations.'),
)

export type CompletionsCapabilitySchema = v.InferOutput<typeof CompletionsCapabilitySchema>

export const OAuth2ClientCredentialsInputSchema = v.strictObject({
  grant_type: v.literal('client_credentials'),
  client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192)),
  client_secret: v.optional(
    v.union([
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8192)),
        v.metadata({ writeOnly: true }),
      ),
      v.null(),
    ]),
  ),
  client_certificate: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)), v.null()]),
      v.description('PEM X.509 certificate registered on the OAuth2 client, for private_key_jwt.'),
    ),
  ),
  client_private_key: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
          v.metadata({ writeOnly: true }),
        ),
        v.null(),
      ]),
      v.description(
        'Unencrypted PEM RSA private key matching client_certificate, for private_key_jwt.',
      ),
    ),
  ),
})

export type OAuth2ClientCredentialsInputSchema = v.InferOutput<
  typeof OAuth2ClientCredentialsInputSchema
>

export const ConnectionCredentialsInputSchema = v.partial(
  v.strictObject({
    oauth: v.union([OAuth2ClientCredentialsInputSchema, v.null()]),
    headers: v.union([v.record(v.string(), v.string()), v.null()]),
    query_params: v.union([v.record(v.string(), v.string()), v.null()]),
    bearer_token: v.union([v.string(), v.null()]),
  }),
)

export type ConnectionCredentialsInputSchema = v.InferOutput<
  typeof ConnectionCredentialsInputSchema
>

export const ToolPropertiesSchema = v.object({ read_only: v.union([v.boolean(), v.null()]) })

export type ToolPropertiesSchema = v.InferOutput<typeof ToolPropertiesSchema>

type LogicalExpressionType = {
  type: 'and' | 'or'
  expressions: (string[] | LogicalExpressionType | v.InferOutput<typeof ToolPropertiesSchema>)[]
}

export const LogicalExpressionSchema: v.GenericSchema<LogicalExpressionType> = v.object({
  type: v.picklist(['and', 'or']),
  expressions: v.array(
    v.union([
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.lazy(() => LogicalExpressionSchema),
      ToolPropertiesSchema,
    ]),
  ),
})

export type LogicalExpressionSchema = v.InferOutput<typeof LogicalExpressionSchema>

export const ToolExecutionConfigurationSchema = v.partial(
  v.object({
    requires_confirmation: v.union([
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      LogicalExpressionSchema,
      ToolPropertiesSchema,
      v.null(),
    ]),
    skip_confirmation: v.union([
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      LogicalExpressionSchema,
      ToolPropertiesSchema,
      v.null(),
    ]),
    include: v.union([v.array(v.string()), v.null()]),
    exclude: v.union([v.array(v.string()), v.null()]),
  }),
)

export type ToolExecutionConfigurationSchema = v.InferOutput<
  typeof ToolExecutionConfigurationSchema
>

export const ConnectionPreferenceSchema = v.object({
  tool_configuration: ToolExecutionConfigurationSchema,
  consumer_type: v.optional(v.union([ConsumerTypeSchema, v.null()])),
  http_proxy_enabled: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description(
        'Whether raw HTTP calls through this connector are allowed at this level. Only applies to HTTP connectors: null when the level has no opinion, always the case for other connectors. False at any level switches them off for this level and the ones below.',
      ),
    ),
  ),
  name: v.pipe(
    v.optional(v.string(), 'default'),
    v.description('Deprecated: always `default`, a connection holds a single preference.'),
    v.metadata({ deprecated: true }),
  ),
  is_default: v.pipe(
    v.optional(v.union([v.boolean(), v.null()]), true),
    v.description('Deprecated: always `true`.'),
    v.metadata({ deprecated: true }),
  ),
})

export type ConnectionPreferenceSchema = v.InferOutput<typeof ConnectionPreferenceSchema>

export const LoggingCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for logging operations.'),
)

export type LoggingCapabilitySchema = v.InferOutput<typeof LoggingCapabilitySchema>

export const PromptsCapabilitySchema = v.pipe(
  v.partial(v.object({ listChanged: v.union([v.boolean(), v.null()]) })),
  v.description('Capability for prompts operations.'),
)

export type PromptsCapabilitySchema = v.InferOutput<typeof PromptsCapabilitySchema>

export const ResourcesCapabilitySchema = v.pipe(
  v.partial(
    v.object({
      subscribe: v.union([v.boolean(), v.null()]),
      listChanged: v.union([v.boolean(), v.null()]),
    }),
  ),
  v.description('Capability for resources operations.'),
)

export type ResourcesCapabilitySchema = v.InferOutput<typeof ResourcesCapabilitySchema>

export const ToolsCapabilitySchema = v.pipe(
  v.partial(v.object({ listChanged: v.union([v.boolean(), v.null()]) })),
  v.description('Capability for tools operations.'),
)

export type ToolsCapabilitySchema = v.InferOutput<typeof ToolsCapabilitySchema>

export const TasksCallCapabilitySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Capability for task-augmented tools/call requests (2025-11-25 only).'),
)

export type TasksCallCapabilitySchema = v.InferOutput<typeof TasksCallCapabilitySchema>

export const TasksToolsCapabilitySchema = v.pipe(
  v.partial(v.object({ call: v.union([TasksCallCapabilitySchema, v.null()]) })),
  v.description('Capability for task-augmented tool operations (2025-11-25 only).'),
)

export type TasksToolsCapabilitySchema = v.InferOutput<typeof TasksToolsCapabilitySchema>

export const ServerTasksRequestsCapabilitySchema = v.pipe(
  v.partial(v.object({ tools: v.union([TasksToolsCapabilitySchema, v.null()]) })),
  v.description(
    'Specifies which request types the server can augment with tasks (2025-11-25 only).',
  ),
)

export type ServerTasksRequestsCapabilitySchema = v.InferOutput<
  typeof ServerTasksRequestsCapabilitySchema
>

export const ServerTasksCapabilitySchema = v.pipe(
  v.partial(
    v.object({
      list: v.union([TasksListCapabilitySchema, v.null()]),
      cancel: v.union([TasksCancelCapabilitySchema, v.null()]),
      requests: v.union([ServerTasksRequestsCapabilitySchema, v.null()]),
    }),
  ),
  v.description('Capability for server tasks operations (2025-11-25 only).'),
)

export type ServerTasksCapabilitySchema = v.InferOutput<typeof ServerTasksCapabilitySchema>

export const ServerCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      experimental: v.union([v.record(v.string(), v.any()), v.null()]),
      logging: v.union([LoggingCapabilitySchema, v.null()]),
      prompts: v.union([PromptsCapabilitySchema, v.null()]),
      resources: v.union([ResourcesCapabilitySchema, v.null()]),
      tools: v.union([ToolsCapabilitySchema, v.null()]),
      completions: v.union([CompletionsCapabilitySchema, v.null()]),
      extensions: v.union([v.record(v.string(), v.any()), v.null()]),
      tasks: v.union([ServerTasksCapabilitySchema, v.null()]),
    }),
  ),
  v.description('Capabilities that a server may support. Not a closed set.'),
)

export type ServerCapabilitiesSchema = v.InferOutput<typeof ServerCapabilitiesSchema>

export const MCPServerRepositorySchema = v.pipe(
  v.object({
    url: v.pipe(v.string(), v.description('Repository URL')),
    source: v.pipe(v.string(), v.description("Source identifier (e.g. 'github')")),
    subfolder: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description('Source repository information (SEP-2127).'),
)

export type MCPServerRepositorySchema = v.InferOutput<typeof MCPServerRepositorySchema>

export const MCPServerIconSchema = v.pipe(
  v.object({
    src: v.string(),
    mimeType: v.optional(v.union([v.string(), v.null()])),
    sizes: v.optional(v.union([v.array(v.string()), v.null()])),
    theme: v.optional(v.union([v.picklist(['light', 'dark']), v.null()])),
  }),
  v.description('An optionally-sized icon for display in a user interface (2025-11-25+).'),
)

export type MCPServerIconSchema = v.InferOutput<typeof MCPServerIconSchema>

export const MCPServerRemoteHeaderSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Header name')),
    description: v.pipe(v.string(), v.description('Human-readable description of the header')),
    isRequired: v.optional(v.union([v.boolean(), v.null()])),
    isSecret: v.optional(v.union([v.boolean(), v.null()])),
    default: v.optional(v.union([v.string(), v.null()])),
    choices: v.optional(v.union([v.array(v.string()), v.null()])),
  }),
  v.description('Header definition for a remote transport (SEP-2127).'),
)

export type MCPServerRemoteHeaderSchema = v.InferOutput<typeof MCPServerRemoteHeaderSchema>

export const MCPServerAuthenticationRequirementSchema = v.pipe(
  v.object({
    required: v.pipe(v.boolean(), v.description('Whether authentication is mandatory')),
    schemes: v.pipe(
      v.optional(v.array(v.string()), []),
      v.description("Supported schemes (e.g. ['bearer', 'oauth2'])"),
    ),
  }),
  v.description('Authentication requirements for a remote transport (SEP-2127).'),
)

export type MCPServerAuthenticationRequirementSchema = v.InferOutput<
  typeof MCPServerAuthenticationRequirementSchema
>

export const MCPServerRemoteSchema = v.pipe(
  v.object({
    type: v.pipe(v.picklist(['streamable-http', 'sse']), v.description('Transport type')),
    url: v.pipe(v.string(), v.description('Transport endpoint URL')),
    supportedProtocolVersions: v.optional(v.union([v.array(v.string()), v.null()])),
    headers: v.optional(v.union([v.array(MCPServerRemoteHeaderSchema), v.null()])),
    authentication: v.optional(v.union([MCPServerAuthenticationRequirementSchema, v.null()])),
  }),
  v.description('Remote transport endpoint (SEP-2127).'),
)

export type MCPServerRemoteSchema = v.InferOutput<typeof MCPServerRemoteSchema>

export const MCPResourceSchema = v.looseObject({
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  uri: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  mimeType: v.optional(v.union([v.string(), v.null()])),
  size: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
  annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
  _meta: v.optional(v.union([v.any(), v.null()])),
})

export type MCPResourceSchema = v.InferOutput<typeof MCPResourceSchema>

export const ToolExecutionSchema = v.pipe(
  v.partial(
    v.object({
      taskSupport: v.union([v.picklist(['forbidden', 'optional', 'required']), v.null()]),
    }),
  ),
  v.description('Execution-related properties for a tool (2025-11-25 only).'),
)

export type ToolExecutionSchema = v.InferOutput<typeof ToolExecutionSchema>

export const ToolAnnotationsSchema = v.pipe(
  v.partial(
    v.object({
      title: v.union([v.string(), v.null()]),
      readOnlyHint: v.union([v.boolean(), v.null()]),
      destructiveHint: v.union([v.boolean(), v.null()]),
      idempotentHint: v.union([v.boolean(), v.null()]),
      openWorldHint: v.union([v.boolean(), v.null()]),
    }),
  ),
  v.description(
    'Additional properties describing a Tool to clients.\n\nNOTE: all properties in ToolAnnotations are **hints**.\nThey are not guaranteed to provide a faithful description of\ntool behavior (including descriptive properties like `title`).\n\nClients should never make tool use decisions based on ToolAnnotations\nreceived from untrusted servers.',
  ),
)

export type ToolAnnotationsSchema = v.InferOutput<typeof ToolAnnotationsSchema>

export const MCPUIToolMetaSchema = v.pipe(
  v.partial(
    v.looseObject({
      resourceUri: v.union([v.string(), v.null()]),
      visibility: v.union([v.array(v.picklist(['model', 'app'])), v.null()]),
    }),
  ),
  v.description('UI metadata for tools that reference UI resources.'),
)

export type MCPUIToolMetaSchema = v.InferOutput<typeof MCPUIToolMetaSchema>

export const MCPSupportedLanguageSchema = v.picklist([
  'en',
  'fr',
  'de',
  'es',
  'pl',
  'it',
  'ar',
  'pt-BR',
  'nl',
  'uk',
  'ko',
])

export type MCPSupportedLanguageSchema = v.InferOutput<typeof MCPSupportedLanguageSchema>

export const TurbineToolLocaleSchema = v.partial(
  v.object({
    name: v.union([v.record(v.string(), v.string()), v.null()]),
    description: v.union([v.record(v.string(), v.string()), v.null()]),
    usage_sentence: v.union([v.record(v.string(), v.string()), v.null()]),
    working_description: v.union([v.record(v.string(), v.string()), v.null()]),
    done_description: v.union([v.record(v.string(), v.string()), v.null()]),
  }),
)

export type TurbineToolLocaleSchema = v.InferOutput<typeof TurbineToolLocaleSchema>

export const ToolTypeSchema = v.picklist(['rag', 'image', 'code', 'event'])

export type ToolTypeSchema = v.InferOutput<typeof ToolTypeSchema>

export const TurbineToolMetaSchema = v.partial(
  v.object({
    locale: v.union([TurbineToolLocaleSchema, v.null()]),
    tool_type: v.union([ToolTypeSchema, v.null()]),
    timeout: v.union([v.number(), v.null()]),
    private_execution: v.union([v.boolean(), v.null()]),
  }),
)

export type TurbineToolMetaSchema = v.InferOutput<typeof TurbineToolMetaSchema>

export const MCPToolMetaSchema = v.pipe(
  v.partial(
    v.looseObject({
      ui: v.union([MCPUIToolMetaSchema, v.null()]),
      'ai.mistral/turbine': v.union([TurbineToolMetaSchema, v.null()]),
    }),
  ),
  v.description(
    'Typed _meta for MCP tools.\n\nOnly the \'ui\' field is typed. Other fields are allowed via extra="allow".',
  ),
)

export type MCPToolMetaSchema = v.InferOutput<typeof MCPToolMetaSchema>

export const MCPServerCardToolSchema = v.looseObject({
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  inputSchema: v.any(),
  execution: v.optional(v.union([ToolExecutionSchema, v.null()])),
  outputSchema: v.optional(v.union([v.any(), v.null()])),
  icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
  annotations: v.optional(v.union([ToolAnnotationsSchema, v.null()])),
  _meta: v.optional(v.union([MCPToolMetaSchema, v.null()])),
})

export type MCPServerCardToolSchema = v.InferOutput<typeof MCPServerCardToolSchema>

export const PromptArgumentSchema = v.pipe(
  v.object({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    required: v.optional(v.union([v.boolean(), v.null()])),
  }),
  v.description('Describes an argument that a prompt can accept.'),
)

export type PromptArgumentSchema = v.InferOutput<typeof PromptArgumentSchema>

export const MCPPromptSchema = v.looseObject({
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  arguments: v.optional(v.union([v.array(PromptArgumentSchema), v.null()])),
  icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
  _meta: v.optional(v.union([v.any(), v.null()])),
})

export type MCPPromptSchema = v.InferOutput<typeof MCPPromptSchema>

export const ServerLocaleSchema = v.partial(
  v.object({
    name: v.union([v.record(v.string(), v.string()), v.null()]),
    description: v.union([v.record(v.string(), v.string()), v.null()]),
    usage_sentence: v.union([v.record(v.string(), v.string()), v.null()]),
    working_description: v.union([v.record(v.string(), v.string()), v.null()]),
    done_description: v.union([v.record(v.string(), v.string()), v.null()]),
  }),
)

export type ServerLocaleSchema = v.InferOutput<typeof ServerLocaleSchema>

export const TurbineMetaSchema = v.partial(
  v.object({
    system_prompt_name: v.union([v.string(), v.null()]),
    locale: v.union([ServerLocaleSchema, v.null()]),
  }),
)

export type TurbineMetaSchema = v.InferOutput<typeof TurbineMetaSchema>

export const MCPServerCardMetaSchema = v.pipe(
  v.partial(v.looseObject({ 'ai.mistral/turbine': v.union([TurbineMetaSchema, v.null()]) })),
  v.description(
    'Typed _meta for MCP server cards.\n\nOnly the \'turbine\' field is typed. Other fields are allowed via extra="allow".',
  ),
)

export type MCPServerCardMetaSchema = v.InferOutput<typeof MCPServerCardMetaSchema>

export const MCPServerCardSchema = v.looseObject({
  $schema: v.pipe(
    v.optional(
      v.union([v.string(), v.null()]),
      'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    ),
    v.description('URL to the JSON schema definition'),
  ),
  name: v.pipe(
    v.string(),
    v.description('Server identifier in reverse-DNS format with exactly one /'),
  ),
  version: v.pipe(v.string(), v.description('Server version (semantic versioning preferred)')),
  capabilities: v.optional(ServerCapabilitiesSchema),
  title: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  websiteUrl: v.optional(v.union([v.string(), v.null()])),
  repository: v.optional(v.union([MCPServerRepositorySchema, v.null()])),
  icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
  remotes: v.optional(v.union([v.array(MCPServerRemoteSchema), v.null()])),
  requires: v.optional(v.union([ClientCapabilitiesSchema, v.null()])),
  resources: v.optional(v.union([v.literal('dynamic'), v.array(MCPResourceSchema), v.null()])),
  tools: v.optional(v.union([v.literal('dynamic'), v.array(MCPServerCardToolSchema), v.null()])),
  prompts: v.optional(v.union([v.literal('dynamic'), v.array(MCPPromptSchema), v.null()])),
  _meta: v.optional(v.union([MCPServerCardMetaSchema, v.null()])),
})

export type MCPServerCardSchema = v.InferOutput<typeof MCPServerCardSchema>

export const ResourceVisibilitySchema = v.picklist([
  'shared_global',
  'shared_org',
  'shared_workspace',
  'private',
])

export type ResourceVisibilitySchema = v.InferOutput<typeof ResourceVisibilitySchema>

export const ConnectorSupportedLanguageSchema = v.picklist([
  'en',
  'fr',
  'ar',
  'es',
  'de',
  'pl',
  'pt-BR',
  'it',
  'nl',
  'uk',
  'ko',
])

export type ConnectorSupportedLanguageSchema = v.InferOutput<
  typeof ConnectorSupportedLanguageSchema
>

export const ConnectorLocaleSchema = v.object({
  name: v.record(v.string(), v.string()),
  description: v.record(v.string(), v.string()),
  usage_sentence: v.record(v.string(), v.string()),
})

export type ConnectorLocaleSchema = v.InferOutput<typeof ConnectorLocaleSchema>

export const OAuth2GrantTypeSchema = v.picklist(['authorization_code', 'client_credentials'])

export type OAuth2GrantTypeSchema = v.InferOutput<typeof OAuth2GrantTypeSchema>

export const OAuth2TokenEndpointAuthMethodSchema = v.picklist([
  'client_secret_post',
  'client_secret_basic',
  'private_key_jwt',
])

export type OAuth2TokenEndpointAuthMethodSchema = v.InferOutput<
  typeof OAuth2TokenEndpointAuthMethodSchema
>

export const PublicAuthenticationMethodSchema = v.pipe(
  v.object({
    method_type: AuthenticationTypeSchema,
    headers: v.optional(v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()])),
    global_headers: v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
    has_default_credentials: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Deprecated: we removed the concept of connector level default credentials. Always false.',
      ),
      v.metadata({ deprecated: true }),
    ),
    grant_type: v.optional(v.union([OAuth2GrantTypeSchema, v.null()])),
    token_endpoint_auth_method: v.optional(
      v.union([OAuth2TokenEndpointAuthMethodSchema, v.null()]),
    ),
    oauth2_server_metadata: v.optional(v.union([ExtendedOAuthServerMetadataSchema, v.null()])),
  }),
  v.description('Public view of an authentication method, without secrets.'),
)

export type PublicAuthenticationMethodSchema = v.InferOutput<
  typeof PublicAuthenticationMethodSchema
>

export const ConnectorToolLocaleSchema = v.object({
  name: v.record(v.string(), v.string()),
  description: v.record(v.string(), v.string()),
  usage_sentence: v.record(v.string(), v.string()),
})

export type ConnectorToolLocaleSchema = v.InferOutput<typeof ConnectorToolLocaleSchema>

export const ExecutionConfigSchema = v.pipe(
  v.looseObject({ type: v.string() }),
  v.description(
    'Not typed since mcp config can changed / not stable\nwe allow all extra fields and this is a dict\nTODO: once mcp is stable, we need to type this',
  ),
)

export type ExecutionConfigSchema = v.InferOutput<typeof ExecutionConfigSchema>

export const ConnectorToolSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.string(),
  system_prompt: v.optional(v.union([v.string(), v.null()])),
  locale: v.optional(v.union([ConnectorToolLocaleSchema, v.null()])),
  jsonschema: v.optional(v.union([v.any(), v.null()])),
  execution_config: v.union([ExecutionConfigSchema, v.null()]),
  visibility: ResourceVisibilitySchema,
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modified_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  active: v.optional(v.union([v.boolean(), v.null()])),
})

export type ConnectorToolSchema = v.InferOutput<typeof ConnectorToolSchema>

export const MCPConnectorSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  description: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modified_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  server: v.optional(v.union([v.string(), v.null()])),
  icon_url: v.optional(v.union([v.string(), v.null()])),
  server_card: v.optional(v.union([MCPServerCardSchema, v.null()])),
  owner_id: v.optional(v.union([v.string(), v.null()])),
  owner_type: ConsumerTypeSchema,
  visibility: ResourceVisibilitySchema,
  creator_id: v.optional(v.union([v.string(), v.null()])),
  locale: v.optional(v.union([ConnectorLocaleSchema, v.null()])),
  system_prompt: v.optional(v.union([v.string(), v.null()])),
  supported_auth_methods: v.optional(
    v.union([v.array(PublicAuthenticationMethodSchema), v.null()]),
  ),
  connection_preferences: v.optional(v.union([v.array(ConnectionPreferenceSchema), v.null()])),
  connection_credentials: v.optional(
    v.union([v.array(AuthenticationConfigurationSchema), v.null()]),
  ),
  blocked_by: v.optional(v.array(ConsumerTypeSchema), []),
  private_tool_execution: v.boolean(),
  supports_mcp: v.pipe(
    v.boolean(),
    v.description('Whether this connector exposes an MCP-compatible tool interface.'),
  ),
  mistral: v.optional(v.boolean(), false),
  is_authenticated: v.optional(v.union([v.boolean(), v.null()])),
  tools: v.optional(v.union([v.array(ConnectorToolSchema), v.null()])),
  protocol: v.literal('mcp'),
})

export type MCPConnectorSchema = v.InferOutput<typeof MCPConnectorSchema>

export const OpenApiUrlSourceSchema = v.object({
  type: v.optional(v.literal('url'), 'url'),
  url: v.pipe(
    v.string(),
    v.description(
      'The URL the spec was downloaded from, without its userinfo, query string and fragment.',
    ),
  ),
})

export type OpenApiUrlSourceSchema = v.InferOutput<typeof OpenApiUrlSourceSchema>

export const OpenApiFileSourceSchema = v.object({
  type: v.optional(v.literal('file'), 'file'),
  filename: v.pipe(v.string(), v.description('The name of the uploaded file.')),
})

export type OpenApiFileSourceSchema = v.InferOutput<typeof OpenApiFileSourceSchema>

export const OpenApiSpecSourceSchema = v.union([
  v.intersect([OpenApiUrlSourceSchema, v.object({ type: v.literal('url') })]),
  v.intersect([OpenApiFileSourceSchema, v.object({ type: v.literal('file') })]),
])

export type OpenApiSpecSourceSchema = v.InferOutput<typeof OpenApiSpecSourceSchema>

export const ConnectorOpenApiSpecSchema = v.object({
  source: v.pipe(
    v.union([OpenApiSpecSourceSchema, v.null()]),
    v.description(
      'Where the spec came from. Null when unknown, e.g. a file uploaded without a name, or hidden, e.g. on Mistral connectors.',
    ),
  ),
})

export type ConnectorOpenApiSpecSchema = v.InferOutput<typeof ConnectorOpenApiSpecSchema>

export const HTTPConnectorSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  description: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modified_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  server: v.optional(v.union([v.string(), v.null()])),
  icon_url: v.optional(v.union([v.string(), v.null()])),
  server_card: v.optional(v.union([MCPServerCardSchema, v.null()])),
  owner_id: v.optional(v.union([v.string(), v.null()])),
  owner_type: ConsumerTypeSchema,
  visibility: ResourceVisibilitySchema,
  creator_id: v.optional(v.union([v.string(), v.null()])),
  locale: v.optional(v.union([ConnectorLocaleSchema, v.null()])),
  system_prompt: v.optional(v.union([v.string(), v.null()])),
  supported_auth_methods: v.optional(
    v.union([v.array(PublicAuthenticationMethodSchema), v.null()]),
  ),
  connection_preferences: v.optional(v.union([v.array(ConnectionPreferenceSchema), v.null()])),
  connection_credentials: v.optional(
    v.union([v.array(AuthenticationConfigurationSchema), v.null()]),
  ),
  blocked_by: v.optional(v.array(ConsumerTypeSchema), []),
  private_tool_execution: v.boolean(),
  supports_mcp: v.pipe(
    v.boolean(),
    v.description('Whether this connector exposes an MCP-compatible tool interface.'),
  ),
  mistral: v.optional(v.boolean(), false),
  is_authenticated: v.optional(v.union([v.boolean(), v.null()])),
  tools: v.optional(v.union([v.array(ConnectorToolSchema), v.null()])),
  protocol: v.literal('http'),
  openapi_spec: v.optional(
    v.pipe(
      v.union([ConnectorOpenApiSpecSchema, v.null()]),
      v.description(
        'The OpenAPI spec the connector tools are converted from. Null when it has none.',
      ),
    ),
  ),
})

export type HTTPConnectorSchema = v.InferOutput<typeof HTTPConnectorSchema>

export const ConnectorSchema = v.union([
  v.intersect([MCPConnectorSchema, v.object({ protocol: v.literal('mcp') })]),
  v.intersect([HTTPConnectorSchema, v.object({ protocol: v.literal('http') })]),
])

export type ConnectorSchema = v.InferOutput<typeof ConnectorSchema>

export const ConnectorErrorCodeSchema = v.picklist([
  'connectors_count_limit_reached',
  'credentials_rejected',
  'server_unreachable',
  'custom_connectors_disabled',
  'connector_in_another_workspace',
  'connection_in_another_workspace',
])

export type ConnectorErrorCodeSchema = v.InferOutput<typeof ConnectorErrorCodeSchema>

export const ConnectorErrorResponseSchema = v.object({
  detail: v.string(),
  code: v.optional(v.union([ConnectorErrorCodeSchema, v.null()])),
})

export type ConnectorErrorResponseSchema = v.InferOutput<typeof ConnectorErrorResponseSchema>

export const OAuth2AuthorizationCodeAuthMethodSchema = v.strictObject({
  method_type: v.optional(v.literal('oauth2'), 'oauth2'),
  headers: v.optional(
    v.pipe(
      v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
      v.description('Optional headers sent with requests for this auth method.'),
    ),
  ),
  grant_type: v.optional(v.literal('authorization_code'), 'authorization_code'),
  auth_data: v.pipe(
    AuthDataSchema,
    v.description(
      'OAuth2 client credentials (client_id required; client_secret optional for PKCE flows).',
    ),
  ),
  oauth2_server_metadata: v.optional(
    v.pipe(
      v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
      v.description('OAuth2 authorization server metadata (endpoints, scopes_supported, ...).'),
    ),
  ),
  token_endpoint_auth_method: v.optional(
    v.pipe(
      v.union([v.picklist(['client_secret_post', 'client_secret_basic']), v.null()]),
      v.description(
        'How the client secret is sent to the token endpoint: in the request body (client_secret_post) or in an HTTP Basic header (client_secret_basic). Defaults to client_secret_post.',
      ),
    ),
  ),
})

export type OAuth2AuthorizationCodeAuthMethodSchema = v.InferOutput<
  typeof OAuth2AuthorizationCodeAuthMethodSchema
>

export const OAuth2ClientCredentialsAuthMethodSchema = v.strictObject({
  method_type: v.optional(v.literal('oauth2'), 'oauth2'),
  headers: v.optional(
    v.pipe(
      v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
      v.description('Optional headers sent with requests for this auth method.'),
    ),
  ),
  grant_type: v.literal('client_credentials'),
  token_endpoint_auth_method: OAuth2TokenEndpointAuthMethodSchema,
  oauth2_server_metadata: v.pipe(
    ExtendedOAuthServerMetadataSchema,
    v.description('OAuth2 authorization server metadata (endpoints, scopes_supported, ...).'),
  ),
})

export type OAuth2ClientCredentialsAuthMethodSchema = v.InferOutput<
  typeof OAuth2ClientCredentialsAuthMethodSchema
>

export const OAuth2AuthMethodSchema = v.union([
  v.intersect([
    OAuth2AuthorizationCodeAuthMethodSchema,
    v.object({ grant_type: v.literal('authorization_code') }),
  ]),
  v.intersect([
    OAuth2ClientCredentialsAuthMethodSchema,
    v.object({ grant_type: v.literal('client_credentials') }),
  ]),
])

export type OAuth2AuthMethodSchema = v.InferOutput<typeof OAuth2AuthMethodSchema>

export const NoneAuthMethodSchema = v.strictObject({
  method_type: v.optional(v.literal('none'), 'none'),
  headers: v.optional(
    v.pipe(
      v.union([v.array(ConnectorAuthenticationHeaderSchema), v.null()]),
      v.description('Headers whose values must be provided as credentials.'),
    ),
  ),
})

export type NoneAuthMethodSchema = v.InferOutput<typeof NoneAuthMethodSchema>

export const ConnectorMCPPublicUpdateSchema = v.strictObject({
  title: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional human-readable title for the connector.'),
    ),
  ),
  name: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The name of the connector.')),
  ),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The description of the connector.')),
  ),
  icon_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The optional url of the icon you want to associate to the connector.'),
    ),
  ),
  server: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
      v.description(
        'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
      ),
    ),
  ),
  auth_methods: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.union([
              v.intersect([OAuth2AuthMethodSchema, v.object({ method_type: v.literal('oauth2') })]),
              v.intersect([BearerAuthMethodSchema, v.object({ method_type: v.literal('bearer') })]),
              v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
            ]),
            AuthenticationMethodCreateOrUpdateRequestSchema,
          ]),
        ),
        v.null(),
      ]),
      v.description('Authentication methods supported by the connector.'),
    ),
  ),
  protocol: v.optional(v.literal('mcp'), 'mcp'),
  system_prompt: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Optional system prompt for the connector.'),
    ),
  ),
})

export type ConnectorMCPPublicUpdateSchema = v.InferOutput<typeof ConnectorMCPPublicUpdateSchema>

export const ConnectorsQueryFiltersSchema = v.partial(
  v.object({
    supports_mcp: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Filter connectors by whether they expose an MCP-compatible tool interface.'),
    ),
  }),
)

export type ConnectorsQueryFiltersSchema = v.InferOutput<typeof ConnectorsQueryFiltersSchema>

export const CredentialsCreateOrUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the credentials. Use this name to access or modify your credentials.'),
    ),
    title: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        v.description('Human-readable title for the credentials.'),
      ),
    ),
    is_default: v.optional(
      v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
        ),
      ),
    ),
    credentials: v.optional(
      v.pipe(
        v.union([ConnectionCredentialsInputSchema, v.null()]),
        v.description(
          'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
        ),
      ),
    ),
  }),
  v.description('Request to create or update credentials for a connector.'),
)

export type CredentialsCreateOrUpdateSchema = v.InferOutput<typeof CredentialsCreateOrUpdateSchema>

export const CredentialsResponseSchema = v.object({
  credentials: v.array(AuthenticationConfigurationSchema),
  connector_preset_credentials_for_auth: v.pipe(
    v.optional(v.array(AuthenticationTypeSchema), []),
    v.metadata({ deprecated: true }),
  ),
})

export type CredentialsResponseSchema = v.InferOutput<typeof CredentialsResponseSchema>

export const TextResourceContentsSchema = v.pipe(
  v.object({
    uri: v.string(),
    mimeType: v.optional(v.union([v.string(), v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
    text: v.string(),
  }),
  v.description('Text contents of a resource.'),
)

export type TextResourceContentsSchema = v.InferOutput<typeof TextResourceContentsSchema>

export const EmbeddedResourceSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('resource'), 'resource'),
    resource: v.union([TextResourceContentsSchema, BlobResourceContentsSchema]),
    annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.description(
    'The contents of a resource, embedded into a prompt or tool call result.\n\nIt is up to the client how best to render embedded resources for the benefit\nof the LLM and/or the user.',
  ),
)

export type EmbeddedResourceSchema = v.InferOutput<typeof EmbeddedResourceSchema>

export const ImageContentSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('image'), 'image'),
    data: v.string(),
    mimeType: v.string(),
    annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.description('An image provided to or from an LLM.'),
)

export type ImageContentSchema = v.InferOutput<typeof ImageContentSchema>

export const MCPToolSchema = v.looseObject({
  name: v.string(),
  title: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  inputSchema: v.any(),
  execution: v.optional(v.union([ToolExecutionSchema, v.null()])),
  outputSchema: v.optional(v.union([v.any(), v.null()])),
  icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
  annotations: v.optional(v.union([ToolAnnotationsSchema, v.null()])),
  _meta: v.optional(v.union([MCPToolMetaSchema, v.null()])),
})

export type MCPToolSchema = v.InferOutput<typeof MCPToolSchema>

export const MessageResponseSchema = v.object({ message: v.string() })

export type MessageResponseSchema = v.InferOutput<typeof MessageResponseSchema>

export const PaginationResponseSchema = v.object({
  next_cursor: v.optional(v.union([v.string(), v.null()])),
  page_size: v.pipe(v.number(), v.integer()),
})

export type PaginationResponseSchema = v.InferOutput<typeof PaginationResponseSchema>

export const PaginatedConnectorsSchema = v.object({
  items: v.array(ConnectorSchema),
  pagination: PaginationResponseSchema,
})

export type PaginatedConnectorsSchema = v.InferOutput<typeof PaginatedConnectorsSchema>

export const PublicResourceVisibilitySchema = v.pipe(
  v.picklist(['shared_org', 'shared_workspace', 'private']),
  v.description('Connector visibility options.'),
)

export type PublicResourceVisibilitySchema = v.InferOutput<typeof PublicResourceVisibilitySchema>

export const ResourceLinkSchema = v.pipe(
  v.object({
    name: v.string(),
    title: v.optional(v.union([v.string(), v.null()])),
    uri: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    mimeType: v.optional(v.union([v.string(), v.null()])),
    size: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    icons: v.optional(v.union([v.array(MCPServerIconSchema), v.null()])),
    annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
    type: v.optional(v.literal('resource_link'), 'resource_link'),
  }),
  v.description(
    'A resource that the server is capable of reading, included in a prompt or tool call result.\n\nNote: resource links returned by tools are not guaranteed to appear in the results of `resources/list` requests.',
  ),
)

export type ResourceLinkSchema = v.InferOutput<typeof ResourceLinkSchema>

export const TextContentSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('text'), 'text'),
    text: v.string(),
    annotations: v.optional(v.union([AnnotationsSchema, v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.description('Text provided to or from an LLM.'),
)

export type TextContentSchema = v.InferOutput<typeof TextContentSchema>

export const AmazonConnectContactSchema = v.pipe(
  v.object({
    type: v.literal('amazon_connect'),
    context_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('Amazon Connect session context ID.'),
    ),
    instance_arn: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()])),
    instance_id: v.optional(v.union([v.string(), v.null()])),
    contact_arn: v.optional(v.union([v.string(), v.null()])),
    contact_id: v.optional(v.union([v.string(), v.null()])),
    caller_number: v.optional(v.union([v.string(), v.null()])),
    called_number: v.optional(v.union([v.string(), v.null()])),
    channel: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description('Contact metadata recorded when Amazon Connect starts a session.'),
)

export type AmazonConnectContactSchema = v.InferOutput<typeof AmazonConnectContactSchema>

export const AudioLLMConfigSchema = v.partial(v.object({ model: v.string() }))

export type AudioLLMConfigSchema = v.InferOutput<typeof AudioLLMConfigSchema>

export const AudioTTSConfigSchema = v.partial(
  v.object({
    model: v.string(),
    voice_id: v.string(),
    expressiveness: v.union([v.pipe(v.number(), v.minValue(1), v.maxValue(5)), v.null()]),
  }),
)

export type AudioTTSConfigSchema = v.InferOutput<typeof AudioTTSConfigSchema>

export const AudioTurnDetectionConfigSchema = v.partial(
  v.object({
    start_threshold: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
    eager_end_threshold: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
    end_threshold: v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
    min_silence_ms: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
    end_timeout_ms: v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
  }),
)

export type AudioTurnDetectionConfigSchema = v.InferOutput<typeof AudioTurnDetectionConfigSchema>

export const AudioSTTConfigSchema = v.object({
  model: v.optional(v.string()),
  language: v.optional(v.union([v.pipe(v.string(), v.regex(/^[a-z]{2}$/)), v.null()])),
  context_bias: v.optional(v.union([v.array(v.string()), v.null()])),
  target_streaming_delay_ms: v.optional(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(80), v.maxValue(1200)), v.null()]),
    240,
  ),
  turn_detection: v.optional(v.union([AudioTurnDetectionConfigSchema, v.null()])),
})

export type AudioSTTConfigSchema = v.InferOutput<typeof AudioSTTConfigSchema>

export const AudioInactivityConfigSchema = v.object({
  timeout_ms: v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(300000)),
  messages: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1), v.maxCodePoints(500))),
      v.maxLength(5),
    ),
  ),
  max_reminders: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
})

export type AudioInactivityConfigSchema = v.InferOutput<typeof AudioInactivityConfigSchema>

export const AudioTurnConfigSchema = v.partial(
  v.object({
    allow_interruptions: v.boolean(),
    inactivity: v.union([AudioInactivityConfigSchema, v.null()]),
  }),
)

export type AudioTurnConfigSchema = v.InferOutput<typeof AudioTurnConfigSchema>

export const StaticToolFillerSchema = v.strictObject({
  type: v.optional(v.literal('static'), 'static'),
  text: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
})

export type StaticToolFillerSchema = v.InferOutput<typeof StaticToolFillerSchema>

export const GeneratedToolFillerSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('generated'), 'generated'),
    instructions: v.optional(
      v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)), v.null()]),
    ),
    fallback: v.optional(
      v.union([
        v.union([v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })])]),
        v.null(),
      ]),
    ),
  }),
  v.description(
    "A filler the model writes for each call, in the user's language.\n\n`instructions` guide what it says. `fallback` is spoken when it writes none;\nwithout one, the call is silent.",
  ),
)

export type GeneratedToolFillerSchema = v.InferOutput<typeof GeneratedToolFillerSchema>

export const VoiceAgentWebSearchToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('web_search'), 'web_search'),
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
})

export type VoiceAgentWebSearchToolSchema = v.InferOutput<typeof VoiceAgentWebSearchToolSchema>

export const VoiceAgentDocumentLibraryToolSchema = v.strictObject({
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  type: v.optional(v.literal('document_library'), 'document_library'),
  library_ids: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1)),
    v.description('Ids of the library in which to search.'),
  ),
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
})

export type VoiceAgentDocumentLibraryToolSchema = v.InferOutput<
  typeof VoiceAgentDocumentLibraryToolSchema
>

export const VoiceAgentCustomConnectorSchema = v.strictObject({
  type: v.optional(v.literal('connector'), 'connector'),
  connector_id: v.string(),
  authorization: v.optional(
    v.pipe(
      v.union([
        v.union([
          v.intersect([OAuth2TokenAuthSchema, v.object({ type: v.literal('oauth2-token') })]),
          v.intersect([APIKeyAuthSchema, v.object({ type: v.literal('api-key') })]),
        ]),
        v.null(),
      ]),
      v.description(
        'Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  tool_configuration: v.optional(v.union([ToolConfigurationSchema, v.null()])),
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
})

export type VoiceAgentCustomConnectorSchema = v.InferOutput<typeof VoiceAgentCustomConnectorSchema>

export const FunctionRequestSchema = v.strictObject({
  name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(1024)), ''),
  strict: v.optional(v.boolean(), false),
  parameters: v.any(),
})

export type FunctionRequestSchema = v.InferOutput<typeof FunctionRequestSchema>

export const VoiceAgentFunctionToolRequestSchema = v.strictObject({
  type: v.optional(v.literal('function'), 'function'),
  function: FunctionRequestSchema,
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
  timeout_ms: v.optional(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)), v.null()]),
  ),
})

export type VoiceAgentFunctionToolRequestSchema = v.InferOutput<
  typeof VoiceAgentFunctionToolRequestSchema
>

export const PhoneDestinationSchema = v.object({
  type: v.optional(v.literal('phone'), 'phone'),
  number: v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
})

export type PhoneDestinationSchema = v.InferOutput<typeof PhoneDestinationSchema>

export const SipDestinationSchema = v.object({
  type: v.optional(v.literal('sip'), 'sip'),
  uri: v.pipe(v.string(), v.regex(/^sips?:[^\s@]+@[^\s@]+$/)),
})

export type SipDestinationSchema = v.InferOutput<typeof SipDestinationSchema>

export const TransferTargetSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9_-]{0,31}$/)),
    condition: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    destination: v.union([
      v.intersect([PhoneDestinationSchema, v.object({ type: v.literal('phone') })]),
      v.intersect([SipDestinationSchema, v.object({ type: v.literal('sip') })]),
    ]),
  }),
  v.description(
    'One allowed hand-off, chosen by the model through `id` alone.\n\nThe address never reaches the model: it only sees `id` and `condition`, so it\ncannot dial a near-miss of a real number.',
  ),
)

export type TransferTargetSchema = v.InferOutput<typeof TransferTargetSchema>

export const TransferCallToolSchema = v.strictObject({
  type: v.optional(v.literal('transfer_call'), 'transfer_call'),
  destinations: v.pipe(v.array(TransferTargetSchema), v.minLength(1), v.maxLength(10)),
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
})

export type TransferCallToolSchema = v.InferOutput<typeof TransferCallToolSchema>

export const HangUpToolSchema = v.strictObject({
  type: v.optional(v.literal('hang_up'), 'hang_up'),
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
})

export type HangUpToolSchema = v.InferOutput<typeof HangUpToolSchema>

export const AudioAgentConfigurationRequestSchema = v.partial(
  v.object({
    llm: AudioLLMConfigSchema,
    tts: AudioTTSConfigSchema,
    stt: AudioSTTConfigSchema,
    turn: AudioTurnConfigSchema,
    instructions: v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()]),
    tools: v.union([
      v.pipe(
        v.array(
          v.union([
            v.intersect([
              VoiceAgentWebSearchToolSchema,
              v.object({ type: v.literal('web_search') }),
            ]),
            v.intersect([
              VoiceAgentDocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([
              VoiceAgentCustomConnectorSchema,
              v.object({ type: v.literal('connector') }),
            ]),
            v.intersect([
              VoiceAgentFunctionToolRequestSchema,
              v.object({ type: v.literal('function') }),
            ]),
            v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
            v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
          ]),
        ),
        v.maxLength(32),
      ),
      v.null(),
    ]),
    welcome_message: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
  }),
)

export type AudioAgentConfigurationRequestSchema = v.InferOutput<
  typeof AudioAgentConfigurationRequestSchema
>

export const VoiceAgentFunctionToolSchema = v.strictObject({
  type: v.optional(v.literal('function'), 'function'),
  function: FunctionSchema,
  filler: v.optional(
    v.union([
      v.union([
        v.intersect([StaticToolFillerSchema, v.object({ type: v.literal('static') })]),
        v.intersect([GeneratedToolFillerSchema, v.object({ type: v.literal('generated') })]),
      ]),
      v.null(),
    ]),
  ),
  timeout_ms: v.optional(
    v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295)), v.null()]),
  ),
})

export type VoiceAgentFunctionToolSchema = v.InferOutput<typeof VoiceAgentFunctionToolSchema>

export const AudioAgentConfigurationResponseConfigSchema = v.object({
  llm: AudioLLMConfigSchema,
  tts: AudioTTSConfigSchema,
  stt: AudioSTTConfigSchema,
  turn: AudioTurnConfigSchema,
  instructions: v.optional(v.union([v.string(), v.null()])),
  tools: v.optional(
    v.union([
      v.array(
        v.union([
          v.intersect([VoiceAgentWebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
          v.intersect([
            VoiceAgentDocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([
            VoiceAgentCustomConnectorSchema,
            v.object({ type: v.literal('connector') }),
          ]),
          v.intersect([VoiceAgentFunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
          v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
        ]),
      ),
      v.null(),
    ]),
  ),
  welcome_message: v.optional(v.union([v.string(), v.null()])),
})

export type AudioAgentConfigurationResponseConfigSchema = v.InferOutput<
  typeof AudioAgentConfigurationResponseConfigSchema
>

export const AudioAgentCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(255)),
  description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
  configuration: AudioAgentConfigurationRequestSchema,
})

export type AudioAgentCreateRequestSchema = v.InferOutput<typeof AudioAgentCreateRequestSchema>

export const AudioAgentResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  owner_id: v.string(),
  name: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  version: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  configuration: v.optional(v.union([AudioAgentConfigurationResponseConfigSchema, v.null()])),
})

export type AudioAgentResponseSchema = v.InferOutput<typeof AudioAgentResponseSchema>

export const AudioAgentListPageSchema = v.object({
  data: v.array(AudioAgentResponseSchema),
  next_page_token: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Cursor for the next page, null on the last page'),
    ),
  ),
})

export type AudioAgentListPageSchema = v.InferOutput<typeof AudioAgentListPageSchema>

export const AudioAgentSessionSummarySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    agent_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('When the first participant joined, null if nobody ever did.'),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Seconds from the first participant joining to the session ending, null if nobody joined or it is still running.',
        ),
      ),
    ),
    phone_number_id: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Set when the session came in over telephony.'),
      ),
    ),
    bridge_metadata: v.optional(v.union([AmazonConnectContactSchema, v.null()])),
  }),
  v.description('A session of a saved agent, without its transcript.'),
)

export type AudioAgentSessionSummarySchema = v.InferOutput<typeof AudioAgentSessionSummarySchema>

export const AudioAgentSessionListPageSchema = v.object({
  data: v.array(AudioAgentSessionSummarySchema),
  next_page_token: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Cursor for the next page, null on the last page'),
    ),
  ),
})

export type AudioAgentSessionListPageSchema = v.InferOutput<typeof AudioAgentSessionListPageSchema>

export const AudioAgentUpdateRequestSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(255)),
  description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
  configuration: AudioAgentConfigurationRequestSchema,
})

export type AudioAgentUpdateRequestSchema = v.InferOutput<typeof AudioAgentUpdateRequestSchema>

export const AudioToolCallSchema = v.object({
  id: v.string(),
  name: v.string(),
  arguments: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('JSON text, or null when unavailable or withheld.'),
    ),
  ),
})

export type AudioToolCallSchema = v.InferOutput<typeof AudioToolCallSchema>

export const AudioLatencyBreakdownAssistantSchema = v.partial(
  v.object({
    llm_ttft_ms: v.union([v.number(), v.null()]),
    llm_duration_ms: v.union([v.number(), v.null()]),
    tts_ttfb_ms: v.union([v.number(), v.null()]),
    tts_duration_ms: v.union([v.number(), v.null()]),
    e2e_latency_ms: v.union([v.number(), v.null()]),
  }),
)

export type AudioLatencyBreakdownAssistantSchema = v.InferOutput<
  typeof AudioLatencyBreakdownAssistantSchema
>

export const AudioAssistantTranscriptTurnSchema = v.object({
  content: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
      ),
    ),
  ),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  duration_ms: v.optional(v.union([v.number(), v.null()])),
  role: v.literal('assistant'),
  is_interruption: v.optional(v.boolean(), false),
  tool_calls: v.optional(
    v.pipe(
      v.array(AudioToolCallSchema),
      v.description(
        'Tools the model requested in this step. Each result follows as a `tool` turn with the same id.',
      ),
    ),
  ),
  latency: AudioLatencyBreakdownAssistantSchema,
})

export type AudioAssistantTranscriptTurnSchema = v.InferOutput<
  typeof AudioAssistantTranscriptTurnSchema
>

export const AudioLatencyBreakdownUserSchema = v.partial(
  v.object({
    transcription_delay_ms: v.union([v.number(), v.null()]),
    end_of_turn_delay_ms: v.union([v.number(), v.null()]),
  }),
)

export type AudioLatencyBreakdownUserSchema = v.InferOutput<typeof AudioLatencyBreakdownUserSchema>

export const AudioSessionCreateRequestSchema = v.partial(
  v.object({
    llm: AudioLLMConfigSchema,
    tts: AudioTTSConfigSchema,
    stt: AudioSTTConfigSchema,
    turn: AudioTurnConfigSchema,
    instructions: v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()]),
    tools: v.union([
      v.pipe(
        v.array(
          v.union([
            v.intersect([
              VoiceAgentWebSearchToolSchema,
              v.object({ type: v.literal('web_search') }),
            ]),
            v.intersect([
              VoiceAgentDocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([
              VoiceAgentCustomConnectorSchema,
              v.object({ type: v.literal('connector') }),
            ]),
            v.intersect([
              VoiceAgentFunctionToolRequestSchema,
              v.object({ type: v.literal('function') }),
            ]),
            v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
            v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
          ]),
        ),
        v.maxLength(32),
      ),
      v.null(),
    ]),
    welcome_message: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
    agent_id: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    agent_version: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    worker_name: v.pipe(
      v.union([v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{0,64}$/)), v.null()]),
      v.description(
        "Custom worker to dispatch to: omit it for the managed worker, send an empty string for the workspace's default custom worker, or the name a worker registered with. Custom workers must be enabled for the workspace.",
      ),
    ),
  }),
)

export type AudioSessionCreateRequestSchema = v.InferOutput<typeof AudioSessionCreateRequestSchema>

export const AudioSessionCreateResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  participant_token: v.string(),
  server_url: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expires_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  function_tools: v.optional(
    v.pipe(
      v.array(VoiceAgentFunctionToolSchema),
      v.description(
        'Effective function declarations after saved-agent and session overrides are merged. Connected SDKs can compare them with their local handlers.',
      ),
    ),
  ),
})

export type AudioSessionCreateResponseSchema = v.InferOutput<
  typeof AudioSessionCreateResponseSchema
>

export const AudioSessionPhoneNumberSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    identifier: v.pipe(v.string(), v.description('What the caller dialed to reach this number.')),
    name: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description('The line the call came in on, as it stands now.'),
)

export type AudioSessionPhoneNumberSchema = v.InferOutput<typeof AudioSessionPhoneNumberSchema>

export const AudioSessionPhoneCallSchema = v.pipe(
  v.object({
    phone_number_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    phone_number: v.optional(
      v.pipe(
        v.union([AudioSessionPhoneNumberSchema, v.null()]),
        v.description(
          'The number as it stands now, or null once it has been released or when you cannot read it.',
        ),
      ),
    ),
  }),
  v.description(
    'The phone line a session is attached to.\n\nPresent only when the caller reached the agent over telephony, `null` for a\nsession started from a browser or the API.',
  ),
)

export type AudioSessionPhoneCallSchema = v.InferOutput<typeof AudioSessionPhoneCallSchema>

export const AudioUserTranscriptTurnSchema = v.object({
  content: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Text as delivered in the conversation: the recognized transcript for user turns, and the audio actually played to the caller for assistant turns. Null only as a fallback for incomplete data.',
      ),
    ),
  ),
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  duration_ms: v.optional(v.union([v.number(), v.null()])),
  role: v.literal('user'),
  latency: AudioLatencyBreakdownUserSchema,
})

export type AudioUserTranscriptTurnSchema = v.InferOutput<typeof AudioUserTranscriptTurnSchema>

export const AudioToolTranscriptTurnStatusSchema = v.picklist(['success', 'error', 'unknown'])

export type AudioToolTranscriptTurnStatusSchema = v.InferOutput<
  typeof AudioToolTranscriptTurnStatusSchema
>

export const AudioToolTranscriptTurnSchema = v.object({
  role: v.literal('tool'),
  tool_call_id: v.string(),
  name: v.string(),
  result: v.optional(
    v.pipe(
      v.any(),
      v.description('Decoded JSON or plain text; null when unavailable or withheld.'),
    ),
  ),
  status: AudioToolTranscriptTurnStatusSchema,
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the tool started executing.'),
  ),
  duration_ms: v.optional(v.union([v.number(), v.null()])),
})

export type AudioToolTranscriptTurnSchema = v.InferOutput<typeof AudioToolTranscriptTurnSchema>

export const AudioSessionResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: v.picklist(['active', 'ended']),
  num_participants: v.pipe(v.number(), v.integer()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  phone_call: v.optional(v.union([AudioSessionPhoneCallSchema, v.null()])),
  bridge_metadata: v.optional(v.union([AmazonConnectContactSchema, v.null()])),
  transcripts: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([AudioUserTranscriptTurnSchema, v.object({ role: v.literal('user') })]),
            v.intersect([
              AudioAssistantTranscriptTurnSchema,
              v.object({ role: v.literal('assistant') }),
            ]),
            v.intersect([AudioToolTranscriptTurnSchema, v.object({ role: v.literal('tool') })]),
          ]),
        ),
        v.null(),
      ]),
      v.description(
        'The turns of the conversation, or null while no transcript has been recorded for this session yet.',
      ),
    ),
  ),
})

export type AudioSessionResponseSchema = v.InferOutput<typeof AudioSessionResponseSchema>

export const AudioSessionTurnUpdateSchema = v.partial(
  v.strictObject({ allow_interruptions: v.union([v.boolean(), v.null()]) }),
)

export type AudioSessionTurnUpdateSchema = v.InferOutput<typeof AudioSessionTurnUpdateSchema>

export const AudioSessionUpdateRequestSchema = v.partial(
  v.strictObject({
    instructions: v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()]),
    tools: v.union([
      v.pipe(
        v.array(
          v.union([
            v.intersect([
              VoiceAgentWebSearchToolSchema,
              v.object({ type: v.literal('web_search') }),
            ]),
            v.intersect([
              VoiceAgentDocumentLibraryToolSchema,
              v.object({ type: v.literal('document_library') }),
            ]),
            v.intersect([
              VoiceAgentCustomConnectorSchema,
              v.object({ type: v.literal('connector') }),
            ]),
            v.intersect([
              VoiceAgentFunctionToolRequestSchema,
              v.object({ type: v.literal('function') }),
            ]),
            v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transfer_call') })]),
            v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
          ]),
        ),
        v.maxLength(32),
      ),
      v.null(),
    ]),
    turn: v.union([AudioSessionTurnUpdateSchema, v.null()]),
  }),
)

export type AudioSessionUpdateRequestSchema = v.InferOutput<typeof AudioSessionUpdateRequestSchema>

export const AudioSessionUpdateResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.picklist(['active', 'ended']),
    num_participants: v.pipe(v.number(), v.integer()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    phone_call: v.optional(v.union([AudioSessionPhoneCallSchema, v.null()])),
    bridge_metadata: v.optional(v.union([AmazonConnectContactSchema, v.null()])),
  }),
  v.description(
    'The session the update was sent to. The agent applies the update at its\nnext turn boundary and reports the outcome through the `session_updated`\nand `session_update_failed` webhooks.',
  ),
)

export type AudioSessionUpdateResponseSchema = v.InferOutput<
  typeof AudioSessionUpdateResponseSchema
>

export const VoiceGenderSchema = v.picklist(['female', 'male', 'neutral'])

export type VoiceGenderSchema = v.InferOutput<typeof VoiceGenderSchema>

export const VoiceCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    languages: v.optional(v.pipe(v.array(v.string()), v.maxLength(16)), []),
    gender: v.optional(v.union([VoiceGenderSchema, v.null()])),
    age: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(120)), v.null()]),
    ),
    tags: v.optional(
      v.union([
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.maxLength(16),
        ),
        v.null(),
      ]),
    ),
    color: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
    retention_notice: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
      30,
    ),
    sample_audio: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Base64-encoded audio file')),
    ),
    sample_filename: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)), v.null()]),
        v.description('Original filename for extension detection'),
      ),
    ),
  }),
  v.description('Request model for creating a new voice with base64 audio.'),
)

export type VoiceCreateRequestSchema = v.InferOutput<typeof VoiceCreateRequestSchema>

export const VoiceKindSchema = v.picklist(['ivc', 'pvc'])

export type VoiceKindSchema = v.InferOutput<typeof VoiceKindSchema>

export const VoiceResponseSchema = v.pipe(
  v.object({
    name: v.string(),
    slug: v.optional(v.union([v.string(), v.null()])),
    languages: v.optional(v.array(v.string()), []),
    gender: v.optional(v.union([v.string(), v.null()])),
    age: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
    tags: v.optional(v.union([v.array(v.string()), v.null()])),
    color: v.optional(v.union([v.string(), v.null()])),
    description: v.optional(v.union([v.string(), v.null()])),
    retention_notice: v.optional(v.pipe(v.number(), v.integer()), 30),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user_id: v.union([v.string(), v.null()]),
    trimmed_seconds: v.optional(v.union([v.number(), v.null()])),
    kind: v.pipe(
      v.optional(VoiceKindSchema, 'ivc'),
      v.description(
        'Cloning technology behind the voice: ivc for instant cloning, pvc for professional cloning.',
      ),
    ),
    type: v.pipe(v.picklist(['preset', 'custom']), v.metadata({ readOnly: true })),
  }),
  v.description('Schema for voice response'),
)

export type VoiceResponseSchema = v.InferOutput<typeof VoiceResponseSchema>

export const VoiceListPageSchema = v.object({
  data: v.array(VoiceResponseSchema),
  next_page_token: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Cursor for the next page, null on the last page'),
    ),
  ),
})

export type VoiceListPageSchema = v.InferOutput<typeof VoiceListPageSchema>

export const VoiceListResponseSchema = v.pipe(
  v.object({
    items: v.array(VoiceResponseSchema),
    total: v.pipe(v.number(), v.integer()),
    page: v.pipe(v.number(), v.integer()),
    page_size: v.pipe(v.number(), v.integer()),
    total_pages: v.pipe(v.number(), v.integer()),
  }),
  v.description('Schema for voice list response'),
)

export type VoiceListResponseSchema = v.InferOutput<typeof VoiceListResponseSchema>

export const VoiceUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)), v.null()]),
      languages: v.union([v.pipe(v.array(v.string()), v.maxLength(16)), v.null()]),
      gender: v.union([VoiceGenderSchema, v.null()]),
      age: v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(120)), v.null()]),
      tags: v.union([
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.maxLength(16),
        ),
        v.null(),
      ]),
      description: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
      retention_notice: v.union([
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
        v.null(),
      ]),
    }),
  ),
  v.description('Request model for partially updating voice metadata.'),
)

export type VoiceUpdateRequestSchema = v.InferOutput<typeof VoiceUpdateRequestSchema>

export const VoiceAgentErrorEventSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('error'), 'error'),
    source: v.picklist([
      'stt',
      'llm',
      'tts',
      'realtime_model',
      'interruption_detection',
      'agent',
      'worker',
      'transport',
      'audio_interface',
      'rest',
    ]),
    code: v.string(),
    message: v.string(),
    fatal: v.boolean(),
    payload: v.optional(v.union([v.any(), v.null()]), null),
  }),
  v.description('Shared error envelope for worker and SDK failures.'),
)

export type VoiceAgentErrorEventSchema = v.InferOutput<typeof VoiceAgentErrorEventSchema>

export const VoiceAgentStateChangedEventSchema = v.object({
  type: v.optional(v.literal('agent.state.changed'), 'agent.state.changed'),
  old_state: v.picklist(['initializing', 'idle', 'listening', 'thinking', 'speaking']),
  state: v.picklist(['initializing', 'idle', 'listening', 'thinking', 'speaking']),
  ts: v.number(),
})

export type VoiceAgentStateChangedEventSchema = v.InferOutput<
  typeof VoiceAgentStateChangedEventSchema
>

export const VoiceAgentToolCallEndedEventSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('tool_call.ended'), 'tool_call.ended'),
    id: v.string(),
    name: v.string(),
    phase: v.optional(v.literal('ended'), 'ended'),
    ts: v.number(),
    arguments: v.string(),
    status: v.picklist(['done', 'error', 'cancelled']),
    result: v.optional(v.union([v.string(), v.null()]), null),
  }),
  v.description(
    '`result` is the exact text the model received: the tool output, the\nerror message when `status` is "error", or null when "cancelled".',
  ),
)

export type VoiceAgentToolCallEndedEventSchema = v.InferOutput<
  typeof VoiceAgentToolCallEndedEventSchema
>

export const VoiceAgentToolCallStartedEventSchema = v.object({
  type: v.optional(v.literal('tool_call.started'), 'tool_call.started'),
  id: v.string(),
  name: v.string(),
  phase: v.optional(v.literal('started'), 'started'),
  ts: v.number(),
})

export type VoiceAgentToolCallStartedEventSchema = v.InferOutput<
  typeof VoiceAgentToolCallStartedEventSchema
>

export const VoiceAgentTranscriptEventSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('transcription.segment'), 'transcription.segment'),
    id: v.string(),
    role: v.picklist(['user', 'assistant']),
    content: v.string(),
    final: v.boolean(),
    ts: v.number(),
    start_time: v.optional(v.union([v.number(), v.null()]), null),
    end_time: v.optional(v.union([v.number(), v.null()]), null),
    language: v.optional(v.union([v.string(), v.null()]), null),
  }),
  v.description('Cumulative segment text. Updates with the same id replace earlier text.'),
)

export type VoiceAgentTranscriptEventSchema = v.InferOutput<typeof VoiceAgentTranscriptEventSchema>

export const VoiceAgentEventSchema = v.union([
  v.intersect([
    VoiceAgentToolCallStartedEventSchema,
    v.object({ type: v.literal('tool_call.started') }),
  ]),
  v.intersect([
    VoiceAgentToolCallEndedEventSchema,
    v.object({ type: v.literal('tool_call.ended') }),
  ]),
  v.intersect([VoiceAgentErrorEventSchema, v.object({ type: v.literal('error') })]),
  v.intersect([
    VoiceAgentTranscriptEventSchema,
    v.object({ type: v.literal('transcription.segment') }),
  ]),
  v.intersect([
    VoiceAgentStateChangedEventSchema,
    v.object({ type: v.literal('agent.state.changed') }),
  ]),
])

export type VoiceAgentEventSchema = v.InferOutput<typeof VoiceAgentEventSchema>

export const EncodedPayloadOptionsSchema = v.picklist([
  'offloaded',
  'encrypted',
  'encrypted-partial',
  'compressed',
])

export type EncodedPayloadOptionsSchema = v.InferOutput<typeof EncodedPayloadOptionsSchema>

export const JSONPayloadResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('json'), 'json'),
      v.description('Discriminator indicating this is a raw JSON payload.'),
    ),
    value: v.pipe(
      v.any(),
      v.description(
        'The JSON-serializable payload value. When encrypted, contains base64-encoded data.',
      ),
    ),
    encoding_options: v.optional(
      v.pipe(
        v.union([v.array(EncodedPayloadOptionsSchema), v.null()]),
        v.description('Encoding options applied to the payload.'),
      ),
    ),
  }),
  v.description(
    'A payload containing arbitrary JSON data.\n\nUsed for complete state snapshots or final results.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  ),
)

export type JSONPayloadResponseSchema = v.InferOutput<typeof JSONPayloadResponseSchema>

export const ActivityTaskCompletedAttributesResponseSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the activity task within the workflow.'),
    ),
    activity_name: v.pipe(
      v.string(),
      v.description('The registered name of the activity being executed.'),
    ),
    result: v.pipe(
      JSONPayloadResponseSchema,
      v.description('The result returned by the activity.'),
    ),
  }),
  v.description('Attributes for activity task completed events.'),
)

export type ActivityTaskCompletedAttributesResponseSchema = v.InferOutput<
  typeof ActivityTaskCompletedAttributesResponseSchema
>

export const ActivityTaskCompletedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('ACTIVITY_TASK_COMPLETED'), 'ACTIVITY_TASK_COMPLETED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      ActivityTaskCompletedAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when an activity task completes successfully.\n\nContains timing information about the successful execution.',
  ),
)

export type ActivityTaskCompletedResponseSchema = v.InferOutput<
  typeof ActivityTaskCompletedResponseSchema
>

export const FailureSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('A human-readable description of the failure.')),
  }),
  v.description('Represents an error or exception that occurred during execution.'),
)

export type FailureSchema = v.InferOutput<typeof FailureSchema>

export const ActivityTaskFailedAttributesSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the activity task within the workflow.'),
    ),
    activity_name: v.pipe(
      v.string(),
      v.description('The registered name of the activity being executed.'),
    ),
    attempt: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The final attempt number that failed (1-indexed).'),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('Details about the failure that caused the activity to fail.'),
    ),
  }),
  v.description('Attributes for activity task failed events (final failure after all retries).'),
)

export type ActivityTaskFailedAttributesSchema = v.InferOutput<
  typeof ActivityTaskFailedAttributesSchema
>

export const ActivityTaskFailedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('ACTIVITY_TASK_FAILED'), 'ACTIVITY_TASK_FAILED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      ActivityTaskFailedAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when an activity task fails after exhausting all retry attempts.\n\nThis is a terminal event indicating the activity could not complete successfully.',
  ),
)

export type ActivityTaskFailedResponseSchema = v.InferOutput<
  typeof ActivityTaskFailedResponseSchema
>

export const ActivityTaskRetryingAttributesSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the activity task within the workflow.'),
    ),
    activity_name: v.pipe(
      v.string(),
      v.description('The registered name of the activity being executed.'),
    ),
    attempt: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The attempt number that failed (1-indexed).'),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('Details about the failure that caused the retry.'),
    ),
  }),
  v.description('Attributes for activity task retrying events.'),
)

export type ActivityTaskRetryingAttributesSchema = v.InferOutput<
  typeof ActivityTaskRetryingAttributesSchema
>

export const ActivityTaskRetryingResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('ACTIVITY_TASK_RETRYING'), 'ACTIVITY_TASK_RETRYING'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      ActivityTaskRetryingAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when an activity task fails and will be retried.\n\nContains information about the failed attempt and the error that occurred.',
  ),
)

export type ActivityTaskRetryingResponseSchema = v.InferOutput<
  typeof ActivityTaskRetryingResponseSchema
>

export const ActivityTaskStartedAttributesResponseSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the activity task within the workflow.'),
    ),
    activity_name: v.pipe(
      v.string(),
      v.description('The registered name of the activity being executed.'),
    ),
    input: v.pipe(
      JSONPayloadResponseSchema,
      v.description('The input arguments passed to the activity.'),
    ),
  }),
  v.description('Attributes for activity task started events.'),
)

export type ActivityTaskStartedAttributesResponseSchema = v.InferOutput<
  typeof ActivityTaskStartedAttributesResponseSchema
>

export const ActivityTaskStartedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('ACTIVITY_TASK_STARTED'), 'ACTIVITY_TASK_STARTED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      ActivityTaskStartedAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when an activity task begins execution.\n\nThis is the first event for an activity, emitted on the first attempt only.\nSubsequent retry attempts emit ACTIVITY_TASK_RETRYING instead.',
  ),
)

export type ActivityTaskStartedResponseSchema = v.InferOutput<
  typeof ActivityTaskStartedResponseSchema
>

export const BatchExecutionBodySchema = v.object({
  execution_ids: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
    v.description('List of execution IDs to process'),
  ),
})

export type BatchExecutionBodySchema = v.InferOutput<typeof BatchExecutionBodySchema>

export const BatchExecutionResultSchema = v.object({
  status: v.pipe(v.string(), v.description('Status of the operation (success/failure)')),
  error: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Error message if operation failed')),
  ),
})

export type BatchExecutionResultSchema = v.InferOutput<typeof BatchExecutionResultSchema>

export const BatchExecutionResponseSchema = v.partial(
  v.object({
    results: v.pipe(
      v.record(v.string(), BatchExecutionResultSchema),
      v.description('Mapping of execution_id to result with status and optional error message'),
    ),
  }),
)

export type BatchExecutionResponseSchema = v.InferOutput<typeof BatchExecutionResponseSchema>

export const CreateDeploymentArchiveRequestSchema = v.pipe(
  v.object({
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(268435456)),
      v.description(
        'Size of the gzipped tar in bytes, at most 256 MiB. The upload URL accepts exactly this size.',
      ),
    ),
  }),
  v.description('The size of the gzipped tar a managed deployment will build from.'),
)

export type CreateDeploymentArchiveRequestSchema = v.InferOutput<
  typeof CreateDeploymentArchiveRequestSchema
>

export const DeploymentSecretBindingSchema = v.pipe(
  v.object({
    env_var_name: v.pipe(
      v.string(),
      v.description(
        "Environment variable the worker process reads; the secret's name lives in 'reference'.",
      ),
    ),
    reference: v.pipe(
      v.string(),
      v.description(
        "Secret reference as 'secret:workspace:&lt;NAME&gt;'. Resolved at boot by the runtime-init container; the value never reaches the control plane.",
      ),
    ),
  }),
  v.description(
    'Binds one env var to one platform secret; the value is resolved at boot, never stored.',
  ),
)

export type DeploymentSecretBindingSchema = v.InferOutput<typeof DeploymentSecretBindingSchema>

export const DeploymentMistralCloudBackendSpecSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.picklist(['mistral_cloud', 'koyeb']), 'mistral_cloud'),
    build_directory: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Docker build context, as a path in the repo. Defaults to the repo root.'),
      ),
    ),
    dockerfile_path: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Path to the Dockerfile, relative to 'build_directory'. Defaults to 'Dockerfile'.",
        ),
      ),
    ),
    secrets: v.optional(
      v.pipe(
        v.union([v.array(DeploymentSecretBindingSchema), v.null()]),
        v.description(
          "Secrets to bind to the worker, as 'secret:workspace:&lt;NAME&gt;' references. Each is available during build and run: as a Dockerfile build arg (declare a matching 'ARG') and as an env var. On update, the field carries the complete set: send the full list to rebind, an empty list to unbind all, omit it to leave the bindings unchanged.",
        ),
      ),
    ),
  }),
  v.description('Worker configuration for the Mistral Cloud backend.'),
)

export type DeploymentMistralCloudBackendSpecSchema = v.InferOutput<
  typeof DeploymentMistralCloudBackendSpecSchema
>

export const DeploymentWorkerSpecInputSchema = v.object({
  github_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
      ),
    ),
  ),
  repository_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "Repository to build the worker from, set instead of 'archive_id': a GitHub repository (`https://github.com/&lt;owner&gt;/&lt;repo&gt;`) or a repository on the Mistral git server (`https://api.globalaegis.net/v1/git/&lt;workspace&gt;/&lt;repo&gt;.git`). On the git server you must be able to read the repository; the worker builds from an archive of 'revision' and 'build_directory'.",
      ),
    ),
  ),
  revision: v.optional(v.union([v.string(), v.null()]), 'main'),
  archive_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        "Mistral Cloud archive to build the worker from instead of a repository. The archive is the whole build context: 'dockerfile_path' is relative to its root, and 'build_directory' must be unset.",
      ),
    ),
  ),
  backend_spec: v.optional(
    v.pipe(
      v.union([DeploymentMistralCloudBackendSpecSchema, v.null()]),
      v.description('Backend-specific configuration for the Mistral Cloud backend.'),
    ),
  ),
  requested_roles: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description(
        "Workspace roles, by name, that the deployment's service account holds beyond `workflow_executor`. Granted only if the deploying user holds them.",
      ),
    ),
  ),
})

export type DeploymentWorkerSpecInputSchema = v.InferOutput<typeof DeploymentWorkerSpecInputSchema>

export const DeploymentResourceConfigSchema = v.partial(
  v.object({ replicas: v.union([v.pipe(v.number(), v.integer()), v.null()]) }),
)

export type DeploymentResourceConfigSchema = v.InferOutput<typeof DeploymentResourceConfigSchema>

export const CreateDeploymentRequestSchema = v.object({
  name: v.string(),
  spec: DeploymentWorkerSpecInputSchema,
  resources: v.optional(v.union([DeploymentResourceConfigSchema, v.null()])),
  hardened: v.optional(v.boolean(), false),
})

export type CreateDeploymentRequestSchema = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const CustomTaskCanceledAttributesSchema = v.pipe(
  v.object({
    custom_task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom task within the workflow.'),
    ),
    custom_task_type: v.pipe(
      v.string(),
      v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
    ),
    reason: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional reason provided for the cancellation.'),
      ),
    ),
  }),
  v.description('Attributes for custom task canceled events.'),
)

export type CustomTaskCanceledAttributesSchema = v.InferOutput<
  typeof CustomTaskCanceledAttributesSchema
>

export const CustomTaskCanceledResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('CUSTOM_TASK_CANCELED'), 'CUSTOM_TASK_CANCELED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      CustomTaskCanceledAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a custom task is canceled.\n\nIndicates the task was explicitly stopped before completion.',
  ),
)

export type CustomTaskCanceledResponseSchema = v.InferOutput<
  typeof CustomTaskCanceledResponseSchema
>

export const CustomTaskCompletedAttributesResponseSchema = v.pipe(
  v.object({
    custom_task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom task within the workflow.'),
    ),
    custom_task_type: v.pipe(
      v.string(),
      v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
    ),
    payload: v.pipe(
      JSONPayloadResponseSchema,
      v.description('The final result of the custom task.'),
    ),
  }),
  v.description('Attributes for custom task completed events.'),
)

export type CustomTaskCompletedAttributesResponseSchema = v.InferOutput<
  typeof CustomTaskCompletedAttributesResponseSchema
>

export const CustomTaskCompletedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('CUSTOM_TASK_COMPLETED'), 'CUSTOM_TASK_COMPLETED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      CustomTaskCompletedAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a custom task completes successfully.\n\nContains the final result of the task execution.',
  ),
)

export type CustomTaskCompletedResponseSchema = v.InferOutput<
  typeof CustomTaskCompletedResponseSchema
>

export const CustomTaskFailedAttributesSchema = v.pipe(
  v.object({
    custom_task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom task within the workflow.'),
    ),
    custom_task_type: v.pipe(
      v.string(),
      v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('Details about the failure that caused the task to fail.'),
    ),
  }),
  v.description('Attributes for custom task failed events.'),
)

export type CustomTaskFailedAttributesSchema = v.InferOutput<
  typeof CustomTaskFailedAttributesSchema
>

export const CustomTaskFailedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('CUSTOM_TASK_FAILED'), 'CUSTOM_TASK_FAILED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      CustomTaskFailedAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a custom task fails.\n\nContains details about the failure for debugging and error handling.',
  ),
)

export type CustomTaskFailedResponseSchema = v.InferOutput<typeof CustomTaskFailedResponseSchema>

export const EncryptedPatchValueSchema = v.pipe(
  v.object({ type: v.literal('__encrypted__'), value: v.string() }),
  v.description(
    'Wrapper for encrypted patch values in selective json_patch encryption.\n\nWhen partial encryption mode is enabled and a patch targets an EncryptedStrField,\nthe patch value is encrypted and wrapped in this structure.\n\nThe type field acts as a discriminator to distinguish this from user data.',
  ),
)

export type EncryptedPatchValueSchema = v.InferOutput<typeof EncryptedPatchValueSchema>

export const JSONPatchAppendSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    ),
  ),
  value: v.pipe(
    v.union([v.string(), EncryptedPatchValueSchema]),
    v.description(
      'The value to use for the operation. A string to append to the existing value, or an EncryptedPatchValue wrapper when encryption is applied.',
    ),
  ),
  op: v.pipe(
    v.literal('append'),
    v.description(
      "'append' is an extension for efficient string concatenation in streaming scenarios.",
    ),
  ),
})

export type JSONPatchAppendSchema = v.InferOutput<typeof JSONPatchAppendSchema>

export const JSONPatchAddSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    ),
  ),
  value: v.pipe(v.any(), v.description('The value to use for the operation')),
  op: v.pipe(v.literal('add'), v.description('Add operation ')),
})

export type JSONPatchAddSchema = v.InferOutput<typeof JSONPatchAddSchema>

export const JSONPatchReplaceSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    ),
  ),
  value: v.pipe(v.any(), v.description('The value to use for the operation')),
  op: v.pipe(v.literal('replace'), v.description('Replace operation')),
})

export type JSONPatchReplaceSchema = v.InferOutput<typeof JSONPatchReplaceSchema>

export const JSONPatchRemoveSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      "A JSON Pointer (RFC 6901) identifying the target location within the document. Can be a string path (e.g., '/foo/bar'), '/', '', or an empty list [] for root-level operations.",
    ),
  ),
  value: v.pipe(v.any(), v.description('The value to use for the operation')),
  op: v.pipe(v.literal('remove'), v.description('Remove operation')),
})

export type JSONPatchRemoveSchema = v.InferOutput<typeof JSONPatchRemoveSchema>

export const JSONPatchSchema = v.union([
  v.intersect([JSONPatchAppendSchema, v.object({ op: v.literal('append') })]),
  v.intersect([JSONPatchAddSchema, v.object({ op: v.literal('add') })]),
  v.intersect([JSONPatchReplaceSchema, v.object({ op: v.literal('replace') })]),
  v.intersect([JSONPatchRemoveSchema, v.object({ op: v.literal('remove') })]),
])

export type JSONPatchSchema = v.InferOutput<typeof JSONPatchSchema>

export const JSONPatchPayloadValueResponseSchema = v.union([v.array(JSONPatchSchema), v.string()])

export type JSONPatchPayloadValueResponseSchema = v.InferOutput<
  typeof JSONPatchPayloadValueResponseSchema
>

export const JSONPatchPayloadResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('json_patch'), 'json_patch'),
      v.description('Discriminator indicating this is a JSON Patch payload.'),
    ),
    value: v.pipe(
      JSONPatchPayloadValueResponseSchema,
      v.description(
        'The list of JSON Patch operations. When encrypted, contains base64-encoded data.',
      ),
    ),
    encoding_options: v.optional(
      v.pipe(
        v.union([v.array(EncodedPayloadOptionsSchema), v.null()]),
        v.description('Encoding options applied to the payload.'),
      ),
    ),
  }),
  v.description(
    'A payload containing a list of JSON Patch operations.\n\nUsed for streaming incremental updates to workflow state.\nWhen encrypted, the value field contains base64-encoded encrypted data\nand encoding_options indicates the type of encryption applied.',
  ),
)

export type JSONPatchPayloadResponseSchema = v.InferOutput<typeof JSONPatchPayloadResponseSchema>

export const CustomTaskInProgressAttributesResponseSchema = v.pipe(
  v.object({
    custom_task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom task within the workflow.'),
    ),
    custom_task_type: v.pipe(
      v.string(),
      v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
    ),
    payload: v.pipe(
      v.union([
        v.intersect([JSONPayloadResponseSchema, v.object({ type: v.literal('json') })]),
        v.intersect([JSONPatchPayloadResponseSchema, v.object({ type: v.literal('json_patch') })]),
      ]),
      v.description('The current state or incremental update for the task.'),
    ),
  }),
  v.description('Attributes for custom task in-progress events with streaming updates.'),
)

export type CustomTaskInProgressAttributesResponseSchema = v.InferOutput<
  typeof CustomTaskInProgressAttributesResponseSchema
>

export const CustomTaskInProgressResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('CUSTOM_TASK_IN_PROGRESS'), 'CUSTOM_TASK_IN_PROGRESS'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      CustomTaskInProgressAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted during custom task execution to report progress.\n\nThis event supports streaming updates via JSON or JSON Patch payloads,\nenabling real-time progress tracking for long-running tasks.',
  ),
)

export type CustomTaskInProgressResponseSchema = v.InferOutput<
  typeof CustomTaskInProgressResponseSchema
>

export const CustomTaskStartedAttributesResponseSchema = v.pipe(
  v.object({
    custom_task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom task within the workflow.'),
    ),
    custom_task_type: v.pipe(
      v.string(),
      v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
    ),
    payload: v.optional(
      v.pipe(
        JSONPayloadResponseSchema,
        v.description('The initial state or payload for the custom task.'),
      ),
    ),
  }),
  v.description('Attributes for custom task started events.'),
)

export type CustomTaskStartedAttributesResponseSchema = v.InferOutput<
  typeof CustomTaskStartedAttributesResponseSchema
>

export const CustomTaskStartedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('CUSTOM_TASK_STARTED'), 'CUSTOM_TASK_STARTED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      CustomTaskStartedAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a custom task begins execution.\n\nCustom tasks represent user-defined units of work within a workflow,\nsuch as LLM calls, API requests, or data processing steps.',
  ),
)

export type CustomTaskStartedResponseSchema = v.InferOutput<typeof CustomTaskStartedResponseSchema>

export const CustomTaskTimedOutAttributesSchema = v.pipe(
  v.object({
    custom_task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the custom task within the workflow.'),
    ),
    custom_task_type: v.pipe(
      v.string(),
      v.description("The type/category of the custom task (e.g., 'llm_call', 'api_request')."),
    ),
    timeout_type: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('The type of timeout that occurred.')),
    ),
  }),
  v.description('Attributes for custom task timed out events.'),
)

export type CustomTaskTimedOutAttributesSchema = v.InferOutput<
  typeof CustomTaskTimedOutAttributesSchema
>

export const CustomTaskTimedOutResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('CUSTOM_TASK_TIMED_OUT'), 'CUSTOM_TASK_TIMED_OUT'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      CustomTaskTimedOutAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a custom task exceeds its timeout.\n\nIndicates the task did not complete within its configured time limit.',
  ),
)

export type CustomTaskTimedOutResponseSchema = v.InferOutput<
  typeof CustomTaskTimedOutResponseSchema
>

export const DeploymentArchiveResponseSchema = v.pipe(
  v.object({
    archive_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Mistral Cloud archive the worker builds from'),
    ),
    download_url: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'A signed URL to download the archive, which expires within 24 hours. Null once Mistral Cloud has deleted the archive.',
        ),
      ),
    ),
  }),
  v.description('The archive a managed deployment builds from, with a signed URL to download it.'),
)

export type DeploymentArchiveResponseSchema = v.InferOutput<typeof DeploymentArchiveResponseSchema>

export const DeploymentArchiveUploadResponseSchema = v.pipe(
  v.object({
    archive_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("Pass it as the spec's `archive_id` once the upload has finished."),
    ),
    upload_url: v.pipe(
      v.string(),
      v.description(
        'A signed URL to PUT the tarball to. It grants write access, so keep it secret.',
      ),
    ),
    upload_headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Headers the PUT must send for the signed URL to accept it.'),
    ),
  }),
  v.description(
    'An empty archive, and where to upload the tarball a managed deployment then builds from.',
  ),
)

export type DeploymentArchiveUploadResponseSchema = v.InferOutput<
  typeof DeploymentArchiveUploadResponseSchema
>

export const DeploymentBuildStateSchema = v.partial(
  v.object({
    phase: v.union([v.string(), v.null()]),
    commit_sha: v.union([v.string(), v.null()]),
    image: v.union([v.string(), v.null()]),
    message: v.union([v.string(), v.null()]),
    started_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    finished_at: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  }),
)

export type DeploymentBuildStateSchema = v.InferOutput<typeof DeploymentBuildStateSchema>

export const LocationTypeSchema = v.picklist(['local', 'k8s', 'managed'])

export type LocationTypeSchema = v.InferOutput<typeof LocationTypeSchema>

export const DeploymentLocationSchema = v.object({
  location_type: v.pipe(
    LocationTypeSchema,
    v.description("Where the deployment runs: 'local', 'k8s', or 'managed'"),
  ),
  k8s_cluster: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('K8s cluster name, if applicable')),
  ),
  k8s_namespace: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('K8s namespace, if applicable')),
  ),
})

export type DeploymentLocationSchema = v.InferOutput<typeof DeploymentLocationSchema>

export const DeploymentK8sBackendSpecSchema = v.pipe(
  v.strictObject({
    type: v.optional(v.literal('kubernetes'), 'kubernetes'),
    entrypoint: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Either a 'module:function' reference (e.g. 'worker:main') or a '.py' script path relative to 'working_dir'.",
        ),
      ),
    ),
    working_dir: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "Path in the repo holding the worker's pyproject.toml, for monorepo layouts. Leave empty for single-package repos.",
        ),
      ),
    ),
  }),
  v.description('Worker configuration for the Kubernetes backend.'),
)

export type DeploymentK8sBackendSpecSchema = v.InferOutput<typeof DeploymentK8sBackendSpecSchema>

export const GitCommitAuthorSchema = v.partial(
  v.object({
    name: v.union([v.string(), v.null()]),
    username: v.union([v.string(), v.null()]),
    html_url: v.union([v.string(), v.null()]),
  }),
)

export type GitCommitAuthorSchema = v.InferOutput<typeof GitCommitAuthorSchema>

export const GitCommitMetadataSchema = v.object({
  sha: v.string(),
  message: v.optional(v.union([v.string(), v.null()])),
  author: v.optional(v.union([GitCommitAuthorSchema, v.null()])),
  html_url: v.optional(v.union([v.string(), v.null()])),
})

export type GitCommitMetadataSchema = v.InferOutput<typeof GitCommitMetadataSchema>

export const DeploymentWorkerSpecResponseSchema = v.object({
  github_url: v.pipe(
    v.string(),
    v.description(
      'GitHub repository the worker builds from. Empty for a worker built from an archive.',
    ),
  ),
  type: v.optional(v.string(), 'workflows_worker'),
  repository_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Repository the worker builds from, on GitHub or the git server, if any.'),
    ),
  ),
  revision: v.optional(v.union([v.string(), v.null()])),
  archive_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Archive the worker builds from, if any.'),
    ),
  ),
  backend_spec: v.pipe(
    v.union([
      v.intersect([
        DeploymentMistralCloudBackendSpecSchema,
        v.object({ type: v.picklist(['koyeb', 'mistral_cloud']) }),
      ]),
      v.intersect([DeploymentK8sBackendSpecSchema, v.object({ type: v.literal('kubernetes') })]),
    ]),
    v.description(
      "Backend-specific configuration. 'mistral_cloud' is Mistral Cloud; 'kubernetes' is a deployment that already runs on Kubernetes.",
    ),
  ),
  restarted_at: v.optional(v.union([v.string(), v.null()])),
  commit: v.optional(v.union([GitCommitMetadataSchema, v.null()])),
  requested_roles: v.optional(v.union([v.array(v.string()), v.null()])),
})

export type DeploymentWorkerSpecResponseSchema = v.InferOutput<
  typeof DeploymentWorkerSpecResponseSchema
>

export const DeploymentObservedStateSchema = v.object({
  phase: v.optional(v.union([v.string(), v.null()])),
  available_replicas: v.optional(v.pipe(v.number(), v.integer()), 0),
  ready_replicas: v.optional(v.pipe(v.number(), v.integer()), 0),
  endpoint: v.optional(v.union([v.string(), v.null()])),
  message: v.optional(v.union([v.string(), v.null()])),
  last_seen: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  deployed_revision: v.optional(v.union([v.string(), v.null()])),
  generation: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  last_phase_changed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  build_state: v.optional(v.union([DeploymentBuildStateSchema, v.null()])),
})

export type DeploymentObservedStateSchema = v.InferOutput<typeof DeploymentObservedStateSchema>

export const ManagedDeploymentResponseSchema = v.object({
  service_id: v.string(),
  name: v.string(),
  spec: DeploymentWorkerSpecResponseSchema,
  resources: DeploymentResourceConfigSchema,
  status: DeploymentObservedStateSchema,
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  stopped: v.optional(v.boolean(), false),
  rollout_status: v.optional(v.union([v.string(), v.null()])),
  created_by: v.optional(v.union([v.string(), v.null()])),
  updated_by: v.optional(v.union([v.string(), v.null()])),
  deployed_by: v.optional(v.union([v.string(), v.null()])),
  deployed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  is_hardened: v.optional(v.boolean(), false),
  runtime_credential_id: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  runtime_principal_type: v.optional(v.union([PrincipalTypeSchema, v.null()])),
})

export type ManagedDeploymentResponseSchema = v.InferOutput<typeof ManagedDeploymentResponseSchema>

export const DeploymentWorkerResponseSchema = v.object({
  name: v.pipe(v.string(), v.description('Worker name')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the worker first registered'),
  ),
  last_heartbeat: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the worker last registered'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Deprecated alias of last_heartbeat'),
    v.metadata({ deprecated: true }),
  ),
  is_active: v.pipe(
    v.boolean(),
    v.description("Whether this worker's liveness key is currently alive"),
  ),
  location: v.optional(
    v.pipe(
      v.union([DeploymentLocationSchema, v.null()]),
      v.description('Where the worker is running; null if the worker did not report a location'),
    ),
  ),
})

export type DeploymentWorkerResponseSchema = v.InferOutput<typeof DeploymentWorkerResponseSchema>

export const DeploymentDetailResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the deployment'),
  ),
  name: v.pipe(v.string(), v.description('Deployment name')),
  is_active: v.pipe(v.boolean(), v.description('Whether at least one worker is currently live')),
  is_hardened: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the deployment only accepts registrations from authorized principals'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the deployment was first registered'),
  ),
  last_heartbeat: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the deployment last saw a worker registration'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Deprecated alias of last_heartbeat'),
    v.metadata({ deprecated: true }),
  ),
  owner: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User id that owns the deployment, or null when it is administrator-managed'),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.union([DeploymentLocationSchema, v.null()]),
      v.description('Where the deployment is running'),
      v.metadata({ deprecated: true }),
    ),
  ),
  worker_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Number of workers registered to the deployment'),
  ),
  active_worker_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Number of workers currently live within the liveness cutoff'),
  ),
  locations: v.optional(
    v.pipe(
      v.array(LocationTypeSchema),
      v.description("Distinct location types reported by the deployment's workers"),
    ),
  ),
  managed: v.optional(
    v.pipe(
      v.union([ManagedDeploymentResponseSchema, v.null()]),
      v.description(
        'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
      ),
    ),
  ),
  workers: v.pipe(
    v.array(DeploymentWorkerResponseSchema),
    v.description('Workers registered for the deployment'),
  ),
})

export type DeploymentDetailResponseSchema = v.InferOutput<typeof DeploymentDetailResponseSchema>

export const DeploymentResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the deployment'),
  ),
  name: v.pipe(v.string(), v.description('Deployment name')),
  is_active: v.pipe(v.boolean(), v.description('Whether at least one worker is currently live')),
  is_hardened: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the deployment only accepts registrations from authorized principals'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the deployment was first registered'),
  ),
  last_heartbeat: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the deployment last saw a worker registration'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Deprecated alias of last_heartbeat'),
    v.metadata({ deprecated: true }),
  ),
  owner: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User id that owns the deployment, or null when it is administrator-managed'),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.union([DeploymentLocationSchema, v.null()]),
      v.description('Where the deployment is running'),
      v.metadata({ deprecated: true }),
    ),
  ),
  worker_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Number of workers registered to the deployment'),
  ),
  active_worker_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Number of workers currently live within the liveness cutoff'),
  ),
  locations: v.optional(
    v.pipe(
      v.array(LocationTypeSchema),
      v.description("Distinct location types reported by the deployment's workers"),
    ),
  ),
  managed: v.optional(
    v.pipe(
      v.union([ManagedDeploymentResponseSchema, v.null()]),
      v.description(
        'Live managed service state for managed deployments; null for self-hosted deployments or when managed services are unavailable',
      ),
    ),
  ),
})

export type DeploymentResponseSchema = v.InferOutput<typeof DeploymentResponseSchema>

export const DeploymentListResponseSchema = v.object({
  deployments: v.pipe(v.array(DeploymentResponseSchema), v.description('List of deployments')),
  next_cursor: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Cursor for the next page of results'),
  ),
  workspace_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID the results are scoped to'),
  ),
})

export type DeploymentListResponseSchema = v.InferOutput<typeof DeploymentListResponseSchema>

export const DeploymentLogRecordSchema = v.object({
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trace_id: v.string(),
  span_id: v.string(),
  severity_text: v.string(),
  body: v.string(),
  log_attributes: v.record(v.string(), v.string()),
})

export type DeploymentLogRecordSchema = v.InferOutput<typeof DeploymentLogRecordSchema>

export const DeploymentLogSearchResponseSchema = v.object({
  results: v.array(DeploymentLogRecordSchema),
  next_cursor: v.optional(v.union([v.string(), v.null()])),
})

export type DeploymentLogSearchResponseSchema = v.InferOutput<
  typeof DeploymentLogSearchResponseSchema
>

export const DeploymentLogTypeSchema = v.pipe(
  v.picklist(['build', 'runtime']),
  v.description(
    "Which log stream a deployment's logs come from.\n\n`runtime` is what the workers themselves emit. `build` only exists for managed\ndeployments: it is the image build pipeline's output, which no worker reports.",
  ),
)

export type DeploymentLogTypeSchema = v.InferOutput<typeof DeploymentLogTypeSchema>

export const DeploymentResourceConfigUpdateSchema = v.partial(
  v.object({ replicas: v.union([v.pipe(v.number(), v.integer()), v.null()]) }),
)

export type DeploymentResourceConfigUpdateSchema = v.InferOutput<
  typeof DeploymentResourceConfigUpdateSchema
>

export const DeploymentWorkerListResponseSchema = v.object({
  workers: v.pipe(
    v.array(DeploymentWorkerResponseSchema),
    v.description('Workers registered for the deployment'),
  ),
  next_cursor: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Cursor for the next page of results'),
  ),
})

export type DeploymentWorkerListResponseSchema = v.InferOutput<
  typeof DeploymentWorkerListResponseSchema
>

export const EventProgressStatusSchema = v.picklist(['RUNNING', 'COMPLETED', 'FAILED'])

export type EventProgressStatusSchema = v.InferOutput<typeof EventProgressStatusSchema>

export const EventSourceSchema = v.picklist(['DATABASE', 'LIVE', 'HYBRID'])

export type EventSourceSchema = v.InferOutput<typeof EventSourceSchema>

export const EventTypeSchema = v.picklist(['EVENT', 'EVENT_PROGRESS'])

export type EventTypeSchema = v.InferOutput<typeof EventTypeSchema>

export const ExecutionLogRecordSchema = v.object({
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  trace_id: v.string(),
  span_id: v.string(),
  severity_text: v.string(),
  body: v.string(),
  log_attributes: v.record(v.string(), v.string()),
})

export type ExecutionLogRecordSchema = v.InferOutput<typeof ExecutionLogRecordSchema>

export const ExecutionLogSearchResponseSchema = v.object({
  results: v.array(ExecutionLogRecordSchema),
  next_cursor: v.optional(v.union([v.string(), v.null()])),
})

export type ExecutionLogSearchResponseSchema = v.InferOutput<
  typeof ExecutionLogSearchResponseSchema
>

export const ExecutionTraceInfoResponseSchema = v.object({
  otel_trace_id: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the trace, if available')),
  ),
  has_trace_data: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether trace data is available in the trace backend for this execution'),
  ),
})

export type ExecutionTraceInfoResponseSchema = v.InferOutput<
  typeof ExecutionTraceInfoResponseSchema
>

export const WorkflowExecutionStartedAttributesResponseSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow being executed.'),
    ),
    display_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('The user-friendly display name of the workflow, if available.'),
      ),
    ),
    input: v.pipe(
      JSONPayloadResponseSchema,
      v.description('The input arguments passed to the workflow.'),
    ),
    attempt: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description(
        'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      ),
    ),
  }),
  v.description('Attributes for workflow execution started events.'),
)

export type WorkflowExecutionStartedAttributesResponseSchema = v.InferOutput<
  typeof WorkflowExecutionStartedAttributesResponseSchema
>

export const WorkflowExecutionStartedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('WORKFLOW_EXECUTION_STARTED'), 'WORKFLOW_EXECUTION_STARTED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowExecutionStartedAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow execution begins.\n\nThis is the first event in any workflow execution lifecycle.',
  ),
)

export type WorkflowExecutionStartedResponseSchema = v.InferOutput<
  typeof WorkflowExecutionStartedResponseSchema
>

export const WorkflowExecutionCompletedAttributesResponseSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    result: v.pipe(
      JSONPayloadResponseSchema,
      v.description('The final result returned by the workflow.'),
    ),
    attempt: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description(
        'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      ),
    ),
  }),
  v.description('Attributes for workflow execution completed events.'),
)

export type WorkflowExecutionCompletedAttributesResponseSchema = v.InferOutput<
  typeof WorkflowExecutionCompletedAttributesResponseSchema
>

export const WorkflowExecutionCompletedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('WORKFLOW_EXECUTION_COMPLETED'), 'WORKFLOW_EXECUTION_COMPLETED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowExecutionCompletedAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow execution completes successfully.\n\nThis is a terminal event indicating the workflow finished without errors.',
  ),
)

export type WorkflowExecutionCompletedResponseSchema = v.InferOutput<
  typeof WorkflowExecutionCompletedResponseSchema
>

export const WorkflowExecutionFailedAttributesSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('Details about the failure that caused the workflow to fail.'),
    ),
    attempt: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description(
        'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      ),
    ),
  }),
  v.description('Attributes for workflow execution failed events.'),
)

export type WorkflowExecutionFailedAttributesSchema = v.InferOutput<
  typeof WorkflowExecutionFailedAttributesSchema
>

export const WorkflowExecutionFailedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('WORKFLOW_EXECUTION_FAILED'), 'WORKFLOW_EXECUTION_FAILED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowExecutionFailedAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow execution fails due to an unhandled exception.\n\nThis is a terminal event indicating the workflow ended with an error.',
  ),
)

export type WorkflowExecutionFailedResponseSchema = v.InferOutput<
  typeof WorkflowExecutionFailedResponseSchema
>

export const WorkflowExecutionCanceledAttributesSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    reason: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Optional reason provided for the cancellation.'),
      ),
    ),
    attempt: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description(
        'Workflow retry attempt number. 1 on first run and CAN; >1 on workflow-level retries.',
      ),
    ),
  }),
  v.description('Attributes for workflow execution canceled events.'),
)

export type WorkflowExecutionCanceledAttributesSchema = v.InferOutput<
  typeof WorkflowExecutionCanceledAttributesSchema
>

export const WorkflowExecutionCanceledResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('WORKFLOW_EXECUTION_CANCELED'), 'WORKFLOW_EXECUTION_CANCELED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowExecutionCanceledAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow execution is canceled.\n\nThis is a terminal event indicating the workflow was explicitly canceled.',
  ),
)

export type WorkflowExecutionCanceledResponseSchema = v.InferOutput<
  typeof WorkflowExecutionCanceledResponseSchema
>

export const WorkflowExecutionContinuedAsNewAttributesResponseSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    new_execution_run_id: v.pipe(
      v.string(),
      v.description('The run ID of the new workflow execution that continues this workflow.'),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the continued workflow.'),
    ),
    input: v.pipe(
      JSONPayloadResponseSchema,
      v.description('The input arguments passed to the new workflow execution.'),
    ),
  }),
  v.description('Attributes for workflow execution continued-as-new events.'),
)

export type WorkflowExecutionContinuedAsNewAttributesResponseSchema = v.InferOutput<
  typeof WorkflowExecutionContinuedAsNewAttributesResponseSchema
>

export const WorkflowExecutionContinuedAsNewResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(
        v.literal('WORKFLOW_EXECUTION_CONTINUED_AS_NEW'),
        'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
      ),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowExecutionContinuedAsNewAttributesResponseSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow continues as a new execution.\n\nThis occurs when a workflow uses continue-as-new to reset its history\nwhile maintaining logical continuity.',
  ),
)

export type WorkflowExecutionContinuedAsNewResponseSchema = v.InferOutput<
  typeof WorkflowExecutionContinuedAsNewResponseSchema
>

export const WorkflowTaskTimedOutAttributesSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    timeout_type: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "The type of timeout that occurred (e.g., 'START_TO_CLOSE', 'SCHEDULE_TO_START').",
        ),
      ),
    ),
  }),
  v.description('Attributes for workflow task timed out events.'),
)

export type WorkflowTaskTimedOutAttributesSchema = v.InferOutput<
  typeof WorkflowTaskTimedOutAttributesSchema
>

export const WorkflowTaskTimedOutResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('WORKFLOW_TASK_TIMED_OUT'), 'WORKFLOW_TASK_TIMED_OUT'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowTaskTimedOutAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow task times out.\n\nThis indicates the workflow task (a unit of workflow execution) exceeded\nits configured timeout.',
  ),
)

export type WorkflowTaskTimedOutResponseSchema = v.InferOutput<
  typeof WorkflowTaskTimedOutResponseSchema
>

export const WorkflowTaskFailedAttributesSchema = v.pipe(
  v.object({
    task_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the task within the workflow execution.'),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('Details about the failure that caused the task to fail.'),
    ),
  }),
  v.description('Attributes for workflow task failed events.'),
)

export type WorkflowTaskFailedAttributesSchema = v.InferOutput<
  typeof WorkflowTaskFailedAttributesSchema
>

export const WorkflowTaskFailedResponseSchema = v.pipe(
  v.object({
    event_id: v.pipe(v.string(), v.description('Unique identifier for this event instance.')),
    event_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp in nanoseconds when the event was created.'),
    ),
    root_workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the root workflow that initiated this execution chain.'),
    ),
    parent_workflow_exec_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Execution ID of the parent workflow that initiated this execution. If this is a root workflow, this field is not set.',
      ),
    ),
    continued_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the execution this run continued from. Non-null for continue-as-new runs.',
        ),
      ),
    ),
    first_execution_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Run ID of the first execution in this workflow chain. Equals workflow_run_id on a fresh start. Continue-as-new, retry and reset runs keep the original value.',
        ),
      ),
    ),
    chain_run_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Identifies one start of an execution. Shared by its continue-as-new, retry and reset runs, and by every sub-workflow below it. Starting the same execution ID again gives a new value.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Temporal schedule ID that triggered this execution, if any.'),
      ),
    ),
    workflow_exec_id: v.pipe(
      v.string(),
      v.description('Execution ID of the workflow that emitted this event.'),
    ),
    workflow_run_id: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution. Changes on continue-as-new while workflow_exec_id stays the same.',
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('The registered name of the workflow that emitted this event.'),
    ),
    event_type: v.pipe(
      v.optional(v.literal('WORKFLOW_TASK_FAILED'), 'WORKFLOW_TASK_FAILED'),
      v.description('Event type discriminator.'),
    ),
    attributes: v.pipe(
      WorkflowTaskFailedAttributesSchema,
      v.description('Event-specific attributes.'),
    ),
  }),
  v.description(
    'Emitted when a workflow task fails.\n\nThis indicates an error occurred during workflow task execution,\nwhich may trigger a retry depending on configuration.',
  ),
)

export type WorkflowTaskFailedResponseSchema = v.InferOutput<
  typeof WorkflowTaskFailedResponseSchema
>

export const ListWorkflowEventResponseSchema = v.object({
  events: v.pipe(
    v.array(
      v.union([
        WorkflowExecutionStartedResponseSchema,
        WorkflowExecutionCompletedResponseSchema,
        WorkflowExecutionFailedResponseSchema,
        WorkflowExecutionCanceledResponseSchema,
        WorkflowExecutionContinuedAsNewResponseSchema,
        WorkflowTaskTimedOutResponseSchema,
        WorkflowTaskFailedResponseSchema,
        CustomTaskStartedResponseSchema,
        CustomTaskInProgressResponseSchema,
        CustomTaskCompletedResponseSchema,
        CustomTaskFailedResponseSchema,
        CustomTaskTimedOutResponseSchema,
        CustomTaskCanceledResponseSchema,
        ActivityTaskStartedResponseSchema,
        ActivityTaskCompletedResponseSchema,
        ActivityTaskRetryingResponseSchema,
        ActivityTaskFailedResponseSchema,
      ]),
    ),
    v.description('List of workflow events.'),
  ),
  next_cursor: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination.')),
  ),
})

export type ListWorkflowEventResponseSchema = v.InferOutput<typeof ListWorkflowEventResponseSchema>

export const NetworkEncodedInputSchema = v.object({
  b64payload: v.pipe(v.string(), v.description('The encoded payload')),
  encoding_options: v.pipe(
    v.optional(v.array(EncodedPayloadOptionsSchema), []),
    v.description('The encoding of the payload'),
  ),
  empty: v.pipe(v.optional(v.boolean(), false), v.description('Whether the payload is empty')),
})

export type NetworkEncodedInputSchema = v.InferOutput<typeof NetworkEncodedInputSchema>

export const ScheduleRangeSchema = v.object({
  start: v.pipe(v.number(), v.integer()),
  end: v.optional(v.pipe(v.number(), v.integer()), 0),
  step: v.optional(v.pipe(v.number(), v.integer()), 0),
})

export type ScheduleRangeSchema = v.InferOutput<typeof ScheduleRangeSchema>

export const ScheduleCalendarSchema = v.object({
  second: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 0, step: 0 }]),
  minute: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 0, step: 0 }]),
  hour: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 0, step: 0 }]),
  day_of_month: v.optional(v.array(ScheduleRangeSchema), [{ start: 1, end: 31, step: 0 }]),
  month: v.optional(v.array(ScheduleRangeSchema), [{ start: 1, end: 12, step: 0 }]),
  year: v.optional(v.array(ScheduleRangeSchema), []),
  day_of_week: v.optional(v.array(ScheduleRangeSchema), [{ start: 0, end: 6, step: 0 }]),
  comment: v.optional(v.union([v.string(), v.null()])),
})

export type ScheduleCalendarSchema = v.InferOutput<typeof ScheduleCalendarSchema>

export const ScheduleIntervalSchema = v.object({
  every: v.pipe(
    v.string(),
    v.regex(
      /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
    ),
  ),
  offset: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
        ),
      ),
      v.null(),
    ]),
  ),
})

export type ScheduleIntervalSchema = v.InferOutput<typeof ScheduleIntervalSchema>

export const ScheduleOverlapPolicySchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5), v.literal(6)]),
  v.description(
    'Controls what happens when a workflow would be started by a schedule but\none is already running.',
  ),
)

export type ScheduleOverlapPolicySchema = v.InferOutput<typeof ScheduleOverlapPolicySchema>

export const SchedulePolicySchema = v.object({
  catchup_window_seconds: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 31536000),
    v.description(
      'After a Temporal server is unavailable, amount of time in seconds in the past to execute missed actions.',
    ),
  ),
  overlap: v.pipe(
    v.optional(ScheduleOverlapPolicySchema, 1),
    v.description('Policy controlling what to do when a workflow is already running.'),
  ),
  pause_on_failure: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to pause the schedule after a workflow failure.'),
  ),
})

export type SchedulePolicySchema = v.InferOutput<typeof SchedulePolicySchema>

export const PartialScheduleDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      input: v.pipe(v.any(), v.description('Input to provide to the workflow when starting it.')),
      calendars: v.pipe(
        v.array(ScheduleCalendarSchema),
        v.description('Calendar-based specification of times.'),
      ),
      intervals: v.pipe(
        v.array(ScheduleIntervalSchema),
        v.description('Interval-based specification of times.'),
      ),
      cron_expressions: v.pipe(
        v.array(v.string()),
        v.description('Cron-based specification of times.'),
      ),
      skip: v.pipe(
        v.array(ScheduleCalendarSchema),
        v.description('Set of calendar times to skip.'),
      ),
      start_at: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Time after which the first action may be run.'),
      ),
      end_at: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Time after which no more actions will be run.'),
      ),
      jitter: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
        ),
      ),
      time_zone_name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('IANA time zone name, for example ``US/Central``.'),
      ),
      policy: v.pipe(SchedulePolicySchema, v.description('Policy for the schedule.')),
      max_executions: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
        ),
      ),
    }),
  ),
  v.description(
    'Schedule definition for partial updates.\n\nAll fields are optional (inherited from _ScheduleRequestBase). Only explicitly-set\nfields are applied during an update; unset fields preserve the existing schedule values.',
  ),
)

export type PartialScheduleDefinitionSchema = v.InferOutput<typeof PartialScheduleDefinitionSchema>

export const QueryDefinitionSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the query')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Description of the query')),
  ),
  input_schema: v.pipe(v.any(), v.description("Input JSON schema of the query's model")),
  output_schema: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description("Output JSON schema of the query's model")),
  ),
})

export type QueryDefinitionSchema = v.InferOutput<typeof QueryDefinitionSchema>

export const QueryInvocationBodySchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the query to request')),
  input: v.optional(
    v.pipe(
      v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
      v.description('Input data for the query, matching its schema'),
    ),
  ),
})

export type QueryInvocationBodySchema = v.InferOutput<typeof QueryInvocationBodySchema>

export const QueryWorkflowResponseSchema = v.object({
  query_name: v.string(),
  result: v.pipe(v.any(), v.description('The result of the Query workflow call')),
})

export type QueryWorkflowResponseSchema = v.InferOutput<typeof QueryWorkflowResponseSchema>

export const ResetInvocationBodySchema = v.object({
  event_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The event ID to reset the workflow execution to'),
  ),
  reason: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Reason for resetting the workflow execution'),
    ),
  ),
  exclude_signals: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to exclude signals that happened after the reset point'),
  ),
  exclude_updates: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to exclude updates that happened after the reset point'),
  ),
})

export type ResetInvocationBodySchema = v.InferOutput<typeof ResetInvocationBodySchema>

export const ScalarMetricSchema = v.pipe(
  v.object({ value: v.union([v.pipe(v.number(), v.integer()), v.number()]) }),
  v.description('Scalar metric with a single value.'),
)

export type ScalarMetricSchema = v.InferOutput<typeof ScalarMetricSchema>

export const ScheduleDefinitionSchema = v.pipe(
  v.object({
    input: v.pipe(v.any(), v.description('Input to provide to the workflow when starting it.')),
    calendars: v.optional(
      v.pipe(
        v.array(ScheduleCalendarSchema),
        v.description('Calendar-based specification of times.'),
      ),
    ),
    intervals: v.optional(
      v.pipe(
        v.array(ScheduleIntervalSchema),
        v.description('Interval-based specification of times.'),
      ),
    ),
    cron_expressions: v.optional(
      v.pipe(v.array(v.string()), v.description('Cron-based specification of times.')),
    ),
    skip: v.optional(
      v.pipe(v.array(ScheduleCalendarSchema), v.description('Set of calendar times to skip.')),
    ),
    start_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Time after which the first action may be run.'),
      ),
    ),
    end_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Time after which no more actions will be run.'),
      ),
    ),
    jitter: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
        ),
      ),
    ),
    time_zone_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('IANA time zone name, for example ``US/Central``.'),
      ),
    ),
    policy: v.optional(v.pipe(SchedulePolicySchema, v.description('Policy for the schedule.'))),
    max_executions: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Maximum number of times this schedule will trigger a workflow execution. Once this limit is reached, no further executions are triggered automatically. null means unlimited.',
        ),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Unique identifier for the schedule.')),
    ),
  }),
  v.description(
    'Specification of the times scheduled actions may occur.\n\nThe times are the union of :py:attr:`calendars`, :py:attr:`intervals`, and\n:py:attr:`cron_expressions` excluding anything in :py:attr:`skip`.\n\nUsed for input where schedule_id is optional (can be provided or auto-generated).',
  ),
)

export type ScheduleDefinitionSchema = v.InferOutput<typeof ScheduleDefinitionSchema>

export const ScheduleFutureExecutionSchema = v.object({
  scheduled_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time the execution is scheduled to run.'),
  ),
})

export type ScheduleFutureExecutionSchema = v.InferOutput<typeof ScheduleFutureExecutionSchema>

export const ScheduleRecentExecutionSchema = v.object({
  scheduled_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time the execution was scheduled to run.'),
  ),
  started_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Actual time the execution started.'),
  ),
  execution_id: v.pipe(v.string(), v.description('ID of the workflow execution that was started.')),
})

export type ScheduleRecentExecutionSchema = v.InferOutput<typeof ScheduleRecentExecutionSchema>

export const ScheduleDefinitionOutputSchema = v.pipe(
  v.object({
    input: v.pipe(v.any(), v.description('Input to provide to the workflow when starting it.')),
    calendars: v.optional(
      v.pipe(
        v.array(ScheduleCalendarSchema),
        v.description('Calendar-based specification of times.'),
      ),
    ),
    intervals: v.optional(
      v.pipe(
        v.array(ScheduleIntervalSchema),
        v.description('Interval-based specification of times.'),
      ),
    ),
    cron_expressions: v.optional(
      v.pipe(v.array(v.string()), v.description('Cron-based specification of times.')),
    ),
    skip: v.optional(
      v.pipe(v.array(ScheduleCalendarSchema), v.description('Set of calendar times to skip.')),
    ),
    start_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Time after which the first action may be run.'),
      ),
    ),
    end_at: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('Time after which no more actions will be run.'),
      ),
    ),
    jitter: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "Jitter to apply each action.\n\nAn action's scheduled time will be incremented by a random value between 0\nand this value if present (but not past the next schedule).\n",
        ),
      ),
    ),
    time_zone_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('IANA time zone name, for example ``US/Central``.'),
      ),
    ),
    policy: v.optional(v.pipe(SchedulePolicySchema, v.description('Policy for the schedule.'))),
    schedule_id: v.pipe(v.string(), v.description('Unique identifier for the schedule.')),
    remaining_executions: v.optional(
      v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          'Remaining workflow executions before this schedule stops triggering automatically. null means unlimited; 0 means the limit has been reached and the schedule is exhausted.',
        ),
      ),
    ),
    workflow_name: v.pipe(
      v.string(),
      v.description('Name of the workflow this schedule triggers.'),
    ),
    deployment_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Name of the deployment this schedule targets.'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('ID of the user who created the schedule.'),
      ),
    ),
    paused: v.pipe(v.boolean(), v.description('Whether the schedule is currently paused.')),
    note: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Human-readable note associated with the current pause or resume state.'),
      ),
    ),
    future_executions: v.optional(
      v.pipe(
        v.array(ScheduleFutureExecutionSchema),
        v.description('Upcoming scheduled executions (10 next executions, earliest first).'),
      ),
    ),
    recent_executions: v.optional(
      v.pipe(
        v.array(ScheduleRecentExecutionSchema),
        v.description('Most recent scheduled executions (10 most recent, newest last).'),
      ),
    ),
  }),
  v.description(
    'Output representation of a schedule with required schedule_id.\n\nUsed when returning schedules from the API where schedule_id is always present.',
  ),
)

export type ScheduleDefinitionOutputSchema = v.InferOutput<typeof ScheduleDefinitionOutputSchema>

export const SignalDefinitionSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the signal')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Description of the signal')),
  ),
  input_schema: v.pipe(v.any(), v.description("Input JSON schema of the signal's model")),
})

export type SignalDefinitionSchema = v.InferOutput<typeof SignalDefinitionSchema>

export const SignalInvocationBodySchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the signal to send')),
  input: v.optional(
    v.pipe(
      v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
      v.description('Input data for the signal, matching its schema'),
    ),
  ),
  call_context: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.record(
            v.string(),
            v.union([
              v.boolean(),
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-9007199254740991),
                v.maxValue(9007199254740991),
              ),
              v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
            ]),
          ),
          v.check((input) =>
            Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
      ),
    ),
  ),
})

export type SignalInvocationBodySchema = v.InferOutput<typeof SignalInvocationBodySchema>

export const SignalWorkflowResponseSchema = v.object({
  message: v.optional(v.string(), 'Signal accepted'),
})

export type SignalWorkflowResponseSchema = v.InferOutput<typeof SignalWorkflowResponseSchema>

export const StreamEventSseErrorDataSchema = v.object({ error: v.string(), reason: v.string() })

export type StreamEventSseErrorDataSchema = v.InferOutput<typeof StreamEventSseErrorDataSchema>

export const StreamEventWorkflowContextSchema = v.object({
  namespace: v.string(),
  workflow_name: v.string(),
  workflow_exec_id: v.string(),
  parent_workflow_exec_id: v.optional(v.union([v.string(), v.null()])),
  root_workflow_exec_id: v.optional(v.union([v.string(), v.null()])),
})

export type StreamEventWorkflowContextSchema = v.InferOutput<
  typeof StreamEventWorkflowContextSchema
>

export const StreamEventSsePayloadSchema = v.object({
  stream: v.string(),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  data: v.union([
    WorkflowExecutionStartedResponseSchema,
    WorkflowExecutionCompletedResponseSchema,
    WorkflowExecutionFailedResponseSchema,
    WorkflowExecutionCanceledResponseSchema,
    WorkflowExecutionContinuedAsNewResponseSchema,
    WorkflowTaskTimedOutResponseSchema,
    WorkflowTaskFailedResponseSchema,
    CustomTaskStartedResponseSchema,
    CustomTaskInProgressResponseSchema,
    CustomTaskCompletedResponseSchema,
    CustomTaskFailedResponseSchema,
    CustomTaskTimedOutResponseSchema,
    CustomTaskCanceledResponseSchema,
    ActivityTaskStartedResponseSchema,
    ActivityTaskCompletedResponseSchema,
    ActivityTaskRetryingResponseSchema,
    ActivityTaskFailedResponseSchema,
  ]),
  workflow_context: StreamEventWorkflowContextSchema,
  metadata: v.optional(v.any()),
  broker_sequence: v.pipe(v.number(), v.integer()),
})

export type StreamEventSsePayloadSchema = v.InferOutput<typeof StreamEventSsePayloadSchema>

export const TempoTraceAttributeStringValueSchema = v.object({
  stringValue: v.pipe(v.string(), v.description('The string value of the attribute')),
})

export type TempoTraceAttributeStringValueSchema = v.InferOutput<
  typeof TempoTraceAttributeStringValueSchema
>

export const TempoTraceAttributeIntValueSchema = v.object({
  intValue: v.pipe(v.string(), v.description('The integer value of the attribute')),
})

export type TempoTraceAttributeIntValueSchema = v.InferOutput<
  typeof TempoTraceAttributeIntValueSchema
>

export const TempoTraceAttributeDoubleValueSchema = v.object({
  doubleValue: v.pipe(v.number(), v.description('The floating point value of the attribute')),
})

export type TempoTraceAttributeDoubleValueSchema = v.InferOutput<
  typeof TempoTraceAttributeDoubleValueSchema
>

export const TempoTraceAttributeBoolValueSchema = v.object({
  boolValue: v.pipe(v.boolean(), v.description('The boolean value of the attribute')),
})

export type TempoTraceAttributeBoolValueSchema = v.InferOutput<
  typeof TempoTraceAttributeBoolValueSchema
>

export const TempoTraceAttributeArrayElementSchema = v.partial(
  v.object({
    stringValue: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('A string element in the array'),
    ),
    intValue: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('An integer element in the array'),
    ),
    doubleValue: v.pipe(
      v.union([v.number(), v.null()]),
      v.description('A floating point element in the array'),
    ),
    boolValue: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('A boolean element in the array'),
    ),
  }),
)

export type TempoTraceAttributeArrayElementSchema = v.InferOutput<
  typeof TempoTraceAttributeArrayElementSchema
>

export const TempoTraceAttributeArrayContainerSchema = v.partial(
  v.object({
    values: v.pipe(
      v.array(TempoTraceAttributeArrayElementSchema),
      v.description('The values of the array'),
    ),
  }),
)

export type TempoTraceAttributeArrayContainerSchema = v.InferOutput<
  typeof TempoTraceAttributeArrayContainerSchema
>

export const TempoTraceAttributeArrayValueSchema = v.object({
  arrayValue: v.pipe(
    TempoTraceAttributeArrayContainerSchema,
    v.description('The array value of the attribute'),
  ),
})

export type TempoTraceAttributeArrayValueSchema = v.InferOutput<
  typeof TempoTraceAttributeArrayValueSchema
>

export const TempoTraceAttributeSchema = v.object({
  key: v.pipe(v.string(), v.description('The key of the attribute')),
  value: v.pipe(
    v.union([
      TempoTraceAttributeStringValueSchema,
      TempoTraceAttributeIntValueSchema,
      TempoTraceAttributeDoubleValueSchema,
      TempoTraceAttributeBoolValueSchema,
      TempoTraceAttributeArrayValueSchema,
    ]),
    v.description('The value of the attribute'),
  ),
})

export type TempoTraceAttributeSchema = v.InferOutput<typeof TempoTraceAttributeSchema>

export const TempoTraceResourceSchema = v.partial(
  v.object({
    attributes: v.pipe(
      v.array(TempoTraceAttributeSchema),
      v.description('The attributes of the resource'),
    ),
  }),
)

export type TempoTraceResourceSchema = v.InferOutput<typeof TempoTraceResourceSchema>

export const TempoTraceScopeSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the span')),
})

export type TempoTraceScopeSchema = v.InferOutput<typeof TempoTraceScopeSchema>

export const TempoTraceScopeKindSchema = v.picklist([
  'SPAN_KIND_INTERNAL',
  'SPAN_KIND_SERVER',
  'SPAN_KIND_CLIENT',
])

export type TempoTraceScopeKindSchema = v.InferOutput<typeof TempoTraceScopeKindSchema>

export const TempoTraceEventSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the event')),
  timeUnixNano: v.pipe(v.string(), v.description('The time of the event in Unix nano')),
  attributes: v.optional(
    v.pipe(v.array(TempoTraceAttributeSchema), v.description('The attributes of the event')),
  ),
})

export type TempoTraceEventSchema = v.InferOutput<typeof TempoTraceEventSchema>

export const TempoTraceSpanSchema = v.object({
  traceId: v.pipe(v.string(), v.description('The trace ID of the scope')),
  spanId: v.pipe(v.string(), v.description('The span ID of the scope')),
  parentSpanId: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The parent span ID of the scope')),
  ),
  name: v.pipe(v.string(), v.description('The name of the scope')),
  kind: v.pipe(TempoTraceScopeKindSchema, v.description('The kind of the scope')),
  startTimeUnixNano: v.pipe(v.string(), v.description('The start time of the scope in Unix nano')),
  endTimeUnixNano: v.pipe(v.string(), v.description('The end time of the scope in Unix nano')),
  attributes: v.optional(
    v.pipe(v.array(TempoTraceAttributeSchema), v.description('The attributes of the scope')),
  ),
  events: v.optional(
    v.pipe(v.array(TempoTraceEventSchema), v.description('The events of the scope')),
  ),
})

export type TempoTraceSpanSchema = v.InferOutput<typeof TempoTraceSpanSchema>

export const TempoTraceScopeSpanSchema = v.object({
  scope: v.pipe(TempoTraceScopeSchema, v.description('The scope of the span')),
  spans: v.optional(v.pipe(v.array(TempoTraceSpanSchema), v.description('The spans of the scope'))),
})

export type TempoTraceScopeSpanSchema = v.InferOutput<typeof TempoTraceScopeSpanSchema>

export const TempoTraceBatchSchema = v.object({
  resource: v.pipe(TempoTraceResourceSchema, v.description('The resource of the batch')),
  scopeSpans: v.optional(
    v.pipe(v.array(TempoTraceScopeSpanSchema), v.description('The spans of the scope')),
  ),
})

export type TempoTraceBatchSchema = v.InferOutput<typeof TempoTraceBatchSchema>

export const TempoGetTraceResponseSchema = v.pipe(
  v.partial(
    v.object({
      batches: v.pipe(v.array(TempoTraceBatchSchema), v.description('The batches of the trace')),
    }),
  ),
  v.description(
    'Trace response in OpenTelemetry format.\n\nThis is the unified trace format used across all trace providers (Tempo, ClickHouse, etc.).\nRegardless of the underlying backend, all trace data is normalized to this Tempo-compatible\nOpenTelemetry format to ensure consistency in the API response structure.',
  ),
)

export type TempoGetTraceResponseSchema = v.InferOutput<typeof TempoGetTraceResponseSchema>

export const TimeSeriesMetricSchema = v.pipe(
  v.object({
    value: v.array(
      v.tuple([
        v.pipe(v.number(), v.integer()),
        v.union([v.pipe(v.number(), v.integer()), v.number()]),
      ]),
    ),
  }),
  v.description('Time-series metric with timestamp-value pairs.'),
)

export type TimeSeriesMetricSchema = v.InferOutput<typeof TimeSeriesMetricSchema>

export const UpdateDefinitionSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the update')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Description of the update')),
  ),
  input_schema: v.pipe(v.any(), v.description("Input JSON schema of the update's model")),
  output_schema: v.optional(
    v.pipe(v.union([v.any(), v.null()]), v.description("Output JSON schema of the update's model")),
  ),
})

export type UpdateDefinitionSchema = v.InferOutput<typeof UpdateDefinitionSchema>

export const WorkflowsWorkerSpecUpdateSchema = v.partial(
  v.object({
    github_url: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "Deprecated alias of 'repository_url' for a GitHub repository. Set only 'repository_url'.",
      ),
    ),
    repository_url: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "Rebuild the worker from this repository, on GitHub or the git server, dropping 'archive_id'.",
      ),
    ),
    revision: v.union([v.string(), v.null()]),
    archive_id: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        "Rebuild the worker from this archive, dropping 'repository_url' and 'revision'. Sending 'repository_url' instead moves it back to a repository.",
      ),
    ),
    backend_spec: v.pipe(
      v.union([DeploymentMistralCloudBackendSpecSchema, v.null()]),
      v.description('Backend-specific configuration for the Mistral Cloud backend.'),
    ),
    requested_roles: v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description(
        'The complete workspace-role set after the update, beyond `workflow_executor`. Replaces the current roles; omit it to leave them unchanged, send an empty list to drop all extras. Granted only if the deploying user holds them.',
      ),
    ),
  }),
)

export type WorkflowsWorkerSpecUpdateSchema = v.InferOutput<typeof WorkflowsWorkerSpecUpdateSchema>

export const UpdateDeploymentRequestSchema = v.partial(
  v.object({
    spec: v.union([WorkflowsWorkerSpecUpdateSchema, v.null()]),
    resources: v.union([DeploymentResourceConfigUpdateSchema, v.null()]),
  }),
)

export type UpdateDeploymentRequestSchema = v.InferOutput<typeof UpdateDeploymentRequestSchema>

export const UpdateInvocationBodySchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the update to request')),
  input: v.optional(
    v.pipe(
      v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
      v.description('Input data for the update, matching its schema'),
    ),
  ),
  call_context: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.record(
            v.string(),
            v.union([
              v.boolean(),
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-9007199254740991),
                v.maxValue(9007199254740991),
              ),
              v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
            ]),
          ),
          v.check((input) =>
            Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
      ),
    ),
  ),
})

export type UpdateInvocationBodySchema = v.InferOutput<typeof UpdateInvocationBodySchema>

export const UpdateWorkflowResponseSchema = v.object({
  update_name: v.string(),
  result: v.pipe(v.any(), v.description('The result of the Update workflow call')),
})

export type UpdateWorkflowResponseSchema = v.InferOutput<typeof UpdateWorkflowResponseSchema>

export const WorkflowTypeSchema = v.literal('code')

export type WorkflowTypeSchema = v.InferOutput<typeof WorkflowTypeSchema>

export const WorkflowSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the workflow'),
  ),
  name: v.pipe(v.string(), v.description('Name of the workflow')),
  display_name: v.pipe(v.string(), v.description('Display name of the workflow')),
  type: v.pipe(WorkflowTypeSchema, v.description('Type of the workflow')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Description of the workflow')),
  ),
  customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Customer ID of the workflow'),
  ),
  workspace_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID of the workflow'),
  ),
  shared_namespace: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description("Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')"),
    ),
  ),
  available_in_chat_assistant: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is available in chat assistant'),
  ),
  is_technical: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is technical (e.g. SDK-managed)'),
  ),
  archived: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is archived'),
  ),
  tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for filtering and discovery'))),
})

export type WorkflowSchema = v.InferOutput<typeof WorkflowSchema>

export const WorkflowArchiveResponseSchema = v.object({
  workflow: v.pipe(WorkflowSchema, v.description('The workflow spec')),
})

export type WorkflowArchiveResponseSchema = v.InferOutput<typeof WorkflowArchiveResponseSchema>

export const WorkflowMetadataSchema = v.partial(
  v.object({
    shared_namespace: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Namespace for shared workflows, None if user-owned'),
    ),
  }),
)

export type WorkflowMetadataSchema = v.InferOutput<typeof WorkflowMetadataSchema>

export const WorkflowBasicDefinitionSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the workflow')),
  display_name: v.pipe(v.string(), v.description('The display name of the workflow')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('A description of the workflow')),
  ),
  metadata: v.optional(v.pipe(WorkflowMetadataSchema, v.description('Workflow metadata'))),
  archived: v.pipe(v.boolean(), v.description('Whether the workflow is archived')),
  tags: v.optional(v.pipe(v.array(v.string()), v.description('Workflow tags'))),
})

export type WorkflowBasicDefinitionSchema = v.InferOutput<typeof WorkflowBasicDefinitionSchema>

export const WorkflowBulkArchiveRequestSchema = v.object({
  workflow_ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.maxLength(100),
    ),
    v.description('List of workflow IDs to archive'),
  ),
})

export type WorkflowBulkArchiveRequestSchema = v.InferOutput<
  typeof WorkflowBulkArchiveRequestSchema
>

export const WorkflowBulkErrorSchema = v.object({
  workflow_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The requested workflow ID'),
  ),
  workflow: v.optional(
    v.pipe(v.union([WorkflowSchema, v.null()]), v.description('The workflow, if found')),
  ),
  message: v.pipe(v.string(), v.description('Error message describing why the operation failed')),
})

export type WorkflowBulkErrorSchema = v.InferOutput<typeof WorkflowBulkErrorSchema>

export const WorkflowBulkArchiveResponseSchema = v.object({
  archived: v.pipe(
    v.array(WorkflowSchema),
    v.description('Workflows that were successfully archived or were already archived'),
  ),
  errored: v.optional(
    v.pipe(
      v.array(WorkflowBulkErrorSchema),
      v.description('Workflows that could not be archived and the corresponding error messages'),
    ),
  ),
})

export type WorkflowBulkArchiveResponseSchema = v.InferOutput<
  typeof WorkflowBulkArchiveResponseSchema
>

export const WorkflowBulkUnarchiveRequestSchema = v.object({
  workflow_ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.maxLength(100),
    ),
    v.description('List of workflow IDs to unarchive'),
  ),
})

export type WorkflowBulkUnarchiveRequestSchema = v.InferOutput<
  typeof WorkflowBulkUnarchiveRequestSchema
>

export const WorkflowBulkUnarchiveResponseSchema = v.object({
  unarchived: v.pipe(
    v.array(WorkflowSchema),
    v.description('Workflows that were successfully unarchived or were already unarchived'),
  ),
  errored: v.optional(
    v.pipe(
      v.array(WorkflowBulkErrorSchema),
      v.description('Workflows that could not be unarchived and the corresponding error messages'),
    ),
  ),
})

export type WorkflowBulkUnarchiveResponseSchema = v.InferOutput<
  typeof WorkflowBulkUnarchiveResponseSchema
>

export const WorkflowCodeDefinitionSchema = v.object({
  input_schema: v.pipe(v.any(), v.description("Input schema of the workflow's run method")),
  output_schema: v.optional(
    v.pipe(
      v.union([v.any(), v.null()]),
      v.description("Output schema of the workflow's run method"),
    ),
  ),
  signals: v.optional(
    v.pipe(
      v.array(SignalDefinitionSchema),
      v.description('Signal handlers defined by the workflow'),
    ),
  ),
  queries: v.optional(
    v.pipe(v.array(QueryDefinitionSchema), v.description('Query handlers defined by the workflow')),
  ),
  updates: v.optional(
    v.pipe(
      v.array(UpdateDefinitionSchema),
      v.description('Update handlers defined by the workflow'),
    ),
  ),
  enforce_determinism: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow enforces deterministic execution'),
  ),
  on_behalf_of: v.pipe(
    v.optional(v.boolean(), false),
    v.description("Whether the workflow must run associated to a user's identity"),
  ),
  execution_timeout: v.optional(
    v.pipe(
      v.number(),
      v.description('Maximum total execution time including retries and continue-as-new'),
    ),
  ),
  plugin_metadata: v.optional(
    v.pipe(
      v.union([v.any(), v.null()]),
      v.description('Plugin-specific metadata (e.g. connector declarations)'),
    ),
  ),
})

export type WorkflowCodeDefinitionSchema = v.InferOutput<typeof WorkflowCodeDefinitionSchema>

export const WorkflowEventTypeSchema = v.picklist([
  'WORKFLOW_EXECUTION_STARTED',
  'WORKFLOW_EXECUTION_COMPLETED',
  'WORKFLOW_EXECUTION_FAILED',
  'WORKFLOW_EXECUTION_CANCELED',
  'WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
  'WORKFLOW_TASK_TIMED_OUT',
  'WORKFLOW_TASK_FAILED',
  'CUSTOM_TASK_STARTED',
  'CUSTOM_TASK_IN_PROGRESS',
  'CUSTOM_TASK_COMPLETED',
  'CUSTOM_TASK_FAILED',
  'CUSTOM_TASK_TIMED_OUT',
  'CUSTOM_TASK_CANCELED',
  'ACTIVITY_TASK_STARTED',
  'ACTIVITY_TASK_COMPLETED',
  'ACTIVITY_TASK_RETRYING',
  'ACTIVITY_TASK_FAILED',
])

export type WorkflowEventTypeSchema = v.InferOutput<typeof WorkflowEventTypeSchema>

export const WorkflowExecutionStatusSchema = v.picklist([
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'TERMINATED',
  'CONTINUED_AS_NEW',
  'TIMED_OUT',
  'RETRYING_AFTER_ERROR',
])

export type WorkflowExecutionStatusSchema = v.InferOutput<typeof WorkflowExecutionStatusSchema>

export const WorkflowExecutionWithoutResultResponseSchema = v.object({
  workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
  workflow_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The ID of the workflow'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The name of the deployment that ran this execution'),
    ),
  ),
  execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
  parent_execution_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The parent execution ID of the workflow execution'),
    ),
  ),
  root_execution_id: v.pipe(
    v.string(),
    v.description('The root execution ID of the workflow execution'),
  ),
  run_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The unique run identifier (database UUID)'),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The ID of the user who triggered the execution'),
    ),
  ),
  status: v.pipe(
    v.union([WorkflowExecutionStatusSchema, v.null()]),
    v.description('The status of the workflow execution'),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start time of the workflow execution'),
  ),
  end_time: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('The end time of the workflow execution, if available'),
  ),
  total_duration_ms: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The total duration of the trace in milliseconds'),
    ),
  ),
})

export type WorkflowExecutionWithoutResultResponseSchema = v.InferOutput<
  typeof WorkflowExecutionWithoutResultResponseSchema
>

export const WorkflowExecutionListResponseSchema = v.pipe(
  v.object({
    executions: v.pipe(
      v.array(WorkflowExecutionWithoutResultResponseSchema),
      v.description('A list of workflow executions'),
    ),
    next_page_token: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Token to use for fetching the next page of results. Null if this is the last page.',
        ),
      ),
    ),
  }),
  v.description(
    'Deprecated: use WorkflowRunListResponse instead. Will be removed in the next major version.',
  ),
)

export type WorkflowExecutionListResponseSchema = v.InferOutput<
  typeof WorkflowExecutionListResponseSchema
>

export const WorkflowExecutionTraceSummaryAttributesValuesSchema = v.union([
  v.string(),
  v.pipe(v.number(), v.integer()),
  v.number(),
  v.boolean(),
  v.array(v.any()),
  v.null(),
])

export type WorkflowExecutionTraceSummaryAttributesValuesSchema = v.InferOutput<
  typeof WorkflowExecutionTraceSummaryAttributesValuesSchema
>

export const WorkflowExecutionProgressTraceEventSchema = v.object({
  type: v.optional(EventTypeSchema, 'EVENT_PROGRESS'),
  name: v.pipe(v.string(), v.description('Name of the event')),
  id: v.pipe(v.string(), v.description('The ID of the event')),
  timestamp_unix_nano: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The timestamp of the event in nanoseconds since the Unix epoch'),
  ),
  attributes: v.pipe(
    v.record(v.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema),
    v.description('The attributes of the event'),
  ),
  internal: v.pipe(v.optional(v.boolean(), false), v.description('Whether the event is internal')),
  status: v.pipe(
    v.optional(EventProgressStatusSchema, 'RUNNING'),
    v.description('The progress message'),
  ),
  start_time_unix_ms: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The start time of the event in milliseconds since the Unix epoch'),
  ),
  end_time_unix_ms: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The end time of the event in milliseconds since the Unix epoch'),
    ),
  ),
  error: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The error message, if any')),
  ),
})

export type WorkflowExecutionProgressTraceEventSchema = v.InferOutput<
  typeof WorkflowExecutionProgressTraceEventSchema
>

export const WorkflowExecutionRequestSchema = v.object({
  execution_id: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
      v.description(
        'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
      ),
    ),
  ),
  input: v.optional(
    v.pipe(
      v.union([v.any(), v.partial(v.object({})), v.null()]),
      v.description(
        "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
      ),
    ),
  ),
  wait_for_result: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true, wait for the workflow to complete and return the result directly.'),
  ),
  timeout_seconds: v.optional(
    v.pipe(
      v.union([v.number(), v.null()]),
      v.description('Maximum time to wait for completion when wait_for_result is true.'),
    ),
  ),
  custom_tracing_attributes: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
  force_new_trace: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
    ),
  ),
  traceparent: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
      ),
    ),
  ),
  extensions: v.optional(
    v.pipe(
      v.union([v.any(), v.null()]),
      v.description(
        'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
      ),
    ),
  ),
  call_context: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.record(
            v.string(),
            v.union([
              v.boolean(),
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-9007199254740991),
                v.maxValue(9007199254740991),
              ),
              v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
            ]),
          ),
          v.check((input) =>
            Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
      ),
    ),
  ),
  task_queue: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Deprecated. Use deployment_name instead.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the deployment to route this execution to'),
    ),
  ),
})

export type WorkflowExecutionRequestSchema = v.InferOutput<typeof WorkflowExecutionRequestSchema>

export const WorkflowExecutionResponseSchema = v.object({
  workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
  workflow_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The ID of the workflow'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The name of the deployment that ran this execution'),
    ),
  ),
  execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
  parent_execution_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The parent execution ID of the workflow execution'),
    ),
  ),
  root_execution_id: v.pipe(
    v.string(),
    v.description('The root execution ID of the workflow execution'),
  ),
  run_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The unique run identifier (database UUID)'),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The ID of the user who triggered the execution'),
    ),
  ),
  status: v.pipe(
    v.union([WorkflowExecutionStatusSchema, v.null()]),
    v.description('The status of the workflow execution'),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start time of the workflow execution'),
  ),
  end_time: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('The end time of the workflow execution, if available'),
  ),
  total_duration_ms: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The total duration of the trace in milliseconds'),
    ),
  ),
  result: v.pipe(
    v.union([v.any(), v.null()]),
    v.description('The result of the workflow execution, if available'),
  ),
  search_keys: v.optional(
    v.pipe(
      v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
      v.description(
        "The execution's search keys (metadata), if requested via include_search_keys.",
      ),
    ),
  ),
})

export type WorkflowExecutionResponseSchema = v.InferOutput<typeof WorkflowExecutionResponseSchema>

export const WorkflowExecutionSyncResponseSchema = v.pipe(
  v.object({
    workflow_name: v.pipe(v.string(), v.description('Name of the workflow that was executed')),
    execution_id: v.pipe(v.string(), v.description('ID of the workflow execution')),
    result: v.pipe(v.any(), v.description('The result of the workflow execution')),
  }),
  v.description('Response model for synchronous workflow execution'),
)

export type WorkflowExecutionSyncResponseSchema = v.InferOutput<
  typeof WorkflowExecutionSyncResponseSchema
>

export const WorkflowExecutionTraceEventSchema = v.object({
  type: v.optional(EventTypeSchema, 'EVENT'),
  name: v.pipe(v.string(), v.description('Name of the event')),
  id: v.pipe(v.string(), v.description('The ID of the event')),
  timestamp_unix_nano: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The timestamp of the event in nanoseconds since the Unix epoch'),
  ),
  attributes: v.pipe(
    v.record(v.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema),
    v.description('The attributes of the event'),
  ),
  internal: v.pipe(v.optional(v.boolean(), false), v.description('Whether the event is internal')),
})

export type WorkflowExecutionTraceEventSchema = v.InferOutput<
  typeof WorkflowExecutionTraceEventSchema
>

export const WorkflowExecutionTraceEventsResponseSchema = v.object({
  workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
  workflow_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The ID of the workflow'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The name of the deployment that ran this execution'),
    ),
  ),
  execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
  parent_execution_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The parent execution ID of the workflow execution'),
    ),
  ),
  root_execution_id: v.pipe(
    v.string(),
    v.description('The root execution ID of the workflow execution'),
  ),
  run_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The unique run identifier (database UUID)'),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The ID of the user who triggered the execution'),
    ),
  ),
  status: v.pipe(
    v.union([WorkflowExecutionStatusSchema, v.null()]),
    v.description('The status of the workflow execution'),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start time of the workflow execution'),
  ),
  end_time: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('The end time of the workflow execution, if available'),
  ),
  total_duration_ms: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The total duration of the trace in milliseconds'),
    ),
  ),
  result: v.pipe(
    v.union([v.any(), v.null()]),
    v.description('The result of the workflow execution, if available'),
  ),
  search_keys: v.optional(
    v.pipe(
      v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
      v.description(
        "The execution's search keys (metadata), if requested via include_search_keys.",
      ),
    ),
  ),
  events: v.optional(
    v.pipe(
      v.array(
        v.union([WorkflowExecutionTraceEventSchema, WorkflowExecutionProgressTraceEventSchema]),
      ),
      v.description('The events of the workflow execution'),
    ),
  ),
})

export type WorkflowExecutionTraceEventsResponseSchema = v.InferOutput<
  typeof WorkflowExecutionTraceEventsResponseSchema
>

export const WorkflowExecutionTraceOTelResponseSchema = v.object({
  workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
  workflow_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The ID of the workflow'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The name of the deployment that ran this execution'),
    ),
  ),
  execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
  parent_execution_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The parent execution ID of the workflow execution'),
    ),
  ),
  root_execution_id: v.pipe(
    v.string(),
    v.description('The root execution ID of the workflow execution'),
  ),
  run_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The unique run identifier (database UUID)'),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The ID of the user who triggered the execution'),
    ),
  ),
  status: v.pipe(
    v.union([WorkflowExecutionStatusSchema, v.null()]),
    v.description('The status of the workflow execution'),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start time of the workflow execution'),
  ),
  end_time: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('The end time of the workflow execution, if available'),
  ),
  total_duration_ms: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The total duration of the trace in milliseconds'),
    ),
  ),
  result: v.pipe(
    v.union([v.any(), v.null()]),
    v.description('The result of the workflow execution, if available'),
  ),
  search_keys: v.optional(
    v.pipe(
      v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
      v.description(
        "The execution's search keys (metadata), if requested via include_search_keys.",
      ),
    ),
  ),
  data_source: v.pipe(v.string(), v.description('The data source of the trace')),
  otel_trace_id: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the trace')),
  ),
  otel_trace_data: v.optional(
    v.pipe(
      v.union([TempoGetTraceResponseSchema, v.null()]),
      v.description('The raw OpenTelemetry trace data'),
    ),
  ),
})

export type WorkflowExecutionTraceOTelResponseSchema = v.InferOutput<
  typeof WorkflowExecutionTraceOTelResponseSchema
>

type WorkflowExecutionTraceSummarySpanType = {
  span_id: string
  name: string
  start_time_unix_nano: number
  end_time_unix_nano: number | null
  attributes: {
    [key: string]: v.InferOutput<typeof WorkflowExecutionTraceSummaryAttributesValuesSchema>
  }
  events: v.InferOutput<typeof WorkflowExecutionTraceEventSchema>[]
  children?: WorkflowExecutionTraceSummarySpanType[] | undefined
}

export const WorkflowExecutionTraceSummarySpanSchema: v.GenericSchema<WorkflowExecutionTraceSummarySpanType> =
  v.object({
    span_id: v.pipe(v.string(), v.description('The ID of the span')),
    name: v.pipe(v.string(), v.description('The name of the span')),
    start_time_unix_nano: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The start time of the span in nanoseconds since the Unix epoch'),
    ),
    end_time_unix_nano: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The end time of the span in nanoseconds since the Unix epoch'),
    ),
    attributes: v.pipe(
      v.record(v.string(), WorkflowExecutionTraceSummaryAttributesValuesSchema),
      v.description('The attributes of the span'),
    ),
    events: v.pipe(
      v.array(WorkflowExecutionTraceEventSchema),
      v.description('The events of the span'),
    ),
    children: v.optional(
      v.pipe(
        v.array(v.lazy(() => WorkflowExecutionTraceSummarySpanSchema)),
        v.description('The child spans of the span'),
      ),
    ),
  })

export type WorkflowExecutionTraceSummarySpanSchema = v.InferOutput<
  typeof WorkflowExecutionTraceSummarySpanSchema
>

export const WorkflowExecutionTraceSummaryResponseSchema = v.object({
  workflow_name: v.pipe(v.string(), v.description('The name of the workflow')),
  workflow_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The ID of the workflow'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The name of the deployment that ran this execution'),
    ),
  ),
  execution_id: v.pipe(v.string(), v.description('The ID of the workflow execution')),
  parent_execution_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The parent execution ID of the workflow execution'),
    ),
  ),
  root_execution_id: v.pipe(
    v.string(),
    v.description('The root execution ID of the workflow execution'),
  ),
  run_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The unique run identifier (database UUID)'),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The ID of the user who triggered the execution'),
    ),
  ),
  status: v.pipe(
    v.union([WorkflowExecutionStatusSchema, v.null()]),
    v.description('The status of the workflow execution'),
  ),
  start_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start time of the workflow execution'),
  ),
  end_time: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('The end time of the workflow execution, if available'),
  ),
  total_duration_ms: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('The total duration of the trace in milliseconds'),
    ),
  ),
  result: v.pipe(
    v.union([v.any(), v.null()]),
    v.description('The result of the workflow execution, if available'),
  ),
  search_keys: v.optional(
    v.pipe(
      v.union([v.record(v.string(), v.union([v.string(), v.null()])), v.null()]),
      v.description(
        "The execution's search keys (metadata), if requested via include_search_keys.",
      ),
    ),
  ),
  span_tree: v.optional(
    v.pipe(
      v.union([WorkflowExecutionTraceSummarySpanSchema, v.null()]),
      v.description('The root span of the trace'),
    ),
  ),
})

export type WorkflowExecutionTraceSummaryResponseSchema = v.InferOutput<
  typeof WorkflowExecutionTraceSummaryResponseSchema
>

export const WorkflowWithWorkerStatusSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the workflow'),
  ),
  name: v.pipe(v.string(), v.description('Name of the workflow')),
  display_name: v.pipe(v.string(), v.description('Display name of the workflow')),
  type: v.pipe(WorkflowTypeSchema, v.description('Type of the workflow')),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Description of the workflow')),
  ),
  customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Customer ID of the workflow'),
  ),
  workspace_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID of the workflow'),
  ),
  shared_namespace: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description("Reserved namespace for shared workflows (e.g., 'shared:my-shared-workflow')"),
    ),
  ),
  available_in_chat_assistant: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is available in chat assistant'),
  ),
  is_technical: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is technical (e.g. SDK-managed)'),
  ),
  archived: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is archived'),
  ),
  tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags for filtering and discovery'))),
  active: v.pipe(v.boolean(), v.description('Whether the workflow is active')),
})

export type WorkflowWithWorkerStatusSchema = v.InferOutput<typeof WorkflowWithWorkerStatusSchema>

export const WorkflowGetResponseSchema = v.object({
  workflow: v.pipe(WorkflowWithWorkerStatusSchema, v.description('The workflow spec')),
})

export type WorkflowGetResponseSchema = v.InferOutput<typeof WorkflowGetResponseSchema>

export const WorkflowListResponseSchema = v.object({
  workflows: v.pipe(v.array(WorkflowBasicDefinitionSchema), v.description('A list of workflows')),
  next_cursor: v.union([v.string(), v.null()]),
})

export type WorkflowListResponseSchema = v.InferOutput<typeof WorkflowListResponseSchema>

export const WorkflowMetricsSchema = v.pipe(
  v.object({
    execution_count: ScalarMetricSchema,
    success_count: ScalarMetricSchema,
    error_count: ScalarMetricSchema,
    average_latency_ms: ScalarMetricSchema,
    latency_over_time: TimeSeriesMetricSchema,
    retry_rate: v.pipe(
      ScalarMetricSchema,
      v.description('Deprecated, always -1. Never measured retries; use error_count instead.'),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.description(
    'Complete metrics for a specific workflow.\n\nThis type combines all metric categories.',
  ),
)

export type WorkflowMetricsSchema = v.InferOutput<typeof WorkflowMetricsSchema>

export const WorkflowRegistrationSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the workflow registration'),
  ),
  deployment_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  task_queue: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  definition: WorkflowCodeDefinitionSchema,
  workflow_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workflow ID of the workflow'),
  ),
  workflow: v.optional(
    v.pipe(
      v.union([WorkflowSchema, v.null()]),
      v.description('Workflow of the workflow registration'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the deployment this registration belongs to'),
    ),
  ),
  compatible_with_chat_assistant: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is compatible with chat assistant'),
  ),
})

export type WorkflowRegistrationSchema = v.InferOutput<typeof WorkflowRegistrationSchema>

export const WorkflowRegistrationWithWorkerStatusSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the workflow registration'),
  ),
  deployment_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  task_queue: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Deprecated. Use deployment_name instead. Will be removed in a future release.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  definition: WorkflowCodeDefinitionSchema,
  workflow_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workflow ID of the workflow'),
  ),
  workflow: v.optional(
    v.pipe(
      v.union([WorkflowSchema, v.null()]),
      v.description('Workflow of the workflow registration'),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the deployment this registration belongs to'),
    ),
  ),
  compatible_with_chat_assistant: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the workflow is compatible with chat assistant'),
  ),
  active: v.pipe(v.boolean(), v.description('Whether the workflow registration is active')),
})

export type WorkflowRegistrationWithWorkerStatusSchema = v.InferOutput<
  typeof WorkflowRegistrationWithWorkerStatusSchema
>

export const WorkflowRegistrationGetResponseSchema = v.object({
  workflow_registration: v.pipe(
    WorkflowRegistrationWithWorkerStatusSchema,
    v.description('The workflow registration'),
  ),
  workflow_version: v.pipe(
    WorkflowRegistrationWithWorkerStatusSchema,
    v.description('Deprecated: use workflow_registration'),
    v.metadata({ readOnly: true }),
  ),
})

export type WorkflowRegistrationGetResponseSchema = v.InferOutput<
  typeof WorkflowRegistrationGetResponseSchema
>

export const WorkflowRegistrationListResponseSchema = v.object({
  workflow_registrations: v.pipe(
    v.array(WorkflowRegistrationSchema),
    v.description('A list of workflow registrations'),
  ),
  next_cursor: v.union([v.string(), v.null()]),
  workflow_versions: v.pipe(
    v.array(WorkflowRegistrationSchema),
    v.description('Deprecated: use workflow_registrations'),
    v.metadata({ readOnly: true }),
  ),
})

export type WorkflowRegistrationListResponseSchema = v.InferOutput<
  typeof WorkflowRegistrationListResponseSchema
>

export const WorkflowScheduleListResponseSchema = v.object({
  schedules: v.pipe(
    v.array(ScheduleDefinitionOutputSchema),
    v.description('A list of workflow schedules'),
  ),
  next_page_token: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('Token for the next page of results')),
  ),
})

export type WorkflowScheduleListResponseSchema = v.InferOutput<
  typeof WorkflowScheduleListResponseSchema
>

export const WorkflowSchedulePauseRequestSchema = v.partial(
  v.object({
    note: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Optional note recorded in Temporal when pausing or resuming a schedule'),
    ),
  }),
)

export type WorkflowSchedulePauseRequestSchema = v.InferOutput<
  typeof WorkflowSchedulePauseRequestSchema
>

export const WorkflowScheduleRequestSchema = v.object({
  schedule: v.pipe(ScheduleDefinitionSchema, v.description('The schedule definition')),
  workflow_registration_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('The ID of the workflow registration to schedule'),
    ),
  ),
  workflow_version_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Deprecated: use workflow_registration_id'),
    ),
  ),
  workflow_identifier: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The name or ID of the workflow to schedule'),
    ),
  ),
  workflow_task_queue: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Deprecated. Use deployment_name instead.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  schedule_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Allows you to specify a custom schedule ID. If not provided, a random ID will be generated.',
      ),
    ),
  ),
  deployment_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Name of the deployment to route this schedule to'),
    ),
  ),
})

export type WorkflowScheduleRequestSchema = v.InferOutput<typeof WorkflowScheduleRequestSchema>

export const WorkflowScheduleResponseSchema = v.object({
  schedule_id: v.pipe(v.string(), v.description('The ID of the schedule')),
})

export type WorkflowScheduleResponseSchema = v.InferOutput<typeof WorkflowScheduleResponseSchema>

export const WorkflowScheduleTriggerRequestSchema = v.partial(
  v.object({
    overlap: v.pipe(
      v.union([ScheduleOverlapPolicySchema, v.null()]),
      v.description('Optional overlap policy override to use for the immediate trigger.'),
    ),
  }),
)

export type WorkflowScheduleTriggerRequestSchema = v.InferOutput<
  typeof WorkflowScheduleTriggerRequestSchema
>

export const WorkflowScheduleUpdateRequestSchema = v.object({
  schedule: v.pipe(
    PartialScheduleDefinitionSchema,
    v.description('Partial schedule definition to update. Unset fields preserve existing values.'),
  ),
})

export type WorkflowScheduleUpdateRequestSchema = v.InferOutput<
  typeof WorkflowScheduleUpdateRequestSchema
>

export const WorkflowTagsAddRequestSchema = v.object({
  tags: v.pipe(
    v.array(v.string()),
    v.description('Tags to add to the workflow. Existing tags are kept.'),
  ),
})

export type WorkflowTagsAddRequestSchema = v.InferOutput<typeof WorkflowTagsAddRequestSchema>

export const WorkflowUnarchiveResponseSchema = v.object({
  workflow: v.pipe(WorkflowSchema, v.description('The workflow spec')),
})

export type WorkflowUnarchiveResponseSchema = v.InferOutput<typeof WorkflowUnarchiveResponseSchema>

export const WorkflowUpdateRequestSchema = v.partial(
  v.object({
    display_name: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(128)), v.null()]),
      v.description('New display name value'),
    ),
    description: v.pipe(v.union([v.string(), v.null()]), v.description('New description value')),
    available_in_chat_assistant: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether to make the workflow available in the chat assistant'),
    ),
    tags: v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('New tags. Replaces the existing tag list.'),
    ),
  }),
)

export type WorkflowUpdateRequestSchema = v.InferOutput<typeof WorkflowUpdateRequestSchema>

export const WorkflowUpdateResponseSchema = v.object({
  workflow: v.pipe(WorkflowSchema, v.description('Updated workflow')),
})

export type WorkflowUpdateResponseSchema = v.InferOutput<typeof WorkflowUpdateResponseSchema>

export const StreamErrorSchema = v.object({ error: v.string(), reason: v.string() })

export type StreamErrorSchema = v.InferOutput<typeof StreamErrorSchema>

export const AcceptedDocumentResponseSchema = v.object({
  status: v.optional(v.literal('accepted'), 'accepted'),
  position: v.pipe(v.number(), v.integer()),
  document_id: v.string(),
  chunk_count: v.pipe(v.number(), v.integer()),
})

export type AcceptedDocumentResponseSchema = v.InferOutput<typeof AcceptedDocumentResponseSchema>

export const EqualSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('equal'), 'equal'),
    field: v.string(),
    value: v.union([
      v.pipe(v.number(), v.integer()),
      v.number(),
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.string(),
    ]),
  }),
  v.description('Field equals a scalar value.'),
)

export type EqualSchema = v.InferOutput<typeof EqualSchema>

export const RangeSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('range'), 'range'),
    field: v.string(),
    gt: v.optional(
      v.union([
        v.pipe(v.number(), v.integer()),
        v.number(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    gte: v.optional(
      v.union([
        v.pipe(v.number(), v.integer()),
        v.number(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    lt: v.optional(
      v.union([
        v.pipe(v.number(), v.integer()),
        v.number(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    lte: v.optional(
      v.union([
        v.pipe(v.number(), v.integer()),
        v.number(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
  }),
  v.description('Check that the given field falls in a range.\n\nRequires at least one operator.'),
)

export type RangeSchema = v.InferOutput<typeof RangeSchema>

export const InSchema = v.pipe(
  v.object({
    type: v.optional(v.literal('in'), 'in'),
    field: v.string(),
    values: v.array(
      v.union([
        v.pipe(v.number(), v.integer()),
        v.number(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.string(),
      ]),
    ),
  }),
  v.description('Field is one of a set of values.'),
)

export type InSchema = v.InferOutput<typeof InSchema>

type AndType = {
  type?: 'and' | undefined
  matches: (
    | AndType
    | v.InferOutput<typeof OrSchema>
    | v.InferOutput<typeof NotSchema>
    | v.InferOutput<typeof EqualSchema>
    | v.InferOutput<typeof RangeSchema>
    | v.InferOutput<typeof InSchema>
  )[]
}

export const AndSchema: v.GenericSchema<AndType> = v.pipe(
  v.object({
    type: v.optional(v.literal('and'), 'and'),
    matches: v.array(
      v.union([
        v.intersect([v.lazy(() => AndSchema), v.object({ type: v.literal('and') })]),
        v.intersect([v.lazy(() => OrSchema), v.object({ type: v.literal('or') })]),
        v.intersect([v.lazy(() => NotSchema), v.object({ type: v.literal('not') })]),
        v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
        v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
        v.intersect([InSchema, v.object({ type: v.literal('in') })]),
      ]),
    ),
  }),
  v.description('Conjunction: rows must match every sub-filter.'),
)

export type AndSchema = v.InferOutput<typeof AndSchema>

type OrType = {
  type?: 'or' | undefined
  matches: (
    | v.InferOutput<typeof AndSchema>
    | OrType
    | v.InferOutput<typeof NotSchema>
    | v.InferOutput<typeof EqualSchema>
    | v.InferOutput<typeof RangeSchema>
    | v.InferOutput<typeof InSchema>
  )[]
}

export const OrSchema: v.GenericSchema<OrType> = v.pipe(
  v.object({
    type: v.optional(v.literal('or'), 'or'),
    matches: v.array(
      v.union([
        v.intersect([v.lazy(() => AndSchema), v.object({ type: v.literal('and') })]),
        v.intersect([v.lazy(() => OrSchema), v.object({ type: v.literal('or') })]),
        v.intersect([v.lazy(() => NotSchema), v.object({ type: v.literal('not') })]),
        v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
        v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
        v.intersect([InSchema, v.object({ type: v.literal('in') })]),
      ]),
    ),
  }),
  v.description('Disjunction: rows must match at least one sub-filter.'),
)

export type OrSchema = v.InferOutput<typeof OrSchema>

type NotType = {
  type?: 'not' | undefined
  match:
    | v.InferOutput<typeof AndSchema>
    | v.InferOutput<typeof OrSchema>
    | NotType
    | v.InferOutput<typeof EqualSchema>
    | v.InferOutput<typeof RangeSchema>
    | v.InferOutput<typeof InSchema>
}

export const NotSchema: v.GenericSchema<NotType> = v.pipe(
  v.object({
    type: v.optional(v.literal('not'), 'not'),
    match: v.union([
      v.intersect([v.lazy(() => AndSchema), v.object({ type: v.literal('and') })]),
      v.intersect([v.lazy(() => OrSchema), v.object({ type: v.literal('or') })]),
      v.intersect([v.lazy(() => NotSchema), v.object({ type: v.literal('not') })]),
      v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
      v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
      v.intersect([InSchema, v.object({ type: v.literal('in') })]),
    ]),
  }),
  v.description('Negate a filter: rows must not match.'),
)

export type NotSchema = v.InferOutput<typeof NotSchema>

export const BoolArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('bool[]'), 'bool[]'),
})

export type BoolArrayFieldDefinitionSchema = v.InferOutput<typeof BoolArrayFieldDefinitionSchema>

export const BoolFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('bool'), 'bool'),
})

export type BoolFieldDefinitionSchema = v.InferOutput<typeof BoolFieldDefinitionSchema>

export const CreateIngestionPipelineConfigurationRequestSchema = v.object({
  name: v.string(),
  pipeline_composition: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
})

export type CreateIngestionPipelineConfigurationRequestSchema = v.InferOutput<
  typeof CreateIngestionPipelineConfigurationRequestSchema
>

export const TextFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), true),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('text'), 'text'),
})

export type TextFieldDefinitionSchema = v.InferOutput<typeof TextFieldDefinitionSchema>

export const KeywordFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), true),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('keyword'), 'keyword'),
})

export type KeywordFieldDefinitionSchema = v.InferOutput<typeof KeywordFieldDefinitionSchema>

export const IntFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('int'), 'int'),
})

export type IntFieldDefinitionSchema = v.InferOutput<typeof IntFieldDefinitionSchema>

export const LongFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('long'), 'long'),
})

export type LongFieldDefinitionSchema = v.InferOutput<typeof LongFieldDefinitionSchema>

export const FloatFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('float'), 'float'),
})

export type FloatFieldDefinitionSchema = v.InferOutput<typeof FloatFieldDefinitionSchema>

export const TimestampFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('timestamp'), 'timestamp'),
})

export type TimestampFieldDefinitionSchema = v.InferOutput<typeof TimestampFieldDefinitionSchema>

export const JsonFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('json'), 'json'),
})

export type JsonFieldDefinitionSchema = v.InferOutput<typeof JsonFieldDefinitionSchema>

export const DenseVectorFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), true),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('dense_vector'), 'dense_vector'),
})

export type DenseVectorFieldDefinitionSchema = v.InferOutput<
  typeof DenseVectorFieldDefinitionSchema
>

export const TextArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('text[]'), 'text[]'),
})

export type TextArrayFieldDefinitionSchema = v.InferOutput<typeof TextArrayFieldDefinitionSchema>

export const KeywordArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('keyword[]'), 'keyword[]'),
})

export type KeywordArrayFieldDefinitionSchema = v.InferOutput<
  typeof KeywordArrayFieldDefinitionSchema
>

export const IntArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('int[]'), 'int[]'),
})

export type IntArrayFieldDefinitionSchema = v.InferOutput<typeof IntArrayFieldDefinitionSchema>

export const LongArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('long[]'), 'long[]'),
})

export type LongArrayFieldDefinitionSchema = v.InferOutput<typeof LongArrayFieldDefinitionSchema>

export const FloatArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('float[]'), 'float[]'),
})

export type FloatArrayFieldDefinitionSchema = v.InferOutput<typeof FloatArrayFieldDefinitionSchema>

export const TimestampArrayFieldDefinitionSchema = v.strictObject({
  indexed: v.optional(v.boolean(), false),
  required: v.optional(v.boolean(), false),
  system: v.optional(v.boolean(), false),
  default: v.optional(v.union([v.any(), v.null()])),
  type: v.optional(v.literal('timestamp[]'), 'timestamp[]'),
})

export type TimestampArrayFieldDefinitionSchema = v.InferOutput<
  typeof TimestampArrayFieldDefinitionSchema
>

export const ManagedIndexFieldsSchema = v.strictObject({
  document_fields: v.optional(
    v.record(
      v.string(),
      v.union([
        v.intersect([TextFieldDefinitionSchema, v.object({ type: v.literal('text') })]),
        v.intersect([KeywordFieldDefinitionSchema, v.object({ type: v.literal('keyword') })]),
        v.intersect([IntFieldDefinitionSchema, v.object({ type: v.literal('int') })]),
        v.intersect([LongFieldDefinitionSchema, v.object({ type: v.literal('long') })]),
        v.intersect([FloatFieldDefinitionSchema, v.object({ type: v.literal('float') })]),
        v.intersect([BoolFieldDefinitionSchema, v.object({ type: v.literal('bool') })]),
        v.intersect([TimestampFieldDefinitionSchema, v.object({ type: v.literal('timestamp') })]),
        v.intersect([JsonFieldDefinitionSchema, v.object({ type: v.literal('json') })]),
        v.intersect([
          DenseVectorFieldDefinitionSchema,
          v.object({ type: v.literal('dense_vector') }),
        ]),
        v.intersect([TextArrayFieldDefinitionSchema, v.object({ type: v.literal('text[]') })]),
        v.intersect([
          KeywordArrayFieldDefinitionSchema,
          v.object({ type: v.literal('keyword[]') }),
        ]),
        v.intersect([IntArrayFieldDefinitionSchema, v.object({ type: v.literal('int[]') })]),
        v.intersect([LongArrayFieldDefinitionSchema, v.object({ type: v.literal('long[]') })]),
        v.intersect([FloatArrayFieldDefinitionSchema, v.object({ type: v.literal('float[]') })]),
        v.intersect([BoolArrayFieldDefinitionSchema, v.object({ type: v.literal('bool[]') })]),
        v.intersect([
          TimestampArrayFieldDefinitionSchema,
          v.object({ type: v.literal('timestamp[]') }),
        ]),
      ]),
    ),
    {},
  ),
  chunk_fields: v.optional(
    v.record(
      v.string(),
      v.union([
        v.intersect([TextFieldDefinitionSchema, v.object({ type: v.literal('text') })]),
        v.intersect([KeywordFieldDefinitionSchema, v.object({ type: v.literal('keyword') })]),
        v.intersect([IntFieldDefinitionSchema, v.object({ type: v.literal('int') })]),
        v.intersect([LongFieldDefinitionSchema, v.object({ type: v.literal('long') })]),
        v.intersect([FloatFieldDefinitionSchema, v.object({ type: v.literal('float') })]),
        v.intersect([BoolFieldDefinitionSchema, v.object({ type: v.literal('bool') })]),
        v.intersect([TimestampFieldDefinitionSchema, v.object({ type: v.literal('timestamp') })]),
        v.intersect([JsonFieldDefinitionSchema, v.object({ type: v.literal('json') })]),
        v.intersect([
          DenseVectorFieldDefinitionSchema,
          v.object({ type: v.literal('dense_vector') }),
        ]),
        v.intersect([TextArrayFieldDefinitionSchema, v.object({ type: v.literal('text[]') })]),
        v.intersect([
          KeywordArrayFieldDefinitionSchema,
          v.object({ type: v.literal('keyword[]') }),
        ]),
        v.intersect([IntArrayFieldDefinitionSchema, v.object({ type: v.literal('int[]') })]),
        v.intersect([LongArrayFieldDefinitionSchema, v.object({ type: v.literal('long[]') })]),
        v.intersect([FloatArrayFieldDefinitionSchema, v.object({ type: v.literal('float[]') })]),
        v.intersect([BoolArrayFieldDefinitionSchema, v.object({ type: v.literal('bool[]') })]),
        v.intersect([
          TimestampArrayFieldDefinitionSchema,
          v.object({ type: v.literal('timestamp[]') }),
        ]),
      ]),
    ),
    {},
  ),
})

export type ManagedIndexFieldsSchema = v.InferOutput<typeof ManagedIndexFieldsSchema>

export const VectorDTypeSchema = v.picklist(['float16', 'float32'])

export type VectorDTypeSchema = v.InferOutput<typeof VectorDTypeSchema>

export const DistanceMetricSchema = v.picklist(['cosine', 'inner_product', 'l2'])

export type DistanceMetricSchema = v.InferOutput<typeof DistanceMetricSchema>

export const MistralEmbeddingModelSchema = v.object({
  type: v.optional(v.literal('mistral'), 'mistral'),
  name: v.string(),
  dtype: v.optional(VectorDTypeSchema, 'float16'),
  dimensions: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4096)),
  distance_metric: v.optional(DistanceMetricSchema, 'cosine'),
})

export type MistralEmbeddingModelSchema = v.InferOutput<typeof MistralEmbeddingModelSchema>

export const CustomEmbeddingModelSchema = v.object({
  type: v.optional(v.literal('custom'), 'custom'),
  name: v.string(),
  dtype: v.optional(VectorDTypeSchema, 'float16'),
  dimensions: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4096)),
  distance_metric: v.optional(DistanceMetricSchema, 'cosine'),
})

export type CustomEmbeddingModelSchema = v.InferOutput<typeof CustomEmbeddingModelSchema>

export const ManagedIndexConfigSchema = v.strictObject({
  embedding: v.union([
    v.intersect([MistralEmbeddingModelSchema, v.object({ type: v.literal('mistral') })]),
    v.intersect([CustomEmbeddingModelSchema, v.object({ type: v.literal('custom') })]),
  ]),
})

export type ManagedIndexConfigSchema = v.InferOutput<typeof ManagedIndexConfigSchema>

export const CreateManagedIndexRequestSchema = v.strictObject({
  name: v.string(),
  schema: v.optional(ManagedIndexFieldsSchema),
  config: ManagedIndexConfigSchema,
})

export type CreateManagedIndexRequestSchema = v.InferOutput<typeof CreateManagedIndexRequestSchema>

export const DeleteDocumentsRequestSchema = v.strictObject({
  document_ids: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
})

export type DeleteDocumentsRequestSchema = v.InferOutput<typeof DeleteDocumentsRequestSchema>

export const DeleteDocumentsResponseSchema = v.object({
  deleted_document_ids: v.array(v.string()),
  missing: v.array(v.string()),
})

export type DeleteDocumentsResponseSchema = v.InferOutput<typeof DeleteDocumentsResponseSchema>

export const ManagedIndexStatusSchema = v.pipe(
  v.picklist(['provisioning', 'ready', 'failed', 'deleting']),
  v.description('Lifecycle of an index. Derived, not stored -- see ``managed_index_from_row``.'),
)

export type ManagedIndexStatusSchema = v.InferOutput<typeof ManagedIndexStatusSchema>

export const DeleteManagedIndexResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    status: ManagedIndexStatusSchema,
  }),
  v.description('Wire representation returned when an index is deleted (id, name, status).'),
)

export type DeleteManagedIndexResponseSchema = v.InferOutput<
  typeof DeleteManagedIndexResponseSchema
>

export const DocumentFieldErrorResponseSchema = v.pipe(
  v.object({
    location: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
    type: v.string(),
    message: v.string(),
  }),
  v.description('A single field-level validation failure within a rejected document.'),
)

export type DocumentFieldErrorResponseSchema = v.InferOutput<
  typeof DocumentFieldErrorResponseSchema
>

export const EmbeddingMismatchResponseSchema = v.object({
  type: v.optional(v.literal('embedding_mismatch'), 'embedding_mismatch'),
  expected: v.pipe(v.number(), v.integer()),
  received: v.pipe(v.number(), v.integer()),
})

export type EmbeddingMismatchResponseSchema = v.InferOutput<typeof EmbeddingMismatchResponseSchema>

export const SummaryStatusSchema = v.picklist(['handwritten', 'generated', 'generated_confirmed'])

export type SummaryStatusSchema = v.InferOutput<typeof SummaryStatusSchema>

export const GetSummaryResponseSummarySchema = v.object({
  content: v.string(),
  status: SummaryStatusSchema,
  translated: v.boolean(),
})

export type GetSummaryResponseSummarySchema = v.InferOutput<typeof GetSummaryResponseSummarySchema>

export const GrepModeSchema = v.picklist(['phrase', 'term'])

export type GrepModeSchema = v.InferOutput<typeof GrepModeSchema>

export const GrepRequestSchema = v.strictObject({
  source_id: v.string(),
  pattern: v.string(),
  mode: v.optional(GrepModeSchema, 'phrase'),
  top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 5),
  content_type: v.optional(v.string(), 'content'),
})

export type GrepRequestSchema = v.InferOutput<typeof GrepRequestSchema>

export const IncorrectFieldTypeResponseSchema = v.object({
  type: v.optional(v.literal('incorrect_field_type'), 'incorrect_field_type'),
  name: v.string(),
  expected_type: v.string(),
  received_type: v.string(),
})

export type IncorrectFieldTypeResponseSchema = v.InferOutput<
  typeof IncorrectFieldTypeResponseSchema
>

export const IngestDocumentsRequestSchema = v.strictObject({
  documents: v.pipe(v.array(v.any()), v.minLength(1), v.maxLength(100)),
})

export type IngestDocumentsRequestSchema = v.InferOutput<typeof IngestDocumentsRequestSchema>

export const RejectedDocumentResponseSchema = v.object({
  status: v.optional(v.literal('rejected'), 'rejected'),
  position: v.pipe(v.number(), v.integer()),
  errors: v.array(DocumentFieldErrorResponseSchema),
})

export type RejectedDocumentResponseSchema = v.InferOutput<typeof RejectedDocumentResponseSchema>

export const IngestDocumentsResponseSchema = v.object({
  accepted: v.pipe(v.number(), v.integer()),
  rejected: v.pipe(v.number(), v.integer()),
  results: v.array(
    v.union([
      v.intersect([AcceptedDocumentResponseSchema, v.object({ status: v.literal('accepted') })]),
      v.intersect([RejectedDocumentResponseSchema, v.object({ status: v.literal('rejected') })]),
    ]),
  ),
})

export type IngestDocumentsResponseSchema = v.InferOutput<typeof IngestDocumentsResponseSchema>

export const IngestionPipelineConfigurationSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  author_id: v.string(),
  name: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  modified_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_run_time: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  last_run_chunks_count: v.pipe(v.number(), v.integer()),
  total_chunks_count: v.pipe(v.number(), v.integer()),
  pipeline_composition: v.union([v.record(v.string(), v.string()), v.null()]),
})

export type IngestionPipelineConfigurationSchema = v.InferOutput<
  typeof IngestionPipelineConfigurationSchema
>

export const KeywordRetrieverSchema = v.pipe(
  v.object({
    top_k: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 20),
    type: v.optional(v.literal('keyword'), 'keyword'),
    query: v.pipe(
      v.string(),
      v.description(
        'The query string from which to match keywords: at most 20 whitespace-separated words.',
      ),
    ),
    operator: v.optional(v.picklist(['or', 'and']), 'or'),
    filter: v.optional(
      v.union([
        v.union([
          v.intersect([AndSchema, v.object({ type: v.literal('and') })]),
          v.intersect([OrSchema, v.object({ type: v.literal('or') })]),
          v.intersect([NotSchema, v.object({ type: v.literal('not') })]),
          v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
          v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
          v.intersect([InSchema, v.object({ type: v.literal('in') })]),
        ]),
        v.null(),
      ]),
    ),
    field: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description(
    'Retrieve document chunks with similar keywords to the given query.\n\nUses the default settings for the index on the field.',
  ),
)

export type KeywordRetrieverSchema = v.InferOutput<typeof KeywordRetrieverSchema>

export const ManagedIndexResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    creator_id: v.string(),
    status: ManagedIndexStatusSchema,
    status_message: v.optional(v.union([v.string(), v.null()])),
    schema: ManagedIndexFieldsSchema,
    config: ManagedIndexConfigSchema,
    created_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    modified_at: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
  }),
  v.description('Wire representation of a managed index (decoupled from the domain model).'),
)

export type ManagedIndexResponseSchema = v.InferOutput<typeof ManagedIndexResponseSchema>

export const ListManagedIndexesResponseSchema = v.pipe(
  v.object({
    data: v.array(ManagedIndexResponseSchema),
    next_page_token: v.optional(v.union([v.string(), v.null()])),
  }),
  v.description('Paginated list of managed indexes.'),
)

export type ListManagedIndexesResponseSchema = v.InferOutput<
  typeof ListManagedIndexesResponseSchema
>

export const MaxCandidatesTooSmallResponseSchema = v.object({
  type: v.optional(v.literal('max_candidates_too_small'), 'max_candidates_too_small'),
  max_candidates: v.pipe(v.number(), v.integer()),
  top_k: v.pipe(v.number(), v.integer()),
})

export type MaxCandidatesTooSmallResponseSchema = v.InferOutput<
  typeof MaxCandidatesTooSmallResponseSchema
>

export const MissingEmbeddingResponseSchema = v.object({
  type: v.optional(v.literal('missing_embedding'), 'missing_embedding'),
})

export type MissingEmbeddingResponseSchema = v.InferOutput<typeof MissingEmbeddingResponseSchema>

export const MissingFieldResponseSchema = v.object({
  type: v.optional(v.literal('missing_field'), 'missing_field'),
  name: v.string(),
})

export type MissingFieldResponseSchema = v.InferOutput<typeof MissingFieldResponseSchema>

export const NavigationDirectionSchema = v.picklist(['next', 'previous'])

export type NavigationDirectionSchema = v.InferOutput<typeof NavigationDirectionSchema>

export const NavigateRequestSchema = v.strictObject({
  source_id: v.string(),
  start_offset: v.pipe(v.number(), v.integer()),
  end_offset: v.pipe(v.number(), v.integer()),
  direction: NavigationDirectionSchema,
  top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
  content_type: v.optional(v.string(), 'content'),
})

export type NavigateRequestSchema = v.InferOutput<typeof NavigateRequestSchema>

export const NavigationChunkResponseSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    source_id: v.string(),
    locator: v.string(),
    start_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    end_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    chunk_type: v.string(),
    parent_ref: v.optional(v.union([v.string(), v.null()])),
    content: v.string(),
    metadata: v.optional(v.any()),
  }),
  v.description('Wire chunk for navigation: same atom fields as search, no rank fields.'),
)

export type NavigationChunkResponseSchema = v.InferOutput<typeof NavigationChunkResponseSchema>

export const NavigationResponseSchema = v.pipe(
  v.object({ chunks: v.array(NavigationChunkResponseSchema) }),
  v.description('Unranked chunk list in reading order (ascending start_offset).'),
)

export type NavigationResponseSchema = v.InferOutput<typeof NavigationResponseSchema>

export const NearestNeighbourRetrieverSchema = v.pipe(
  v.object({
    top_k: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 20),
    type: v.optional(v.literal('nearest_neighbour'), 'nearest_neighbour'),
    query: v.optional(v.union([v.string(), v.null()])),
    query_embedding: v.optional(v.union([v.pipe(v.array(v.number()), v.minLength(1)), v.null()])),
    field: v.optional(v.union([v.string(), v.null()])),
    filter: v.optional(
      v.union([
        v.union([
          v.intersect([AndSchema, v.object({ type: v.literal('and') })]),
          v.intersect([OrSchema, v.object({ type: v.literal('or') })]),
          v.intersect([NotSchema, v.object({ type: v.literal('not') })]),
          v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
          v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
          v.intersect([InSchema, v.object({ type: v.literal('in') })]),
        ]),
        v.null(),
      ]),
    ),
    max_candidates: v.optional(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), v.null()]),
    ),
  }),
  v.description("Retrieve document chunks whose embeddings are closest to the query's."),
)

export type NearestNeighbourRetrieverSchema = v.InferOutput<typeof NearestNeighbourRetrieverSchema>

export const RRFRetrieverSchema = v.pipe(
  v.object({
    top_k: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)), 20),
    type: v.optional(v.literal('rrf'), 'rrf'),
    retrievers: v.pipe(
      v.array(
        v.union([
          v.intersect([KeywordRetrieverSchema, v.object({ type: v.literal('keyword') })]),
          v.intersect([
            NearestNeighbourRetrieverSchema,
            v.object({ type: v.literal('nearest_neighbour') }),
          ]),
        ]),
      ),
      v.minLength(1),
      v.maxLength(4),
    ),
    weights: v.optional(v.union([v.array(v.number()), v.null()])),
    rank_constant: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 60),
    filter: v.optional(
      v.union([
        v.union([
          v.intersect([AndSchema, v.object({ type: v.literal('and') })]),
          v.intersect([OrSchema, v.object({ type: v.literal('or') })]),
          v.intersect([NotSchema, v.object({ type: v.literal('not') })]),
          v.intersect([EqualSchema, v.object({ type: v.literal('equal') })]),
          v.intersect([RangeSchema, v.object({ type: v.literal('range') })]),
          v.intersect([InSchema, v.object({ type: v.literal('in') })]),
        ]),
        v.null(),
      ]),
    ),
  }),
  v.description('Fuse child retriever rankings via reciprocal rank fusion.'),
)

export type RRFRetrieverSchema = v.InferOutput<typeof RRFRetrieverSchema>

export const ReadRequestSchema = v.strictObject({
  source_id: v.string(),
  start_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  end_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20),
  content_type: v.optional(v.string(), 'content'),
})

export type ReadRequestSchema = v.InferOutput<typeof ReadRequestSchema>

export const SearchChunkResponseSchema = v.pipe(
  v.looseObject({
    id: v.string(),
    source_id: v.string(),
    locator: v.string(),
    start_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    end_offset: v.union([v.pipe(v.number(), v.integer()), v.null()]),
    chunk_type: v.string(),
    parent_ref: v.optional(v.union([v.string(), v.null()])),
    content: v.string(),
    metadata: v.optional(v.any()),
  }),
  v.description('Wire chunk: atom fields plus any custom fields (via ``extra``).'),
)

export type SearchChunkResponseSchema = v.InferOutput<typeof SearchChunkResponseSchema>

export const SearchHitResponseSchema = v.object({
  chunk: SearchChunkResponseSchema,
  score: v.number(),
  distance: v.optional(v.union([v.number(), v.null()])),
  index_name: v.string(),
})

export type SearchHitResponseSchema = v.InferOutput<typeof SearchHitResponseSchema>

export const SearchRequestSchema = v.object({
  retriever: v.union([
    v.intersect([KeywordRetrieverSchema, v.object({ type: v.literal('keyword') })]),
    v.intersect([
      NearestNeighbourRetrieverSchema,
      v.object({ type: v.literal('nearest_neighbour') }),
    ]),
    v.intersect([RRFRetrieverSchema, v.object({ type: v.literal('rrf') })]),
  ]),
})

export type SearchRequestSchema = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.object({ hits: v.array(SearchHitResponseSchema) })

export type SearchResponseSchema = v.InferOutput<typeof SearchResponseSchema>

export const TopKTooLargeResponseSchema = v.object({
  type: v.optional(v.literal('top_k_too_large'), 'top_k_too_large'),
  top_k: v.pipe(v.number(), v.integer()),
  limit: v.pipe(v.number(), v.integer()),
})

export type TopKTooLargeResponseSchema = v.InferOutput<typeof TopKTooLargeResponseSchema>

export const UpdateManagedIndexRequestSchema = v.pipe(
  v.strictObject({ schema: ManagedIndexFieldsSchema }),
  v.description(
    'The schema an index should have. Sent whole, not as a patch.\n\nNo ``config``: the embedding configuration is fixed at creation, so there is\nnothing for a caller to send back.',
  ),
)

export type UpdateManagedIndexRequestSchema = v.InferOutput<typeof UpdateManagedIndexRequestSchema>

export const UpdateRunInfoSchema = v.object({
  execution_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  chunks_count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
})

export type UpdateRunInfoSchema = v.InferOutput<typeof UpdateRunInfoSchema>

export const UpdateSummaryRequestSummarySchema = v.object({
  content: v.string(),
  status: v.picklist(['handwritten', 'generated_confirmed']),
  translated: v.boolean(),
})

export type UpdateSummaryRequestSummarySchema = v.InferOutput<
  typeof UpdateSummaryRequestSummarySchema
>

export const TriggerActionTypeSchema = v.picklist([
  'start_workflow',
  'build_app',
  'deploy_app',
  'start_agent_session',
])

export type TriggerActionTypeSchema = v.InferOutput<typeof TriggerActionTypeSchema>

export const TriggerHandlerSchema = v.picklist(['workflows', 'agents', 'spaces'])

export type TriggerHandlerSchema = v.InferOutput<typeof TriggerHandlerSchema>

export const TriggerStatusValueSchema = v.picklist([
  'SUBMITTED',
  'SUBMISSION_FAILED',
  'TRIGGERED',
  'TRIGGER_FAILED',
  'SKIPPED',
])

export type TriggerStatusValueSchema = v.InferOutput<typeof TriggerStatusValueSchema>

export const TriggersOwnerTypeSchema = v.picklist(['workspace', 'user'])

export type TriggersOwnerTypeSchema = v.InferOutput<typeof TriggersOwnerTypeSchema>

export const WebhookProviderSchema = v.picklist([
  'slack',
  'github',
  'notion',
  'lucca',
  'linear',
  'microsoft',
  'ashby',
  'whatsapp',
  'rootly',
  'custom',
])

export type WebhookProviderSchema = v.InferOutput<typeof WebhookProviderSchema>

export const WebhookSignatureEncodingSchema = v.picklist(['hex', 'base64'])

export type WebhookSignatureEncodingSchema = v.InferOutput<typeof WebhookSignatureEncodingSchema>

export const WebhookSignatureHashAlgorithmSchema = v.picklist(['sha256', 'sha1'])

export type WebhookSignatureHashAlgorithmSchema = v.InferOutput<
  typeof WebhookSignatureHashAlgorithmSchema
>

export const UserIdentityWorkspaceSchema = v.object({ id: v.string(), name: v.string() })

export type UserIdentityWorkspaceSchema = v.InferOutput<typeof UserIdentityWorkspaceSchema>

export const UserIdentityOrganizationSchema = v.object({ id: v.string(), name: v.string() })

export type UserIdentityOrganizationSchema = v.InferOutput<typeof UserIdentityOrganizationSchema>

export const UserIdentityApiKeySchema = v.object({
  id: v.string(),
  name: v.union([v.string(), v.null()]),
})

export type UserIdentityApiKeySchema = v.InferOutput<typeof UserIdentityApiKeySchema>

export const UserIdentitySchema = v.object({
  id: v.string(),
  email: v.union([v.string(), v.null()]),
  first_name: v.union([v.string(), v.null()]),
  last_name: v.union([v.string(), v.null()]),
  workspace: v.optional(v.union([UserIdentityWorkspaceSchema, v.null()])),
  organization: v.optional(v.union([UserIdentityOrganizationSchema, v.null()])),
  api_key: v.optional(v.union([UserIdentityApiKeySchema, v.null()])),
})

export type UserIdentitySchema = v.InferOutput<typeof UserIdentitySchema>

export const UserOrganizationSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description("The organization's unique identifier."),
    v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The organization's display name."),
    v.metadata({ examples: ['Acme Corp'] }),
  ),
})

export type UserOrganizationSchema = v.InferOutput<typeof UserOrganizationSchema>

export const ListOrganizationsResponseSchema = v.object({
  organizations: v.pipe(
    v.array(UserOrganizationSchema),
    v.description('The organizations the authenticated user is a member of.'),
  ),
})

export type ListOrganizationsResponseSchema = v.InferOutput<typeof ListOrganizationsResponseSchema>

export const UserWorkspaceSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description("The workspace's unique identifier."),
    v.metadata({ examples: ['7f8e9d0c-1b2a-4c3d-8e9f-0a1b2c3d4e5f'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The workspace's display name."),
    v.metadata({ examples: ['production'] }),
  ),
  organization_id: v.pipe(
    v.string(),
    v.description('The identifier of the organization this workspace belongs to.'),
    v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
  ),
})

export type UserWorkspaceSchema = v.InferOutput<typeof UserWorkspaceSchema>

export const ListWorkspacesResponseSchema = v.object({
  workspaces: v.pipe(
    v.array(UserWorkspaceSchema),
    v.description(
      'The workspaces the authenticated user is a member of, each tagged with the organization it belongs to.',
    ),
  ),
})

export type ListWorkspacesResponseSchema = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const WhoamiOrganizationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description("The organization's unique identifier."),
      v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description("The organization's display name."),
      v.metadata({ examples: ['Acme Corp'] }),
    ),
    org_tier: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "The organization's billing tier (e.g. 'E' for Enterprise). Null when not set.",
        ),
        v.metadata({ examples: ['E', null] }),
      ),
    ),
    internal: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether this is a Mistral-internal organization.'),
      v.metadata({ examples: [false, true] }),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'S'),
      v.description(
        "The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding).",
      ),
      v.metadata({ examples: ['S', 'C'] }),
    ),
  }),
  v.description('Organization identity and context for the authenticated caller.'),
)

export type WhoamiOrganizationSchema = v.InferOutput<typeof WhoamiOrganizationSchema>

export const WhoamiUserPrincipalSchema = v.pipe(
  v.object({
    principal_type: v.pipe(
      v.optional(v.literal('user'), 'user'),
      v.description('Discriminator identifying a human user principal.'),
      v.metadata({ examples: ['user'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description("The user's unique identifier."),
      v.metadata({ examples: ['8f14e45f-ceea-4e0a-9b0e-8f7d3c2a1b4e'] }),
    ),
    email: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description("The user's email address, when known."),
        v.metadata({ examples: ['ada@example.com'] }),
      ),
    ),
    first_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description("The user's first name, when known."),
        v.metadata({ examples: ['Ada'] }),
      ),
    ),
    last_name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description("The user's last name, when known."),
        v.metadata({ examples: ['Lovelace'] }),
      ),
    ),
  }),
  v.description(
    'Identity of a human user principal.\n\nCarries user-only fields. The ``principal_type`` discriminator makes this\nvariant mutually exclusive with the service-account variant, so a payload can\nnever carry both a user id and a service-account id.',
  ),
)

export type WhoamiUserPrincipalSchema = v.InferOutput<typeof WhoamiUserPrincipalSchema>

export const WhoamiServiceAccountPrincipalSchema = v.pipe(
  v.object({
    principal_type: v.pipe(
      v.optional(v.literal('service_account'), 'service_account'),
      v.description('Discriminator identifying a service-account principal.'),
      v.metadata({ examples: ['service_account'] }),
    ),
    service_account_id: v.pipe(
      v.string(),
      v.description("The service account's unique identifier."),
      v.metadata({ examples: ['3b241101-e2bb-4255-8caf-4136c566a962'] }),
    ),
    name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description("The service account's display name, when known."),
        v.metadata({ examples: ['ci-deploy-bot'] }),
      ),
    ),
  }),
  v.description(
    "Identity of a service-account principal.\n\nCarries service-account-only fields. Service accounts have no user profile\n(no email or name of a person); ``name`` is the service account's own display\nname. Resolved independently of the authentication mechanism.",
  ),
)

export type WhoamiServiceAccountPrincipalSchema = v.InferOutput<
  typeof WhoamiServiceAccountPrincipalSchema
>

export const WhoamiResponseSchema = v.pipe(
  v.object({
    principal: v.pipe(
      v.union([
        v.intersect([WhoamiUserPrincipalSchema, v.object({ principal_type: v.literal('user') })]),
        v.intersect([
          WhoamiServiceAccountPrincipalSchema,
          v.object({ principal_type: v.literal('service_account') }),
        ]),
      ]),
      v.description('The authenticated principal: either a user or a service account.'),
    ),
    customer_id: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected.',
        ),
        v.metadata({ examples: ['3b241101-e2bb-4255-8caf-4136c566a962', null] }),
      ),
    ),
    organization: v.optional(
      v.pipe(
        v.union([WhoamiOrganizationSchema, v.null()]),
        v.description("The organization the caller's session is scoped to, when set."),
      ),
    ),
    workspace: v.optional(
      v.pipe(
        v.union([UserIdentityWorkspaceSchema, v.null()]),
        v.description("The workspace the caller's session is scoped to, when set."),
      ),
    ),
  }),
  v.description(
    'Principal-agnostic identity of the authenticated caller.\n\nSupersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by\nresolving any principal (user or service account) through a single call. The\n``principal`` field is a discriminated union; the remaining fields are the\nshared session context and apply to either principal kind.',
  ),
)

export type WhoamiResponseSchema = v.InferOutput<typeof WhoamiResponseSchema>

export const AdminUsageQueryFilterSchema = v.object({
  field: v.pipe(
    v.picklist([
      'usage_type',
      'billing_metric',
      'billing_display_name',
      'billing_group',
      'workspace_id',
      'organization_id',
      'user_id',
      'service_account_id',
      'api_key_id',
      'api_zone',
      'service_tier',
      'call_source',
      'call_type',
      'user_agent',
      'resource_id',
      'resource_version',
    ]),
    v.description('Usage dimension to filter.'),
    v.metadata({ examples: ['billing_metric'] }),
  ),
  operator: v.pipe(
    v.picklist(['is', 'is_not']),
    v.description('Whether rows must match or must not match the supplied values.'),
    v.metadata({ examples: ['is'] }),
  ),
  values: v.pipe(
    v.pipe(v.array(v.union([v.string(), v.null()])), v.minLength(1)),
    v.description('Accepted or excluded values. Use null to filter missing dimension values.'),
    v.metadata({ examples: [['mistral-large-latest']] }),
  ),
})

export type AdminUsageQueryFilterSchema = v.InferOutput<typeof AdminUsageQueryFilterSchema>

export const UsageQueryAggregatesOUTSchema = v.object({
  total_value: v.pipe(
    v.number(),
    v.description('Total usage value across all matching rows.'),
    v.metadata({ examples: [1500] }),
  ),
  total_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matching usage records.'),
    v.metadata({ examples: [12] }),
  ),
  total_api_calls: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of distinct API calls.'),
    v.metadata({ examples: [10] }),
  ),
  customer_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of matching customers.'),
    v.metadata({ examples: [1] }),
  ),
  usage_type_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of matching usage types.'),
    v.metadata({ examples: [2] }),
  ),
})

export type UsageQueryAggregatesOUTSchema = v.InferOutput<typeof UsageQueryAggregatesOUTSchema>

export const UsageTypeSchema = v.pipe(
  v.picklist([
    'usage',
    'codestral',
    'document_library',
    'document_library_api',
    'libraries_pages',
    'libraries_tokens',
    'libraries_audio',
    'chat',
    'rlhf',
    'ocr',
    'audio_seconds',
    'audio_characters',
    'audio_agents',
    'connectors',
    'workflow_executions',
    'skill_activations',
    'managed_index_storage_bytes',
    'managed_index_written_bytes',
    'managed_index_searches',
    'vibe',
    'vibe_connectors',
    'vibe_ocr',
    'vibe_audio_seconds',
    'vibe_audio_characters',
  ]),
  v.description(
    'The UsageType maps a recorded usage to a billable metric in Lago.\n\nFor example `UsageType.COMPLETION` maps to `api_tokens` in Lago. A new UsageType is billed only once it is added to\n`USAGE_TYPE_TO_LAGO_EVENT_TYPE_MAP` in kazekit.usage, which the job reporting the usage relies on. Types left out of\nit, such as `WORKFLOW_EXECUTIONS`, are recorded but not reported to Lago.',
  ),
)

export type UsageTypeSchema = v.InferOutput<typeof UsageTypeSchema>

export const UsageQueryINSchema = v.object({
  usage_type: v.optional(
    v.pipe(
      v.union([v.array(UsageTypeSchema), v.null()]),
      v.description('Usage event types to include.'),
      v.metadata({ examples: [['usage', 'ocr']] }),
    ),
  ),
  billing_metric: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Billing metric identifiers to include.'),
      v.metadata({ examples: [['mistral-large']] }),
    ),
  ),
  billing_display_name: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Customer-facing billing metric names to include.'),
      v.metadata({ examples: [['mistral-large-latest']] }),
    ),
  ),
  billing_group: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Billing metric components to include.'),
      v.metadata({ examples: [['input', 'output']] }),
    ),
  ),
  workspace_ids: v.optional(
    v.pipe(
      v.union([v.array(v.union([v.string(), v.null()])), v.null()]),
      v.description('Workspace IDs to include. Use null to include usage without a workspace.'),
      v.metadata({ examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]] }),
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Organization IDs to include within the authenticated customer.'),
      v.metadata({ examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']] }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('User IDs to include.'),
      v.metadata({ examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']] }),
    ),
  ),
  service_account_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Service account IDs to include.'),
      v.metadata({ examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']] }),
    ),
  ),
  api_key_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('API key IDs to include.'),
      v.metadata({ examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']] }),
    ),
  ),
  api_zone: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Inference regions to include.'),
      v.metadata({ examples: [['us', 'eu']] }),
    ),
  ),
  service_tier: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Service tiers to include.'),
      v.metadata({ examples: [['standard', 'priority']] }),
    ),
  ),
  start: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Inclusive start of the usage interval.'),
    v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
  ),
  end: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Exclusive end of the usage interval.'),
    v.metadata({ examples: ['2026-09-01T00:00:00Z'] }),
  ),
  filters: v.optional(
    v.pipe(
      v.union([v.array(AdminUsageQueryFilterSchema), v.null()]),
      v.description(
        'Additional inclusion or exclusion filters applied alongside the dimension fields.',
      ),
      v.metadata({
        examples: [
          [{ field: 'billing_display_name', operator: 'is_not', values: ['mistral-small-latest'] }],
        ],
      }),
    ),
  ),
  group_by: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.picklist([
            'api_zone',
            'service_tier',
            'customer_id',
            'usage_type',
            'billing_metric',
            'billing_group',
            'billing_display_name',
            'workspace_id',
            'organization_id',
            'user_id',
            'service_account_id',
            'api_key_id',
            'untracked',
            'call_source',
            'call_type',
            'user_agent',
            'customer_tier',
            'resource_id',
            'resource_version',
          ]),
        ),
        v.null(),
      ]),
      v.description('Dimensions used to group the returned usage rows.'),
      v.metadata({ examples: [['usage_type', 'billing_metric', 'billing_group']] }),
    ),
  ),
  time_bucket: v.optional(
    v.pipe(
      v.union([
        v.picklist([
          'second',
          '1min',
          '5min',
          '15min',
          '30min',
          'hour',
          '4hours',
          'day',
          'week',
          'month',
        ]),
        v.null(),
      ]),
      v.description('Time interval used to bucket grouped rows.'),
      v.metadata({ examples: ['day'] }),
    ),
  ),
  untracked: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description(
        'Filter by attribution status. Omit or use null to include both tracked and untracked usage.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)), v.null()]),
      v.description('Maximum number of grouped rows to return.'),
      v.metadata({ examples: [1000] }),
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100000)), v.null()]),
      v.description('Number of grouped rows to skip.'),
      v.metadata({ examples: [0] }),
    ),
  ),
  include_aggregates: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Return aggregates computed over the complete filtered result set.'),
    v.metadata({ examples: [true] }),
  ),
  include_nb_api_calls: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Include the number of distinct API calls in grouped rows and aggregates.'),
    v.metadata({ examples: [true] }),
  ),
})

export type UsageQueryINSchema = v.InferOutput<typeof UsageQueryINSchema>

export const UsageQueryParamsOUTSchema = v.object({
  usage_type: v.optional(
    v.pipe(
      v.union([v.array(UsageTypeSchema), v.null()]),
      v.description('Usage event types to include.'),
      v.metadata({ examples: [['usage', 'ocr']] }),
    ),
  ),
  billing_metric: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Billing metric identifiers to include.'),
      v.metadata({ examples: [['mistral-large']] }),
    ),
  ),
  billing_display_name: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Customer-facing billing metric names to include.'),
      v.metadata({ examples: [['mistral-large-latest']] }),
    ),
  ),
  billing_group: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Billing metric components to include.'),
      v.metadata({ examples: [['input', 'output']] }),
    ),
  ),
  workspace_ids: v.optional(
    v.pipe(
      v.union([v.array(v.union([v.string(), v.null()])), v.null()]),
      v.description('Workspace IDs to include. Use null to include usage without a workspace.'),
      v.metadata({ examples: [['8b1f9229-42c0-4511-9d54-5f860f04d17a', null]] }),
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Organization IDs to include within the authenticated customer.'),
      v.metadata({ examples: [['82e9b991-90ed-4c5f-b8b4-b69141d41c84']] }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('User IDs to include.'),
      v.metadata({ examples: [['7f8c8b54-bf28-470e-97ef-18d40d37e537']] }),
    ),
  ),
  service_account_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Service account IDs to include.'),
      v.metadata({ examples: [['3d77300f-67db-498b-98d2-e751635b4fcb']] }),
    ),
  ),
  api_key_id: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('API key IDs to include.'),
      v.metadata({ examples: [['b40f2e87-24f1-42ed-b196-f5e79203f989']] }),
    ),
  ),
  api_zone: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Inference regions to include.'),
      v.metadata({ examples: [['us', 'eu']] }),
    ),
  ),
  service_tier: v.optional(
    v.pipe(
      v.union([v.array(v.string()), v.null()]),
      v.description('Service tiers to include.'),
      v.metadata({ examples: [['standard', 'priority']] }),
    ),
  ),
  start: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Inclusive start of the queried interval.'),
    v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
  ),
  end: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Exclusive end of the queried interval.'),
    v.metadata({ examples: ['2026-09-01T00:00:00Z'] }),
  ),
  customer_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Customer scope derived from the authenticated Admin API key.'),
      v.metadata({ examples: ['69bc23d6-4db3-47ad-9cce-bda1b24509f2'] }),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.union([v.array(AdminUsageQueryFilterSchema), v.null()]),
      v.description('Additional inclusion or exclusion filters applied to the query.'),
      v.metadata({
        examples: [[{ field: 'billing_metric', operator: 'is', values: ['mistral-large'] }]],
      }),
    ),
  ),
  group_by: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.picklist([
            'api_zone',
            'service_tier',
            'customer_id',
            'usage_type',
            'billing_metric',
            'billing_group',
            'billing_display_name',
            'workspace_id',
            'organization_id',
            'user_id',
            'service_account_id',
            'api_key_id',
            'untracked',
            'call_source',
            'call_type',
            'user_agent',
            'customer_tier',
            'resource_id',
            'resource_version',
          ]),
        ),
        v.null(),
      ]),
      v.description('Dimensions used to group the returned usage rows.'),
      v.metadata({ examples: [['usage_type', 'billing_metric']] }),
    ),
  ),
  time_bucket: v.optional(
    v.pipe(
      v.union([
        v.picklist([
          'second',
          '1min',
          '5min',
          '15min',
          '30min',
          'hour',
          '4hours',
          'day',
          'week',
          'month',
        ]),
        v.null(),
      ]),
      v.description('Time interval used to bucket grouped rows.'),
      v.metadata({ examples: ['day'] }),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Applied row limit.'),
      v.metadata({ examples: [1000] }),
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Applied row offset.'),
      v.metadata({ examples: [0] }),
    ),
  ),
  untracked: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Applied attribution filter.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  include_nb_api_calls: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether distinct API-call counts were requested.'),
    v.metadata({ examples: [true] }),
  ),
})

export type UsageQueryParamsOUTSchema = v.InferOutput<typeof UsageQueryParamsOUTSchema>

export const UsageQueryMetadataOUTSchema = v.object({
  query_params: v.pipe(
    UsageQueryParamsOUTSchema,
    v.description('Normalized parameters used by the usage service.'),
    v.metadata({ examples: [{ end: '2026-09-01T00:00:00Z', start: '2026-08-01T00:00:00Z' }] }),
  ),
  has_more: v.pipe(
    v.boolean(),
    v.description('Whether another page of grouped rows is available.'),
    v.metadata({ examples: [false] }),
  ),
})

export type UsageQueryMetadataOUTSchema = v.InferOutput<typeof UsageQueryMetadataOUTSchema>

export const UsageQueryRowOUTSchema = v.partial(
  v.object({
    customer_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Customer ID for this row.'),
      v.metadata({ examples: ['customer-id'] }),
    ),
    usage_type: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Usage event type.'),
      v.metadata({ examples: ['usage'] }),
    ),
    billing_metric: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Billing metric identifier.'),
      v.metadata({ examples: ['mistral-large'] }),
    ),
    billing_group: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Billing metric component.'),
      v.metadata({ examples: ['input'] }),
    ),
    workspace_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Workspace ID.'),
      v.metadata({ examples: ['workspace-id'] }),
    ),
    organization_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Organization ID.'),
      v.metadata({ examples: ['organization-id'] }),
    ),
    user_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User ID.'),
      v.metadata({ examples: ['user-id'] }),
    ),
    service_account_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Service account ID.'),
      v.metadata({ examples: ['service-account-id'] }),
    ),
    api_key_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('API key ID.'),
      v.metadata({ examples: ['api-key-id'] }),
    ),
    api_zone: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Inference region.'),
      v.metadata({ examples: ['us'] }),
    ),
    service_tier: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Service tier.'),
      v.metadata({ examples: ['standard'] }),
    ),
    timestamp: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        "Timestamp of an unbucketed usage row, expressed using the request start timestamp's UTC offset.",
      ),
      v.metadata({ examples: ['2026-08-01T12:00:00Z'] }),
    ),
    time_bucket: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        "Start of the UTC time bucket, expressed using the request start timestamp's UTC offset.",
      ),
      v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
    ),
    value: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Total usage value for this row.'),
      v.metadata({ examples: [1500] }),
    ),
    count: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of usage records in this row.'),
      v.metadata({ examples: [12] }),
    ),
    nb_api_calls: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of distinct API calls.'),
      v.metadata({ examples: [10] }),
    ),
    billing_display_name: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Customer-facing billing metric name.'),
      v.metadata({ examples: ['mistral-large-latest'] }),
    ),
    customer_tier: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Customer tier.'),
      v.metadata({ examples: ['enterprise'] }),
    ),
    untracked: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether attribution was unavailable.'),
      v.metadata({ examples: [false] }),
    ),
    call_source: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Product source of the call.'),
      v.metadata({ examples: ['api'] }),
    ),
    call_type: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Type of call within its source.'),
      v.metadata({ examples: ['completion'] }),
    ),
    user_agent: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Harness identified from the request User-Agent header.'),
      v.metadata({ examples: ['claude_code'] }),
    ),
    resource_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('ID of the resource the usage is attributed to, such as a workflow ID.'),
      v.metadata({ examples: ['0199a6f5-7c3e-7b1a-9d2e-4f5a6b7c8d9e'] }),
    ),
    resource_version: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Version of the resource the usage is attributed to, when the resource is versioned.',
      ),
      v.metadata({ examples: ['1'] }),
    ),
  }),
)

export type UsageQueryRowOUTSchema = v.InferOutput<typeof UsageQueryRowOUTSchema>

export const UsageQueryOUTSchema = v.object({
  groups: v.pipe(
    v.array(UsageQueryRowOUTSchema),
    v.description('Grouped usage rows.'),
    v.metadata({ examples: [[]] }),
  ),
  aggregates: v.optional(
    v.pipe(
      v.union([UsageQueryAggregatesOUTSchema, v.null()]),
      v.description('Aggregates over the complete filtered result set when requested.'),
      v.metadata({
        examples: [
          {
            customer_count: 1,
            total_api_calls: 10,
            total_count: 12,
            total_value: 1500,
            usage_type_count: 2,
          },
        ],
      }),
    ),
  ),
  metadata: v.pipe(
    UsageQueryMetadataOUTSchema,
    v.description('Query parameters and pagination metadata.'),
    v.metadata({
      examples: [
        {
          has_more: false,
          query_params: { end: '2026-09-01T00:00:00Z', start: '2026-08-01T00:00:00Z' },
        },
      ],
    }),
  ),
})

export type UsageQueryOUTSchema = v.InferOutput<typeof UsageQueryOUTSchema>

export const ActorTypeSchema = v.picklist([
  'HUMAN',
  'API_KEY',
  'ADMIN_API_KEY',
  'SERVICE_ACCOUNT',
  'OTHER',
])

export type ActorTypeSchema = v.InferOutput<typeof ActorTypeSchema>

export const LimitScopeSchema = v.picklist(['org', 'workspace', 'user_group', 'user', 'api_key'])

export type LimitScopeSchema = v.InferOutput<typeof LimitScopeSchema>

export const AdminHeldByOutSchema = v.object({
  amount: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.description('`null` for an exemption.'),
    v.metadata({ examples: [500] }),
  ),
  limit_id: v.pipe(
    v.string(),
    v.description('The limit that holds the user or key instead.'),
    v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  ),
  scope: v.pipe(
    LimitScopeSchema,
    v.description('`user`, `api_key` or `user_group`.'),
    v.metadata({ examples: ['user'] }),
  ),
  used: v.pipe(
    v.union([v.number(), v.null()]),
    v.description('What it counts for the user or key in its window, in its currency.'),
    v.metadata({ examples: [12.5] }),
  ),
})

export type AdminHeldByOutSchema = v.InferOutput<typeof AdminHeldByOutSchema>

export const AdminApiKeyUsageOutSchema = v.object({
  api_key_id: v.pipe(
    v.string(),
    v.description('The API key.'),
    v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  ),
  held_by: v.pipe(
    v.union([AdminHeldByOutSchema, v.null()]),
    v.description(
      'For the default: the limit that holds this user or key instead of it, when one does.',
    ),
    v.metadata({ examples: [null] }),
  ),
  products: v.pipe(
    v.array(v.string()),
    v.description('The products `used` counts.'),
    v.metadata({ examples: [['api', 'vibe_code']] }),
  ),
  resets_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('When this window ends, for windows from first use.'),
    v.metadata({ examples: [null] }),
  ),
  used: v.pipe(
    v.number(),
    v.description("Spent in the current window, in the limit's currency."),
    v.metadata({ examples: [12.5] }),
  ),
})

export type AdminApiKeyUsageOutSchema = v.InferOutput<typeof AdminApiKeyUsageOutSchema>

export const AdminApiKeysUsageOutSchema = v.object({
  api_keys: v.pipe(
    v.array(AdminApiKeyUsageOutSchema),
    v.description('This page, largest spend first.'),
  ),
  page: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The page returned.'),
    v.metadata({ examples: [1] }),
  ),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The most API keys on a page.'),
    v.metadata({ examples: [25] }),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('How many API keys spent in the window.'),
    v.metadata({ examples: [1] }),
  ),
})

export type AdminApiKeysUsageOutSchema = v.InferOutput<typeof AdminApiKeysUsageOutSchema>

export const LimitErrorCodeSchema = v.pipe(
  v.union([
    v.literal(40001),
    v.literal(40002),
    v.literal(40003),
    v.literal(40004),
    v.literal(40005),
    v.literal(40006),
    v.literal(40007),
    v.literal(40008),
    v.literal(40009),
    v.literal(40010),
    v.literal(40011),
    v.literal(40012),
    v.literal(40020),
    v.literal(40021),
    v.literal(40030),
    v.literal(40031),
  ]),
  v.description(
    "What the Admin API's `error_code` says went wrong, so a script can rely on it when the message changes.\n\nBilling's own range on `/v1/admin`, apart from Dashboard's `ErrorCode`. Never reuse or renumber one.",
  ),
)

export type LimitErrorCodeSchema = v.InferOutput<typeof LimitErrorCodeSchema>

export const AdminLimitErrorOutSchema = v.object({
  detail: v.pipe(
    v.string(),
    v.description('What went wrong. The wording may change: rely on `error_code`.'),
  ),
  error_code: v.pipe(
    LimitErrorCodeSchema,
    v.description('What went wrong, as a stable code.'),
    v.metadata({ examples: [40006] }),
  ),
  limit_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('On a 409: the limit the subject already has on that product and window.'),
    ),
  ),
})

export type AdminLimitErrorOutSchema = v.InferOutput<typeof AdminLimitErrorOutSchema>

export const LimitAnchorSchema = v.pipe(
  v.picklist(['calendar', 'start', 'first_use']),
  v.description("Where a limit's windows are counted from."),
)

export type LimitAnchorSchema = v.InferOutput<typeof LimitAnchorSchema>

export const GroupLimitKindSchema = v.picklist(['pool', 'per_member'])

export type GroupLimitKindSchema = v.InferOutput<typeof GroupLimitKindSchema>

export const LimitPeriodSchema = v.pipe(
  v.picklist(['hour', 'day', 'week', 'month', 'year', 'none']),
  v.description(
    "The unit of a limit's window, in UTC: the window is period_count of them (six hours are hour×6, a quarter\nmonth×3).",
  ),
)

export type LimitPeriodSchema = v.InferOutput<typeof LimitPeriodSchema>

export const LimitProductSchema = v.picklist(['all', 'api', 'vibe_code'])

export type LimitProductSchema = v.InferOutput<typeof LimitProductSchema>

export const AdminLimitInSchema = v.object({
  amount: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.description(
      "The limit, a whole amount in the organization's currency. `null` exempts a user from the default and their groups' allowances, an API key from the default, or a group's members (`per_member`) from the default; an exemption is on `all` usage with period `none`.",
    ),
    v.metadata({ examples: [100] }),
  ),
  anchor: v.optional(
    v.pipe(
      v.union([LimitAnchorSchema, v.null()]),
      v.description(
        "Where windows start: `calendar` (on the hour, at midnight, on Monday, on the 1st, on January 1, in UTC), `start` (from `anchor_at`), or `first_use` (each subject's first spend after its last window ended). Left out: `calendar`.",
      ),
      v.metadata({ examples: ['calendar'] }),
    ),
  ),
  anchor_at: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'With anchor `start` only: when the first window starts. Left out: when the limit is saved.',
      ),
      v.metadata({ examples: ['2026-12-01T00:00:00Z'] }),
    ),
  ),
  email_admins: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description(
        "Whether the organization's admins (a workspace's admins, for a workspace limit) get an email at 90% and 100% of the limit. Left out: false for a user's limit and a group's allowance for each member, true for the others.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  email_user: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description(
        "Whether the user gets an email at 90% and 100% of the limit. A user's limit and a group's allowance for each member only. Left out: true for those.",
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  group_kind: v.optional(
    v.pipe(
      v.union([GroupLimitKindSchema, v.null()]),
      v.description(
        'User group limits only: `pool` when the members share the limit, `per_member` when each member gets it.',
      ),
      v.metadata({ examples: ['per_member'] }),
    ),
  ),
  period: v.pipe(
    LimitPeriodSchema,
    v.description(
      "The unit of the limit's window. `none` is a fixed amount, counted from when it's saved and never reset.",
    ),
    v.metadata({ examples: ['month'] }),
  ),
  period_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        'How many periods a window lasts, for example 6 with `hour` for six hours. Left out: 1. A fixed amount takes none.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  product: v.pipe(
    v.optional(LimitProductSchema, 'all'),
    v.description(
      'The usage the limit counts: `api`, `vibe_code`, or `all` of it. The default every API key gets is on `api` only.',
    ),
    v.metadata({ examples: ['all'] }),
  ),
  scope: v.pipe(
    LimitScopeSchema,
    v.description(
      'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
    ),
    v.metadata({ examples: ['user'] }),
  ),
  subject_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
      ),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  ),
})

export type AdminLimitInSchema = v.InferOutput<typeof AdminLimitInSchema>

export const CurrencySchema = v.picklist(['EUR', 'USD'])

export type CurrencySchema = v.InferOutput<typeof CurrencySchema>

export const AdminLimitOutSchema = v.object({
  amount: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.description('The limit, in `currency`. `null` for an exemption.'),
    v.metadata({ examples: [100] }),
  ),
  anchor: v.pipe(
    LimitAnchorSchema,
    v.description('Where windows start.'),
    v.metadata({ examples: ['calendar'] }),
  ),
  anchor_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('With anchor `start`: when windows start.'),
    v.metadata({ examples: [null] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description("The limit's currency."),
    v.metadata({ examples: ['EUR'] }),
  ),
  email_admins: v.pipe(
    v.boolean(),
    v.description("Whether the admins get the limit's emails."),
    v.metadata({ examples: [true] }),
  ),
  email_user: v.pipe(
    v.boolean(),
    v.description("Whether the user gets the limit's emails."),
    v.metadata({ examples: [false] }),
  ),
  group_kind: v.pipe(
    v.union([GroupLimitKindSchema, v.null()]),
    v.description('User group limits only.'),
    v.metadata({ examples: [null] }),
  ),
  id: v.pipe(
    v.string(),
    v.description("The limit's ID."),
    v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  ),
  period: v.pipe(
    LimitPeriodSchema,
    v.description("The unit of the limit's window."),
    v.metadata({ examples: ['month'] }),
  ),
  period_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('How many periods a window lasts.'),
    v.metadata({ examples: [1] }),
  ),
  product: v.pipe(
    LimitProductSchema,
    v.description('The usage the limit counts.'),
    v.metadata({ examples: ['api'] }),
  ),
  resets_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description(
      "When the current window ends. `null` for a fixed amount, which never resets, and for windows from first use that aren't one subject's.",
    ),
    v.metadata({ examples: ['2026-12-01T00:00:00Z'] }),
  ),
  scope: v.pipe(
    LimitScopeSchema,
    v.description(
      'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
    ),
    v.metadata({ examples: ['workspace'] }),
  ),
  set_by_actor_metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Who last saved the limit: their IDs.'),
    v.metadata({ examples: [{ user_uuid: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }] }),
  ),
  set_by_actor_type: v.pipe(
    ActorTypeSchema,
    v.description('Who last saved the limit.'),
    v.metadata({ examples: ['HUMAN'] }),
  ),
  starts_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the limit was saved: spend from before may not count toward it.'),
    v.metadata({ examples: ['2026-11-19T10:00:00Z'] }),
  ),
  subject_id: v.pipe(
    v.union([v.string(), v.null()]),
    v.description(
      'The workspace, user group, user or API key the limit applies to. Left out for the organization, and for the default every user (scope `user`), or every API key (scope `api_key`), without a limit of their own gets.',
    ),
    v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the limit was last saved.'),
    v.metadata({ examples: ['2026-11-19T10:00:00Z'] }),
  ),
  used: v.pipe(
    v.union([v.number(), v.null()]),
    v.description(
      "Spent in the current window, in `currency`. `null` when each user or key is counted on their own (the defaults, a group's allowance for each member) and for an exemption.",
    ),
    v.metadata({ examples: [42.17] }),
  ),
})

export type AdminLimitOutSchema = v.InferOutput<typeof AdminLimitOutSchema>

export const AdminLimitUpdateInSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
      ),
      v.metadata({ examples: [200] }),
    ),
    email_admins: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Left out: unchanged.'),
      v.metadata({ examples: [true] }),
    ),
    email_user: v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Left out: unchanged.'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type AdminLimitUpdateInSchema = v.InferOutput<typeof AdminLimitUpdateInSchema>

export const AdminLimitsOutSchema = v.object({
  limits: v.pipe(v.array(AdminLimitOutSchema), v.description('The limits on this page.')),
  page: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The page returned.'),
    v.metadata({ examples: [1] }),
  ),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The most limits on a page.'),
    v.metadata({ examples: [25] }),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('How many limits match the request.'),
    v.metadata({ examples: [1] }),
  ),
})

export type AdminLimitsOutSchema = v.InferOutput<typeof AdminLimitsOutSchema>

export const AdminUserUsageOutSchema = v.object({
  held_by: v.pipe(
    v.union([AdminHeldByOutSchema, v.null()]),
    v.description(
      'For the default: the limit that holds this user or key instead of it, when one does.',
    ),
    v.metadata({ examples: [null] }),
  ),
  products: v.pipe(
    v.array(v.string()),
    v.description('The products `used` counts.'),
    v.metadata({ examples: [['api', 'vibe_code']] }),
  ),
  resets_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('When this window ends, for windows from first use.'),
    v.metadata({ examples: [null] }),
  ),
  used: v.pipe(
    v.number(),
    v.description("Spent in the current window, in the limit's currency."),
    v.metadata({ examples: [12.5] }),
  ),
  user_id: v.pipe(
    v.string(),
    v.description('The user.'),
    v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  ),
})

export type AdminUserUsageOutSchema = v.InferOutput<typeof AdminUserUsageOutSchema>

export const AdminUsersUsageOutSchema = v.object({
  page: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The page returned.'),
    v.metadata({ examples: [1] }),
  ),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The most users on a page.'),
    v.metadata({ examples: [25] }),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('How many users spent in the window.'),
    v.metadata({ examples: [1] }),
  ),
  users: v.pipe(v.array(AdminUserUsageOutSchema), v.description('This page, largest spend first.')),
})

export type AdminUsersUsageOutSchema = v.InferOutput<typeof AdminUsersUsageOutSchema>

export const AppliedLimitsOutSchema = v.object({
  limits: v.pipe(
    v.array(AdminLimitOutSchema),
    v.description(
      "The limits that hold the user, with the user's own usage: their own limits (or exemption), else their groups' allowances for each member, else the default every user gets, window by window.",
    ),
  ),
})

export type AppliedLimitsOutSchema = v.InferOutput<typeof AppliedLimitsOutSchema>

export const APIPlanSchema = v.picklist(['FREE', 'PAY_AS_YOU_GO'])

export type APIPlanSchema = v.InferOutput<typeof APIPlanSchema>

export const StaticWorkspaceRolesSchema = v.picklist([
  '48436751-ee56-44bd-8a2d-712233977821',
  '578584f1-4319-4c88-9948-38a5184483b6',
  '252a0825-40b9-4b98-be80-7658956f13e9',
  '17aa61c5-1c61-477e-a40a-e52c8ccd74b9',
  'b23cd6e0-91cd-4a8a-9869-b30366bf3966',
  '731eb2be-a74f-4070-b797-35bf7009e553',
])

export type StaticWorkspaceRolesSchema = v.InferOutput<typeof StaticWorkspaceRolesSchema>

export const MemberWorkspaceInfoSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Workspace name.'),
    v.metadata({ examples: ['Product Team'] }),
  ),
  is_default: v.pipe(
    v.boolean(),
    v.description('Whether this is the default Workspace for the Organization.'),
  ),
  raw_roles: v.pipe(
    v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)),
    v.description('Workspace roles assigned to the member.'),
  ),
  raw_role: v.pipe(
    StaticWorkspaceRolesSchema,
    v.description("Deprecated single workspace role. Use 'raw_roles' instead."),
    v.metadata({ deprecated: true }),
  ),
})

export type MemberWorkspaceInfoSchema = v.InferOutput<typeof MemberWorkspaceInfoSchema>

export const PlanTypeSchema = v.picklist(['API', 'CHAT', 'ON_PREMISE', 'LICENSE', 'MISTRAL_CODE'])

export type PlanTypeSchema = v.InferOutput<typeof PlanTypeSchema>

export const ChatPlanSchema = v.picklist(['INDIVIDUAL', 'EDU', 'TEAM'])

export type ChatPlanSchema = v.InferOutput<typeof ChatPlanSchema>

export const CodePlanSchema = v.literal('ENTERPRISE')

export type CodePlanSchema = v.InferOutput<typeof CodePlanSchema>

export const SubscriptionStatusSchema = v.picklist([
  'NS',
  'S',
  'IC',
  'A',
  'CF',
  'CG',
  'C',
  'PC',
  'GP',
])

export type SubscriptionStatusSchema = v.InferOutput<typeof SubscriptionStatusSchema>

export const MemberSubscriptionOUTSchema = v.object({
  type: v.pipe(PlanTypeSchema, v.description('Type of subscription assigned to the member.')),
  plan: v.optional(
    v.pipe(
      v.union([APIPlanSchema, ChatPlanSchema, CodePlanSchema, v.null()]),
      v.description('Plan assigned to the member.'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.union([SubscriptionStatusSchema, v.null()]),
      v.description('Current status of the member subscription.'),
    ),
  ),
  user: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('User ID associated with the subscription.'),
    ),
  ),
  self_service: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether the subscription was created through self-service.'),
    ),
  ),
  member_has_access: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether the member currently has access to the plan.'),
    ),
  ),
})

export type MemberSubscriptionOUTSchema = v.InferOutput<typeof MemberSubscriptionOUTSchema>

export const StaticOrganizationRolesSchema = v.picklist([
  '0d48f530-095c-43fe-8aea-6673bcacabe6',
  'c955f4e1-9477-43f0-8349-6fbc629fccc9',
  '7bde5959-d676-47d2-b779-35b64323d278',
])

export type StaticOrganizationRolesSchema = v.InferOutput<typeof StaticOrganizationRolesSchema>

export const MemberStatusSchema = v.picklist(['active', 'deactivated', 'blocked'])

export type MemberStatusSchema = v.InferOutput<typeof MemberStatusSchema>

export const AdminOrganizationMemberOUTSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Organization member ID.'),
  ),
  oid_id: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Identity provider ID for the member.'),
  ),
  name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the Organization member.'),
    v.metadata({ examples: ['Alice Martin'] }),
  ),
  email: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Email address of the Organization member.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  is_sso_outsider: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether the member is outside the SSO domain.'),
    ),
  ),
  workspaces: v.optional(
    v.pipe(
      v.union([v.array(MemberWorkspaceInfoSchema), v.null()]),
      v.description(
        'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  subscriptions: v.pipe(
    v.optional(v.array(MemberSubscriptionOUTSchema), []),
    v.description('Subscriptions assigned to the member.'),
  ),
  raw_roles: v.pipe(
    v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
    v.description('Organization roles assigned to the member.'),
  ),
  raw_role: v.pipe(
    StaticOrganizationRolesSchema,
    v.description("Deprecated single organization role. Use 'raw_roles' instead."),
    v.metadata({ deprecated: true }),
  ),
  subscription_types: v.optional(
    v.pipe(
      v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
      v.description('Product seats assigned to the member.'),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the member was added to the Organization.'),
  ),
  last_login_at: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
      ),
      v.metadata({ examples: ['2026-11-04T09:12:00Z'] }),
    ),
  ),
  status: v.pipe(
    v.optional(MemberStatusSchema, 'active'),
    v.description(
      'Account status of the member. Deactivated and blocked members cannot access the Organization.',
    ),
    v.metadata({ examples: ['active'] }),
  ),
  workspaces_total: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
})

export type AdminOrganizationMemberOUTSchema = v.InferOutput<
  typeof AdminOrganizationMemberOUTSchema
>

export const OrganizationInviteOUTSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Organization invitation ID.'),
  ),
  raw_roles: v.pipe(
    v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
    v.description('Organization roles assigned by the invite.'),
  ),
  raw_role: v.pipe(
    StaticOrganizationRolesSchema,
    v.description("Deprecated single invite role. Use 'raw_roles' instead."),
    v.metadata({ deprecated: true }),
  ),
  email: v.pipe(
    v.string(),
    v.description('Email address invited to the Organization.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  expired: v.pipe(v.boolean(), v.description('Whether the invitation has expired.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the invitation was created.'),
  ),
  workspace_uuids: v.pipe(
    v.optional(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      [],
    ),
    v.description('Workspace IDs the invited user will join.'),
  ),
})

export type OrganizationInviteOUTSchema = v.InferOutput<typeof OrganizationInviteOUTSchema>

export const OrganizationAdminUsersOUTSchema = v.object({
  members: v.pipe(
    v.array(AdminOrganizationMemberOUTSchema),
    v.description('Organization members on this page.'),
  ),
  invites: v.pipe(
    v.array(OrganizationInviteOUTSchema),
    v.description('Pending Organization invitations on this page.'),
  ),
  total: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.description('Total number of users and invitations that match the request.'),
  ),
  page: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.description('Page number returned.'),
  ),
  page_size: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.description('Maximum number of results per page.'),
  ),
})

export type OrganizationAdminUsersOUTSchema = v.InferOutput<typeof OrganizationAdminUsersOUTSchema>

export const OrganizationUsersCreateOUTSchema = v.object({
  invalid_emails: v.pipe(
    v.array(v.string()),
    v.description('Email addresses that could not be created.'),
  ),
  email_to_user_id: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Mapping from created user email to user identifier.'),
  ),
})

export type OrganizationUsersCreateOUTSchema = v.InferOutput<
  typeof OrganizationUsersCreateOUTSchema
>

export const UserRoleSchema = v.picklist(['A', 'M', 'B'])

export type UserRoleSchema = v.InferOutput<typeof UserRoleSchema>

export const OrganizationMemberCreateSchema = v.object({
  role_names: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
          v.minLength(1),
        ),
        v.null(),
      ]),
      v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.array(UserRoleSchema), v.minLength(1)),
        v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
        v.null(),
      ]),
      v.description("Role values to assign. Mutually exclusive with 'role_names'."),
    ),
  ),
  role_name: v.optional(
    v.pipe(
      v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
      v.description(
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
      v.description(
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  email: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Email address of the user to create.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  first_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('First name of the user to create.'),
    v.metadata({ examples: ['Alice'] }),
  ),
  last_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Last name of the user to create.'),
    v.metadata({ examples: ['Martin'] }),
  ),
  subscription_types: v.optional(
    v.pipe(
      v.union([v.array(PlanTypeSchema), v.null()]),
      v.description('Product seats to assign to the user.'),
    ),
  ),
})

export type OrganizationMemberCreateSchema = v.InferOutput<typeof OrganizationMemberCreateSchema>

export const OrganizationInvitesCreateOUTSchema = v.object({
  invalid_emails: v.pipe(
    v.array(v.string()),
    v.description('Email addresses that could not be invited.'),
  ),
  already_members: v.pipe(
    v.array(v.string()),
    v.description('Email addresses that already belong to the Organization.'),
  ),
  invited_members_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of invitations successfully created.'),
    ),
  ),
})

export type OrganizationInvitesCreateOUTSchema = v.InferOutput<
  typeof OrganizationInvitesCreateOUTSchema
>

export const OrganizationInviteINSchema = v.object({
  role_names: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
          v.minLength(1),
        ),
        v.null(),
      ]),
      v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.array(UserRoleSchema), v.minLength(1)),
        v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
        v.null(),
      ]),
      v.description("Role values to assign. Mutually exclusive with 'role_names'."),
    ),
  ),
  role_name: v.optional(
    v.pipe(
      v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
      v.description(
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
      v.description(
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  email: v.pipe(
    v.string(),
    v.description('Email address, comma-separated emails, or newline-separated emails to invite.'),
    v.metadata({ examples: ['alice.martin@example.com, bob.smith@example.com'] }),
  ),
  subscription_type: v.optional(
    v.pipe(
      v.union([PlanTypeSchema, v.null()]),
      v.description('Deprecated single product seat to assign.'),
    ),
  ),
  subscription_types: v.optional(
    v.pipe(
      v.union([v.array(PlanTypeSchema), v.null()]),
      v.description('Product seats to assign to invited users.'),
    ),
  ),
  subscription_seat_automatic_granting: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to grant subscription seats automatically.'),
  ),
  email_language: v.optional(
    v.pipe(
      v.union([
        v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl', 'ko']),
        v.null(),
      ]),
      v.description('Language used for invitation emails.'),
    ),
  ),
  workspace_uuids: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      v.description('Workspace IDs the invited users should join.'),
    ),
  ),
})

export type OrganizationInviteINSchema = v.InferOutput<typeof OrganizationInviteINSchema>

export const OrganizationUserInviteOUTSchema = v.object({
  invite_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Organization invitation ID.'),
  ),
  email: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Email address invited to the Organization.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  roles: v.pipe(
    v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
    v.description('Organization roles assigned by the invite.'),
  ),
  role: v.pipe(
    StaticOrganizationRolesSchema,
    v.description("Deprecated single invite role. Use 'roles' instead."),
    v.metadata({ deprecated: true }),
  ),
})

export type OrganizationUserInviteOUTSchema = v.InferOutput<typeof OrganizationUserInviteOUTSchema>

export const DeleteOUTSchema = v.object({
  message: v.pipe(
    v.string(),
    v.description('Deletion result message.'),
    v.metadata({ examples: ['Organization member deleted successfully'] }),
  ),
})

export type DeleteOUTSchema = v.InferOutput<typeof DeleteOUTSchema>

export const AdminOrganizationMemberUpdateSchema = v.partial(
  v.object({
    role_names: v.pipe(
      v.union([
        v.pipe(
          v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
          v.minLength(1),
        ),
        v.null(),
      ]),
      v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
    ),
    roles: v.pipe(
      v.union([
        v.pipe(v.array(UserRoleSchema), v.minLength(1)),
        v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
        v.null(),
      ]),
      v.description("Role values to assign. Mutually exclusive with 'role_names'."),
    ),
    role_name: v.pipe(
      v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
      v.description(
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      ),
      v.metadata({ deprecated: true }),
    ),
    role: v.pipe(
      v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
      v.description(
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      ),
      v.metadata({ deprecated: true }),
    ),
    subscription_types: v.pipe(
      v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
      v.description('Product seats to assign to the member.'),
    ),
  }),
)

export type AdminOrganizationMemberUpdateSchema = v.InferOutput<
  typeof AdminOrganizationMemberUpdateSchema
>

export const AdminUserOUTSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Organization member ID.'),
  ),
  oid_id: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Identity provider ID for the member.'),
  ),
  name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the Organization member.'),
    v.metadata({ examples: ['Alice Martin'] }),
  ),
  email: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Email address of the Organization member.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  is_sso_outsider: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether the member is outside the SSO domain.'),
    ),
  ),
  workspaces: v.optional(
    v.pipe(
      v.union([v.array(MemberWorkspaceInfoSchema), v.null()]),
      v.description(
        'Deprecated: limited to the first 100 Workspaces the member belongs to, ordered by name. Use GET /users/{user_id}/workspaces instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  subscriptions: v.pipe(
    v.optional(v.array(MemberSubscriptionOUTSchema), []),
    v.description('Subscriptions assigned to the member.'),
  ),
  raw_roles: v.pipe(
    v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
    v.description('Organization roles assigned to the member.'),
  ),
  raw_role: v.pipe(
    StaticOrganizationRolesSchema,
    v.description("Deprecated single organization role. Use 'raw_roles' instead."),
    v.metadata({ deprecated: true }),
  ),
  subscription_types: v.optional(
    v.pipe(
      v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
      v.description('Product seats assigned to the member.'),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the member was added to the Organization.'),
  ),
  last_login_at: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Last time the member signed in to the Organization, accurate to about 30 minutes. Null if they never signed in.',
      ),
      v.metadata({ examples: ['2026-11-04T09:12:00Z'] }),
    ),
  ),
  status: v.pipe(
    v.optional(MemberStatusSchema, 'active'),
    v.description(
      'Account status of the member. Deactivated and blocked members cannot access the Organization.',
    ),
    v.metadata({ examples: ['active'] }),
  ),
  workspaces_total: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description(
        "Total number of Workspaces the member belongs to, including those not returned in 'workspaces'.",
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  first_name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('User first name.'),
    v.metadata({ examples: ['Alice'] }),
  ),
  last_name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('User last name.'),
    v.metadata({ examples: ['Martin'] }),
  ),
})

export type AdminUserOUTSchema = v.InferOutput<typeof AdminUserOUTSchema>

export const DeactivateUserOUTSchema = v.object({
  message: v.pipe(
    v.string(),
    v.description('Deactivation result message.'),
    v.metadata({ examples: ['User deactivated successfully'] }),
  ),
})

export type DeactivateUserOUTSchema = v.InferOutput<typeof DeactivateUserOUTSchema>

export const ReactivateUserOUTSchema = v.object({
  message: v.pipe(
    v.string(),
    v.description('Reactivation result message.'),
    v.metadata({ examples: ['User reactivated successfully'] }),
  ),
})

export type ReactivateUserOUTSchema = v.InferOutput<typeof ReactivateUserOUTSchema>

export const AdminUserWorkspacesOUTSchema = v.object({
  items: v.pipe(
    v.array(MemberWorkspaceInfoSchema),
    v.description('Workspaces the member belongs to on this page, ordered by name.'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of Workspaces the member belongs to.'),
    v.metadata({ examples: [3] }),
  ),
  page: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number returned.'),
    v.metadata({ examples: [1] }),
  ),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per page.'),
    v.metadata({ examples: [25] }),
  ),
})

export type AdminUserWorkspacesOUTSchema = v.InferOutput<typeof AdminUserWorkspacesOUTSchema>

export const RoleOutSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Role name.'),
    v.metadata({ examples: ['workspace_admin'] }),
  ),
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Role UUID.'),
  ),
  description: v.pipe(
    v.string(),
    v.description('Short description of the role.'),
    v.metadata({ examples: ['Can manage workspace members and settings'] }),
  ),
  is_custom_role: v.pipe(v.boolean(), v.description('Whether this role is custom-defined.')),
})

export type RoleOutSchema = v.InferOutput<typeof RoleOutSchema>

export const RolesOutSchema = v.object({
  workspace_roles: v.pipe(
    v.array(RoleOutSchema),
    v.description('Workspace roles available to the Organization.'),
  ),
  organization_roles: v.pipe(
    v.array(RoleOutSchema),
    v.description('Organization roles available to the Organization.'),
  ),
})

export type RolesOutSchema = v.InferOutput<typeof RolesOutSchema>

export const ApiObjectTypeSchema = v.pipe(
  v.literal('list'),
  v.description('Type of API object for pagination responses.'),
)

export type ApiObjectTypeSchema = v.InferOutput<typeof ApiObjectTypeSchema>

export const WorkspaceSpendLimitOUTSchema = v.object({
  value: v.pipe(
    v.union([v.number(), v.null()]),
    v.description('Monthly spending limit for the Workspace.'),
  ),
  currency: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Currency used for the Workspace spending limit.'),
    v.metadata({ examples: ['USD'] }),
  ),
  no_monthly_limit: v.pipe(
    v.union([v.boolean(), v.null()]),
    v.description('Whether the Workspace has no monthly spending limit.'),
  ),
})

export type WorkspaceSpendLimitOUTSchema = v.InferOutput<typeof WorkspaceSpendLimitOUTSchema>

export const WorkspaceOUTSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Workspace name.'),
    v.metadata({ examples: ['Product Team'] }),
  ),
  description: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Workspace description.'),
    v.metadata({ examples: ['Workspace for product and design teams'] }),
  ),
  icon: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Workspace icon.'),
    v.metadata({ examples: ['★'] }),
  ),
  members_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of members in the Workspace.'),
    ),
  ),
  groups_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of groups assigned to the Workspace.'),
      v.metadata({ examples: [3] }),
    ),
  ),
  spend_limit: v.optional(
    v.pipe(
      v.union([WorkspaceSpendLimitOUTSchema, v.null()]),
      v.description('Workspace spending limit.'),
    ),
  ),
  is_default: v.pipe(
    v.boolean(),
    v.description('Whether this is the default Workspace for the Organization.'),
  ),
})

export type WorkspaceOUTSchema = v.InferOutput<typeof WorkspaceOUTSchema>

export const WorkspacesOutSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of Workspaces that match the request.'),
  ),
  items: v.pipe(v.array(WorkspaceOUTSchema), v.description('Workspaces on this page.')),
  object: v.pipe(
    v.optional(ApiObjectTypeSchema, 'list'),
    v.description('Type of paginated API object.'),
  ),
  page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per page.'),
  ),
})

export type WorkspacesOutSchema = v.InferOutput<typeof WorkspacesOutSchema>

export const WorkspaceEnrichedOUTSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Workspace name.'),
    v.metadata({ examples: ['Product Team'] }),
  ),
  description: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Workspace description.'),
    v.metadata({ examples: ['Workspace for product and design teams'] }),
  ),
  icon: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Workspace icon.'),
    v.metadata({ examples: ['★'] }),
  ),
  members_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of members in the Workspace.'),
    ),
  ),
  groups_count: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Number of groups assigned to the Workspace.'),
      v.metadata({ examples: [3] }),
    ),
  ),
  spend_limit: v.optional(
    v.pipe(
      v.union([WorkspaceSpendLimitOUTSchema, v.null()]),
      v.description('Workspace spending limit.'),
    ),
  ),
  is_default: v.pipe(
    v.boolean(),
    v.description('Whether this is the default Workspace for the Organization.'),
  ),
  raw_roles: v.pipe(
    v.pipe(
      v.array(v.union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema])),
      v.minLength(1),
    ),
    v.description('Roles granted for the Workspace.'),
  ),
  raw_role: v.pipe(
    v.union([StaticWorkspaceRolesSchema, StaticOrganizationRolesSchema]),
    v.description("Deprecated single role for the Workspace. Use 'raw_roles' instead."),
    v.metadata({ deprecated: true }),
  ),
})

export type WorkspaceEnrichedOUTSchema = v.InferOutput<typeof WorkspaceEnrichedOUTSchema>

export const AdminWorkspaceInSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Workspace name.'),
    v.metadata({ examples: ['Product Team'] }),
  ),
  description: v.pipe(
    v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
    v.description('Workspace description.'),
    v.metadata({ examples: ['Workspace for product and design teams'] }),
  ),
  icon: v.pipe(
    v.optional(v.pipe(v.string(), v.maxCodePoints(2)), ''),
    v.description('Workspace icon.'),
    v.metadata({ examples: ['★'] }),
  ),
  add_all_org_members: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to add all Organization members to the Workspace.'),
  ),
  admin_user_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User ID to grant the Workspace Admin role to.'),
  ),
})

export type AdminWorkspaceInSchema = v.InferOutput<typeof AdminWorkspaceInSchema>

export const UpdateWorkspaceINSchema = v.partial(
  v.object({
    name: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Updated Workspace name.'),
      v.metadata({ examples: ['Product Team'] }),
    ),
    description: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Updated Workspace description.'),
      v.metadata({ examples: ['Workspace for product and design teams'] }),
    ),
    icon: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(2)), v.null()]),
      v.description('Updated Workspace icon.'),
      v.metadata({ examples: ['★'] }),
    ),
  }),
)

export type UpdateWorkspaceINSchema = v.InferOutput<typeof UpdateWorkspaceINSchema>

export const AdminWorkspaceGroupGrantOUTSchema = v.object({
  group_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the group assigned to the Workspace.'),
  ),
  group_name: v.pipe(
    v.string(),
    v.description('Name of the group assigned to the Workspace.'),
    v.metadata({ examples: ['Engineering'] }),
  ),
  roles: v.pipe(
    v.array(
      v.picklist([
        'user',
        'dev',
        'mistral_code_user',
        'cloud_user',
        'workspace_contributor',
        'workspace_admin',
      ]),
    ),
    v.description('Names of the Workspace roles the group assignment grants.'),
    v.metadata({ examples: [['user']] }),
  ),
})

export type AdminWorkspaceGroupGrantOUTSchema = v.InferOutput<
  typeof AdminWorkspaceGroupGrantOUTSchema
>

export const AdminWorkspaceMemberOUTSchema = v.object({
  user_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User ID of the Workspace member.'),
  ),
  name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the Workspace member.'),
    v.metadata({ examples: ['Alice Martin'] }),
  ),
  email: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Email address of the Workspace member.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  direct_member: v.pipe(
    v.boolean(),
    v.description(
      'Whether the user is a direct member of the Workspace. Members who only belong to it through a group are managed by changing the group.',
    ),
    v.metadata({ examples: [true] }),
  ),
  roles: v.pipe(
    v.array(
      v.picklist([
        'user',
        'dev',
        'mistral_code_user',
        'cloud_user',
        'workspace_contributor',
        'workspace_admin',
      ]),
    ),
    v.description('Names of the Workspace roles assigned directly to the member.'),
    v.metadata({ examples: [['workspace_admin']] }),
  ),
  group_grants: v.pipe(
    v.array(AdminWorkspaceGroupGrantOUTSchema),
    v.description(
      'Groups assigned to the Workspace that grant the member roles, with the roles each one grants.',
    ),
  ),
  externally_managed: v.pipe(
    v.boolean(),
    v.description(
      'Whether the member is managed by an external identity provider, through SSO or SCIM.',
    ),
    v.metadata({ examples: [false] }),
  ),
  status: v.pipe(MemberStatusSchema, v.description('Account status of the member.')),
})

export type AdminWorkspaceMemberOUTSchema = v.InferOutput<typeof AdminWorkspaceMemberOUTSchema>

export const AdminWorkspaceUsersOUTSchema = v.object({
  items: v.pipe(
    v.array(AdminWorkspaceMemberOUTSchema),
    v.description('Members of the Workspace on this page, direct or through a group.'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of members of the Workspace.'),
    v.metadata({ examples: [42] }),
  ),
  page: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number returned.'),
    v.metadata({ examples: [1] }),
  ),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per page.'),
    v.metadata({ examples: [25] }),
  ),
})

export type AdminWorkspaceUsersOUTSchema = v.InferOutput<typeof AdminWorkspaceUsersOUTSchema>

export const AddOrUpdateUsersToWorkspaceOUTSchema = v.object({
  added_members_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of users added to the Workspace.'),
  ),
  updated_members_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of Workspace members updated.'),
  ),
})

export type AddOrUpdateUsersToWorkspaceOUTSchema = v.InferOutput<
  typeof AddOrUpdateUsersToWorkspaceOUTSchema
>

export const WorkspaceRoleSchema = v.picklist(['A', 'M'])

export type WorkspaceRoleSchema = v.InferOutput<typeof WorkspaceRoleSchema>

export const AdminWorkspaceMemberUpsertSingleINSchema = v.pipe(
  v.object({
    add_roles: v.optional(
      v.pipe(
        v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
        v.description(
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        ),
        v.metadata({ examples: [['48436751-ee56-44bd-8a2d-712233977821']] }),
      ),
    ),
    add_role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description(
          "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        ),
        v.metadata({ examples: [['user']] }),
      ),
    ),
    remove_roles: v.optional(
      v.pipe(
        v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
        v.description(
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        ),
        v.metadata({ examples: [['578584f1-4319-4c88-9948-38a5184483b6']] }),
      ),
    ),
    remove_role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description(
          "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        ),
        v.metadata({ examples: [['dev']] }),
      ),
    ),
    role_names: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(WorkspaceRoleSchema), v.minLength(1)),
          v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
    ),
    role_name: v.optional(
      v.pipe(
        v.union([
          v.picklist([
            'user',
            'dev',
            'mistral_code_user',
            'cloud_user',
            'workspace_contributor',
            'workspace_admin',
          ]),
          v.null(),
        ]),
        v.description(
          "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    role: v.optional(
      v.pipe(
        v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
        v.description(
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    user_uuid: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('User ID of the Workspace member.'),
    ),
  }),
  v.description(
    'Workspace member to add or update, either by setting its roles or by adding and removing some.',
  ),
)

export type AdminWorkspaceMemberUpsertSingleINSchema = v.InferOutput<
  typeof AdminWorkspaceMemberUpsertSingleINSchema
>

export const AdminWorkspaceMemberUpsertINSchema = v.partial(
  v.object({
    members: v.pipe(
      v.union([v.array(AdminWorkspaceMemberUpsertSingleINSchema), v.null()]),
      v.description(
        "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
      ),
    ),
  }),
)

export type AdminWorkspaceMemberUpsertINSchema = v.InferOutput<
  typeof AdminWorkspaceMemberUpsertINSchema
>

export const AddUsersToWorkspaceOUTSchema = v.object({
  added_members_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of users added to the Workspace.'),
  ),
})

export type AddUsersToWorkspaceOUTSchema = v.InferOutput<typeof AddUsersToWorkspaceOUTSchema>

export const AdminWorkspaceMemberSingleINSchema = v.object({
  role_names: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.array(
            v.picklist([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          ),
          v.minLength(1),
        ),
        v.null(),
      ]),
      v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.array(WorkspaceRoleSchema), v.minLength(1)),
        v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)),
        v.null(),
      ]),
      v.description("Role values to assign. Mutually exclusive with 'role_names'."),
    ),
  ),
  role_name: v.optional(
    v.pipe(
      v.union([
        v.picklist([
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ]),
        v.null(),
      ]),
      v.description(
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
      v.description(
        "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  user_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User ID of the Workspace member.'),
  ),
})

export type AdminWorkspaceMemberSingleINSchema = v.InferOutput<
  typeof AdminWorkspaceMemberSingleINSchema
>

export const AdminWorkspaceMemberINSchema = v.partial(
  v.object({
    members: v.pipe(
      v.union([v.array(AdminWorkspaceMemberSingleINSchema), v.null()]),
      v.description('Workspace members to add or update.'),
    ),
  }),
)

export type AdminWorkspaceMemberINSchema = v.InferOutput<typeof AdminWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersOUTSchema = v.object({
  deleted_members_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of Workspace members removed.'),
  ),
  not_deleted_members: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      v.description('Users that could not be removed.'),
    ),
  ),
})

export type RemoveWorkspaceMembersOUTSchema = v.InferOutput<typeof RemoveWorkspaceMembersOUTSchema>

export const BaseWorkspaceMemberINSchema = v.object({
  user_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User ID of the Workspace member.'),
  ),
})

export type BaseWorkspaceMemberINSchema = v.InferOutput<typeof BaseWorkspaceMemberINSchema>

export const RemoveWorkspaceMembersINSchema = v.object({
  members: v.pipe(
    v.array(BaseWorkspaceMemberINSchema),
    v.description('Workspace members to remove.'),
  ),
})

export type RemoveWorkspaceMembersINSchema = v.InferOutput<typeof RemoveWorkspaceMembersINSchema>

export const TokenLimitsByModelSchema = v.object({
  tokens_per_minute: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum tokens allowed per minute.'),
  ),
  tokens_per_month: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum tokens allowed per month.'),
  ),
})

export type TokenLimitsByModelSchema = v.InferOutput<typeof TokenLimitsByModelSchema>

export const RateLimitsOUTSchema = v.object({
  requests_per_second: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum API requests allowed per second.'),
  ),
  tokens_limits_by_model: v.pipe(
    v.record(v.string(), TokenLimitsByModelSchema),
    v.description('Token limits for each model.'),
  ),
})

export type RateLimitsOUTSchema = v.InferOutput<typeof RateLimitsOUTSchema>

export const UsageLimitsSchema = v.object({
  no_monthly_limit: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether no monthly usage limit is configured.'),
  ),
  monthly_limit_reached: v.pipe(
    v.boolean(),
    v.description('Whether the monthly usage limit has been reached.'),
  ),
  usage: v.optional(
    v.pipe(
      v.union([v.number(), v.null()]),
      v.description('Current usage counted against the limit.'),
    ),
  ),
  vibe_usage: v.optional(
    v.pipe(
      v.union([v.number(), v.null()]),
      v.description('Current Vibe usage counted against the limit.'),
    ),
  ),
  total_usage: v.optional(
    v.pipe(
      v.union([v.number(), v.null()]),
      v.description('Total current usage counted against the limit.'),
    ),
  ),
  usage_limit: v.optional(
    v.pipe(v.union([v.number(), v.null()]), v.description('Current usage limit.')),
  ),
})

export type UsageLimitsSchema = v.InferOutput<typeof UsageLimitsSchema>

export const LimitsContextSchema = v.object({
  completion: v.pipe(UsageLimitsSchema, v.description('Completion usage and rate limits.')),
  last_payment_failure: v.pipe(
    v.boolean(),
    v.description('Whether the latest payment attempt failed.'),
  ),
  last_payment_failure_protection: v.pipe(
    v.union([v.boolean(), v.null()]),
    v.description('Whether payment failure protection is enabled.'),
  ),
  currency: v.pipe(
    v.string(),
    v.description('Currency used for usage and limit amounts.'),
    v.metadata({ examples: ['USD'] }),
  ),
})

export type LimitsContextSchema = v.InferOutput<typeof LimitsContextSchema>

export const LimitsOUTSchema = v.object({
  limits: v.pipe(
    LimitsContextSchema,
    v.description('Usage, rate, and job limits for the Organization.'),
  ),
})

export type LimitsOUTSchema = v.InferOutput<typeof LimitsOUTSchema>

export const NewUsageLimitINSchema = v.object({
  amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The monthly cap on what the organization is billed beyond its included usage.'),
  ),
  no_monthly_limit: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to remove the monthly cap.'),
  ),
})

export type NewUsageLimitINSchema = v.InferOutput<typeof NewUsageLimitINSchema>

export const ApiZoneSchema = v.picklist(['global', 'us', 'eu'])

export type ApiZoneSchema = v.InferOutput<typeof ApiZoneSchema>

export const BasicModelUsageDataJSONSchema = v.object({
  models: v.pipe(
    v.record(v.string(), v.record(v.string(), v.array(v.any()))),
    v.description('Usage data grouped by model.'),
  ),
})

export type BasicModelUsageDataJSONSchema = v.InferOutput<typeof BasicModelUsageDataJSONSchema>

export const FineTuningDataJSONSchema = v.object({
  training: v.pipe(
    v.record(v.string(), v.record(v.string(), v.array(v.any()))),
    v.description('Fine-tuning training usage.'),
  ),
  storage: v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.integer())),
    v.description('Fine-tuning storage usage.'),
  ),
})

export type FineTuningDataJSONSchema = v.InferOutput<typeof FineTuningDataJSONSchema>

export const LagoEventTypeSchema = v.picklist([
  'api_tokens',
  'api_pages',
  'api_audio_seconds',
  'api_audio_characters',
  'api_connectors',
  'api_libraries_tokens',
  'api_libraries_pages',
  'api_libraries_audio',
  'api_managed_index_storage_bytes',
  'api_managed_index_written_bytes',
  'api_managed_index_searches',
  'deployment_tokens',
  'gpu_hour',
  'reserved_instance',
  'vibe_tokens',
  'vibe_connectors',
  'vibe_pages',
  'vibe_audio_seconds',
  'vibe_audio_characters',
])

export type LagoEventTypeSchema = v.InferOutput<typeof LagoEventTypeSchema>

export const LibrariesAPIUsageDataJSONSchema = v.object({
  pages: v.pipe(BasicModelUsageDataJSONSchema, v.description('Page usage for Libraries API.')),
  tokens: v.pipe(BasicModelUsageDataJSONSchema, v.description('Token usage for Libraries API.')),
  audio_seconds: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Audio usage for Libraries API.'),
  ),
})

export type LibrariesAPIUsageDataJSONSchema = v.InferOutput<typeof LibrariesAPIUsageDataJSONSchema>

export const ServiceTierSchema = v.pipe(
  v.picklist(['standard', 'priority']),
  v.description('The service tier a request is resolved to and routed on.'),
)

export type ServiceTierSchema = v.InferOutput<typeof ServiceTierSchema>

export const PriceDataSchema = v.object({
  event_type: v.pipe(
    v.union([LagoEventTypeSchema, v.null()]),
    v.description('Billing event type for the price.'),
  ),
  billing_metric: v.pipe(v.string(), v.description('Billing metric this price applies to.')),
  billing_group: v.pipe(v.string(), v.description('Billing metric group this price applies to.')),
  api_zone: v.pipe(ApiZoneSchema, v.description('API zone this price applies to.')),
  service_tier: v.pipe(ServiceTierSchema, v.description('Service tier this price applies to.')),
  price: v.pipe(
    v.union([v.number(), v.string()]),
    v.description('Unit price for the billing metric.'),
  ),
})

export type PriceDataSchema = v.InferOutput<typeof PriceDataSchema>

export const VibeCodeUsageDataJSONSchema = v.object({
  completion: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Vibe Code completion (token) usage data.'),
  ),
  ocr: v.pipe(BasicModelUsageDataJSONSchema, v.description('Vibe Code OCR usage data.')),
  connectors: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Vibe Code connectors usage data.'),
  ),
  audio: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Vibe Code audio transcription usage data.'),
  ),
  audio_characters: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Vibe Code text-to-speech usage data.'),
  ),
})

export type VibeCodeUsageDataJSONSchema = v.InferOutput<typeof VibeCodeUsageDataJSONSchema>

export const UsageOUTJSONSchema = v.object({
  completion: v.pipe(BasicModelUsageDataJSONSchema, v.description('Completion usage data.')),
  ocr: v.pipe(BasicModelUsageDataJSONSchema, v.description('OCR usage data.')),
  connectors: v.pipe(BasicModelUsageDataJSONSchema, v.description('Connector usage data.')),
  libraries_api: v.pipe(
    LibrariesAPIUsageDataJSONSchema,
    v.description('Libraries API usage data.'),
  ),
  fine_tuning: v.pipe(FineTuningDataJSONSchema, v.description('Fine-tuning usage data.')),
  audio: v.pipe(BasicModelUsageDataJSONSchema, v.description('Audio usage data.')),
  audio_characters: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Text-to-speech (audio characters) usage data.'),
  ),
  audio_agents: v.pipe(
    BasicModelUsageDataJSONSchema,
    v.description('Audio Agent session duration usage data.'),
  ),
  vibe_usage: v.pipe(
    v.number(),
    v.description('Legacy Vibe usage field. Always 0; use the Vibe usage API instead.'),
  ),
  vibe_code: v.pipe(
    VibeCodeUsageDataJSONSchema,
    v.description('Vibe Code usage data, broken down by sub-usage type.'),
  ),
  chat: v.pipe(BasicModelUsageDataJSONSchema, v.description('Chat usage data.')),
  date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Reference date for the usage period.'),
  ),
  previous_month: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Previous month in the usage report.'),
  ),
  next_month: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Next month in the usage report.'),
  ),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Start of the usage period.'),
  ),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('End of the usage period.'),
  ),
  currency: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Currency used for usage prices.'),
  ),
  currency_symbol: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Currency symbol used for usage prices.'),
  ),
  prices: v.pipe(
    v.union([v.array(PriceDataSchema), v.null()]),
    v.description('Prices used to calculate usage amounts.'),
  ),
})

export type UsageOUTJSONSchema = v.InferOutput<typeof UsageOUTJSONSchema>

export const TargetTypeSchema = v.picklist([
  'USER',
  'USER_GROUP',
  'ORGANIZATION',
  'ENTERPRISE_ACCOUNT',
  'WORKSPACE',
  'API_KEY',
  'ADMIN_API_KEY',
  'API_KEY_POLICY',
  'SERVICE_ACCOUNT',
  'AGENT',
  'SKILL',
  'PLUGIN',
  'PROMPT',
  'KNOWLEDGE_BASE',
  'CUSTOM_VOICE',
  'CAPABILITY_REGISTRY',
  'CAPABILITY',
  'DATASET',
  'FINE_TUNING_JOB',
  'BATCH_JOB',
  'DATA_CAPTURE_EXTRACT_JOB',
  'LE_CHAT_CONVERSATION',
  'LE_CHAT_MEMORIES',
  'LE_CHAT_FLASH_ANSWERS',
  'LE_CHAT_LOCALISATION',
  'LE_CHAT_DATA',
  'INVOICE',
  'WALLET',
  'MONTHLY_LIMIT',
  'WORKSPACE_MONTHLY_LIMIT',
  'SPENDING_LIMIT',
  'SHARED_BUDGET',
  'AUTO_RECHARGE',
  'PAYMENT_METHOD',
  'SUBSCRIPTION',
  'BILLING_INFO',
  'LIBRARY',
  'LIBRARY_DOCUMENT',
  'INTEGRATION',
  'CONNECTORS_GATEWAY',
  'CONNECTORS_DEBUGGER',
  'FEATURE_PERMISSION',
  'SECRET_STORE_ENTRY',
  'CRAWLER_CONFIG',
  'WEB_SEARCH_FILTER',
  'WEB_FILTERS',
  'SHARED_RESOURCE',
  'RATE_LIMIT_RULE',
  'APP',
  'DEPLOYMENT',
  'DOMAIN',
  'PERSISTENT_VOLUME',
  'SECRET',
  'SERVICE',
  'TRUSTED_ISSUER',
  'WORKFLOW',
  'SCHEDULE',
  'OBSERVABILITY_DESTINATION',
])

export type TargetTypeSchema = v.InferOutput<typeof TargetTypeSchema>

export const AuditLogEventTypeSchema = v.picklist([
  'user.create',
  'user.delete',
  'user.log_in',
  'user.info.update',
  'user.password.update',
  'user.phone_number.verify',
  'user.deactivate',
  'user.reactivate',
  'user.organization.leave',
  'user.organization.role.update',
  'user.organization.delete',
  'user.organization.join',
  'organization.create',
  'organization.delete',
  'organization.update',
  'organization.members.export',
  'organization.invite.send',
  'organization.invite.resend',
  'organization.invite.accepted',
  'organization.invite.revoked',
  'organization.join_by_email_domain',
  'organization.domain_verification.disable',
  'organization.domain_verification.enable',
  'organization.email_domain_authentication.enable',
  'organization.email_domain_authentication.disable',
  'organization.saml_authentication.enable',
  'organization.saml_authentication.disable',
  'organization.saml_authentication.sso_user_provisioning.update',
  'organization.scim_sync.trigger',
  'organization.scim.secret.rotate',
  'organization.seat_auto_assign.enable',
  'organization.seat_auto_assign.disable',
  'organization.kind.update',
  'organization.sso_seat_auto_assign.enable',
  'organization.sso_seat_auto_assign.disable',
  'workspace.create',
  'workspace.update',
  'workspace.delete',
  'workspace.members.export',
  'workspace.member.add',
  'workspace.member.remove',
  'workspace.member.role.update',
  'user_group.create',
  'user_group.update',
  'user_group.delete',
  'user_group.member.add',
  'user_group.member.remove',
  'user_group.workspace.provision',
  'user_group.workspace.deprovision',
  'user_group.workspace.update',
  'enterprise_account.user.added',
  'enterprise_account.user.removed',
  'billing.information.updated',
  'billing.payment_method.added',
  'billing.payment_method.removed',
  'billing.payment_method.default_changed',
  'billing.invoice.retried',
  'billing.subscription.subscribe',
  'billing.subscription.unsubscribe',
  'billing.subscription.cancel_unsubscribe',
  'billing.subscription.add_seats',
  'billing.subscription.remove_seats',
  'billing.subscription.termination_date.updated',
  'billing.credits.added',
  'billing.gift_code.used',
  'billing.credit_coupon.used',
  'billing.subscription_coupon.used',
  'billing.monthly_limit.updated',
  'billing.workspace_monthly_limit.updated',
  'billing.shared_budget_override.updated',
  'billing.spending_limit.created',
  'billing.spending_limit.updated',
  'billing.spending_limit.deleted',
  'billing.auto_recharge.updated',
  'billing.seat.grant',
  'billing.seat.revoke',
  'billing.priority_service_tier.updated',
  'billing.priority_service_tier.removed',
  'le_chat.conversation.created',
  'le_chat.temporary_conversation.created',
  'le_chat.temporary_conversation.converted',
  'le_chat.conversation.deleted',
  'le_chat.conversation_batch.deleted',
  'le_chat.conversation.public_sharing.enabled',
  'le_chat.conversation.public_sharing.disabled',
  'le_chat.flash_answers.enabled',
  'le_chat.flash_answers.disabled',
  'le_chat.localisation_sharing.enabled',
  'le_chat.localisation_sharing.disabled',
  'le_chat.memories.enabled',
  'le_chat.memories.disabled',
  'le_chat.data.training_enabled',
  'le_chat.data.training_disabled',
  'le_chat.actions.external_link',
  'admin_api_key.created',
  'admin_api_key.delete',
  'api_key.create',
  'api_key.rotate',
  'api_key.delete',
  'api_key.expiration.update',
  'api_key_policy.update',
  'secret_store.entry.create',
  'secret_store.entry.update',
  'secret_store.entry.delete',
  'service_account.create',
  'service_account.update',
  'service_account.delete',
  'service_account.client_secret.create',
  'service_account.client_secret.delete',
  'service_account.roles.set',
  'workload_identity.credential_registration.create',
  'workload_identity.credential.create',
  'trusted_issuer.create',
  'trusted_issuer.update',
  'trusted_issuer.delete',
  'agent.create',
  'agent.delete',
  'agent.update',
  'skill.create',
  'skill.delete',
  'skill.enable',
  'skill.disable',
  'skill.update',
  'skill.share',
  'skill.unshare',
  'skill.load',
  'skill.force_load',
  'skill.version.create',
  'plugin.create',
  'plugin.update',
  'plugin.delete',
  'prompt.create',
  'prompt.delete',
  'prompt.update',
  'prompt.version.create',
  'knowledge_base.create',
  'knowledge_base.delete',
  'knowledge_base.update',
  'knowledge_base.load',
  'knowledge_base.version.create',
  'custom_voice.create',
  'custom_voice.update',
  'custom_voice.delete',
  'capability_registry.create',
  'capability_registry.default_workspace_access.enable',
  'capability_registry.default_workspace_access.disable',
  'capability_registry.workspace_access.enable',
  'capability_registry.workspace_access.disable',
  'capability_registry.workspace_access.remove',
  'capability.version.create',
  'capability.version.disable',
  'capability.version.enable',
  'capability.disable',
  'capability.enable',
  'feature_permission.override.created',
  'feature_permission.override.deleted',
  'resource.share',
  'resource.unshare',
  'la_plateforme.training.enabled',
  'la_plateforme.training.disabled',
  'cloud_runtime.app.created',
  'cloud_runtime.app.updated',
  'cloud_runtime.app.deleted',
  'cloud_runtime.app.paused',
  'cloud_runtime.app.resumed',
  'cloud_runtime.deployment.created',
  'cloud_runtime.deployment.succeeded',
  'cloud_runtime.deployment.canceled',
  'cloud_runtime.deployment.stopped',
  'cloud_runtime.deployment.failed',
  'cloud_runtime.deployment.autoscaled',
  'cloud_runtime.domain.created',
  'cloud_runtime.domain.updated',
  'cloud_runtime.domain.deleted',
  'cloud_runtime.secret.created',
  'cloud_runtime.secret.updated',
  'cloud_runtime.secret.deleted',
  'cloud_runtime.service.created',
  'cloud_runtime.service.paused',
  'cloud_runtime.service.resumed',
  'cloud_runtime.service.deleted',
  'cloud_runtime.service.manually_scaled',
  'cloud_runtime.service.manual_scaling_deleted',
  'cloud_runtime.persistent_volume.created',
  'cloud_runtime.persistent_volume.deleted',
  'cloud_runtime.persistent_volume.attached',
  'cloud_runtime.persistent_volume.detached',
  'fine_tuning_job.create',
  'fine_tuning_job.cancel',
  'batch_job.create',
  'batch_job.cancel',
  'batch_job.delete',
  'data_capture.extract_job.create',
  'data_capture.extract_job.cancel',
  'dataset.create',
  'dataset.delete',
  'library.create',
  'library.delete',
  'library.update',
  'library.share',
  'library.unshare',
  'library.document.create',
  'library.document.delete',
  'library.document.bulk_delete',
  'library.document.update',
  'library.document.reprocess',
  'integration.connected',
  'integration.disconnected',
  'indexing.workflow.completed',
  'indexing.deleted',
  'connection.admin.setup_index',
  'connection.admin.deleted',
  'integration.activated_for_org',
  'integration.deactivated_for_org',
  'integration.activated_for_workspace',
  'integration.deactivated_for_workspace',
  'integration.activated_for_user',
  'integration.deactivated_for_user',
  'integration.created',
  'integration.updated',
  'integration.deleted',
  'integration.tool_called',
  'integration.tool_activated',
  'integration.tool_deactivated',
  'integration.credentials.created_or_updated',
  'integration.credentials.deleted',
  'integration.credentials.revoked',
  'integration.credentials.revocation_failed',
  'integration.preferences.created_or_updated',
  'integration.preferences.deleted',
  'integration.authentication_method.created_or_updated',
  'integration.connection.created',
  'integration.shared',
  'integration.unshared',
  'connectors_gateway.tool_called',
  'connectors_debugger.tool_called',
  'crawler.config.create',
  'crawler.config.update',
  'crawler.config.delete',
  'crawler.run.create',
  'crawler.run.cancel',
  'web_search.filter_config.update',
  'web_search.filter_domain.add',
  'web_search.filter_domain.remove',
  'web_filters.config.update',
  'web_filters.domain.add',
  'web_filters.domain.remove',
  'secrets_manager.secret.created',
  'secrets_manager.secret.updated',
  'secrets_manager.secret.revealed',
  'secrets_manager.secret.metadata_updated',
  'secrets_manager.secret.deleted',
  'secrets_manager.secret.destroyed',
  'secrets_manager.secret.version.deleted',
  'secrets_manager.secret.version.restored',
  'rate_limit.rule.create',
  'rate_limit.rule.update',
  'rate_limit.rule.delete',
  'workflow.execution.started',
  'workflow.execution.canceled',
  'workflow.execution.terminated',
  'workflow.execution.completed',
  'workflow.execution.failed',
  'workflow.execution.signal',
  'workflow.execution.query',
  'workflow.execution.update',
  'workflow.worker.registered',
  'workflow.schedule.created',
  'workflow.schedule.updated',
  'workflow.schedule.paused',
  'workflow.schedule.resumed',
  'workflow.schedule.deleted',
  'workflow.schedule.triggered',
  'workflow.archived',
  'workflow.unarchived',
  'workflow.deployment.authorized_credential.granted',
  'workflow.deployment.authorized_credential.revoked',
  'workflow.managed_deployment.created',
  'workflow.managed_deployment.updated',
  'workflow.managed_deployment.stopped',
  'workflow.managed_deployment.started',
  'workflow.managed_deployment.restarted',
  'workflow.managed_deployment.deleted',
  'workflow.managed_deployment.credential.provisioned',
  'workflow.managed_deployment.credential.revoked',
  'workflow.managed_deployment.status.changed',
  'observability.destination.created',
  'observability.destination.updated',
  'observability.destination.deleted',
])

export type AuditLogEventTypeSchema = v.InferOutput<typeof AuditLogEventTypeSchema>

export const AuditLogOutSchema = v.object({
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time when the audit log entry was created.'),
  ),
  actor_type: v.pipe(ActorTypeSchema, v.description('Type of actor that performed the action.')),
  actor_metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Details about who performed the action.'),
  ),
  event_type: v.pipe(
    AuditLogEventTypeSchema,
    v.description('Type of action recorded in the audit log.'),
  ),
  event_metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Details about the recorded action.'),
  ),
  target_type: v.pipe(TargetTypeSchema, v.description('Type of resource affected by the action.')),
  target_metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Details about the affected resource.'),
  ),
  log_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Audit log entry ID.')),
  organization_uuid: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Organization ID for the audit log entry.'),
    ),
  ),
  workspace_uuid: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Workspace ID for the audit log entry.'),
    ),
  ),
})

export type AuditLogOutSchema = v.InferOutput<typeof AuditLogOutSchema>

export const AdminUserGroupOutSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User group ID.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Name of the user group.'),
    v.metadata({ examples: ['Engineering Team'] }),
  ),
  description: v.pipe(
    v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
    v.description('Optional description of the user group.'),
    v.metadata({ examples: ['Members of the platform engineering team'] }),
  ),
  externally_managed: v.optional(
    v.pipe(
      v.union([v.boolean(), v.null()]),
      v.description('Whether the group is managed by an external system.'),
    ),
  ),
  organization_role: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Organization role assigned to the group.'),
    ),
  ),
})

export type AdminUserGroupOutSchema = v.InferOutput<typeof AdminUserGroupOutSchema>

export const AdminUserGroupsOutSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of user groups that match the request.'),
  ),
  items: v.pipe(v.array(AdminUserGroupOutSchema), v.description('User groups on this page.')),
  page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per page.'),
  ),
})

export type AdminUserGroupsOutSchema = v.InferOutput<typeof AdminUserGroupsOutSchema>

export const AdminUserGroupInSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('Name of the user group.'),
    v.metadata({ examples: ['Engineering Team'] }),
  ),
  description: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional description of the user group.'),
      v.metadata({ examples: ['Members of the platform engineering team'] }),
    ),
  ),
})

export type AdminUserGroupInSchema = v.InferOutput<typeof AdminUserGroupInSchema>

export const AdminProvisionGroupToWorkspaceInSchema = v.object({
  user_group_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User group ID to provision.'),
  ),
  workspace_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID where the group is provisioned.'),
  ),
  workspace_role: v.optional(
    v.pipe(
      v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
      v.description(
        "Workspace role value to assign to the group. Mutually exclusive with 'workspace_role_name'.",
      ),
    ),
  ),
  workspace_role_name: v.optional(
    v.pipe(
      v.union([
        v.picklist([
          'user',
          'dev',
          'mistral_code_user',
          'cloud_user',
          'workspace_contributor',
          'workspace_admin',
        ]),
        v.null(),
      ]),
      v.description(
        "Workspace role name to assign to the group. Mutually exclusive with 'workspace_role'.",
      ),
    ),
  ),
})

export type AdminProvisionGroupToWorkspaceInSchema = v.InferOutput<
  typeof AdminProvisionGroupToWorkspaceInSchema
>

export const AdminUpdateUserGroupInSchema = v.partial(
  v.object({
    name: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Updated name of the user group.'),
      v.metadata({ examples: ['Engineering Team'] }),
    ),
    description: v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description(
        'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
      ),
      v.metadata({ examples: ['Members of the platform engineering team'] }),
    ),
  }),
)

export type AdminUpdateUserGroupInSchema = v.InferOutput<typeof AdminUpdateUserGroupInSchema>

export const AdminUserGroupMemberOutSchema = v.object({
  user_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('User ID of the group member.'),
  ),
  name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the group member.'),
    v.metadata({ examples: ['Alice Martin'] }),
  ),
  email: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Email address of the group member.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
})

export type AdminUserGroupMemberOutSchema = v.InferOutput<typeof AdminUserGroupMemberOutSchema>

export const AdminUserGroupMembersOutSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of group members that match the request.'),
  ),
  members: v.pipe(
    v.array(AdminUserGroupMemberOutSchema),
    v.description('Group members on this page.'),
  ),
  page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per page.'),
  ),
})

export type AdminUserGroupMembersOutSchema = v.InferOutput<typeof AdminUserGroupMembersOutSchema>

export const AdminAssignUsersToGroupInSchema = v.object({
  user_uuids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('User IDs to add to the group.'),
  ),
})

export type AdminAssignUsersToGroupInSchema = v.InferOutput<typeof AdminAssignUsersToGroupInSchema>

export const WorkspaceRoleRefSchema = v.object({
  name: v.string(),
  uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type WorkspaceRoleRefSchema = v.InferOutput<typeof WorkspaceRoleRefSchema>

export const GroupWorkspaceAssignmentOutSchema = v.object({
  roles: v.array(WorkspaceRoleRefSchema),
  role_uuid: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Deprecated: Workspace assignments now support multiple roles. This field only contains the UUID of the first entry in `roles`; use `roles` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  role_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Deprecated: Workspace assignments now support multiple roles. This field only contains the name of the first entry in `roles`; use `roles` instead.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  workspace_uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspace_name: v.pipe(
    v.string(),
    v.description('Name of the Workspace.'),
    v.metadata({ examples: ['Product Team'] }),
  ),
  created: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type GroupWorkspaceAssignmentOutSchema = v.InferOutput<
  typeof GroupWorkspaceAssignmentOutSchema
>

export const GroupWorkspaceAssignmentsOutSchema = v.object({
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of Workspace assignments that match the request.'),
  ),
  items: v.pipe(
    v.array(GroupWorkspaceAssignmentOutSchema),
    v.description('Workspace assignments on this page.'),
  ),
  page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number returned.')),
  page_size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum number of results per page.'),
  ),
})

export type GroupWorkspaceAssignmentsOutSchema = v.InferOutput<
  typeof GroupWorkspaceAssignmentsOutSchema
>

export const AdminAssignGroupToWorkspaceInSchema = v.object({
  role_names: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.array(
            v.picklist([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
          ),
          v.minLength(1),
        ),
        v.null(),
      ]),
      v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
    ),
  ),
  roles: v.optional(
    v.pipe(
      v.union([
        v.pipe(v.array(v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])), v.minLength(1)),
        v.null(),
      ]),
      v.description("Role values to assign. Mutually exclusive with 'role_names'."),
    ),
  ),
  role: v.optional(
    v.pipe(
      v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
      v.description("Deprecated single role value. Use 'role_names' instead."),
      v.metadata({ deprecated: true }),
    ),
  ),
  workspace_uuid: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type AdminAssignGroupToWorkspaceInSchema = v.InferOutput<
  typeof AdminAssignGroupToWorkspaceInSchema
>

export const AdminUpdateGroupWorkspaceAssignmentInSchema = v.pipe(
  v.partial(
    v.object({
      add_roles: v.pipe(
        v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
        v.description(
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        ),
        v.metadata({ examples: [['48436751-ee56-44bd-8a2d-712233977821']] }),
      ),
      add_role_names: v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description(
          "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        ),
        v.metadata({ examples: [['user']] }),
      ),
      remove_roles: v.pipe(
        v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
        v.description(
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        ),
        v.metadata({ examples: [['578584f1-4319-4c88-9948-38a5184483b6']] }),
      ),
      remove_role_names: v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description(
          "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        ),
        v.metadata({ examples: [['dev']] }),
      ),
      role_names: v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
            ),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
      ),
      roles: v.pipe(
        v.union([
          v.pipe(
            v.array(v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])),
            v.minLength(1),
          ),
          v.null(),
        ]),
        v.description("Role values to assign. Mutually exclusive with 'role_names'."),
      ),
      role: v.pipe(
        v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
        v.description("Deprecated single role value. Use 'role_names' instead."),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description("Either set the group's roles on the Workspace, or add and remove some of them."),
)

export type AdminUpdateGroupWorkspaceAssignmentInSchema = v.InferOutput<
  typeof AdminUpdateGroupWorkspaceAssignmentInSchema
>

export const AdminUpdateUserGroupOrganizationRoleInSchema = v.object({
  organization_role: v.pipe(
    v.union([
      v.picklist(['member', 'billing_manager', 'organization_admin']),
      UserRoleSchema,
      StaticOrganizationRolesSchema,
    ]),
    v.description(
      'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
    ),
  ),
})

export type AdminUpdateUserGroupOrganizationRoleInSchema = v.InferOutput<
  typeof AdminUpdateUserGroupOrganizationRoleInSchema
>

export const ActionAvailableSchema = v.pipe(
  v.object({ status: v.optional(v.literal('available'), 'available') }),
  v.description('The viewer may perform the action on the resource.'),
)

export type ActionAvailableSchema = v.InferOutput<typeof ActionAvailableSchema>

export const RotateUnavailableReasonSchema = v.pipe(
  v.picklist(['unsupported_scope', 'key_expired', 'not_allowed']),
  v.description(
    'Machine-readable reason why an API key cannot be rotated.\n\nThis is the single field shared across services to describe rotation eligibility. An absent\nreason (None) means the key can be rotated; any value means it cannot, and identifies why so\nconsumers (e.g. the dashboard rotate button) can show an appropriate message without hardcoding\nthe rules. Consumers should treat unknown values as "rotation unavailable".\n\nKey-state reasons depend on the key\'s own state (e.g. expiry) and are determined where the key\nlives, e.g. Albe. Permission-based reasons are request-scoped (they depend on who is asking) and can\nonly be determined where the acting user is known, e.g. the dashboard. When both apply, the\nkey-state reason wins.',
  ),
)

export type RotateUnavailableReasonSchema = v.InferOutput<typeof RotateUnavailableReasonSchema>

export const ActionUnavailableRotateUnavailableReasonSchema = v.object({
  status: v.optional(v.literal('unavailable'), 'unavailable'),
  reason: v.optional(v.union([RotateUnavailableReasonSchema, v.null()])),
})

export type ActionUnavailableRotateUnavailableReasonSchema = v.InferOutput<
  typeof ActionUnavailableRotateUnavailableReasonSchema
>

export const DeleteUnavailableReasonSchema = v.pipe(
  v.literal('not_allowed'),
  v.description(
    'Machine-readable reason why an API key cannot be deleted.\n\nDeletion eligibility currently turns on a single request-scoped permission: whether the acting\nuser may delete (archive) the key. The reason is therefore determined where the acting user is\nknown (e.g. the dashboard), not from the key\'s scope or state. Consumers should treat unknown\nvalues as "delete unavailable".',
  ),
)

export type DeleteUnavailableReasonSchema = v.InferOutput<typeof DeleteUnavailableReasonSchema>

export const ActionUnavailableDeleteUnavailableReasonSchema = v.object({
  status: v.optional(v.literal('unavailable'), 'unavailable'),
  reason: v.optional(v.union([DeleteUnavailableReasonSchema, v.null()])),
})

export type ActionUnavailableDeleteUnavailableReasonSchema = v.InferOutput<
  typeof ActionUnavailableDeleteUnavailableReasonSchema
>

export const APIKeyActionsSchema = v.pipe(
  v.partial(
    v.object({
      rotate: v.union([
        v.union([
          v.intersect([ActionAvailableSchema, v.object({ status: v.literal('available') })]),
          v.intersect([
            ActionUnavailableRotateUnavailableReasonSchema,
            v.object({ status: v.literal('unavailable') }),
          ]),
        ]),
        v.null(),
      ]),
      delete: v.union([
        v.union([
          v.intersect([ActionAvailableSchema, v.object({ status: v.literal('available') })]),
          v.intersect([
            ActionUnavailableDeleteUnavailableReasonSchema,
            v.object({ status: v.literal('unavailable') }),
          ]),
        ]),
        v.null(),
      ]),
    }),
  ),
  v.description(
    'Per-action availability for an API key, keyed by action name.\n\nThis is the generic, reusable shape for surfacing what a viewer may do with a resource on\nget/list endpoints: each action maps to a value that is either available or unavailable with an\noptional reason code. Add fields here as more actions are exposed.\n\nEvery action is opt-in: fields default to ``None`` (the action is absent), and an absent action\nmeans "unavailable, with no specified reason". An action is only available when a producer\nexplicitly sets it to ``ActionAvailable``. This keeps permissions opt-in rather than opt-out, so\nforgetting to populate an action can never accidentally expose it.',
  ),
)

export type APIKeyActionsSchema = v.InferOutput<typeof APIKeyActionsSchema>

export const APIKeyProductSchema = v.picklist(['API', 'Mistral Code', 'Vibe'])

export type APIKeyProductSchema = v.InferOutput<typeof APIKeyProductSchema>

export const APIKeyExtendedOUTSchema = v.object({
  key_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('API key ID.'),
  ),
  key: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Plaintext API key value. Only returned at creation time.'),
    v.metadata({ examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'] }),
  ),
  name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the API key.'),
    v.metadata({ examples: ['Production API Key'] }),
  ),
  hidden_key: v.pipe(
    v.string(),
    v.description('Masked API key value for display.'),
    v.metadata({ examples: ['HQSx...Ug6Y'] }),
  ),
  created_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Time when the API key was created.'),
  ),
  expiration_date: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Date when the API key expires.'),
  ),
  actions: v.pipe(
    APIKeyActionsSchema,
    v.description(
      'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
    ),
  ),
  workspace_id: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Workspace ID for the API key.'),
  ),
  workspace_name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the Workspace for the API key.'),
    v.metadata({ examples: ['Product Team'] }),
  ),
  created_by: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('User or API key that created this API key.'),
    v.metadata({ examples: ['alice.martin@example.com'] }),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description('ID of the user who owns the API key. Null for keys not owned by a user.'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  ),
  service_account_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'ID of the service account that owns the API key. Null for keys not owned by a service account.',
      ),
      v.metadata({ examples: ['6d3f9a1c-2b7e-4c8a-9f10-1a2b3c4d5e6f'] }),
    ),
  ),
  product: v.pipe(
    v.union([APIKeyProductSchema, v.null()]),
    v.description('Product the API key belongs to.'),
  ),
  last_used: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Date when the API key was last used.'),
  ),
  can_delete: v.pipe(
    v.union([v.boolean(), v.null()]),
    v.description('Whether you can delete this API key.'),
  ),
})

export type APIKeyExtendedOUTSchema = v.InferOutput<typeof APIKeyExtendedOUTSchema>

export const APIKeysExtendedOUTSchema = v.object({
  keys: v.pipe(v.array(APIKeyExtendedOUTSchema), v.description('API keys for the Organization.')),
})

export type APIKeysExtendedOUTSchema = v.InferOutput<typeof APIKeysExtendedOUTSchema>

export const APIKeyOUTSchema = v.object({
  key_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('API key ID.'),
  ),
  key: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Plaintext API key value. Only returned at creation time.'),
    v.metadata({ examples: ['HQSxfB7IaJRKNHRv0e5OAYJNO1h2Ug6Y'] }),
  ),
  name: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Name of the API key.'),
    v.metadata({ examples: ['Production API Key'] }),
  ),
  hidden_key: v.pipe(
    v.string(),
    v.description('Masked API key value for display.'),
    v.metadata({ examples: ['HQSx...Ug6Y'] }),
  ),
  created_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Time when the API key was created.'),
  ),
  expiration_date: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Date when the API key expires.'),
  ),
  actions: v.pipe(
    APIKeyActionsSchema,
    v.description(
      'Per-action availability for this API key (e.g. whether it can be rotated or deleted).',
    ),
  ),
})

export type APIKeyOUTSchema = v.InferOutput<typeof APIKeyOUTSchema>

export const AdminCreateAPIKeyINSchema = v.object({
  name: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional name for the API key.'),
      v.metadata({ examples: ['Production API Key'] }),
    ),
  ),
  expiration: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Date when the API key should expire.'),
    ),
  ),
  workspace_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Workspace ID for the API key.'),
  ),
  user_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the user the API key is created for.'),
  ),
})

export type AdminCreateAPIKeyINSchema = v.InferOutput<typeof AdminCreateAPIKeyINSchema>

export const DeleteAPIKeyOUTSchema = v.object({
  detail: v.pipe(
    v.string(),
    v.description('API key deletion result message.'),
    v.metadata({ examples: ['API key deleted successfully'] }),
  ),
})

export type DeleteAPIKeyOUTSchema = v.InferOutput<typeof DeleteAPIKeyOUTSchema>

export const AdminScimSyncTriggerOUTSchema = v.object({
  run_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the created SCIM synchronization run.'),
    v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
  ),
})

export type AdminScimSyncTriggerOUTSchema = v.InferOutput<typeof AdminScimSyncTriggerOUTSchema>

export const ScimSyncRunStatusSchema = v.picklist([
  'PENDING',
  'RUNNING',
  'SUCCESS',
  'SKIPPED',
  'FAILED',
])

export type ScimSyncRunStatusSchema = v.InferOutput<typeof ScimSyncRunStatusSchema>

export const AdminScimSyncActiveRunOUTSchema = v.object({
  run_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the already active SCIM synchronization run.'),
    v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
  ),
  status: v.pipe(
    ScimSyncRunStatusSchema,
    v.description('Current lifecycle status of the active synchronization run.'),
    v.metadata({ examples: ['RUNNING'] }),
  ),
})

export type AdminScimSyncActiveRunOUTSchema = v.InferOutput<typeof AdminScimSyncActiveRunOUTSchema>

export const AdminScimSyncConfigSchema = v.object({
  delete_missing_groups: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Delete Organization groups that are absent from the SCIM provider.'),
    v.metadata({ examples: [false] }),
  ),
  deprovision_users: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Remove Organization users that are inactive or absent from the SCIM provider.'),
    v.metadata({ examples: [false] }),
  ),
  sync_users: v.pipe(
    v.boolean(),
    v.description('Add users found in the SCIM provider to the Organization.'),
    v.metadata({ examples: [true] }),
  ),
  sync_groups: v.pipe(
    v.boolean(),
    v.description('Synchronize group metadata from the SCIM provider.'),
    v.metadata({ examples: [true] }),
  ),
  sync_memberships: v.pipe(
    v.boolean(),
    v.description('Synchronize additions and removals of users in SCIM groups.'),
    v.metadata({ examples: [true] }),
  ),
})

export type AdminScimSyncConfigSchema = v.InferOutput<typeof AdminScimSyncConfigSchema>

export const AdminScimSyncTriggerINSchema = v.object({
  dry_run: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Preview all synchronization changes without applying them.'),
    v.metadata({ examples: [true] }),
  ),
  sync_config: v.optional(
    v.pipe(
      v.union([AdminScimSyncConfigSchema, v.null()]),
      v.description(
        'Categories to synchronize. Required when dry_run is false; ignored for dry runs.',
      ),
      v.metadata({
        examples: [
          {
            delete_missing_groups: false,
            deprovision_users: false,
            sync_groups: true,
            sync_memberships: true,
            sync_users: true,
          },
        ],
      }),
    ),
  ),
})

export type AdminScimSyncTriggerINSchema = v.InferOutput<typeof AdminScimSyncTriggerINSchema>

export const ScimSyncUserRefOutSchema = v.object({
  uuid: v.pipe(v.string(), v.metadata({ examples: ['11111111-1111-4111-8111-000000000001'] })),
  userName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ada@example.com'] }))),
})

export type ScimSyncUserRefOutSchema = v.InferOutput<typeof ScimSyncUserRefOutSchema>

export const ScimSyncUserActionOutSchema = v.object({ user: ScimSyncUserRefOutSchema })

export type ScimSyncUserActionOutSchema = v.InferOutput<typeof ScimSyncUserActionOutSchema>

export const ScimSyncUsersSummaryOutSchema = v.object({
  provision: v.array(ScimSyncUserActionOutSchema),
  deprovision: v.array(ScimSyncUserActionOutSchema),
})

export type ScimSyncUsersSummaryOutSchema = v.InferOutput<typeof ScimSyncUsersSummaryOutSchema>

export const ScimSyncGroupRefOutSchema = v.object({
  uuid: v.pipe(v.string(), v.metadata({ examples: ['33333333-3333-4333-8333-000000000001'] })),
  groupName: v.pipe(v.string(), v.metadata({ examples: ['Platform Team'] })),
})

export type ScimSyncGroupRefOutSchema = v.InferOutput<typeof ScimSyncGroupRefOutSchema>

export const ScimSyncGroupActionOutSchema = v.object({ group: ScimSyncGroupRefOutSchema })

export type ScimSyncGroupActionOutSchema = v.InferOutput<typeof ScimSyncGroupActionOutSchema>

export const ScimSyncGroupUpdateActionOutSchema = v.object({
  group: ScimSyncGroupRefOutSchema,
  previous_groupName: v.pipe(v.string(), v.metadata({ examples: ['Platform Engineering'] })),
})

export type ScimSyncGroupUpdateActionOutSchema = v.InferOutput<
  typeof ScimSyncGroupUpdateActionOutSchema
>

export const ScimSyncGroupsSummaryOutSchema = v.object({
  create: v.array(ScimSyncGroupActionOutSchema),
  update: v.array(ScimSyncGroupUpdateActionOutSchema),
  delete: v.array(ScimSyncGroupActionOutSchema),
})

export type ScimSyncGroupsSummaryOutSchema = v.InferOutput<typeof ScimSyncGroupsSummaryOutSchema>

export const ScimSyncMembershipActionOutSchema = v.object({
  group: ScimSyncGroupRefOutSchema,
  users_added: v.array(ScimSyncUserRefOutSchema),
  users_removed: v.array(ScimSyncUserRefOutSchema),
})

export type ScimSyncMembershipActionOutSchema = v.InferOutput<
  typeof ScimSyncMembershipActionOutSchema
>

export const ScimSyncSummaryOutSchema = v.object({
  users: ScimSyncUsersSummaryOutSchema,
  groups: ScimSyncGroupsSummaryOutSchema,
  memberships: v.array(ScimSyncMembershipActionOutSchema),
})

export type ScimSyncSummaryOutSchema = v.InferOutput<typeof ScimSyncSummaryOutSchema>

export const AdminScimSyncRunOUTSchema = v.object({
  run_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the SCIM synchronization run.'),
    v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
  ),
  status: v.pipe(
    ScimSyncRunStatusSchema,
    v.description('Current lifecycle status of the synchronization run.'),
    v.metadata({ examples: ['SUCCESS'] }),
  ),
  dry_run: v.pipe(
    v.boolean(),
    v.description('Whether the run only previewed changes.'),
    v.metadata({ examples: [true] }),
  ),
  sync_config: v.pipe(
    v.union([AdminScimSyncConfigSchema, v.null()]),
    v.description('Categories selected for this synchronization run.'),
    v.metadata({
      examples: [
        {
          delete_missing_groups: true,
          deprovision_users: true,
          sync_groups: true,
          sync_memberships: true,
          sync_users: true,
        },
      ],
    }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time at which the synchronization run was created.'),
    v.metadata({ examples: ['2026-07-28T10:00:00Z'] }),
  ),
  started_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Time at which processing started, if it has started.'),
    v.metadata({ examples: ['2026-07-28T10:00:01Z'] }),
  ),
  finished_at: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.description('Time at which processing finished, if it has finished.'),
    v.metadata({ examples: ['2026-07-28T10:00:05Z'] }),
  ),
  summary: v.pipe(
    v.union([ScimSyncSummaryOutSchema, v.null()]),
    v.description('Preview or result summary, available after the synchronization plan is built.'),
  ),
  error_message: v.pipe(
    v.union([v.string(), v.null()]),
    v.description('Failure detail when the synchronization run could not complete.'),
  ),
})

export type AdminScimSyncRunOUTSchema = v.InferOutput<typeof AdminScimSyncRunOUTSchema>

export const VibeActiveUsersStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  nb_active_users_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [148] })),
  nb_active_users_cli: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [96] })),
  nb_active_users_acp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [40] })),
  nb_active_users_programmatic: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.metadata({ examples: [12] }),
  ),
})

export type VibeActiveUsersStatSchema = v.InferOutput<typeof VibeActiveUsersStatSchema>

export const VibeConsumedTokensStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  model: v.pipe(v.string(), v.metadata({ examples: ['codestral-latest'] })),
  cached_tokens: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [128000] })),
  input_tokens: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [512000] })),
  output_tokens: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [98000] })),
})

export type VibeConsumedTokensStatSchema = v.InferOutput<typeof VibeConsumedTokensStatSchema>

export const VibeNextEditActiveUsersStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  nb_active_users: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
})

export type VibeNextEditActiveUsersStatSchema = v.InferOutput<
  typeof VibeNextEditActiveUsersStatSchema
>

export const VibeNextEditModifiedLOCStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  lines_inserted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4200] })),
  lines_deleted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1800] })),
  lines_unchanged: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12000] })),
  lines_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [18000] })),
})

export type VibeNextEditModifiedLOCStatSchema = v.InferOutput<
  typeof VibeNextEditModifiedLOCStatSchema
>

export const VibeNextEditSuggestionStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  total_suggestions: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5400] })),
  outcome_accepted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3100] })),
  outcome_rejected: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1500] })),
  outcome_timeout: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
  outcome_aborted: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [250] })),
  outcome_dismissed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [150] })),
  force_generated_true: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [900] })),
  force_generated_false: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4500] })),
  surface_widget: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2000] })),
  surface_ghost_text: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3400] })),
})

export type VibeNextEditSuggestionStatSchema = v.InferOutput<
  typeof VibeNextEditSuggestionStatSchema
>

export const VibeOrganizationStatsOUTSchema = v.object({
  start_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Start of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1764547200] }),
  ),
  end_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('End of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1767225600] }),
  ),
  next_edit_suggestions: v.array(VibeNextEditSuggestionStatSchema),
  next_edit_active_users: v.array(VibeNextEditActiveUsersStatSchema),
  next_edit_modified_loc: v.array(VibeNextEditModifiedLOCStatSchema),
})

export type VibeOrganizationStatsOUTSchema = v.InferOutput<typeof VibeOrganizationStatsOUTSchema>

export const VibeSessionDurationStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  total_duration_hours: v.pipe(v.number(), v.metadata({ examples: [214.5] })),
})

export type VibeSessionDurationStatSchema = v.InferOutput<typeof VibeSessionDurationStatSchema>

export const VibeSessionStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  nb_sessions: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [342] })),
  nb_sessions_cli: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [210] })),
  nb_sessions_acp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [98] })),
  nb_sessions_programmatic: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [34] })),
})

export type VibeSessionStatSchema = v.InferOutput<typeof VibeSessionStatSchema>

export const VibeToolCallsByNameStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  tool_name: v.pipe(v.string(), v.metadata({ examples: ['run_command'] })),
  count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [342] })),
})

export type VibeToolCallsByNameStatSchema = v.InferOutput<typeof VibeToolCallsByNameStatSchema>

export const VibeToolCallsStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [890] })),
  status_success: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [780] })),
  status_failure: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [62] })),
  status_skipped: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [48] })),
  approval_ask: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [120] })),
  approval_always: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [700] })),
  approval_never: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [70] })),
})

export type VibeToolCallsStatSchema = v.InferOutput<typeof VibeToolCallsStatSchema>

export const VibeUserPromptsStatSchema = v.object({
  day: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17'] }),
  ),
  nb_prompts_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2450] })),
  nb_prompts_cli: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1500] })),
  nb_prompts_acp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [720] })),
  nb_prompts_programmatic: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [230] })),
})

export type VibeUserPromptsStatSchema = v.InferOutput<typeof VibeUserPromptsStatSchema>

export const VibeWorkByAgentStatSchema = v.object({
  messages_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1543] })),
  files_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
  images_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
  spreadsheets_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
  unique_conversations_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.metadata({ examples: [312] }),
  ),
  agent_id: v.pipe(v.string(), v.metadata({ examples: ['5d1f2a3b-4c5d-6e7f-8a9b-0c1d2e3f4a5b'] })),
  last_message_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17T10:25:07Z'] }),
  ),
  unique_users_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [64] })),
})

export type VibeWorkByAgentStatSchema = v.InferOutput<typeof VibeWorkByAgentStatSchema>

export const VibeWorkByAgentStatsOUTSchema = v.object({
  start_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Start of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1764547200] }),
  ),
  end_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('End of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1767225600] }),
  ),
  data: v.array(VibeWorkByAgentStatSchema),
})

export type VibeWorkByAgentStatsOUTSchema = v.InferOutput<typeof VibeWorkByAgentStatsOUTSchema>

export const VibeWorkByTimeStatSchema = v.object({
  messages_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1543] })),
  files_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
  images_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
  spreadsheets_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
  unique_conversations_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.metadata({ examples: [312] }),
  ),
  time_bucket: v.pipe(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    v.metadata({ examples: ['2025-12-17T00:00:00Z'] }),
  ),
  unique_users_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [128] })),
  messages_to_agents_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.metadata({ examples: [640] }),
  ),
  unique_agents_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
})

export type VibeWorkByTimeStatSchema = v.InferOutput<typeof VibeWorkByTimeStatSchema>

export const VibeWorkByTimeStatsOUTSchema = v.object({
  start_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Start of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1764547200] }),
  ),
  end_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('End of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1767225600] }),
  ),
  data: v.array(VibeWorkByTimeStatSchema),
})

export type VibeWorkByTimeStatsOUTSchema = v.InferOutput<typeof VibeWorkByTimeStatsOUTSchema>

export const VibeWorkByUserStatSchema = v.object({
  messages_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1543] })),
  files_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [87] })),
  images_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
  spreadsheets_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [15] })),
  unique_conversations_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.metadata({ examples: [312] }),
  ),
  user_id: v.pipe(v.string(), v.metadata({ examples: ['9c0ab39f-0cd0-46cd-bd30-8bf2d50be5ce'] })),
  last_message_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2025-12-17T10:25:07Z'] }),
  ),
  unique_agents_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8] })),
  messages_to_agents_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.metadata({ examples: [214] }),
  ),
})

export type VibeWorkByUserStatSchema = v.InferOutput<typeof VibeWorkByUserStatSchema>

export const VibeWorkByUserStatsOUTSchema = v.object({
  start_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Start of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1764547200] }),
  ),
  end_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('End of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1767225600] }),
  ),
  data: v.array(VibeWorkByUserStatSchema),
})

export type VibeWorkByUserStatsOUTSchema = v.InferOutput<typeof VibeWorkByUserStatsOUTSchema>

export const VibeWorkspaceStatsOUTSchema = v.object({
  start_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Start of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1764547200] }),
  ),
  end_time: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('End of the queried window, as a Unix timestamp in seconds.'),
    v.metadata({ examples: [1767225600] }),
  ),
  sessions: v.array(VibeSessionStatSchema),
  user_prompts: v.array(VibeUserPromptsStatSchema),
  active_users: v.array(VibeActiveUsersStatSchema),
  consumed_tokens: v.array(VibeConsumedTokensStatSchema),
  tool_calls: v.array(VibeToolCallsStatSchema),
  tool_calls_by_name: v.array(VibeToolCallsByNameStatSchema),
  session_durations: v.array(VibeSessionDurationStatSchema),
})

export type VibeWorkspaceStatsOUTSchema = v.InferOutput<typeof VibeWorkspaceStatsOUTSchema>

export const ResponseBaseSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['cmpl-e5cc70bb28c444948073e77776eb30ef'] })),
    object: v.pipe(v.string(), v.metadata({ examples: ['chat.completion'] })),
    model: v.pipe(v.string(), v.metadata({ examples: ['mistral-small-latest'] })),
    usage: UsageInfoSchema,
  }),
)

export type ResponseBaseSchema = v.InferOutput<typeof ResponseBaseSchema>

export const DeltaMessageSchema = v.partial(
  v.object({
    role: v.union([v.string(), v.null()]),
    content: v.union([v.string(), v.null(), v.array(ContentChunkSchema)]),
    tool_calls: v.union([v.null(), v.array(ToolCallSchema)]),
    tool_call_id: v.union([v.string(), v.null()]),
    index: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
      v.description(
        'If the completion returns multiple messages, this is to specify which message this delta is for.',
      ),
    ),
    metadata: v.union([v.any(), v.null()]),
  }),
)

export type DeltaMessageSchema = v.InferOutput<typeof DeltaMessageSchema>

export const ChatCompletionResponseTokenLogprobsSchema = v.object({
  token: v.string(),
  logprob: v.number(),
  bytes: v.array(v.pipe(v.number(), v.integer())),
  token_id: v.pipe(v.number(), v.integer()),
})

export type ChatCompletionResponseTokenLogprobsSchema = v.InferOutput<
  typeof ChatCompletionResponseTokenLogprobsSchema
>

export const ChatCompletionResponseTokenLogprobsTopKSchema = v.object({
  token: v.string(),
  logprob: v.number(),
  bytes: v.array(v.pipe(v.number(), v.integer())),
  token_id: v.pipe(v.number(), v.integer()),
  top_logprobs: v.optional(v.union([v.array(ChatCompletionResponseTokenLogprobsSchema), v.null()])),
})

export type ChatCompletionResponseTokenLogprobsTopKSchema = v.InferOutput<
  typeof ChatCompletionResponseTokenLogprobsTopKSchema
>

export const ChatCompletionResponseChoiceLogprobsSchema = v.object({
  content: v.array(ChatCompletionResponseTokenLogprobsTopKSchema),
})

export type ChatCompletionResponseChoiceLogprobsSchema = v.InferOutput<
  typeof ChatCompletionResponseChoiceLogprobsSchema
>

export const ChatCompletionChoiceSchema = v.object({
  index: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
  message: v.optional(AssistantMessageSchema),
  messages: v.optional(v.array(DeltaMessageSchema)),
  finish_reason: v.pipe(
    v.picklist(['stop', 'length', 'model_length', 'error', 'tool_calls']),
    v.metadata({ examples: ['stop'] }),
  ),
  logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
  prompt_logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
})

export type ChatCompletionChoiceSchema = v.InferOutput<typeof ChatCompletionChoiceSchema>

export const ChatCompletionResponseBaseSchema = v.intersect([
  ResponseBaseSchema,
  v.partial(
    v.object({
      created: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1702256327] })),
    }),
  ),
])

export type ChatCompletionResponseBaseSchema = v.InferOutput<
  typeof ChatCompletionResponseBaseSchema
>

export const ChatCompletionResponseSchema = v.intersect([
  ChatCompletionResponseBaseSchema,
  v.pipe(
    v.looseObject({ choices: v.array(ChatCompletionChoiceSchema) }),
    v.check((input) =>
      ['id', 'object', 'data', 'model', 'usage', 'created'].every((key) => key in input),
    ),
  ),
])

export type ChatCompletionResponseSchema = v.InferOutput<typeof ChatCompletionResponseSchema>

export const FIMCompletionResponseSchema = v.intersect([
  ChatCompletionResponseSchema,
  v.partial(
    v.object({ model: v.pipe(v.string(), v.metadata({ examples: ['codestral-latest'] })) }),
  ),
])

export type FIMCompletionResponseSchema = v.InferOutput<typeof FIMCompletionResponseSchema>

export const EmbeddingResponseDataSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(v.string(), v.metadata({ examples: ['embedding'] })),
      embedding: v.pipe(v.array(v.number()), v.metadata({ examples: [[0.1, 0.2, 0.3]] })),
      index: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    }),
  ),
  v.metadata({
    examples: [
      { object: 'embedding', embedding: [0.1, 0.2, 0.3], index: 0 },
      { object: 'embedding', embedding: [0.4, 0.5, 0.6], index: 1 },
    ],
  }),
)

export type EmbeddingResponseDataSchema = v.InferOutput<typeof EmbeddingResponseDataSchema>

export const EmbeddingResponseSchema = v.intersect([
  ResponseBaseSchema,
  v.pipe(
    v.looseObject({ data: v.array(EmbeddingResponseDataSchema) }),
    v.check((input) => ['id', 'object', 'model', 'usage'].every((key) => key in input)),
  ),
])

export type EmbeddingResponseSchema = v.InferOutput<typeof EmbeddingResponseSchema>

export const CompletionResponseStreamChoiceSchema = v.object({
  index: v.pipe(v.number(), v.integer()),
  delta: DeltaMessageSchema,
  finish_reason: v.nullable(v.picklist(['stop', 'length', 'error', 'tool_calls'])),
  logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
  prompt_logprobs: v.optional(v.union([ChatCompletionResponseChoiceLogprobsSchema, v.null()])),
})

export type CompletionResponseStreamChoiceSchema = v.InferOutput<
  typeof CompletionResponseStreamChoiceSchema
>

export const CompletionChunkSchema = v.object({
  id: v.string(),
  object: v.optional(v.string()),
  created: v.optional(v.pipe(v.number(), v.integer())),
  model: v.string(),
  usage: v.optional(UsageInfoSchema),
  choices: v.array(CompletionResponseStreamChoiceSchema),
})

export type CompletionChunkSchema = v.InferOutput<typeof CompletionChunkSchema>

export const CompletionEventSchema = v.object({ data: CompletionChunkSchema })

export type CompletionEventSchema = v.InferOutput<typeof CompletionEventSchema>

export const SpeechStreamEventTypesSchema = v.picklist(['speech.audio.delta', 'speech.audio.done'])

export type SpeechStreamEventTypesSchema = v.InferOutput<typeof SpeechStreamEventTypesSchema>

export const SummaryChunkSchema = v.pipe(
  v.object({ content: v.string() }),
  v.description('Regular content.'),
)

export type SummaryChunkSchema = v.InferOutput<typeof SummaryChunkSchema>

export const SummaryErrorSchema = v.pipe(
  v.object({ error: v.string() }),
  v.description('If an error is encountered while streaming responses this is returned.'),
)

export type SummaryErrorSchema = v.InferOutput<typeof SummaryErrorSchema>

export const SummaryStatus1Schema = v.picklist(['handwritten', 'generated', 'generated_confirmed'])

export type SummaryStatus1Schema = v.InferOutput<typeof SummaryStatus1Schema>

export const SummaryMetadataSchema = v.pipe(
  v.object({ status: SummaryStatus1Schema, translated: v.boolean() }),
  v.description('Summary content. Expected to be the first value returned.'),
)

export type SummaryMetadataSchema = v.InferOutput<typeof SummaryMetadataSchema>

export const DeleteModelResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The ID of the deleted model.'),
    v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
  ),
  object: v.pipe(
    v.optional(v.string(), 'model'),
    v.description('The object type that was deleted.'),
  ),
  deleted: v.pipe(
    v.optional(v.boolean(), true),
    v.description('The deletion status.'),
    v.metadata({ examples: [true] }),
  ),
})

export type DeleteModelResponseSchema = v.InferOutput<typeof DeleteModelResponseSchema>

export const CreateRealtimeSessionResponseSchema = v.object({
  object: v.optional(v.literal('client.session'), 'client.session'),
  purpose: ClientSessionPurposeSchema,
  expires_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  client_secret: ClientSecretSchema,
})

export type CreateRealtimeSessionResponseSchema = v.InferOutput<
  typeof CreateRealtimeSessionResponseSchema
>

export const CreateRealtimeSessionRequestSchema = v.pipe(
  v.object({
    purpose: v.optional(v.literal('realtime'), 'realtime'),
    model: v.pipe(v.string(), v.minCodePoints(1)),
    ttl_seconds: v.optional(v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()])),
    metadata: v.optional(
      v.pipe(
        v.union([MetadataDictSchema, v.null()]),
        v.description(
          'Request metadata applied to the realtime session, as if sent in the `x-metadata` header.',
        ),
      ),
    ),
  }),
  v.description('Payload used to create realtime client sessions.'),
)

export type CreateRealtimeSessionRequestSchema = v.InferOutput<
  typeof CreateRealtimeSessionRequestSchema
>

export const CreateServiceAccountRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()])),
  role_ids: v.pipe(
    v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(16),
      ),
      [],
    ),
    v.description(
      'Workspace role UUIDs to assign. Omitted or empty lists default to member, which grants no role permissions. Workspace-wide sharing may still grant access.',
    ),
  ),
})

export type CreateServiceAccountRequestSchema = v.InferOutput<
  typeof CreateServiceAccountRequestSchema
>

export const AssignableServiceAccountRoleSchema = v.pipe(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    description: v.string(),
    is_custom_role: v.boolean(),
  }),
  v.description('A workspace role that may be assigned to a service account.'),
)

export type AssignableServiceAccountRoleSchema = v.InferOutput<
  typeof AssignableServiceAccountRoleSchema
>

export const ListAssignableServiceAccountRolesResponseSchema = v.object({
  items: v.array(AssignableServiceAccountRoleSchema),
})

export type ListAssignableServiceAccountRolesResponseSchema = v.InferOutput<
  typeof ListAssignableServiceAccountRolesResponseSchema
>

export const ServiceAccountSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  customer_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  description: v.union([v.string(), v.null()]),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deleted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
})

export type ServiceAccountSchema = v.InferOutput<typeof ServiceAccountSchema>

export const ListServiceAccountsResponseSchema = v.object({ items: v.array(ServiceAccountSchema) })

export type ListServiceAccountsResponseSchema = v.InferOutput<
  typeof ListServiceAccountsResponseSchema
>

export const ServiceAccountRoleSchema = v.pipe(
  v.object({
    role_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('A single workspace-role binding held by a service account.'),
)

export type ServiceAccountRoleSchema = v.InferOutput<typeof ServiceAccountRoleSchema>

export const ListServiceAccountRolesResponseSchema = v.object({
  items: v.array(ServiceAccountRoleSchema),
})

export type ListServiceAccountRolesResponseSchema = v.InferOutput<
  typeof ListServiceAccountRolesResponseSchema
>

export const SetServiceAccountRolesRequestSchema = v.pipe(
  v.object({
    role_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(16),
      ),
      v.description(
        'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
      ),
      v.metadata({ examples: [['7e69e493-caf6-4671-af60-84951754d9fc']] }),
    ),
  }),
  v.description('Request body for replacing the workspace roles assigned to a service account.'),
)

export type SetServiceAccountRolesRequestSchema = v.InferOutput<
  typeof SetServiceAccountRolesRequestSchema
>

export const UpdateServiceAccountRequestSchema = v.partial(
  v.object({ description: v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()]) }),
)

export type UpdateServiceAccountRequestSchema = v.InferOutput<
  typeof UpdateServiceAccountRequestSchema
>

export const CreateAgentRequestSchema = v.strictObject({
  instructions: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Instruction prompt the model will follow during the conversation.'),
    ),
  ),
  tools: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
          v.intersect([
            WebSearchPremiumToolSchema,
            v.object({ type: v.literal('web_search_premium') }),
          ]),
          v.intersect([
            CodeInterpreterToolSchema,
            v.object({ type: v.literal('code_interpreter') }),
          ]),
          v.intersect([
            ImageGenerationToolSchema,
            v.object({ type: v.literal('image_generation') }),
          ]),
          v.intersect([
            DocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
        ]),
      ),
      v.description('List of tools which are available to the model during the conversation.'),
    ),
  ),
  completion_args: v.optional(
    v.pipe(
      CompletionArgsSchema,
      v.description(
        'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
      ),
    ),
  ),
  guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
  model: v.string(),
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  handoffs: v.optional(v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()])),
  metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
  version_message: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
})

export type CreateAgentRequestSchema = v.InferOutput<typeof CreateAgentRequestSchema>

export const UpdateAgentRequestSchema = v.partial(
  v.strictObject({
    instructions: v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Instruction prompt the model will follow during the conversation.'),
    ),
    tools: v.pipe(
      v.array(
        v.union([
          v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
          v.intersect([
            WebSearchPremiumToolSchema,
            v.object({ type: v.literal('web_search_premium') }),
          ]),
          v.intersect([
            CodeInterpreterToolSchema,
            v.object({ type: v.literal('code_interpreter') }),
          ]),
          v.intersect([
            ImageGenerationToolSchema,
            v.object({ type: v.literal('image_generation') }),
          ]),
          v.intersect([
            DocumentLibraryToolSchema,
            v.object({ type: v.literal('document_library') }),
          ]),
          v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
        ]),
      ),
      v.description('List of tools which are available to the model during the conversation.'),
    ),
    completion_args: v.pipe(
      CompletionArgsSchema,
      v.description(
        'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
      ),
    ),
    guardrails: v.union([v.array(GuardrailConfigSchema), v.null()]),
    model: v.union([v.string(), v.null()]),
    name: v.union([v.string(), v.null()]),
    description: v.union([v.string(), v.null()]),
    handoffs: v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()]),
    deployment_chat: v.union([v.boolean(), v.null()]),
    metadata: v.union([MetadataDictSchema, v.null()]),
    version_message: v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
  }),
)

export type UpdateAgentRequestSchema = v.InferOutput<typeof UpdateAgentRequestSchema>

export const CreateFileResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the file.'),
    v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
  ),
  object: v.pipe(
    v.string(),
    v.description('The object type, which is always "file".'),
    v.metadata({ examples: ['file'] }),
  ),
  bytes: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The size of the file, in bytes.'),
    v.metadata({ examples: [13000] }),
  ),
  created_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The UNIX timestamp (in seconds) of the event.'),
    v.metadata({ examples: [1716963433] }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('The name of the uploaded file.'),
    v.metadata({ examples: ['files_upload.jsonl'] }),
  ),
  purpose: v.pipe(
    FilePurposeSchema,
    v.description(
      'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
    ),
    v.metadata({ examples: ['fine-tune', 'ocr', 'batch', 'audio'] }),
  ),
  sample_type: SampleTypeSchema,
  num_lines: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  mimetype: v.optional(v.union([v.string(), v.null()])),
  source: SourceSchema,
  signature: v.optional(v.union([v.string(), v.null()])),
  expires_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  visibility: v.optional(v.union([FileVisibilitySchema, v.null()])),
})

export type CreateFileResponseSchema = v.InferOutput<typeof CreateFileResponseSchema>

export const ListFilesResponseSchema = v.object({
  data: v.array(FileSchemaSchema),
  object: v.string(),
  total: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type ListFilesResponseSchema = v.InferOutput<typeof ListFilesResponseSchema>

export const GetFileResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the file.'),
    v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
  ),
  object: v.pipe(
    v.string(),
    v.description('The object type, which is always "file".'),
    v.metadata({ examples: ['file'] }),
  ),
  bytes: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The size of the file, in bytes.'),
    v.metadata({ examples: [13000] }),
  ),
  created_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The UNIX timestamp (in seconds) of the event.'),
    v.metadata({ examples: [1716963433] }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('The name of the uploaded file.'),
    v.metadata({ examples: ['files_upload.jsonl'] }),
  ),
  purpose: v.pipe(
    FilePurposeSchema,
    v.description(
      'The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`).',
    ),
    v.metadata({ examples: ['fine-tune', 'ocr', 'batch', 'audio'] }),
  ),
  sample_type: SampleTypeSchema,
  num_lines: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  mimetype: v.optional(v.union([v.string(), v.null()])),
  source: SourceSchema,
  signature: v.optional(v.union([v.string(), v.null()])),
  expires_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  visibility: v.optional(v.union([FileVisibilitySchema, v.null()])),
  deleted: v.boolean(),
})

export type GetFileResponseSchema = v.InferOutput<typeof GetFileResponseSchema>

export const DeleteFileResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the deleted file.'),
    v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f09'] }),
  ),
  object: v.pipe(
    v.string(),
    v.description('The object type that was deleted'),
    v.metadata({ examples: ['file'] }),
  ),
  deleted: v.pipe(
    v.boolean(),
    v.description('The deletion status.'),
    v.metadata({ examples: [true] }),
  ),
})

export type DeleteFileResponseSchema = v.InferOutput<typeof DeleteFileResponseSchema>

export const GetSignedUrlResponseSchema = v.object({ url: v.string() })

export type GetSignedUrlResponseSchema = v.InferOutput<typeof GetSignedUrlResponseSchema>

export const FineTunedModelCapabilitiesSchema = v.object({
  completion_chat: v.optional(v.boolean(), true),
  completion_fim: v.optional(v.boolean(), false),
  function_calling: v.optional(v.boolean(), false),
  fine_tuning: v.optional(v.boolean(), false),
  classification: v.optional(v.boolean(), false),
})

export type FineTunedModelCapabilitiesSchema = v.InferOutput<
  typeof FineTunedModelCapabilitiesSchema
>

export const ClassifierTargetResultSchema = v.object({
  name: v.string(),
  labels: v.array(v.string()),
  weight: v.number(),
  loss_function: FTClassifierLossFunctionSchema,
})

export type ClassifierTargetResultSchema = v.InferOutput<typeof ClassifierTargetResultSchema>

export const ClassifierFineTunedModelSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('model'), 'model'),
  created: v.pipe(v.number(), v.integer()),
  owned_by: v.string(),
  workspace_id: v.string(),
  root: v.string(),
  root_version: v.string(),
  archived: v.boolean(),
  name: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  capabilities: FineTunedModelCapabilitiesSchema,
  max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
  aliases: v.optional(v.array(v.string()), []),
  job: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  classifier_targets: v.array(ClassifierTargetResultSchema),
  model_type: v.optional(v.literal('classifier'), 'classifier'),
})

export type ClassifierFineTunedModelSchema = v.InferOutput<typeof ClassifierFineTunedModelSchema>

export const CompletionFineTunedModelSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('model'), 'model'),
  created: v.pipe(v.number(), v.integer()),
  owned_by: v.string(),
  workspace_id: v.string(),
  root: v.string(),
  root_version: v.string(),
  archived: v.boolean(),
  name: v.optional(v.union([v.string(), v.null()])),
  description: v.optional(v.union([v.string(), v.null()])),
  capabilities: FineTunedModelCapabilitiesSchema,
  max_context_length: v.optional(v.pipe(v.number(), v.integer()), 32768),
  aliases: v.optional(v.array(v.string()), []),
  job: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  model_type: v.optional(v.literal('completion'), 'completion'),
})

export type CompletionFineTunedModelSchema = v.InferOutput<typeof CompletionFineTunedModelSchema>

export const UpdateModelRequestSchema = v.partial(
  v.object({ name: v.union([v.string(), v.null()]), description: v.union([v.string(), v.null()]) }),
)

export type UpdateModelRequestSchema = v.InferOutput<typeof UpdateModelRequestSchema>

export const ArchiveModelResponseSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('model'), 'model'),
  archived: v.optional(v.boolean(), true),
})

export type ArchiveModelResponseSchema = v.InferOutput<typeof ArchiveModelResponseSchema>

export const UnarchiveModelResponseSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('model'), 'model'),
  archived: v.optional(v.boolean(), false),
})

export type UnarchiveModelResponseSchema = v.InferOutput<typeof UnarchiveModelResponseSchema>

export const BatchJobSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('batch'), 'batch'),
  input_files: v.array(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  metadata: v.optional(v.union([v.any(), v.null()])),
  endpoint: v.string(),
  model: v.optional(v.union([v.string(), v.null()])),
  agent_id: v.optional(v.union([v.string(), v.null()])),
  output_file: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  error_file: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.null(),
    ]),
  ),
  errors: v.array(BatchErrorSchema),
  outputs: v.optional(v.union([v.array(v.any()), v.null()])),
  status: BatchJobStatusSchema,
  created_at: v.pipe(v.number(), v.integer()),
  total_requests: v.pipe(v.number(), v.integer()),
  completed_requests: v.pipe(v.number(), v.integer()),
  succeeded_requests: v.pipe(v.number(), v.integer()),
  failed_requests: v.pipe(v.number(), v.integer()),
  started_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  completed_at: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
})

export type BatchJobSchema = v.InferOutput<typeof BatchJobSchema>

export const ListBatchJobsResponseSchema = v.object({
  data: v.optional(v.array(BatchJobSchema), []),
  object: v.optional(v.literal('list'), 'list'),
  total: v.pipe(v.number(), v.integer()),
})

export type ListBatchJobsResponseSchema = v.InferOutput<typeof ListBatchJobsResponseSchema>

export const CreateBatchJobRequestSchema = v.object({
  input_files: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.null(),
      ]),
      v.description(
        'A list of `.jsonl` files for batch inference.\nEach line must be a JSON object with a `body` field containing the request payload:\n```json\n{"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}}\n{"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}}\n```',
      ),
    ),
  ),
  requests: v.optional(
    v.union([v.pipe(v.array(BatchRequestSchema), v.maxLength(10000)), v.null()]),
  ),
  endpoint: v.pipe(
    ApiEndpointSchema,
    v.description('The endpoint to be used for batch inference.'),
    v.metadata({ examples: ['/v1/chat/completions', '/v1/embeddings', '/v1/fim/completions'] }),
  ),
  model: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The model to be used for batch inference.'),
      v.metadata({ examples: ['mistral-small-latest', 'mistral-medium-latest'] }),
    ),
  ),
  agent_id: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.union([
        v.record(v.string(), v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
        v.null(),
      ]),
      v.description('The metadata of your choice to be associated with the batch inference job.'),
    ),
  ),
  timeout_hours: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(168)), 24),
    v.description('The timeout in hours for the batch inference job.'),
  ),
})

export type CreateBatchJobRequestSchema = v.InferOutput<typeof CreateBatchJobRequestSchema>

export const DeleteBatchJobResponseSchema = v.object({
  id: v.string(),
  object: v.optional(v.literal('batch'), 'batch'),
  deleted: v.optional(v.boolean(), true),
})

export type DeleteBatchJobResponseSchema = v.InferOutput<typeof DeleteBatchJobResponseSchema>

export const DocumentSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  library_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  hash: v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
  mime_type: v.union([v.string(), v.null()]),
  extension: v.union([v.string(), v.null()]),
  size: v.union([v.pipe(v.number(), v.integer()), v.null()]),
  name: v.string(),
  summary: v.optional(v.union([v.string(), v.null()])),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_processed_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  number_of_pages: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
  process_status: v.pipe(ProcessStatusSchema, v.description('Processing status of the document. ')),
  uploaded_by_id: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.null(),
  ]),
  uploaded_by_type: v.string(),
  tokens_processing_main_content: v.optional(
    v.pipe(v.union([v.pipe(v.number(), v.integer()), v.null()]), v.metadata({ deprecated: true })),
  ),
  tokens_processing_summary: v.optional(
    v.pipe(v.union([v.pipe(v.number(), v.integer()), v.null()]), v.metadata({ deprecated: true })),
  ),
  url: v.optional(v.union([v.string(), v.null()])),
  attributes: v.optional(v.union([v.any(), v.null()])),
  expires_at: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('If set, the document will be automatically deleted after this date.'),
    ),
  ),
  processing_status: v.pipe(v.string(), v.metadata({ deprecated: true, readOnly: true })),
  tokens_processing_total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
})

export type DocumentSchema = v.InferOutput<typeof DocumentSchema>

export const UpdateDocumentRequestSchema = v.partial(
  v.object({
    name: v.string(),
    attributes: v.union([
      v.record(
        v.string(),
        v.union([
          v.boolean(),
          v.string(),
          v.pipe(v.number(), v.integer()),
          v.number(),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.array(v.string()),
          v.array(v.pipe(v.number(), v.integer())),
          v.array(v.number()),
          v.array(v.boolean()),
        ]),
      ),
      v.null(),
    ]),
    expires_at: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('If set, the document will be automatically deleted after this date.'),
    ),
  }),
)

export type UpdateDocumentRequestSchema = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const CreateLibraryRequestSchema = v.object({
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  chunk_size: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(256), v.maxValue(32768)), v.null()]),
      v.description(
        'The size of the chunks (in characters) to split document text into. Must be between 256 and 32768.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  owner_type: v.optional(
    v.pipe(
      v.union([v.picklist(['User', 'Workspace']), v.null()]),
      v.description(
        "Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries.",
      ),
    ),
  ),
})

export type CreateLibraryRequestSchema = v.InferOutput<typeof CreateLibraryRequestSchema>

export const UpdateLibraryRequestSchema = v.partial(
  v.object({ name: v.string(), description: v.union([v.string(), v.null()]) }),
)

export type UpdateLibraryRequestSchema = v.InferOutput<typeof UpdateLibraryRequestSchema>

export const LibrarySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  owner_id: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.null(),
  ]),
  owner_type: v.string(),
  total_size: v.pipe(v.number(), v.integer()),
  nb_documents: v.pipe(v.number(), v.integer()),
  chunk_size: v.pipe(
    v.union([v.pipe(v.number(), v.integer()), v.null()]),
    v.metadata({ deprecated: true }),
  ),
  emoji: v.optional(v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true }))),
  description: v.optional(v.union([v.string(), v.null()])),
  generated_description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
  ),
  explicit_user_members_count: v.optional(
    v.pipe(v.union([v.pipe(v.number(), v.integer()), v.null()]), v.metadata({ deprecated: true })),
  ),
  explicit_workspace_members_count: v.optional(
    v.pipe(v.union([v.pipe(v.number(), v.integer()), v.null()]), v.metadata({ deprecated: true })),
  ),
  org_sharing_role: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
  ),
  generated_name: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Generated Name'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type LibrarySchema = v.InferOutput<typeof LibrarySchema>

export const ListDocumentsResponseSchema = v.object({
  pagination: PaginationInfoSchema,
  data: v.array(DocumentSchema),
})

export type ListDocumentsResponseSchema = v.InferOutput<typeof ListDocumentsResponseSchema>

export const ListLibrariesResponseSchema = v.object({
  pagination: v.optional(
    v.pipe(
      v.union([PaginationInfoSchema, v.null()]),
      v.description(
        'Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  data: v.array(LibrarySchema),
  next_page_token: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter.',
      ),
    ),
  ),
})

export type ListLibrariesResponseSchema = v.InferOutput<typeof ListLibrariesResponseSchema>

export const SharingSchema = v.object({
  library_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.metadata({ deprecated: true }),
    ),
  ),
  org_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ deprecated: true }),
  ),
  role: v.string(),
  share_with_type: v.string(),
  share_with_uuid: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.null(),
  ]),
})

export type SharingSchema = v.InferOutput<typeof SharingSchema>

export const ListSharingResponseSchema = v.object({ data: v.array(SharingSchema) })

export type ListSharingResponseSchema = v.InferOutput<typeof ListSharingResponseSchema>

export const ProcessingStatusSchema = v.object({
  document_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  process_status: v.pipe(ProcessStatusSchema, v.description('Processing status of the document.')),
  processing_status: v.pipe(v.string(), v.metadata({ deprecated: true, readOnly: true })),
})

export type ProcessingStatusSchema = v.InferOutput<typeof ProcessingStatusSchema>

export const SharingRequestSchema = v.object({
  org_id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.metadata({ deprecated: true }),
    ),
  ),
  level: ShareEnumSchema,
  share_with_uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of the user or workspace to share with'),
  ),
  share_with_type: EntityTypeSchema,
})

export type SharingRequestSchema = v.InferOutput<typeof SharingRequestSchema>

export const AggregationRequestSchema = v.object({
  metric: MetricDefinitionSchema,
  dimensions: v.optional(v.array(v.string()), []),
  time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
  search_expression: v.optional(v.union([v.string(), v.null()])),
  order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
  limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
})

export type AggregationRequestSchema = v.InferOutput<typeof AggregationRequestSchema>

export const ExportDatasetResponseSchema = v.object({ file_url: v.string() })

export type ExportDatasetResponseSchema = v.InferOutput<typeof ExportDatasetResponseSchema>

export const PaginatedResultDatasetImportTaskSchema = v.object({
  results: v.optional(v.array(DatasetImportTaskSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultDatasetImportTaskSchema = v.InferOutput<
  typeof PaginatedResultDatasetImportTaskSchema
>

export const ListDatasetImportTasksResponseSchema = v.object({
  tasks: PaginatedResultDatasetImportTaskSchema,
})

export type ListDatasetImportTasksResponseSchema = v.InferOutput<
  typeof ListDatasetImportTasksResponseSchema
>

export const PaginatedResultDatasetPreviewSchema = v.object({
  results: v.optional(v.array(DatasetPreviewSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultDatasetPreviewSchema = v.InferOutput<
  typeof PaginatedResultDatasetPreviewSchema
>

export const ListDatasetsResponseSchema = v.object({
  datasets: PaginatedResultDatasetPreviewSchema,
})

export type ListDatasetsResponseSchema = v.InferOutput<typeof ListDatasetsResponseSchema>

export const CreateDatasetRecordsResponseSchema = v.object({
  records: v.pipe(
    v.array(DatasetRecordSchema),
    v.description('The created records, in the request order.'),
  ),
})

export type CreateDatasetRecordsResponseSchema = v.InferOutput<
  typeof CreateDatasetRecordsResponseSchema
>

export const PaginatedResultDatasetRecordSchema = v.object({
  results: v.optional(v.array(DatasetRecordSchema)),
  count: v.pipe(v.number(), v.integer()),
  next: v.optional(v.union([v.string(), v.null()])),
  previous: v.optional(v.union([v.string(), v.null()])),
})

export type PaginatedResultDatasetRecordSchema = v.InferOutput<
  typeof PaginatedResultDatasetRecordSchema
>

export const ListDatasetRecordsResponseSchema = v.object({
  records: PaginatedResultDatasetRecordSchema,
})

export type ListDatasetRecordsResponseSchema = v.InferOutput<
  typeof ListDatasetRecordsResponseSchema
>

export const DeleteDatasetRecordsRequestSchema = v.object({
  dataset_record_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(500),
  ),
})

export type DeleteDatasetRecordsRequestSchema = v.InferOutput<
  typeof DeleteDatasetRecordsRequestSchema
>

export const LogsRequestSchema = v.object({
  search_expression: v.optional(v.union([v.string(), v.null()])),
  order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
})

export type LogsRequestSchema = v.InferOutput<typeof LogsRequestSchema>

export const PipelineResultsRequestSchema = v.object({
  pipeline_config_slugs: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
  search_expression: v.optional(v.union([v.string(), v.null()])),
})

export type PipelineResultsRequestSchema = v.InferOutput<typeof PipelineResultsRequestSchema>

export const SpanEvaluationsRequestSchema = v.partial(
  v.object({ search_expression: v.union([v.string(), v.null()]) }),
)

export type SpanEvaluationsRequestSchema = v.InferOutput<typeof SpanEvaluationsRequestSchema>

export const SpansRequestSchema = v.partial(
  v.object({ search_expression: v.union([v.string(), v.null()]) }),
)

export type SpansRequestSchema = v.InferOutput<typeof SpansRequestSchema>

export const TracesRequestSchema = v.partial(
  v.object({
    search_expression: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
      ),
    ),
  }),
)

export type TracesRequestSchema = v.InferOutput<typeof TracesRequestSchema>

export const UpdateDatasetRequestSchema = v.partial(
  v.object({
    name: v.union([v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)), v.null()]),
    description: v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()]),
    metadata: v.union([v.record(v.string(), JsonValueSchema), v.null()]),
  }),
)

export type UpdateDatasetRequestSchema = v.InferOutput<typeof UpdateDatasetRequestSchema>

export const ImportDatasetFromDatasetRequestSchema = v.object({
  dataset_record_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(10000),
  ),
})

export type ImportDatasetFromDatasetRequestSchema = v.InferOutput<
  typeof ImportDatasetFromDatasetRequestSchema
>

export const ImportDatasetFromFileRequestSchema = v.object({ file_id: v.string() })

export type ImportDatasetFromFileRequestSchema = v.InferOutput<
  typeof ImportDatasetFromFileRequestSchema
>

export const ImportDatasetFromSpansRequestSchema = v.object({
  span_references: v.pipe(
    v.pipe(v.array(TelemetrySpanReferenceSchema), v.minLength(1), v.maxLength(500)),
    v.description(
      'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
    ),
  ),
  mapping_contract: v.pipe(
    SpanDatasetMappingContractSchema,
    v.description(
      'Versioned rules for mapping span or resource attributes into top-level payload keys.',
    ),
  ),
})

export type ImportDatasetFromSpansRequestSchema = v.InferOutput<
  typeof ImportDatasetFromSpansRequestSchema
>

export const CreateDatasetRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
  description: v.pipe(v.string(), v.maxCodePoints(2000)),
  metadata: v.optional(v.record(v.string(), JsonValueSchema), {}),
})

export type CreateDatasetRequestSchema = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateDatasetRecordRequestSchema = v.object({
  payload: DatasetRecordPayloadSchema,
  properties: v.optional(v.any()),
  source: v.pipe(
    v.optional(v.picklist(['DIRECT_INPUT', 'TELEMETRY_SPAN']), 'DIRECT_INPUT'),
    v.description(
      'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
    ),
  ),
})

export type CreateDatasetRecordRequestSchema = v.InferOutput<
  typeof CreateDatasetRecordRequestSchema
>

export const CreateDatasetRecordsItemSchema = v.object({
  payload: DatasetRecordPayloadSchema,
  properties: v.optional(v.any()),
  source: v.pipe(
    v.optional(v.picklist(['DIRECT_INPUT', 'TELEMETRY_SPAN']), 'DIRECT_INPUT'),
    v.description(
      'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
    ),
  ),
  id: v.optional(
    v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Optional client-generated record ID, to retry safely: a record with this ID that already exists in the dataset is returned as is instead of being created again.',
      ),
    ),
  ),
})

export type CreateDatasetRecordsItemSchema = v.InferOutput<typeof CreateDatasetRecordsItemSchema>

export const CreateDatasetRecordsRequestSchema = v.object({
  records: v.pipe(
    v.pipe(v.array(CreateDatasetRecordsItemSchema), v.minLength(1), v.maxLength(100)),
    v.description('Records to add. They are created together: if one is invalid, none is created.'),
  ),
})

export type CreateDatasetRecordsRequestSchema = v.InferOutput<
  typeof CreateDatasetRecordsRequestSchema
>

export const UpdateDatasetRecordPayloadRequestSchema = v.object({
  payload: DatasetRecordPayloadSchema,
})

export type UpdateDatasetRecordPayloadRequestSchema = v.InferOutput<
  typeof UpdateDatasetRecordPayloadRequestSchema
>

export const UpdateDatasetRecordPropertiesRequestSchema = v.object({ properties: v.any() })

export type UpdateDatasetRecordPropertiesRequestSchema = v.InferOutput<
  typeof UpdateDatasetRecordPropertiesRequestSchema
>

export const ScorerVersionSchema = v.object({
  version: v.pipe(v.number(), v.integer()),
  config: LlmJudgeConfigSchema,
  variables: v.array(v.string()),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_type: v.optional(PrincipalTypeSchema, 'user'),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ScorerVersionSchema = v.InferOutput<typeof ScorerVersionSchema>

export const ScorerSchema = v.object({
  slug: v.string(),
  name: v.string(),
  description: v.union([v.string(), v.null()]),
  kind: ScorerKindSchema,
  latest_version: ScorerVersionSchema,
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ScorerSchema = v.InferOutput<typeof ScorerSchema>

export const CreateConnectorRequestSchema = v.object({
  headers: v.optional(
    v.pipe(
      v.union([v.any(), v.null()]),
      v.description('Optional scoped credentials to be sent with connector requests.'),
    ),
  ),
  global_headers: v.pipe(
    v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
    v.description(
      'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
    ),
  ),
  oauth2_server_metadata: v.optional(
    v.pipe(
      v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
      v.description(
        'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
      ),
    ),
  ),
  oauth2_server_metadata_url: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
      v.description(
        'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
      ),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional human-readable title for the connector.'),
    ),
  ),
  description: v.pipe(v.string(), v.description('The description of the connector.')),
  icon_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The optional url of the icon you want to associate to the connector.'),
    ),
  ),
  server: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
    v.description('The URL of the connector server.'),
  ),
  visibility: v.pipe(
    v.optional(PublicResourceVisibilitySchema, 'private'),
    v.description(
      "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
    ),
  ),
  auth_methods: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([OAuth2AuthMethodSchema, v.object({ method_type: v.literal('oauth2') })]),
            v.intersect([BearerAuthMethodSchema, v.object({ method_type: v.literal('bearer') })]),
            v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
          ]),
        ),
        v.null(),
      ]),
      v.description('Authentication methods supported by the connector.'),
    ),
  ),
  system_prompt: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Optional system prompt for the connector.'),
    ),
  ),
  protocol: v.pipe(
    v.optional(v.literal('mcp'), 'mcp'),
    v.description("Protocol of the connector. Use 'mcp' for MCP connectors."),
  ),
})

export type CreateConnectorRequestSchema = v.InferOutput<typeof CreateConnectorRequestSchema>

export const CreateHTTPConnectorRequestSchema = v.object({
  headers: v.optional(
    v.pipe(
      v.union([v.any(), v.null()]),
      v.description('Optional scoped credentials to be sent with connector requests.'),
    ),
  ),
  global_headers: v.pipe(
    v.optional(v.record(v.string(), GlobalHeaderValueSchema), {}),
    v.description(
      'Optional connector-wide headers, keyed by header name, set at creation and applied to every credential. Secret values are encrypted at rest and never returned in clear.',
    ),
  ),
  oauth2_server_metadata: v.optional(
    v.pipe(
      v.union([ExtendedOAuthServerMetadataSchema, v.null()]),
      v.description(
        'Optional OAuth2 authorization server metadata (authorization_endpoint, token_endpoint, etc.). When provided, skips .well-known discovery and uses these endpoints directly.',
      ),
    ),
  ),
  oauth2_server_metadata_url: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
      v.description(
        'Optional URL to fetch OAuth2 authorization server metadata from (RFC 8414). When provided, the metadata is fetched from this URL and used instead of .well-known discovery. Mutually exclusive with oauth2_server_metadata.',
      ),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name of the connector. Should be 64 char length maximum, alphanumeric, only underscores/dashes.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional human-readable title for the connector.'),
    ),
  ),
  description: v.pipe(v.string(), v.description('The description of the connector.')),
  icon_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The optional url of the icon you want to associate to the connector.'),
    ),
  ),
  server: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
    v.description('The URL of the connector server.'),
  ),
  visibility: v.pipe(
    v.optional(PublicResourceVisibilitySchema, 'private'),
    v.description(
      "Visibility of the connector. Use 'shared_workspace' for workspace scoped connectors, or 'private' for private connectors.",
    ),
  ),
  auth_methods: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.intersect([OAuth2AuthMethodSchema, v.object({ method_type: v.literal('oauth2') })]),
            v.intersect([BearerAuthMethodSchema, v.object({ method_type: v.literal('bearer') })]),
            v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
          ]),
        ),
        v.null(),
      ]),
      v.description('Authentication methods supported by the connector.'),
    ),
  ),
  system_prompt: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('Optional system prompt for the connector.'),
    ),
  ),
  protocol: v.literal('http'),
})

export type CreateHTTPConnectorRequestSchema = v.InferOutput<
  typeof CreateHTTPConnectorRequestSchema
>

export const UpdateHTTPConnectorRequestSchema = v.strictObject({
  title: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
      v.description('Optional human-readable title for the connector.'),
    ),
  ),
  name: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The name of the connector.')),
  ),
  description: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.description('The description of the connector.')),
  ),
  icon_url: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description('The optional url of the icon you want to associate to the connector.'),
    ),
  ),
  server: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)), v.null()]),
      v.description(
        'New connector server URL. Only private connectors can change it; for shared connectors, it must equal the current server URL.',
      ),
    ),
  ),
  auth_methods: v.optional(
    v.pipe(
      v.union([
        v.array(
          v.union([
            v.union([
              v.intersect([OAuth2AuthMethodSchema, v.object({ method_type: v.literal('oauth2') })]),
              v.intersect([BearerAuthMethodSchema, v.object({ method_type: v.literal('bearer') })]),
              v.intersect([NoneAuthMethodSchema, v.object({ method_type: v.literal('none') })]),
            ]),
            AuthenticationMethodCreateOrUpdateRequestSchema,
          ]),
        ),
        v.null(),
      ]),
      v.description('Authentication methods supported by the connector.'),
    ),
  ),
  protocol: v.literal('http'),
})

export type UpdateHTTPConnectorRequestSchema = v.InferOutput<
  typeof UpdateHTTPConnectorRequestSchema
>

export const ConnectorToolResultMetadataSchema = v.pipe(
  v.looseObject({
    isError: v.optional(v.boolean(), false),
    structuredContent: v.optional(v.union([v.any(), v.null()])),
    _meta: v.optional(v.union([v.any(), v.null()])),
  }),
  v.description('MCP-specific result metadata (isError, structuredContent, _meta).'),
)

export type ConnectorToolResultMetadataSchema = v.InferOutput<
  typeof ConnectorToolResultMetadataSchema
>

export const ConnectorToolCallMetadataSchema = v.pipe(
  v.partial(v.looseObject({ mcp_meta: v.union([ConnectorToolResultMetadataSchema, v.null()]) })),
  v.description(
    "Metadata wrapper for MCP tool call responses.\n\nNests MCP-specific fields under `mcp_meta` to avoid collisions with other\nmetadata keys (e.g. `tool_call_result`) in Harmattan's streaming deltas.",
  ),
)

export type ConnectorToolCallMetadataSchema = v.InferOutput<typeof ConnectorToolCallMetadataSchema>

export const ConnectorCallToolRequestSchema = v.pipe(
  v.partial(v.object({ arguments: v.any() })),
  v.description('Request body for calling an MCP tool.'),
)

export type ConnectorCallToolRequestSchema = v.InferOutput<typeof ConnectorCallToolRequestSchema>

export const ConnectorToolCallResponseSchema = v.pipe(
  v.looseObject({
    content: v.array(
      v.union([
        v.intersect([TextContentSchema, v.object({ type: v.literal('text') })]),
        v.intersect([ImageContentSchema, v.object({ type: v.literal('image') })]),
        v.intersect([AudioContentSchema, v.object({ type: v.literal('audio') })]),
        v.intersect([ResourceLinkSchema, v.object({ type: v.literal('resource_link') })]),
        v.intersect([EmbeddedResourceSchema, v.object({ type: v.literal('resource') })]),
      ]),
    ),
    metadata: v.optional(v.union([ConnectorToolCallMetadataSchema, v.null()])),
  }),
  v.description(
    'Response from calling an MCP tool.\n\nWe override mcp_types.CallToolResult because:\n- Models only support `content`, not `structuredContent` at top level\n- Downstream consumers (le-chat, etc.) need structuredContent/isError/_meta via metadata\n\nSYNC: Keep in sync with Harmattan (orchestrator) for harmonized tool result processing.',
  ),
)

export type ConnectorToolCallResponseSchema = v.InferOutput<typeof ConnectorToolCallResponseSchema>

export const CreateTriggerActionSchema = v.object({
  primitive_id: v.pipe(
    v.string(),
    v.description('ID of the target primitive (workflow, agent, or app)'),
  ),
  type: v.pipe(TriggerActionTypeSchema, v.description('Action to execute')),
})

export type CreateTriggerActionSchema = v.InferOutput<typeof CreateTriggerActionSchema>

export const TriggerActionSchema = v.object({
  primitive_id: v.string(),
  type: TriggerActionTypeSchema,
})

export type TriggerActionSchema = v.InferOutput<typeof TriggerActionSchema>

export const CreateTriggerSchema = v.object({
  event_source_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the event source that fires this trigger'),
  ),
  handler: v.pipe(TriggerHandlerSchema, v.description('workflows, agents, or spaces')),
  action: v.pipe(
    CreateTriggerActionSchema,
    v.description('Action to execute when the trigger fires'),
  ),
  filters: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        "jmespath expression to filter events, e.g. event_type == 'push' && repository.name == 'dashboard'",
      ),
    ),
  ),
  owner_type: TriggersOwnerTypeSchema,
  title: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description('Human-readable title of the trigger'),
  ),
})

export type CreateTriggerSchema = v.InferOutput<typeof CreateTriggerSchema>

export const CreateWebhookSchema = v.object({
  provider: WebhookProviderSchema,
  owner_type: v.optional(TriggersOwnerTypeSchema, 'workspace'),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description('Human-readable name for this webhook'),
  ),
  description: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description('What this webhook is used for'),
    ),
  ),
  secret: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(1024)), v.null()]),
      v.description('Signing secret provided by the third-party provider'),
    ),
  ),
  encryption_key: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.minCodePoints(15), v.maxCodePoints(16384)), v.null()]),
      v.description('Encryption key used to decrypt webhook payloads'),
    ),
  ),
  url_verification_token: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)), v.null()]),
      v.description(
        'Token the provider echoes back when verifying the URL. Required for WhatsApp (paste the same value in the Verify token field of the Meta App Dashboard), forbidden for other providers',
      ),
    ),
  ),
  expires_at: v.optional(
    v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
  ),
  signature_hash_algorithm: v.optional(v.union([WebhookSignatureHashAlgorithmSchema, v.null()])),
  signature_header_name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()])),
  validity_period_second: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(604800)), v.null()]),
      v.description(
        'Maximum allowed drift in seconds between the signed timestamp and reception time, eg 300',
      ),
    ),
  ),
  signature_extractor_regex: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description('Regex to extract signature, eg sha256=(.*)'),
    ),
  ),
  timestamp_extractor_regex: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description(
        'Regex to extract the timestamp from the rendered timestamp_pattern (the signature header by default), used as {timestamp}, eg t=([^,]+). Defaults to the whole value when timestamp_pattern is set',
      ),
    ),
  ),
  timestamp_pattern: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description(
        'Pattern for the timestamp used as {timestamp}, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {headers.X-Slack-Request-Timestamp} or {body.webhookTimestamp}. Defaults to the signature header when timestamp_extractor_regex is set',
      ),
    ),
  ),
  signature_payload_pattern: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description('Pattern for signature payload, eg {body} or {timestamp}.{body}'),
    ),
  ),
  signature_encoding: v.optional(v.union([WebhookSignatureEncodingSchema, v.null()])),
  success_status_code: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(299)), v.null()]),
      v.description('HTTP status code returned for accepted deliveries, eg 200'),
    ),
  ),
  event_type_pattern: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description(
        'Pattern for the event type, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.type} or {headers.X-GitHub-Event}',
      ),
    ),
  ),
  event_id_pattern: v.optional(
    v.pipe(
      v.union([v.pipe(v.string(), v.maxCodePoints(1024)), v.null()]),
      v.description(
        'Pattern for a unique event identifier used to deduplicate deliveries, with {body.&lt;path&gt;} and {headers.&lt;Header-Name&gt;} placeholders, eg {body.id} or {body.event_id}.{headers.X-Delivery-Id}. Defaults to a hash of the request body',
      ),
    ),
  ),
})

export type CreateWebhookSchema = v.InferOutput<typeof CreateWebhookSchema>

export const TriggerEventSchema = v.object({
  event_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  trigger_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: TriggerStatusValueSchema,
  received_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  submitted_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  triggered_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  detail: v.union([v.string(), v.null()]),
  url: v.union([v.string(), v.null()]),
})

export type TriggerEventSchema = v.InferOutput<typeof TriggerEventSchema>

export const TriggerEventListSchema = v.object({ data: v.array(TriggerEventSchema) })

export type TriggerEventListSchema = v.InferOutput<typeof TriggerEventListSchema>

export const WebhookSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  owner_type: TriggersOwnerTypeSchema,
  provider: WebhookProviderSchema,
  name: v.string(),
  description: v.optional(v.union([v.string(), v.null()])),
  url: v.string(),
  http_method: v.string(),
  url_verified: v.union([v.boolean(), v.null()]),
  url_verification_token: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Token the provider echoes back when verifying the URL (WhatsApp: the Verify token)',
      ),
    ),
  ),
  signature_hash_algorithm: v.union([WebhookSignatureHashAlgorithmSchema, v.null()]),
  signature_header_name: v.union([v.string(), v.null()]),
  validity_period_second: v.union([v.pipe(v.number(), v.integer()), v.null()]),
  signature_extractor_regex: v.union([v.string(), v.null()]),
  timestamp_extractor_regex: v.union([v.string(), v.null()]),
  signature_payload_pattern: v.union([v.string(), v.null()]),
  signature_encoding: v.union([WebhookSignatureEncodingSchema, v.null()]),
  success_status_code: v.union([v.pipe(v.number(), v.integer()), v.null()]),
  event_type_path: v.optional(
    v.pipe(v.union([v.string(), v.null()]), v.metadata({ deprecated: true })),
  ),
  event_type_pattern: v.optional(v.union([v.string(), v.null()])),
  event_id_pattern: v.optional(v.union([v.string(), v.null()])),
  timestamp_pattern: v.optional(v.union([v.string(), v.null()])),
  expires_at: v.union([
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.null(),
  ]),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const TriggerSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creator_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  customer_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  owner_type: TriggersOwnerTypeSchema,
  event_source: WebhookSchema,
  handler: TriggerHandlerSchema,
  action: TriggerActionSchema,
  filters: v.union([v.string(), v.null()]),
  title: v.string(),
})

export type TriggerSchema = v.InferOutput<typeof TriggerSchema>

export const WebhookSigningSecretSchema = v.pipe(
  v.object({ signing_secret: v.string() }),
  v.description('Signing secret for a Notion webhook, returned to complete URL verification'),
)

export type WebhookSigningSecretSchema = v.InferOutput<typeof WebhookSigningSecretSchema>

export const BudgetDetailSchema = v.object({
  usage_percentage: v.pipe(
    v.number(),
    v.description('Percentage of the budget consumed for the requested billing period (0-100).'),
    v.metadata({ examples: [42.5] }),
  ),
  initial_budget: v.pipe(
    v.number(),
    v.description(
      'Initial budget allocated for the billing period, expressed in the budget currency.',
    ),
    v.metadata({ examples: [300] }),
  ),
  currency: v.optional(
    v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'ISO 4217 currency code of the budget (e.g. EUR, USD). The applicable budget is lazily materialized for the requested period, so this is only null when no budget could be derived.',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
  ),
  reset_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Timestamp at which the requested billing period resets (start of the next period).',
    ),
    v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
  ),
  payg_enabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether pay-as-you-go overage is enabled for this budget type. Only meaningful for the Vibe budget.',
    ),
    v.metadata({ examples: [false] }),
  ),
})

export type BudgetDetailSchema = v.InferOutput<typeof BudgetDetailSchema>

export const GetBudgetResponseSchema = v.object({
  vibe_budget: v.pipe(BudgetDetailSchema, v.description('Vibe-specific budget usage details.')),
  api_budget: v.pipe(BudgetDetailSchema, v.description('API budget usage details.')),
})

export type GetBudgetResponseSchema = v.InferOutput<typeof GetBudgetResponseSchema>

export const GetSubscriptionResponseSchema = v.object({
  plan_name: v.pipe(
    v.string(),
    v.description(
      'Unified plan name. One of: FREE, INDIVIDUAL, EDU, TEAM. Reflects the active Mistral licence (chat subscription) or FREE when no subscription exists.',
    ),
    v.metadata({ examples: ['INDIVIDUAL', 'FREE'] }),
  ),
  payg_enabled: v.pipe(
    v.boolean(),
    v.description('Whether pay-as-you-go is active (an API subscription is active).'),
    v.metadata({ examples: [false] }),
  ),
  vibe_payg_enabled: v.pipe(
    v.boolean(),
    v.description('Whether pay-as-you-go is enabled for Vibe Code specifically.'),
    v.metadata({ examples: [false] }),
  ),
  enterprise: v.pipe(
    v.boolean(),
    v.description('Whether the organization is on the Enterprise tier (org_tier == ENTERPRISE).'),
    v.metadata({ examples: [false] }),
  ),
})

export type GetSubscriptionResponseSchema = v.InferOutput<typeof GetSubscriptionResponseSchema>

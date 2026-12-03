import * as v from 'valibot'

export const AddVoiceResponseModelSchema = v.object({ voice_id: v.string() })

export type AddVoiceResponseModelSchema = v.InferOutput<typeof AddVoiceResponseModelSchema>

export const BodyAddVoiceV1VoicesAddPostSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.description('How would you describe the voice?'))),
  files: v.pipe(
    v.array(v.file()),
    v.description('One or more audio files to clone the voice from'),
  ),
  labels: v.optional(
    v.pipe(v.string(), v.description('Serialized labels dictionary for the voice.')),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    ),
  ),
})

export type BodyAddVoiceV1VoicesAddPostSchema = v.InferOutput<
  typeof BodyAddVoiceV1VoicesAddPostSchema
>

export const BodyDeleteHistoryItemsV1HistoryDeletePostSchema = v.object({
  history_item_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'A list of history items to remove, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    ),
  ),
})

export type BodyDeleteHistoryItemsV1HistoryDeletePostSchema = v.InferOutput<
  typeof BodyDeleteHistoryItemsV1HistoryDeletePostSchema
>

export const BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = v.object({
  history_item_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'A list of history items to download, you can get IDs of history items and other metadata using the GET https://api.elevenlabs.io/v1/history endpoint.',
    ),
  ),
})

export type BodyDownloadHistoryItemsV1HistoryDownloadPostSchema = v.InferOutput<
  typeof BodyDownloadHistoryItemsV1HistoryDownloadPostSchema
>

export const BodyEditVoiceV1VoicesVoiceIdEditPostSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.description('How would you describe the voice?'))),
  files: v.optional(v.pipe(v.array(v.file()), v.description('Audio files to add to the voice'))),
  labels: v.optional(
    v.pipe(v.string(), v.description('Serialized labels dictionary for the voice.')),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'The name that identifies this voice. This will be displayed in the dropdown of the website.',
    ),
  ),
})

export type BodyEditVoiceV1VoicesVoiceIdEditPostSchema = v.InferOutput<
  typeof BodyEditVoiceV1VoicesVoiceIdEditPostSchema
>

export const VoiceSettingsResponseModelSchema = v.object({
  similarity_boost: v.number(),
  stability: v.number(),
})

export type VoiceSettingsResponseModelSchema = v.InferOutput<
  typeof VoiceSettingsResponseModelSchema
>

export const BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = v.object({
  text: v.pipe(
    v.string(),
    v.description(
      'The text that will get converted into speech. Currently only English text is supported.',
    ),
  ),
  voice_settings: v.optional(
    v.pipe(
      VoiceSettingsResponseModelSchema,
      v.description(
        'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
      ),
    ),
  ),
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema = v.InferOutput<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdPostSchema
>

export const BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = v.object({
  text: v.pipe(
    v.string(),
    v.description(
      'The text that will get converted into speech. Currently only English text is supported.',
    ),
  ),
  voice_settings: v.optional(
    v.pipe(
      VoiceSettingsResponseModelSchema,
      v.description(
        'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
      ),
    ),
  ),
})

export type BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema = v.InferOutput<
  typeof BodyTextToSpeechV1TextToSpeechVoiceIdStreamPostSchema
>

export const LanguageResponseModelSchema = v.object({
  display_name: v.string(),
  iso_code: v.string(),
})

export type LanguageResponseModelSchema = v.InferOutput<typeof LanguageResponseModelSchema>

export const TTSModelResponseModelSchema = v.object({
  display_name: v.string(),
  model_id: v.string(),
  supported_language: v.array(LanguageResponseModelSchema),
})

export type TTSModelResponseModelSchema = v.InferOutput<typeof TTSModelResponseModelSchema>

export const InvoiceResponseModelSchema = v.object({
  amount_due_cents: v.pipe(v.number(), v.integer()),
  next_payment_attempt_unix: v.pipe(v.number(), v.integer()),
})

export type InvoiceResponseModelSchema = v.InferOutput<typeof InvoiceResponseModelSchema>

export const ExtendedSubscriptionResponseModelSchema = v.object({
  allowed_to_extend_character_limit: v.boolean(),
  available_models: v.array(TTSModelResponseModelSchema),
  can_extend_character_limit: v.boolean(),
  can_extend_voice_limit: v.boolean(),
  can_use_delayed_payment_methods: v.boolean(),
  can_use_instant_voice_cloning: v.boolean(),
  can_use_professional_voice_cloning: v.boolean(),
  character_count: v.pipe(v.number(), v.integer()),
  character_limit: v.pipe(v.number(), v.integer()),
  currency: v.picklist(['usd', 'eur']),
  next_character_count_reset_unix: v.pipe(v.number(), v.integer()),
  next_invoice: InvoiceResponseModelSchema,
  professional_voice_limit: v.pipe(v.number(), v.integer()),
  status: v.picklist([
    'trialing',
    'active',
    'incomplete',
    'incomplete_expired',
    'past_due',
    'canceled',
    'unpaid',
    'free',
  ]),
  tier: v.string(),
  voice_limit: v.pipe(v.number(), v.integer()),
})

export type ExtendedSubscriptionResponseModelSchema = v.InferOutput<
  typeof ExtendedSubscriptionResponseModelSchema
>

export const FeedbackResponseModelSchema = v.object({
  audio_quality: v.boolean(),
  emotions: v.boolean(),
  feedback: v.string(),
  glitches: v.boolean(),
  inaccurate_clone: v.boolean(),
  other: v.boolean(),
  review_status: v.optional(v.string(), 'not_reviewed'),
  thumbs_up: v.boolean(),
})

export type FeedbackResponseModelSchema = v.InferOutput<typeof FeedbackResponseModelSchema>

export const RecordingResponseModelSchema = v.object({
  mime_type: v.string(),
  recording_id: v.string(),
  size_bytes: v.pipe(v.number(), v.integer()),
  transcription: v.string(),
  upload_date_unix: v.pipe(v.number(), v.integer()),
})

export type RecordingResponseModelSchema = v.InferOutput<typeof RecordingResponseModelSchema>

export const VerificationAttemptResponseModelSchema = v.object({
  accepted: v.boolean(),
  date_unix: v.pipe(v.number(), v.integer()),
  levenshtein_distance: v.number(),
  recording: RecordingResponseModelSchema,
  similarity: v.number(),
  text: v.string(),
})

export type VerificationAttemptResponseModelSchema = v.InferOutput<
  typeof VerificationAttemptResponseModelSchema
>

export const FineTuningResponseModelSchema = v.object({
  fine_tuning_requested: v.boolean(),
  finetuning_state: v.picklist(['not_started', 'is_fine_tuning', 'fine_tuned']),
  is_allowed_to_fine_tune: v.boolean(),
  model_id: v.string(),
  slice_ids: v.array(v.string()),
  verification_attempts: v.array(VerificationAttemptResponseModelSchema),
  verification_attempts_count: v.pipe(v.number(), v.integer()),
  verification_failures: v.array(v.string()),
})

export type FineTuningResponseModelSchema = v.InferOutput<typeof FineTuningResponseModelSchema>

export const HistoryItemResponseModelSchema = v.object({
  character_count_change_from: v.pipe(v.number(), v.integer()),
  character_count_change_to: v.pipe(v.number(), v.integer()),
  content_type: v.string(),
  date_unix: v.pipe(v.number(), v.integer()),
  feedback: FeedbackResponseModelSchema,
  history_item_id: v.string(),
  request_id: v.string(),
  settings: v.object({}),
  state: v.picklist(['created', 'deleted', 'processing']),
  text: v.string(),
  voice_id: v.string(),
  voice_name: v.string(),
})

export type HistoryItemResponseModelSchema = v.InferOutput<typeof HistoryItemResponseModelSchema>

export const GetHistoryResponseModelSchema = v.object({
  history: v.array(HistoryItemResponseModelSchema),
})

export type GetHistoryResponseModelSchema = v.InferOutput<typeof GetHistoryResponseModelSchema>

export const SampleResponseModelSchema = v.object({
  file_name: v.string(),
  hash: v.string(),
  mime_type: v.string(),
  sample_id: v.string(),
  size_bytes: v.pipe(v.number(), v.integer()),
})

export type SampleResponseModelSchema = v.InferOutput<typeof SampleResponseModelSchema>

export const VoiceResponseModelSchema = v.object({
  available_for_tiers: v.array(v.string()),
  category: v.string(),
  description: v.string(),
  fine_tuning: FineTuningResponseModelSchema,
  labels: v.record(v.string(), v.string()),
  name: v.string(),
  preview_url: v.string(),
  samples: v.array(SampleResponseModelSchema),
  settings: VoiceSettingsResponseModelSchema,
  voice_id: v.string(),
})

export type VoiceResponseModelSchema = v.InferOutput<typeof VoiceResponseModelSchema>

export const GetVoicesResponseModelSchema = v.object({ voices: v.array(VoiceResponseModelSchema) })

export type GetVoicesResponseModelSchema = v.InferOutput<typeof GetVoicesResponseModelSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SubscriptionResponseModelSchema = v.object({
  allowed_to_extend_character_limit: v.boolean(),
  available_models: v.array(TTSModelResponseModelSchema),
  can_extend_character_limit: v.boolean(),
  can_extend_voice_limit: v.boolean(),
  can_use_delayed_payment_methods: v.boolean(),
  can_use_instant_voice_cloning: v.boolean(),
  can_use_professional_voice_cloning: v.boolean(),
  character_count: v.pipe(v.number(), v.integer()),
  character_limit: v.pipe(v.number(), v.integer()),
  currency: v.picklist(['usd', 'eur']),
  next_character_count_reset_unix: v.pipe(v.number(), v.integer()),
  professional_voice_limit: v.pipe(v.number(), v.integer()),
  status: v.picklist([
    'trialing',
    'active',
    'incomplete',
    'incomplete_expired',
    'past_due',
    'canceled',
    'unpaid',
    'free',
  ]),
  tier: v.string(),
  voice_limit: v.pipe(v.number(), v.integer()),
})

export type SubscriptionResponseModelSchema = v.InferOutput<typeof SubscriptionResponseModelSchema>

export const UserResponseModelSchema = v.object({
  is_new_user: v.boolean(),
  subscription: SubscriptionResponseModelSchema,
  xi_api_key: v.string(),
})

export type UserResponseModelSchema = v.InferOutput<typeof UserResponseModelSchema>

import { type, scope } from 'arktype'

export const APIErrorSchema = type(
  type({
    StatusCode: type('number').describe('Response HTTP status code'),
    code: type('number').describe('API error code'),
    details: type('number[]').describe('Additional error-specific information'),
    duration: type('string').describe('Request duration'),
    'exception_fields?': type({ '[string]': 'string' }).describe('Additional error info'),
    message: type('string').describe('Message describing an error'),
    more_info: type('string').describe('URL with additional information'),
  }),
).or('null')

export type APIErrorSchema = typeof APIErrorSchema.infer

export const APNConfigFieldsSchema = type({
  'auth_key?': 'string',
  'auth_type?': 'string',
  'bundle_id?': 'string',
  development: 'boolean',
  enabled: 'boolean',
  'host?': 'string',
  'key_id?': 'string',
  notification_template: 'string',
  'p12_cert?': 'string',
  'team_id?': 'string',
})

export type APNConfigFieldsSchema = typeof APNConfigFieldsSchema.infer

export const APNConfigRequestSchema = type({
  'Disabled?': 'boolean',
  'auth_key?': 'string',
  'auth_type?': "'certificate' | 'token'",
  'bundle_id?': 'string',
  'development?': 'boolean',
  'host?': 'string',
  'key_id?': 'string',
  'notification_template?': 'string',
  'p12_cert?': 'string',
  'team_id?': 'string',
})

export type APNConfigRequestSchema = typeof APNConfigRequestSchema.infer

export const ActionSchema = type(
  type({ name: 'string', 'style?': 'string', text: 'string', type: 'string', 'value?': 'string' }),
).or('null')

export type ActionSchema = typeof ActionSchema.infer

export const ActionRequestSchema = type(
  type({
    'name?': 'string',
    'style?': 'string',
    'text?': 'string',
    'type?': 'string',
    'value?': 'string',
  }),
).or('null')

export type ActionRequestSchema = typeof ActionRequestSchema.infer

export const AgoraCallSchema = type({ channel: 'string' })

export type AgoraCallSchema = typeof AgoraCallSchema.infer

export const AnyEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
  }),
).or('null')

export type AnyEventSchema = typeof AnyEventSchema.infer

export const ConfigSchema = type({
  app_certificate: 'string',
  app_id: 'string',
  'default_role?': "'attendee' | 'publisher' | 'subscriber' | 'admin'",
  'role_map?': type({ '[string]': 'string' }),
})

export type ConfigSchema = typeof ConfigSchema.infer

export const LabelThresholdsSchema = type({
  'block?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Threshold for automatic message block'),
  'flag?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Threshold for automatic message flag'),
})

export type LabelThresholdsSchema = typeof LabelThresholdsSchema.infer

export const ThresholdsSchema = type({
  'explicit?': LabelThresholdsSchema.describe('Thresholds for explicit messages'),
  'spam?': LabelThresholdsSchema.describe('Thresholds for spam'),
  'toxic?': LabelThresholdsSchema.describe('Thresholds for toxic messages'),
}).describe('Sets thresholds for AI moderation')

export type ThresholdsSchema = typeof ThresholdsSchema.infer

export const ChannelConfigSchema = type({
  automod: "'disabled' | 'simple' | 'AI'",
  automod_behavior: "'flag' | 'block'",
  'automod_thresholds?': ThresholdsSchema,
  'blocklist?': 'string',
  'blocklist_behavior?': "'flag' | 'block'",
  commands: type('string[]').describe('List of commands that channel supports'),
  connect_events: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  custom_events: 'boolean',
  max_message_length: 'number <= 20000',
  message_retention: 'string',
  mutes: 'boolean',
  name: 'string',
  push_notifications: 'boolean',
  quotes: 'boolean',
  reactions: 'boolean',
  read_events: 'boolean',
  reminders: 'boolean',
  replies: 'boolean',
  search: 'boolean',
  typing_events: 'boolean',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  uploads: 'boolean',
  url_enrichment: 'boolean',
})

export type ChannelConfigSchema = typeof ChannelConfigSchema.infer

export const FileUploadConfigSchema = type({
  allowed_file_extensions: 'string[]',
  allowed_mime_types: 'string[]',
  blocked_file_extensions: 'string[]',
  blocked_mime_types: 'string[]',
})

export type FileUploadConfigSchema = typeof FileUploadConfigSchema.infer

export const PolicySchema = type({
  action: 'number',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  owner: 'boolean',
  priority: 'number',
  resources: 'string[]',
  roles: 'string[]',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PolicySchema = typeof PolicySchema.infer

export const FirebaseConfigFieldsSchema = type({
  apn_template: 'string',
  'credentials_json?': 'string',
  data_template: 'string',
  enabled: 'boolean',
  notification_template: 'string',
  'server_key?': 'string',
})

export type FirebaseConfigFieldsSchema = typeof FirebaseConfigFieldsSchema.infer

export const HuaweiConfigFieldsSchema = type({
  enabled: 'boolean',
  'id?': 'string',
  'secret?': 'string',
})

export type HuaweiConfigFieldsSchema = typeof HuaweiConfigFieldsSchema.infer

export const PushProviderSchema = type(
  type({
    'apn_auth_key?': 'string',
    'apn_auth_type?': 'string',
    'apn_development?': 'boolean',
    'apn_host?': 'string',
    'apn_key_id?': 'string',
    'apn_notification_template?': 'string',
    'apn_p12_cert?': 'string',
    'apn_team_id?': 'string',
    'apn_topic?': 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'description?': type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
    'disabled_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'disabled_reason?': type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    'firebase_apn_template?': 'string',
    'firebase_credentials?': 'string',
    'firebase_data_template?': 'string',
    'firebase_notification_template?': 'string',
    'firebase_server_key?': 'string',
    'huawei_app_id?': 'string',
    'huawei_app_secret?': 'string',
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    type: 'number',
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'xiaomi_app_secret?': 'string',
    'xiaomi_package_name?': 'string',
  }),
).or('null')

export type PushProviderSchema = typeof PushProviderSchema.infer

export const XiaomiConfigFieldsSchema = type({
  enabled: 'boolean',
  'package_name?': 'string',
  'secret?': 'string',
})

export type XiaomiConfigFieldsSchema = typeof XiaomiConfigFieldsSchema.infer

export const PushNotificationFieldsSchema = type({
  apn: APNConfigFieldsSchema,
  firebase: FirebaseConfigFieldsSchema,
  huawei: HuaweiConfigFieldsSchema,
  offline_only: 'boolean',
  'providers?': type(PushProviderSchema).array(),
  version: 'string',
  xiaomi: XiaomiConfigFieldsSchema,
})

export type PushNotificationFieldsSchema = typeof PushNotificationFieldsSchema.infer

export const AppSchema = type({
  'agora_options?': ConfigSchema,
  async_url_enrich_enabled: 'boolean',
  'auto_translation_enabled?': 'boolean',
  'before_message_send_hook_url?': 'string',
  campaign_enabled: 'boolean',
  cdn_expiration_seconds: 'number',
  channel_configs: type({ '[string]': ChannelConfigSchema }).describe(
    'Object with channel configs',
  ),
  custom_action_handler_url: 'string',
  disable_auth_checks: 'boolean',
  disable_permissions_checks: 'boolean',
  enforce_unique_usernames: 'string',
  file_upload_config: FileUploadConfigSchema,
  grants: type({ '[string]': 'string[]' }),
  'hms_options?': ConfigSchema,
  image_moderation_enabled: 'boolean',
  'image_moderation_labels?': 'string[]',
  image_upload_config: FileUploadConfigSchema,
  multi_tenant_enabled: 'boolean',
  name: 'string',
  organization: 'string',
  permission_version: 'string',
  policies: type({ '[string]': type(PolicySchema).array() }),
  push_notifications: PushNotificationFieldsSchema,
  reminders_interval: 'number',
  'revoke_tokens_issued_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  search_backend: type("'elasticsearch' | 'postgres' | 'disabled'").describe(
    'Backend implementation used for search',
  ),
  sqs_key: 'string',
  sqs_secret: 'string',
  sqs_url: 'string',
  suspended: 'boolean',
  suspended_explanation: 'string',
  user_search_disallowed_roles: 'string[]',
  video_provider: 'string',
  webhook_events: 'string[]',
  webhook_url: 'string',
})

export type AppSchema = typeof AppSchema.infer

export const AsyncModerationCallbackConfigRequestSchema = type({
  'mode?': "'CALLBACK_MODE_NONE' | 'CALLBACK_MODE_REST' | 'CALLBACK_MODE_TWIRP'",
  'server_url?': 'string',
})

export type AsyncModerationCallbackConfigRequestSchema =
  typeof AsyncModerationCallbackConfigRequestSchema.infer

export const AsyncModerationConfigurationRequestSchema = type({
  'callback?': AsyncModerationCallbackConfigRequestSchema,
  'timeout_ms?': 'number',
})

export type AsyncModerationConfigurationRequestSchema =
  typeof AsyncModerationConfigurationRequestSchema.infer

export const FieldSchema = type(type({ short: 'boolean', title: 'string', value: 'string' })).or(
  'null',
)

export type FieldSchema = typeof FieldSchema.infer

export const ImageDataSchema = type({
  frames: 'string',
  height: 'string',
  size: 'string',
  url: 'string',
  width: 'string',
})

export type ImageDataSchema = typeof ImageDataSchema.infer

export const ImagesSchema = type({
  fixed_height: ImageDataSchema,
  fixed_height_downsampled: ImageDataSchema,
  fixed_height_still: ImageDataSchema,
  fixed_width: ImageDataSchema,
  fixed_width_downsampled: ImageDataSchema,
  fixed_width_still: ImageDataSchema,
  original: ImageDataSchema,
})

export type ImagesSchema = typeof ImagesSchema.infer

export const AttachmentSchema = type(
  type({
    'actions?': type(ActionSchema).array(),
    'asset_url?': 'string',
    'author_icon?': 'string',
    'author_link?': 'string',
    'author_name?': 'string',
    'color?': 'string',
    'fallback?': 'string',
    'fields?': type(FieldSchema).array(),
    'footer?': 'string',
    'footer_icon?': 'string',
    'giphy?': ImagesSchema,
    'image_url?': 'string',
    'og_scrape_url?': 'string',
    'original_height?': 'number',
    'original_width?': 'number',
    'pretext?': 'string',
    'text?': 'string',
    'thumb_url?': 'string',
    'title?': 'string',
    'title_link?': 'string',
    'type?': type('string').describe('Attachment type (e.g. image, video, url)'),
    '+': 'delete',
  }),
).or('null')

export type AttachmentSchema = typeof AttachmentSchema.infer

export const FieldRequestSchema = type(
  type({ 'short?': 'boolean', 'title?': 'string', 'value?': 'string' }),
).or('null')

export type FieldRequestSchema = typeof FieldRequestSchema.infer

export const ImageDataRequestSchema = type({
  'frames?': 'string',
  'height?': 'string',
  'size?': 'string',
  'url?': 'string',
  'width?': 'string',
})

export type ImageDataRequestSchema = typeof ImageDataRequestSchema.infer

export const ImagesRequestSchema = type({
  'fixed_height?': ImageDataRequestSchema,
  'fixed_height_downsampled?': ImageDataRequestSchema,
  'fixed_height_still?': ImageDataRequestSchema,
  'fixed_width?': ImageDataRequestSchema,
  'fixed_width_downsampled?': ImageDataRequestSchema,
  'fixed_width_still?': ImageDataRequestSchema,
  'original?': ImageDataRequestSchema,
})

export type ImagesRequestSchema = typeof ImagesRequestSchema.infer

export const AttachmentRequestSchema = type(
  type({
    'actions?': type(ActionRequestSchema).array(),
    'asset_url?': 'string',
    'author_icon?': 'string',
    'author_link?': 'string',
    'author_name?': 'string',
    'color?': 'string',
    'fallback?': 'string',
    'fields?': type(FieldRequestSchema).array(),
    'footer?': 'string',
    'footer_icon?': 'string',
    'giphy?': ImagesRequestSchema,
    'image_url?': 'string',
    'og_scrape_url?': 'string',
    'original_height?': 'number',
    'original_width?': 'number',
    'pretext?': 'string',
    'text?': 'string',
    'thumb_url?': 'string',
    'title?': 'string',
    'title_link?': 'string',
    'type?': type('string').describe('Attachment type (e.g. image, video, url)'),
    '+': 'delete',
  }),
).or('null')

export type AttachmentRequestSchema = typeof AttachmentRequestSchema.infer

export const FlagMessageDetailsSchema = type({
  'pin_changed?': 'boolean',
  'should_enrich?': 'boolean',
  'skip_push?': 'boolean',
  'updated_by_id?': 'string',
})

export type FlagMessageDetailsSchema = typeof FlagMessageDetailsSchema.infer

export const ModerationResponseSchema = type({
  action: 'string',
  explicit: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  spam: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  toxic: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type ModerationResponseSchema = typeof ModerationResponseSchema.infer

export const MessageModerationResultSchema = type({
  action: 'string',
  'ai_moderation_response?': ModerationResponseSchema,
  'blocked_word?': 'string',
  'blocklist_name?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  message_id: 'string',
  'moderated_by?': 'string',
  'moderation_thresholds?': ThresholdsSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  user_bad_karma: 'boolean',
  user_karma: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type MessageModerationResultSchema = typeof MessageModerationResultSchema.infer

export const AutomodDetailsSchema = type({
  'action?': 'string',
  'image_labels?': 'string[]',
  'message_details?': FlagMessageDetailsSchema,
  'original_message_type?': 'string',
  'result?': MessageModerationResultSchema,
})

export type AutomodDetailsSchema = typeof AutomodDetailsSchema.infer

export const PushNotificationSettingsRequestSchema = type({
  'disabled?': 'boolean',
  'disabled_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PushNotificationSettingsRequestSchema =
  typeof PushNotificationSettingsRequestSchema.infer

export const UserObjectRequestSchema = type({
  'ban_expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the ban'),
  'banned?': type('boolean').describe('Whether a user is banned or not'),
  id: type('string').describe('Unique user identifier'),
  'invisible?': 'boolean',
  'language?': type('string').describe('Preferred language of a user'),
  'push_notifications?': PushNotificationSettingsRequestSchema,
  'revoke_tokens_issued_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Revocation date for tokens'),
  'role?': type('string').describe('Determines the set of user permissions'),
  'teams?': type('string[]').describe('List of teams user is a part of'),
  '+': 'delete',
}).describe('Represents chat user')

export type UserObjectRequestSchema = typeof UserObjectRequestSchema.infer

export const BanRequestSchema = type(
  type({
    'banned_by?': UserObjectRequestSchema.describe('User who issued a ban'),
    'banned_by_id?': type('string').describe('User ID who issued a ban'),
    'id?': type('string').describe('Channel ID to ban user in'),
    'ip_ban?': type('boolean').describe('Whether to perform IP ban or not'),
    'reason?': type('string').describe('Ban reason'),
    'shadow?': type('boolean').describe('Whether to perform shadow ban or not'),
    target_user_id: type('string').describe('ID of user to ban'),
    'timeout?': type('number').describe(
      'Timeout of ban in minutes. User will be unbanned after this period of time',
    ),
    'type?': type('string').describe('Channel type to ban user in'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type BanRequestSchema = typeof BanRequestSchema.infer

export const PushNotificationSettingsSchema = type({
  'disabled?': 'boolean',
  'disabled_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PushNotificationSettingsSchema = typeof PushNotificationSettingsSchema.infer

export const UserObjectSchema = type({
  'ban_expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the ban'),
  banned: type('boolean').describe('Whether a user is banned or not'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  'deactivated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of deactivation'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of deletion'),
  id: type('string').describe('Unique user identifier'),
  'invisible?': 'boolean',
  'language?': type('string').describe('Preferred language of a user'),
  'last_active?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of last activity'),
  online: type('boolean').describe('Whether a user online or not'),
  'push_notifications?': PushNotificationSettingsSchema,
  'revoke_tokens_issued_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Revocation date for tokens'),
  role: type('string').describe('Determines the set of user permissions'),
  'teams?': type('string[]').describe('List of teams user is a part of'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of the last update'),
  '+': 'delete',
}).describe('Represents chat user')

export type UserObjectSchema = typeof UserObjectSchema.infer

export const CommandSchema = type(
  type({
    args: type('string').describe('Arguments help text, shown in commands auto-completion'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    description: type('string').describe('Description, shown in commands auto-completion'),
    name: type('string').describe('Unique command name'),
    set: type('string').describe('Set name used for grouping commands'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
  }),
)
  .or('null')
  .describe('Represents custom chat command')

export type CommandSchema = typeof CommandSchema.infer

export const ChannelConfigWithInfoSchema = type({
  automod: "'disabled' | 'simple' | 'AI'",
  automod_behavior: "'flag' | 'block'",
  'automod_thresholds?': ThresholdsSchema,
  'blocklist?': 'string',
  'blocklist_behavior?': "'flag' | 'block'",
  commands: type(CommandSchema).array(),
  connect_events: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  custom_events: 'boolean',
  'grants?': type({ '[string]': 'string[]' }),
  max_message_length: 'number <= 20000',
  message_retention: 'string',
  mutes: 'boolean',
  name: 'string',
  push_notifications: 'boolean',
  quotes: 'boolean',
  reactions: 'boolean',
  read_events: 'boolean',
  reminders: 'boolean',
  replies: 'boolean',
  search: 'boolean',
  typing_events: 'boolean',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  uploads: 'boolean',
  url_enrichment: 'boolean',
})

export type ChannelConfigWithInfoSchema = typeof ChannelConfigWithInfoSchema.infer

export const ChannelMemberSchema = type(
  type({
    'ban_expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expiration date of the ban'),
    banned: type('boolean').describe('Whether member is banned this channel or not'),
    channel_role: type('string').describe('Role of the member in the channel'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'deleted_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'invite_accepted_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date when invite was accepted'),
    'invite_rejected_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date when invite was rejected'),
    'invited?': type('boolean').describe('Whether member was invited or not'),
    'is_moderator?': type('boolean').describe('Whether member is channel moderator or not'),
    'role?': type("'member' | 'moderator' | 'admin' | 'owner'").describe(
      'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
    ),
    shadow_banned: type('boolean').describe(
      'Whether member is shadow banned in this channel or not',
    ),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectSchema,
    'user_id?': 'string',
  }),
).or('null')

export type ChannelMemberSchema = typeof ChannelMemberSchema.infer

export const ChannelResponseSchema = type({
  'auto_translation_enabled?': type('boolean').describe(
    'Whether auto translation is enabled or not',
  ),
  'auto_translation_language?': type('string').describe(
    'Language to translate to when auto translation is active',
  ),
  cid: type('string').describe('Channel CID (<type>:<id>)'),
  'config?': ChannelConfigWithInfoSchema.describe('Channel configuration'),
  'cooldown?': type('number').describe('Cooldown period after sending each message'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  'created_by?': UserObjectSchema.describe('Creator of the channel'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of deletion'),
  disabled: 'boolean',
  frozen: type('boolean').describe('Whether channel is frozen or not'),
  'hidden?': type('boolean').describe('Whether this channel is hidden by current user or not'),
  'hide_messages_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date since when the message history is accessible'),
  id: type('string').describe('Channel unique ID'),
  'last_message_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the last message sent'),
  'member_count?': type('number').describe('Number of members in the channel'),
  'members?': type(ChannelMemberSchema).array().describe('List of channel members (max 100)'),
  'mute_expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of mute expiration'),
  'muted?': type('boolean').describe('Whether this channel is muted or not'),
  'own_capabilities?': type('string[]').describe(
    'List of channel capabilities of authenticated user',
  ),
  'team?': type('string').describe('Team the channel belongs to (multi-tenant only)'),
  'truncated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the latest truncation of the channel'),
  'truncated_by?': UserObjectSchema,
  type: type('string').describe('Type of the channel'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of the last update'),
  '+': 'delete',
}).describe('Represents channel in chat')

export type ChannelResponseSchema = typeof ChannelResponseSchema.infer

export const BanResponseSchema = type(
  type({
    'banned_by?': UserObjectSchema,
    'channel?': ChannelResponseSchema,
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'reason?': 'string',
    'shadow?': 'boolean',
    'user?': UserObjectSchema,
  }),
).or('null')

export type BanResponseSchema = typeof BanResponseSchema.infer

export const BlockListSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  name: type('string').describe('Block list name'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of the last update'),
  words: type('string[]').describe('List of words to block'),
}).describe('Block list contains restricted words')

export type BlockListSchema = typeof BlockListSchema.infer

export const HMSCallSchema = type({ room_id: 'string', room_name: 'string' })

export type HMSCallSchema = typeof HMSCallSchema.infer

export const CallSchema = type({
  'agora?': AgoraCallSchema,
  'hms?': HMSCallSchema,
  id: 'string',
  provider: 'string',
  type: 'string',
})

export type CallSchema = typeof CallSchema.infer

export const CampaignSchema = type({
  attachments: type(AttachmentSchema).array(),
  channel_type: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  defaults: type({ '[string]': 'string' }),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'details?': 'string',
  'errored_messages?': 'number',
  'failed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'resumed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scheduled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scheduled_for?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  segment_id: 'string',
  sender_id: 'string',
  'sent_messages?': 'number',
  'status?': 'string',
  'stopped_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'task_id?': 'string',
  text: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type CampaignSchema = typeof CampaignSchema.infer

export const CampaignDataRequestSchema = type({
  'attachments?': type(AttachmentRequestSchema).array(),
  'channel_type?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'defaults?': type({ '[string]': 'string' }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  segment_id: 'string',
  sender_id: 'string',
  text: 'string',
})

export type CampaignDataRequestSchema = typeof CampaignDataRequestSchema.infer

export const CampaignSortFieldSchema = type({ field: 'string', value: 'unknown' })

export type CampaignSortFieldSchema = typeof CampaignSortFieldSchema.infer

export const CampaignSortSchema = type({
  'direction?': "'asc' | 'desc'",
  fields: type(CampaignSortFieldSchema).array(),
})

export type CampaignSortSchema = typeof CampaignSortSchema.infer

export const CampaignUpdateableFieldsRequestSchema = type({
  'attachments?': type(AttachmentRequestSchema).array(),
  'channel_type?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'defaults?': type({ '[string]': 'string' }),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'segment_id?': 'string',
  'sender_id?': 'string',
  'text?': 'string',
})

export type CampaignUpdateableFieldsRequestSchema =
  typeof CampaignUpdateableFieldsRequestSchema.infer

export const ChannelSchema = type({
  'auto_translation_enabled?': 'boolean',
  auto_translation_language: 'string',
  cid: 'string',
  'config?': ChannelConfigSchema,
  'config_overrides?': ChannelConfigSchema,
  'cooldown?': 'number',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': UserObjectSchema,
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  disabled: 'boolean',
  frozen: 'boolean',
  id: 'string',
  'invites?': type(ChannelMemberSchema).array(),
  'last_message_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'member_count?': 'number',
  'members?': type(ChannelMemberSchema).array(),
  'team?': 'string',
  'truncated_by?': UserObjectSchema,
  type: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'delete',
})

export type ChannelSchema = typeof ChannelSchema.infer

export const ChannelConfigRequestSchema = type({
  'blocklist?': 'string',
  'blocklist_behavior?': "'flag' | 'block'",
  'commands?': 'string[]',
  'grants?': type({ '[string]': 'string[]' }),
  'max_message_length?': type('number <= 20000').describe('Overrides max message length'),
  'quotes?': type('boolean').describe('Enables message quotes'),
  'reactions?': type('boolean').describe('Enables or disables reactions'),
  'replies?': type('boolean').describe('Enables message replies (threads)'),
  'typing_events?': type('boolean').describe('Enables or disables typing events'),
  'uploads?': type('boolean').describe('Enables or disables file uploads'),
  'url_enrichment?': type('boolean').describe('Enables or disables URL enrichment'),
}).describe('Channel configuration overrides')

export type ChannelConfigRequestSchema = typeof ChannelConfigRequestSchema.infer

export const LabelThresholdsRequestSchema = type({
  'block?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Threshold for automatic message block'),
  'flag?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe('Threshold for automatic message flag'),
})

export type LabelThresholdsRequestSchema = typeof LabelThresholdsRequestSchema.infer

export const ThresholdsRequestSchema = type({
  'explicit?': LabelThresholdsRequestSchema.describe('Thresholds for explicit messages'),
  'spam?': LabelThresholdsRequestSchema.describe('Thresholds for spam'),
  'toxic?': LabelThresholdsRequestSchema.describe('Thresholds for toxic messages'),
}).describe('Sets thresholds for AI moderation')

export type ThresholdsRequestSchema = typeof ThresholdsRequestSchema.infer

export const CommandRequestSchema = type(
  type({
    'args?': type('string').describe('Arguments help text, shown in commands auto-completion'),
    'description?': type('string').describe('Description, shown in commands auto-completion'),
    'name?': type('string').describe('Unique command name'),
    'set?': type('string').describe('Set name used for grouping commands'),
  }),
)
  .or('null')
  .describe('Represents custom chat command')

export type CommandRequestSchema = typeof CommandRequestSchema.infer

export const ChannelConfigWithInfoRequestSchema = type({
  automod: "'disabled' | 'simple' | 'AI'",
  'automod_behavior?': "'flag' | 'block'",
  'automod_thresholds?': ThresholdsRequestSchema,
  'blocklist?': 'string',
  'blocklist_behavior?': "'flag' | 'block'",
  'commands?': type(CommandRequestSchema).array(),
  'connect_events?': 'boolean',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'custom_events?': 'boolean',
  'grants?': type({ '[string]': 'string[]' }),
  'max_message_length?': 'number <= 20000',
  'message_retention?': 'string',
  'mutes?': 'boolean',
  'name?': 'string',
  'push_notifications?': 'boolean',
  'quotes?': 'boolean',
  'reactions?': 'boolean',
  'read_events?': 'boolean',
  'reminders?': 'boolean',
  'replies?': 'boolean',
  'search?': 'boolean',
  'typing_events?': 'boolean',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'uploads?': 'boolean',
  'url_enrichment?': 'boolean',
})

export type ChannelConfigWithInfoRequestSchema = typeof ChannelConfigWithInfoRequestSchema.infer

export const ChannelCreatedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
  }),
).or('null')

export type ChannelCreatedEventSchema = typeof ChannelCreatedEventSchema.infer

export const ChannelDeletedEventSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'team?': 'string',
    type: 'string',
  }),
).or('null')

export type ChannelDeletedEventSchema = typeof ChannelDeletedEventSchema.infer

export const ChannelExportRequestSchema = type({
  'cid?': 'string',
  'id?': type('string').describe('Channel ID'),
  'messages_since?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date to export messages since'),
  'messages_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date to export messages until'),
  'type?': type('string').describe('Channel type'),
})

export type ChannelExportRequestSchema = typeof ChannelExportRequestSchema.infer

export const ChannelFrozenEventSchema = type({
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
})

export type ChannelFrozenEventSchema = typeof ChannelFrozenEventSchema.infer

export const ChannelMemberRequestSchema = type(
  type({
    'ban_expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expiration date of the ban'),
    'banned?': type('boolean').describe('Whether member is banned this channel or not'),
    'channel_role?': type('string').describe('Role of the member in the channel'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'deleted_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'invite_accepted_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date when invite was accepted'),
    'invite_rejected_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date when invite was rejected'),
    'invited?': type('boolean').describe('Whether member was invited or not'),
    'is_moderator?': type('boolean').describe('Whether member is channel moderator or not'),
    'role?': type("'member' | 'moderator' | 'admin' | 'owner'").describe(
      'Permission level of the member in the channel (DEPRECATED: use channel_role instead)',
    ),
    'shadow_banned?': type('boolean').describe(
      'Whether member is shadow banned in this channel or not',
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type ChannelMemberRequestSchema = typeof ChannelMemberRequestSchema.infer

export const ChannelRequestSchema = type({
  'auto_translation_enabled?': type('boolean').describe('Enable or disable auto translation'),
  'auto_translation_language?': type('string').describe('Switch auto translation language'),
  'config_overrides?': ChannelConfigRequestSchema,
  'created_by?': UserObjectRequestSchema,
  'disabled?': 'boolean',
  'frozen?': type('boolean').describe('Freeze or unfreeze the channel'),
  'members?': type(ChannelMemberRequestSchema).array(),
  'own_capabilities?': 'number[]',
  'team?': type('string').describe('Team the channel belongs to (if multi-tenant mode is enabled)'),
  'truncated_at?': 'number[]',
  'truncated_by?': 'number[]',
  'truncated_by_id?': 'string',
  '+': 'delete',
})

export type ChannelRequestSchema = typeof ChannelRequestSchema.infer

export const PaginationParamsRequestSchema = type({
  'id_gt?': 'number',
  'id_gte?': 'number',
  'id_lt?': 'number',
  'id_lte?': 'number',
  'limit?': 'number >= 0',
  'offset?': 'number',
})

export type PaginationParamsRequestSchema = typeof PaginationParamsRequestSchema.infer

export const MessagePaginationParamsRequestSchema = type({
  'created_at_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_after_or_equal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_around?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_before_or_equal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id_around?': 'string',
  'id_gt?': 'string',
  'id_gte?': 'string',
  'id_lt?': 'string',
  'id_lte?': 'string',
  'limit?': 'number >= 0',
  'offset?': 'number',
})

export type MessagePaginationParamsRequestSchema = typeof MessagePaginationParamsRequestSchema.infer

export const ChannelGetOrCreateRequestSchema = type(
  type({
    'client_id?': 'string',
    'connection_id?': 'string',
    'data?': ChannelRequestSchema,
    'members?': PaginationParamsRequestSchema,
    'messages?': MessagePaginationParamsRequestSchema,
    'presence?': type('boolean').describe('Fetch user presence info'),
    'state?': type('boolean').describe('Refresh channel state'),
    'watch?': type('boolean').describe('Start watching the channel'),
    'watchers?': PaginationParamsRequestSchema,
  }),
).or('null')

export type ChannelGetOrCreateRequestSchema = typeof ChannelGetOrCreateRequestSchema.infer

export const ChannelHiddenEventSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    clear_history: 'boolean',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ChannelHiddenEventSchema = typeof ChannelHiddenEventSchema.infer

export const ChannelKickedEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
})

export type ChannelKickedEventSchema = typeof ChannelKickedEventSchema.infer

export const ReactionSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    message_id: type('string').describe('ID of a message user reacted to'),
    score: type('number').describe('Reaction score. If not specified reaction has score of 1'),
    type: type('string')
      .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
      .describe("The type of reaction (e.g. 'like', 'laugh', 'wow')"),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectSchema,
    'user_id?': type('string').describe('ID of a user who reacted to a message'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Represents user reaction to a message')

export type ReactionSchema = typeof ReactionSchema.infer

export const MessageSchema = scope({
  AttachmentSchema: AttachmentSchema,
  ReactionSchema: ReactionSchema,
  UserObjectSchema: UserObjectSchema,
  MessageSchema: [
    [
      {
        attachments: ['AttachmentSchema[]', '@', 'Array of message attachments'],
        'before_message_send_failed?': [
          'boolean',
          '@',
          'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
        ],
        cid: ['string', '@', 'Channel unique identifier in <type>:<id> format'],
        'command?': ['string', '@', 'Contains provided slash command'],
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date/time of creation'),
        'deleted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date/time of deletion'),
        html: [
          'string',
          '@',
          'Contains HTML markup of the message. Can only be set when using server-side API',
        ],
        'i18n?': [
          { '[string]': 'string' },
          '@',
          'Object with translations. Key `language` contains the original language key. Other keys contain translations',
        ],
        id: ['string', '@', 'Message ID is unique string identifier of the message'],
        'image_labels?': [{ '[string]': 'string[]' }, '@', 'Contains image moderation information'],
        latest_reactions: ['ReactionSchema[]', '@', 'List of 10 latest reactions to this message'],
        mentioned_users: ['UserObjectSchema[]', '@', 'List of mentioned users'],
        'mml?': [
          'string',
          '@',
          'Should be empty if `text` is provided. Can only be set when using server-side API',
        ],
        own_reactions: [
          'ReactionSchema[]',
          '@',
          'List of 10 latest reactions of authenticated user to this message',
        ],
        'parent_id?': ['string', '@', 'ID of parent message (thread)'],
        'pin_expires?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date when pinned message expires'),
        pinned: ['boolean', '@', 'Whether message is pinned or not'],
        'pinned_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date when message got pinned'),
        'pinned_by?': ['UserObjectSchema', '@', 'Contains user who pinned the message'],
        'quoted_message?': ['MessageSchema', '@', 'Contains quoted message'],
        'quoted_message_id?': 'string',
        reaction_counts: [
          { '[string]': 'number' },
          '@',
          'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
        ],
        reaction_scores: [
          { '[string]': 'number' },
          '@',
          'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
        ],
        reply_count: ['number', '@', 'Number of replies to this message'],
        shadowed: ['boolean', '@', 'Whether the message was shadowed or not'],
        'show_in_channel?': [
          'boolean',
          '@',
          'Whether thread reply should be shown in the channel as well',
        ],
        silent: ['boolean', '@', 'Whether message is silent or not'],
        text: ['string', '@', 'Text of the message. Should be empty if `mml` is provided'],
        'thread_participants?': [
          'UserObjectSchema[]',
          '@',
          'List of users who participate in thread',
        ],
        type: [
          "'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'",
          '@',
          'Contains type of the message',
        ],
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date/time of the last update'),
        'user?': [
          'UserObjectSchema',
          '@',
          'Sender of the message. Required when using server-side API',
        ],
        '+': 'delete',
      },
      '|',
      'null',
    ],
    '@',
    'Represents any chat message',
  ],
}).export().MessageSchema

export type MessageSchema = typeof MessageSchema.infer

export const ChannelMessagesSchema = type(
  type({ 'channel?': ChannelResponseSchema, messages: type(MessageSchema).array() }),
).or('null')

export type ChannelMessagesSchema = typeof ChannelMessagesSchema.infer

export const ChannelMuteSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of mute expiration'),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectSchema.describe('Owner of channel mute'),
  }),
).or('null')

export type ChannelMuteSchema = typeof ChannelMuteSchema.infer

export const ChannelResponseRequestSchema = type({
  'auto_translation_enabled?': type('boolean').describe(
    'Whether auto translation is enabled or not',
  ),
  'auto_translation_language?': type('string').describe(
    'Language to translate to when auto translation is active',
  ),
  'cid?': type('string').describe('Channel CID (<type>:<id>)'),
  'config?': ChannelConfigWithInfoRequestSchema.describe('Channel configuration'),
  'cooldown?': type('number').describe('Cooldown period after sending each message'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  'created_by?': UserObjectRequestSchema.describe('Creator of the channel'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of deletion'),
  'disabled?': 'boolean',
  'frozen?': type('boolean').describe('Whether channel is frozen or not'),
  'hidden?': type('boolean').describe('Whether this channel is hidden by current user or not'),
  'hide_messages_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date since when the message history is accessible'),
  'id?': type('string').describe('Channel unique ID'),
  'last_message_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the last message sent'),
  'member_count?': type('number').describe('Number of members in the channel'),
  'members?': type(ChannelMemberRequestSchema)
    .array()
    .describe('List of channel members (max 100)'),
  'mute_expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of mute expiration'),
  'muted?': type('boolean').describe('Whether this channel is muted or not'),
  'own_capabilities?': type('string[]').describe(
    'List of channel capabilities of authenticated user',
  ),
  'team?': type('string').describe('Team the channel belongs to (multi-tenant only)'),
  'truncated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the latest truncation of the channel'),
  'truncated_by?': UserObjectRequestSchema,
  'type?': type('string').describe('Type of the channel'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of the last update'),
  '+': 'delete',
}).describe('Represents channel in chat')

export type ChannelResponseRequestSchema = typeof ChannelResponseRequestSchema.infer

export const ChannelMuteRequestSchema = type(
  type({
    'channel?': ChannelResponseRequestSchema,
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of mute expiration'),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectRequestSchema.describe('Owner of channel mute'),
  }),
).or('null')

export type ChannelMuteRequestSchema = typeof ChannelMuteRequestSchema.infer

export const ChannelMutedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
  }),
).or('null')

export type ChannelMutedEventSchema = typeof ChannelMutedEventSchema.infer

export const PendingMessageSchema = type(
  type({
    'channel?': ChannelSchema,
    'message?': MessageSchema.describe('The message'),
    'metadata?': type({ '[string]': 'string' }).describe(
      'Additional data attached to the pending message. This data is discarded once the pending message is committed.',
    ),
    'user?': UserObjectSchema,
  }),
).or('null')

export type PendingMessageSchema = typeof PendingMessageSchema.infer

export const ReadSchema = type(
  type({
    last_read: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    unread_messages: 'number',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ReadSchema = typeof ReadSchema.infer

export const ChannelStateResponseSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    duration: 'string',
    'hidden?': 'boolean',
    'hide_messages_before?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    members: type(ChannelMemberSchema).array(),
    'membership?': ChannelMemberSchema,
    messages: type(MessageSchema).array(),
    'pending_messages?': type(PendingMessageSchema).array(),
    pinned_messages: type(MessageSchema).array(),
    'read?': type(ReadSchema).array(),
    'watcher_count?': 'number',
    'watchers?': type(UserObjectSchema).array(),
  }),
).or('null')

export type ChannelStateResponseSchema = typeof ChannelStateResponseSchema.infer

export const ChannelStateResponseFieldsSchema = type({
  'channel?': ChannelResponseSchema,
  'hidden?': type('boolean').describe('Whether this channel is hidden or not'),
  'hide_messages_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Messages before this date are hidden from the user'),
  members: type(ChannelMemberSchema).array().describe('List of channel members'),
  'membership?': ChannelMemberSchema.describe('Current user membership object'),
  messages: type(MessageSchema).array().describe('List of channel messages'),
  'pending_messages?': type(PendingMessageSchema)
    .array()
    .describe('Pending messages that this user has sent'),
  pinned_messages: type(MessageSchema).array().describe('List of pinned messages in the channel'),
  'read?': type(ReadSchema).array().describe('List of read states'),
  'watcher_count?': type('number').describe('Number of channel watchers'),
  'watchers?': type(UserObjectSchema).array().describe('List of user who is watching the channel'),
})

export type ChannelStateResponseFieldsSchema = typeof ChannelStateResponseFieldsSchema.infer

export const ChannelStopWatchingRequestSchema = type(
  type({ 'client_id?': 'string', 'connection_id?': 'string' }),
).or('null')

export type ChannelStopWatchingRequestSchema = typeof ChannelStopWatchingRequestSchema.infer

export const ChannelTruncatedEventSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
  }),
).or('null')

export type ChannelTruncatedEventSchema = typeof ChannelTruncatedEventSchema.infer

export const PolicyRequest1Schema = type({
  action: "'Deny' | 'Allow'",
  name: type('string').describe('User-friendly policy name'),
  owner: type('boolean').describe('Whether policy applies to resource owner or not'),
  priority: type('number >= 1 & number <= 999').describe('Policy priority'),
  resources: type('string[]').describe('List of resources to apply policy to'),
  roles: type('string[]').describe('List of roles to apply policy to'),
})

export type PolicyRequest1Schema = typeof PolicyRequest1Schema.infer

export const ChannelTypeConfigSchema = type(
  type({
    automod: "'disabled' | 'simple' | 'AI'",
    automod_behavior: "'flag' | 'block'",
    'automod_thresholds?': ThresholdsSchema,
    'blocklist?': 'string',
    'blocklist_behavior?': "'flag' | 'block'",
    commands: type(CommandSchema).array().describe('List of commands that channel supports'),
    connect_events: 'boolean',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    custom_events: 'boolean',
    grants: type({ '[string]': 'string[]' }),
    max_message_length: 'number <= 20000',
    message_retention: 'string',
    mutes: 'boolean',
    name: 'string',
    permissions: type(PolicyRequest1Schema).array(),
    push_notifications: 'boolean',
    quotes: 'boolean',
    reactions: 'boolean',
    read_events: 'boolean',
    reminders: 'boolean',
    replies: 'boolean',
    search: 'boolean',
    typing_events: 'boolean',
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    uploads: 'boolean',
    url_enrichment: 'boolean',
  }),
).or('null')

export type ChannelTypeConfigSchema = typeof ChannelTypeConfigSchema.infer

export const ChannelUnFrozenEventSchema = type({
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
})

export type ChannelUnFrozenEventSchema = typeof ChannelUnFrozenEventSchema.infer

export const ChannelUnmutedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
  }),
).or('null')

export type ChannelUnmutedEventSchema = typeof ChannelUnmutedEventSchema.infer

export const ChannelUpdatedEventSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'message?': MessageSchema,
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ChannelUpdatedEventSchema = typeof ChannelUpdatedEventSchema.infer

export const ChannelVisibleEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ChannelVisibleEventSchema = typeof ChannelVisibleEventSchema.infer

export const ChannelsResponseSchema = type(
  type({
    channels: type(ChannelStateResponseFieldsSchema).array().describe('List of channels'),
    duration: 'string',
  }),
).or('null')

export type ChannelsResponseSchema = typeof ChannelsResponseSchema.infer

export const CheckPushRequestSchema = type(
  type({
    'apn_template?': type('string').describe('Push message template for APN'),
    'firebase_data_template?': type('string').describe('Push message data template for Firebase'),
    'firebase_template?': type('string').describe('Push message template for Firebase'),
    'message_id?': type('string').describe('Message ID to send push notification for'),
    'push_provider_name?': type('string').describe('Name of push provider'),
    'push_provider_type?': type("'firebase' | 'apn' | 'huawei' | 'xiaomi'").describe(
      'Push provider type',
    ),
    'skip_devices?': type('boolean').describe("Don't require existing devices to render templates"),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type CheckPushRequestSchema = typeof CheckPushRequestSchema.infer

export const DeviceErrorInfoSchema = type({
  error_message: 'string',
  provider: 'string',
  provider_name: 'string',
})

export type DeviceErrorInfoSchema = typeof DeviceErrorInfoSchema.infer

export const CheckPushResponseSchema = type(
  type({
    'device_errors?': type({ '[string]': DeviceErrorInfoSchema }).describe(
      'Object with device errors',
    ),
    duration: 'string',
    'general_errors?': type('string[]').describe('List of general errors'),
    'rendered_apn_template?': 'string',
    'rendered_firebase_template?': 'string',
    'rendered_message?': type({ '[string]': 'string' }),
    'skip_devices?': type('boolean').describe("Don't require existing devices to render templates"),
  }),
).or('null')

export type CheckPushResponseSchema = typeof CheckPushResponseSchema.infer

export const CheckSQSRequestSchema = type(
  type({
    'sqs_key?': type('string').describe('AWS SQS access key'),
    'sqs_secret?': type('string').describe('AWS SQS key secret'),
    'sqs_url?': type('string').describe('AWS SQS endpoint URL'),
  }),
).or('null')

export type CheckSQSRequestSchema = typeof CheckSQSRequestSchema.infer

export const CheckSQSResponseSchema = type(
  type({
    'data?': type({ '[string]': 'unknown' }).describe('Error data'),
    duration: 'string',
    'error?': type('string').describe('Error text'),
    status: type("'ok' | 'error'").describe('Validation result'),
  }),
).or('null')

export type CheckSQSResponseSchema = typeof CheckSQSResponseSchema.infer

export const CommitMessageRequestSchema = type(type({})).or('null')

export type CommitMessageRequestSchema = typeof CommitMessageRequestSchema.infer

export const ConfigRequestSchema = type({
  app_certificate: 'string',
  app_id: 'string',
  'default_role?': "'attendee' | 'publisher' | 'subscriber' | 'admin'",
  'role_map?': type({ '[string]': 'string' }),
})

export type ConfigRequestSchema = typeof ConfigRequestSchema.infer

export const DeviceFieldsSchema = type({
  'id?': type('string').describe('Device ID'),
  'push_provider?': "'firebase' | 'apn' | 'huawei' | 'xiaomi'",
  'push_provider_name?': type('string').describe('Name of the push provider configuration'),
})

export type DeviceFieldsSchema = typeof DeviceFieldsSchema.infer

export const ConnectRequestSchema = type({
  'device?': DeviceFieldsSchema,
  user_details: UserObjectSchema,
})

export type ConnectRequestSchema = typeof ConnectRequestSchema.infer

export const CreateBlockListRequestSchema = type(
  type({
    name: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Block list name'),
    words: type('string[]').describe('List of words to block'),
  }),
)
  .or('null')
  .describe('Block list contains restricted words')

export type CreateBlockListRequestSchema = typeof CreateBlockListRequestSchema.infer

export const CreateCallRequestSchema = type(
  type({
    id: 'string',
    'options?': type({ '[string]': 'unknown' }),
    type: "'audio' | 'video'",
    'user?': UserObjectRequestSchema.describe(
      '**Server-side only**. User object which server acts upon',
    ),
    'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
  }),
).or('null')

export type CreateCallRequestSchema = typeof CreateCallRequestSchema.infer

export const CreateCallResponseSchema = type(
  type({
    'agora_app_id?': 'string',
    'agora_uid?': 'number',
    'call?': CallSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
    token: 'string',
  }),
).or('null')

export type CreateCallResponseSchema = typeof CreateCallResponseSchema.infer

export const CreateCampaignRequestSchema = type(type({ campaign: CampaignDataRequestSchema })).or(
  'null',
)

export type CreateCampaignRequestSchema = typeof CreateCampaignRequestSchema.infer

export const CreateCampaignResponseSchema = type(
  type({
    'campaign?': CampaignSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type CreateCampaignResponseSchema = typeof CreateCampaignResponseSchema.infer

export const PolicyRequestSchema = type({
  'action?': "'Deny' | 'Allow'",
  name: type('string').describe('User-friendly policy name'),
  'owner?': type('boolean').describe('Whether policy applies to resource owner or not'),
  priority: type('number >= 1 & number <= 999').describe('Policy priority'),
  'resources?': type('string[]').describe('List of resources to apply policy to'),
  'roles?': type('string[]').describe('List of roles to apply policy to'),
})

export type PolicyRequestSchema = typeof PolicyRequestSchema.infer

export const CreateChannelTypeRequestSchema = type(
  type({
    automod: type("'disabled' | 'simple' | 'AI'").describe('Enables automatic message moderation'),
    'automod_behavior?': type("'flag' | 'block'").describe('Sets behavior of automatic moderation'),
    'blocklist?': type('string').describe('Name of the blocklist to use'),
    'blocklist_behavior?': type("'flag' | 'block'").describe('Sets behavior of blocklist'),
    'commands?': type('string[]').describe('List of commands that channel supports'),
    'connect_events?': type('boolean').describe('Connect events support'),
    'custom_events?': type('boolean').describe('Enables custom events'),
    'grants?': type({ '[string]': 'string[]' }),
    'max_message_length?': type('number').describe('Number of maximum message characters'),
    'message_retention?': type('string').describe(
      "Number of days to keep messages. 'infinite' disables retention",
    ),
    'mutes?': type('boolean').describe('Enables mutes'),
    name: type('string').describe('Channel type name'),
    'permissions?': type(PolicyRequestSchema)
      .array()
      .describe('List of permissions for the channel type'),
    'push_notifications?': type('boolean').describe('Enables push notifications'),
    'reactions?': type('boolean').describe('Enables message reactions'),
    'read_events?': type('boolean').describe('Read events support'),
    'replies?': type('boolean').describe('Enables message replies (threads)'),
    'search?': type('boolean').describe('Enables message search'),
    'typing_events?': type('boolean').describe('Typing events support'),
    'uploads?': type('boolean').describe('Enables file uploads'),
    'url_enrichment?': type('boolean').describe('Enables URL enrichment'),
  }),
).or('null')

export type CreateChannelTypeRequestSchema = typeof CreateChannelTypeRequestSchema.infer

export const CreateChannelTypeResponseSchema = type(
  type({
    automod: "'disabled' | 'simple' | 'AI'",
    automod_behavior: "'flag' | 'block'",
    'automod_thresholds?': ThresholdsSchema,
    'blocklist?': 'string',
    'blocklist_behavior?': "'flag' | 'block'",
    commands: 'string[]',
    connect_events: 'boolean',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    custom_events: 'boolean',
    duration: 'string',
    grants: type({ '[string]': 'string[]' }),
    max_message_length: 'number <= 20000',
    message_retention: 'string',
    mutes: 'boolean',
    name: 'string',
    permissions: type(PolicyRequest1Schema).array(),
    push_notifications: 'boolean',
    quotes: 'boolean',
    reactions: 'boolean',
    read_events: 'boolean',
    reminders: 'boolean',
    replies: 'boolean',
    search: 'boolean',
    typing_events: 'boolean',
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    uploads: 'boolean',
    url_enrichment: 'boolean',
  }),
).or('null')

export type CreateChannelTypeResponseSchema = typeof CreateChannelTypeResponseSchema.infer

export const CreateCommandRequestSchema = type(
  type({
    'args?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Arguments help text, shown in commands auto-completion'),
    description: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Description, shown in commands auto-completion'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Unique command name'),
    'set?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Set name used for grouping commands'),
  }),
)
  .or('null')
  .describe('Represents custom chat command')

export type CreateCommandRequestSchema = typeof CreateCommandRequestSchema.infer

export const CreateCommandResponseSchema = type(
  type({
    'command?': CommandSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type CreateCommandResponseSchema = typeof CreateCommandResponseSchema.infer

export const CreateDeviceRequestSchema = type(
  type({
    'id?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    'push_provider?': "'firebase' | 'apn' | 'huawei' | 'xiaomi'",
    'push_provider_name?': 'string',
    'user?': UserObjectRequestSchema.describe(
      '**Server-side only**. User object which server acts upon',
    ),
    'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
  }),
).or('null')

export type CreateDeviceRequestSchema = typeof CreateDeviceRequestSchema.infer

export const CreateImportRequestSchema = type(
  type({ 'mode?': "'insert' | 'upsert'", path: 'string' }),
).or('null')

export type CreateImportRequestSchema = typeof CreateImportRequestSchema.infer

export const ImportTaskHistorySchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    next_state: 'string',
    prev_state: 'string',
  }),
).or('null')

export type ImportTaskHistorySchema = typeof ImportTaskHistorySchema.infer

export const ImportTaskSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  history: type(ImportTaskHistorySchema).array(),
  id: 'string',
  mode: 'string',
  path: 'string',
  'result?': 'unknown',
  'size?': 'number',
  state: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ImportTaskSchema = typeof ImportTaskSchema.infer

export const CreateImportResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'import_task?': ImportTaskSchema,
  }),
).or('null')

export type CreateImportResponseSchema = typeof CreateImportResponseSchema.infer

export const CreateImportURLRequestSchema = type(type({ 'filename?': 'string' })).or('null')

export type CreateImportURLRequestSchema = typeof CreateImportURLRequestSchema.infer

export const CreateImportURLResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    path: 'string',
    upload_url: 'string',
  }),
).or('null')

export type CreateImportURLResponseSchema = typeof CreateImportURLResponseSchema.infer

export const CreateRoleRequestSchema = type(
  type({
    name: type('string')
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
      .describe('Role name'),
  }),
).or('null')

export type CreateRoleRequestSchema = typeof CreateRoleRequestSchema.infer

export const RoleSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  custom: type('boolean').describe('Whether this is a custom role or built-in'),
  name: type('string').describe('Unique role name'),
  scopes: type('string[]').describe(
    'List of scopes where this role is currently present. `.app` means that role is present in app-level grants',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of the last update'),
})

export type RoleSchema = typeof RoleSchema.infer

export const CreateRoleResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    role: RoleSchema,
  }),
).or('null')

export type CreateRoleResponseSchema = typeof CreateRoleResponseSchema.infer

export const SegmentDataRequestSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  filter: type({ '[string]': 'unknown' }),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  type: "'user' | 'channel'",
})

export type SegmentDataRequestSchema = typeof SegmentDataRequestSchema.infer

export const CreateSegmentRequestSchema = type(type({ segment: SegmentDataRequestSchema })).or(
  'null',
)

export type CreateSegmentRequestSchema = typeof CreateSegmentRequestSchema.infer

export const SegmentSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  filter: type({ '[string]': 'unknown' }),
  id: 'string',
  in_use: 'boolean',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  size: 'number',
  status: 'string',
  type: "'user' | 'channel'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SegmentSchema = typeof SegmentSchema.infer

export const CreateSegmentResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'segment?': SegmentSchema,
  }),
).or('null')

export type CreateSegmentResponseSchema = typeof CreateSegmentResponseSchema.infer

export const DeactivateUserRequestSchema = type(
  type({
    'created_by_id?': type('string').describe('ID of the user who deactivated the user'),
    'mark_messages_deleted?': type('boolean').describe('Makes messages appear to be deleted'),
    user_id: 'string',
  }),
).or('null')

export type DeactivateUserRequestSchema = typeof DeactivateUserRequestSchema.infer

export const DeactivateUserResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'user?': UserObjectSchema,
  }),
).or('null')

export type DeactivateUserResponseSchema = typeof DeactivateUserResponseSchema.infer

export const DeactivateUsersRequestSchema = type(
  type({
    'created_by_id?': type('string').describe('ID of the user who deactivated the users'),
    'mark_messages_deleted?': type('boolean').describe('Makes messages appear to be deleted'),
    user_ids: type('string[]').describe('User IDs to deactivate'),
  }),
).or('null')

export type DeactivateUsersRequestSchema = typeof DeactivateUsersRequestSchema.infer

export const DeactivateUsersResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    task_id: 'string',
  }),
).or('null')

export type DeactivateUsersResponseSchema = typeof DeactivateUsersResponseSchema.infer

export const DeleteCampaignResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type DeleteCampaignResponseSchema = typeof DeleteCampaignResponseSchema.infer

export const DeleteChannelResponseSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type DeleteChannelResponseSchema = typeof DeleteChannelResponseSchema.infer

export const DeleteChannelsRequestSchema = type(
  type({
    'cids?': type('string[]').describe('All channels that should be deleted'),
    'hard_delete?': type('boolean').describe(
      'Specify if channels and all ressources should be hard deleted',
    ),
  }),
).or('null')

export type DeleteChannelsRequestSchema = typeof DeleteChannelsRequestSchema.infer

export const DeleteChannelsResultSchema = type(type({ 'error?': 'string', status: 'string' })).or(
  'null',
)

export type DeleteChannelsResultSchema = typeof DeleteChannelsResultSchema.infer

export const DeleteChannelsResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'result?': type({ '[string]': DeleteChannelsResultSchema }),
    'task_id?': 'string',
  }),
).or('null')

export type DeleteChannelsResponseSchema = typeof DeleteChannelsResponseSchema.infer

export const DeleteCommandResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    name: 'string',
  }),
).or('null')

export type DeleteCommandResponseSchema = typeof DeleteCommandResponseSchema.infer

export const DeleteSegmentResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type DeleteSegmentResponseSchema = typeof DeleteSegmentResponseSchema.infer

export const DeleteUserResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    task_id: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type DeleteUserResponseSchema = typeof DeleteUserResponseSchema.infer

export const DeleteUsersRequestSchema = type(
  type({
    'conversations?': type("'soft' | 'hard'").describe(
      "Conversation channels delete mode.\nConversation channel is any channel which only has two members one of which is the user being deleted.\n\n* null or empty string - doesn't delete any conversation channels\n* soft - marks all conversation channels as deleted (same effect as Delete Channels with 'hard' option disabled)\n* hard - deletes channel and all its data completely including messages (same effect as Delete Channels with 'hard' option enabled)\n",
    ),
    'messages?': type("'soft' | 'pruning' | 'hard'").describe(
      "Message delete mode.\n\n* null or empty string - doesn't delete user messages\n* soft - marks all user messages as deleted without removing any related message data\n* pruning - marks all user messages as deleted, nullifies message information and removes some message data such as reactions and flags\n* hard - deletes messages completely with all related information\n",
    ),
    'new_channel_owner_id?': 'string',
    'user?': type("'soft' | 'pruning' | 'hard'").describe(
      "User delete mode.\n\n* soft - marks user as deleted and retains all user data\n* pruning - marks user as deleted and nullifies user information\n* hard - deletes user completely. Requires 'hard' option for messages and conversations as well\n",
    ),
    user_ids: type('string[]').describe('IDs of users to delete'),
  }),
).or('null')

export type DeleteUsersRequestSchema = typeof DeleteUsersRequestSchema.infer

export const DeleteUsersResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    task_id: 'string',
  }),
).or('null')

export type DeleteUsersResponseSchema = typeof DeleteUsersResponseSchema.infer

export const DeviceSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'disabled?': type('boolean').describe('Whether device is disabled or not'),
    'disabled_reason?': type('string').describe('Reason explaining why device had been disabled'),
    id: 'string',
    push_provider: 'string',
    'push_provider_name?': 'string',
    user_id: 'string',
  }),
).or('null')

export type DeviceSchema = typeof DeviceSchema.infer

export const DeviceRequestSchema = type(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'disabled?': type('boolean').describe('Whether device is disabled or not'),
    'disabled_reason?': type('string').describe('Reason explaining why device had been disabled'),
    'id?': 'string',
    'push_provider?': 'string',
    'push_provider_name?': 'string',
    'user_id?': 'string',
  }),
).or('null')

export type DeviceRequestSchema = typeof DeviceRequestSchema.infer

export const ErrorResultSchema = type({
  description: 'unknown',
  'stacktrace?': 'string',
  type: 'string',
  'version?': 'string',
})

export type ErrorResultSchema = typeof ErrorResultSchema.infer

export const UserMuteSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of mute expiration'),
    'target?': UserObjectSchema.describe("User who's muted"),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectSchema.describe('Owner of channel mute'),
  }),
).or('null')

export type UserMuteSchema = typeof UserMuteSchema.infer

export const OwnUserSchema = type({
  banned: 'boolean',
  channel_mutes: type(ChannelMuteSchema).array(),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deactivated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  devices: type(DeviceSchema).array(),
  id: 'string',
  'invisible?': 'boolean',
  language: 'string',
  'last_active?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latest_hidden_channels?': 'string[]',
  mutes: type(UserMuteSchema).array(),
  online: 'boolean',
  'push_notifications?': PushNotificationSettingsSchema,
  role: 'string',
  'teams?': 'string[]',
  total_unread_count: 'number',
  unread_channels: 'number',
  unread_count: 'number',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'delete',
})

export type OwnUserSchema = typeof OwnUserSchema.infer

export const EventSchema = type({
  'automoderation?': type('boolean').describe('Only applicable to `message.flagged` BaseEvent.'),
  'automoderation_scores?': ModerationResponseSchema.describe(
    'Only applicable to `message.flagged` BaseEvent.',
  ),
  'channel?': ChannelResponseSchema,
  'channel_id?': 'string',
  'channel_type?': 'string',
  'cid?': type('string').describe('Channel CID (<type>:<id>)'),
  'connection_id?': type('string').describe('Only applicable to `health.check` BaseEvent'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  'created_by?': UserObjectSchema.describe(
    'User who issued moderation action. Only applicable to moderation-related events',
  ),
  'me?': OwnUserSchema,
  'member?': ChannelMemberSchema,
  'message?': MessageSchema,
  'parent_id?': type('string').describe('ID of thread. Used in typing events'),
  'reaction?': ReactionSchema,
  'reason?': type('string').describe('Ban reason. Only applicable to `user.banned` BaseEvent'),
  'team?': 'string',
  type: type('string').describe(
    'Event type. To use custom BaseEvent types see Custom Events documentation',
  ),
  'user?': UserObjectSchema,
  'user_id?': 'string',
  'watcher_count?': type('number').describe('Number of watchers who received this BaseEvent'),
  '+': 'delete',
}).describe('Represents an BaseEvent that happened in Stream Chat')

export type EventSchema = typeof EventSchema.infer

export const ModerationResponseRequestSchema = type({
  'action?': 'string',
  'explicit?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'spam?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'toxic?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type ModerationResponseRequestSchema = typeof ModerationResponseRequestSchema.infer

export const UserMuteRequestSchema = type(
  type({
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of creation'),
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of mute expiration'),
    'target?': UserObjectRequestSchema.describe("User who's muted"),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date/time of the last update'),
    'user?': UserObjectRequestSchema.describe('Owner of channel mute'),
  }),
).or('null')

export type UserMuteRequestSchema = typeof UserMuteRequestSchema.infer

export const OwnUserRequestSchema = type({
  'banned?': 'boolean',
  'channel_mutes?': type(ChannelMuteRequestSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deactivated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'devices?': type(DeviceRequestSchema).array(),
  'id?': 'string',
  'invisible?': 'boolean',
  'language?': 'string',
  'last_active?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'latest_hidden_channels?': 'string[]',
  'mutes?': type(UserMuteRequestSchema).array(),
  'online?': 'boolean',
  'push_notifications?': PushNotificationSettingsRequestSchema,
  'role?': 'string',
  'teams?': 'string[]',
  'total_unread_count?': 'number',
  'unread_channels?': 'number',
  'unread_count?': 'number',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'delete',
})

export type OwnUserRequestSchema = typeof OwnUserRequestSchema.infer

export const ReactionRequestSchema = type(
  type({
    'message_id?': type('string').describe('ID of a message user reacted to'),
    'score?': type('number').describe('Reaction score. If not specified reaction has score of 1'),
    type: type('string')
      .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
      .describe("The type of reaction (e.g. 'like', 'laugh', 'wow')"),
    'user?': UserObjectRequestSchema,
    'user_id?': type('string').describe('ID of a user who reacted to a message'),
    '+': 'delete',
  }),
)
  .or('null')
  .describe('Represents user reaction to a message')

export type ReactionRequestSchema = typeof ReactionRequestSchema.infer

export const MessageRequest1Schema = scope({
  AttachmentRequestSchema: AttachmentRequestSchema,
  ReactionRequestSchema: ReactionRequestSchema,
  UserObjectRequestSchema: UserObjectRequestSchema,
  MessageRequest1Schema: [
    {
      'attachments?': ['AttachmentRequestSchema[]', '@', 'Array of message attachments'],
      'before_message_send_failed?': [
        'boolean',
        '@',
        'Whether `before_message_send webhook` failed or not. Field is only accessible in push webhook',
      ],
      'cid?': ['string', '@', 'Channel unique identifier in <type>:<id> format'],
      'command?': ['string', '@', 'Contains provided slash command'],
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date/time of creation'),
      'deleted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date/time of deletion'),
      'html?': [
        'string',
        '@',
        'Contains HTML markup of the message. Can only be set when using server-side API',
      ],
      'i18n?': [
        { '[string]': 'string' },
        '@',
        'Object with translations. Key `language` contains the original language key. Other keys contain translations',
      ],
      'id?': ['string', '@', 'Message ID is unique string identifier of the message'],
      'image_labels?': [{ '[string]': 'string[]' }, '@', 'Contains image moderation information'],
      'latest_reactions?': [
        'ReactionRequestSchema[]',
        '@',
        'List of 10 latest reactions to this message',
      ],
      'mentioned_users?': ['UserObjectRequestSchema[]', '@', 'List of mentioned users'],
      mml: [
        'string',
        '@',
        'Should be empty if `text` is provided. Can only be set when using server-side API',
      ],
      'own_reactions?': [
        'ReactionRequestSchema[]',
        '@',
        'List of 10 latest reactions of authenticated user to this message',
      ],
      'parent_id?': ['string', '@', 'ID of parent message (thread)'],
      'pin_expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date when pinned message expires'),
      'pinned?': ['boolean', '@', 'Whether message is pinned or not'],
      'pinned_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date when message got pinned'),
      'pinned_by?': ['UserObjectRequestSchema', '@', 'Contains user who pinned the message'],
      'quoted_message?': ['MessageRequest1Schema', '@', 'Contains quoted message'],
      'quoted_message_id?': 'string',
      'reaction_counts?': [
        { '[string]': 'number' },
        '@',
        'An object containing number of reactions of each type. Key: reaction type (string), value: number of reactions (int)',
      ],
      'reaction_scores?': [
        { '[string]': 'number' },
        '@',
        'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
      ],
      'reply_count?': ['number', '@', 'Number of replies to this message'],
      'shadowed?': ['boolean', '@', 'Whether the message was shadowed or not'],
      'show_in_channel?': [
        'boolean',
        '@',
        'Whether thread reply should be shown in the channel as well',
      ],
      'silent?': ['boolean', '@', 'Whether message is silent or not'],
      text: ['string', '@', 'Text of the message. Should be empty if `mml` is provided'],
      'thread_participants?': [
        'UserObjectRequestSchema[]',
        '@',
        'List of users who participate in thread',
      ],
      'type?': [
        "'regular' | 'ephemeral' | 'error' | 'reply' | 'system' | 'deleted'",
        '@',
        'Contains type of the message',
      ],
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date/time of the last update'),
      'user?': [
        'UserObjectRequestSchema',
        '@',
        'Sender of the message. Required when using server-side API',
      ],
      '+': 'delete',
    },
    '@',
    'Represents any chat message',
  ],
}).export().MessageRequest1Schema

export type MessageRequest1Schema = typeof MessageRequest1Schema.infer

export const EventRequestSchema = type({
  'automoderation?': type('boolean').describe('Only applicable to `message.flagged` BaseEvent.'),
  'automoderation_scores?': ModerationResponseRequestSchema.describe(
    'Only applicable to `message.flagged` BaseEvent.',
  ),
  'channel?': ChannelResponseRequestSchema,
  'channel_id?': 'string',
  'channel_type?': 'string',
  'cid?': type('string').describe('Channel CID (<type>:<id>)'),
  'connection_id?': type('string').describe('Only applicable to `health.check` BaseEvent'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  'created_by?': UserObjectRequestSchema.describe(
    'User who issued moderation action. Only applicable to moderation-related events',
  ),
  'me?': OwnUserRequestSchema,
  'member?': ChannelMemberRequestSchema,
  'message?': MessageRequest1Schema,
  'parent_id?': type('string').describe('ID of thread. Used in typing events'),
  'reaction?': ReactionRequestSchema,
  'reason?': type('string').describe('Ban reason. Only applicable to `user.banned` BaseEvent'),
  'team?': 'string',
  type: type('string').describe(
    'Event type. To use custom BaseEvent types see Custom Events documentation',
  ),
  'user?': UserObjectRequestSchema,
  'user_id?': 'string',
  'watcher_count?': type('number').describe('Number of watchers who received this BaseEvent'),
  '+': 'delete',
}).describe('Represents an BaseEvent that happened in Stream Chat')

export type EventRequestSchema = typeof EventRequestSchema.infer

export const EventResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'event?': EventSchema,
  }),
).or('null')

export type EventResponseSchema = typeof EventResponseSchema.infer

export const ExportChannelsRequestSchema = type(
  type({
    'channels?': type(ChannelExportRequestSchema).array().describe('Export options for channels'),
    'clear_deleted_message_text?': type('boolean').describe(
      'Set if deleted message text should be cleared',
    ),
    'export_users?': 'boolean',
    'include_truncated_messages?': type('boolean').describe(
      'Set if you want to include truncated messages',
    ),
    'version?': 'string',
  }),
).or('null')

export type ExportChannelsRequestSchema = typeof ExportChannelsRequestSchema.infer

export const ExportChannelsResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    task_id: 'string',
  }),
).or('null')

export type ExportChannelsResponseSchema = typeof ExportChannelsResponseSchema.infer

export const ExportChannelsResultSchema = type({
  'path?': type('string').describe('S3 path of result'),
  's3_bucket_name?': type('string').describe('S3 bucket name result'),
  url: type('string').describe('URL of result'),
})

export type ExportChannelsResultSchema = typeof ExportChannelsResultSchema.infer

export const ExportUserResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'messages?': type(MessageSchema).array(),
    'reactions?': type(ReactionSchema).array(),
    'user?': UserObjectSchema,
  }),
).or('null')

export type ExportUserResponseSchema = typeof ExportUserResponseSchema.infer

export const ExportUsersRequestSchema = type(type({ user_ids: 'string[]' })).or('null')

export type ExportUsersRequestSchema = typeof ExportUsersRequestSchema.infer

export const ExportUsersResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    task_id: 'string',
  }),
).or('null')

export type ExportUsersResponseSchema = typeof ExportUsersResponseSchema.infer

export const FileDeleteResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type FileDeleteResponseSchema = typeof FileDeleteResponseSchema.infer

export const FileUploadConfigRequestSchema = type({
  'allowed_file_extensions?': 'string[]',
  'allowed_mime_types?': 'string[]',
  'blocked_file_extensions?': 'string[]',
  'blocked_mime_types?': 'string[]',
})

export type FileUploadConfigRequestSchema = typeof FileUploadConfigRequestSchema.infer

export const OnlyUserIDRequestSchema = type({ id: 'string' })

export type OnlyUserIDRequestSchema = typeof OnlyUserIDRequestSchema.infer

export const FileUploadRequestSchema = type(
  type({
    'file?': type('string').describe('file field'),
    'user?': OnlyUserIDRequestSchema.describe('user for the request **server side only**'),
  }),
).or('null')

export type FileUploadRequestSchema = typeof FileUploadRequestSchema.infer

export const FileUploadResponseSchema = type(
  type({
    duration: 'string',
    'file?': type('string').describe(
      'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
    ),
    'thumb_url?': type('string').describe(
      'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
    ),
  }),
).or('null')

export type FileUploadResponseSchema = typeof FileUploadResponseSchema.infer

export const FirebaseConfigRequestSchema = type({
  'Disabled?': 'boolean',
  'apn_template?': 'string',
  'credentials_json?': 'string',
  'data_template?': 'string',
  'notification_template?': 'string',
  'server_key?': 'string',
})

export type FirebaseConfigRequestSchema = typeof FirebaseConfigRequestSchema.infer

export const FlagDetailsSchema = type({ 'automod?': AutomodDetailsSchema, '+': 'delete' })

export type FlagDetailsSchema = typeof FlagDetailsSchema.infer

export const FlagSchema = type({
  'approved_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the approval'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of creation'),
  created_by_automod: 'boolean',
  'details?': FlagDetailsSchema,
  'rejected_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the rejection'),
  'reviewed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the review'),
  'target_message?': MessageSchema,
  'target_message_id?': type('string').describe('ID of flagged message'),
  'target_user?': UserObjectSchema.describe('Flagged user'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time of the last update'),
  'user?': UserObjectSchema.describe('User who flagged a message or a user'),
}).describe('Contains information about flagged user or message')

export type FlagSchema = typeof FlagSchema.infer

export const FlagRequestSchema = type(
  type({
    'target_message_id?': type('string').describe('ID of the message when reporting a message'),
    'target_user_id?': type('string').describe('ID of the user when reporting a user'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type FlagRequestSchema = typeof FlagRequestSchema.infer

export const FlagResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'flag?': FlagSchema,
  }),
).or('null')

export type FlagResponseSchema = typeof FlagResponseSchema.infer

export const GetApplicationResponseSchema = type(
  type({
    app: AppSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type GetApplicationResponseSchema = typeof GetApplicationResponseSchema.infer

export const GetBlockListResponseSchema = type(
  type({
    'blocklist?': BlockListSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type GetBlockListResponseSchema = typeof GetBlockListResponseSchema.infer

export const GetCallTokenRequestSchema = type(
  type({
    'user?': UserObjectRequestSchema.describe(
      '**Server-side only**. User object which server acts upon',
    ),
    'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
  }),
).or('null')

export type GetCallTokenRequestSchema = typeof GetCallTokenRequestSchema.infer

export const GetCallTokenResponseSchema = type(
  type({
    'agora_app_id?': 'string',
    'agora_uid?': 'number',
    duration: type('string').describe('Duration of the request in human-readable format'),
    token: 'string',
  }),
).or('null')

export type GetCallTokenResponseSchema = typeof GetCallTokenResponseSchema.infer

export const GetCommandResponseSchema = type(
  type({
    args: 'string',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    description: 'string',
    duration: 'string',
    name: 'string',
    set: 'string',
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
).or('null')

export type GetCommandResponseSchema = typeof GetCommandResponseSchema.infer

export const PermissionSchema = type({
  action: type('string').describe('Action name this permission is for (e.g. SendMessage)'),
  'condition?': type({ '[string]': 'unknown' }).describe(
    'MongoDB style condition which decides whether or not the permission is granted',
  ),
  custom: type('boolean').describe('Whether this is a custom permission or built-in'),
  description: type('string').describe('Description of the permission'),
  id: type('string').describe('Unique permission ID'),
  level: type("'app' | 'channel'").describe(
    'Level at which permission could be applied (app or channel)',
  ),
  name: type('string').describe('Name of the permission'),
  owner: type('boolean').describe('Whether this permission applies to resource owner or not'),
  same_team: type('boolean').describe(
    'Whether this permission applies to teammates (multi-tenancy mode only)',
  ),
  tags: type('string[]').describe('List of tags of the permission'),
})

export type PermissionSchema = typeof PermissionSchema.infer

export const GetCustomPermissionResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    permission: PermissionSchema,
  }),
).or('null')

export type GetCustomPermissionResponseSchema = typeof GetCustomPermissionResponseSchema.infer

export const GetExportChannelsStatusResponseSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    duration: 'string',
    'error?': ErrorResultSchema.describe('Contains task error in case of failure'),
    'result?': ExportChannelsResultSchema.describe('Contains task result in case of success'),
    status: 'string',
    task_id: 'string',
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
).or('null')

export type GetExportChannelsStatusResponseSchema =
  typeof GetExportChannelsStatusResponseSchema.infer

export const GetImportResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'import_task?': ImportTaskSchema,
  }),
).or('null')

export type GetImportResponseSchema = typeof GetImportResponseSchema.infer

export const GetManyMessagesResponseSchema = type(
  type({ duration: 'string', messages: type(MessageSchema).array().describe('List of messages') }),
).or('null')

export type GetManyMessagesResponseSchema = typeof GetManyMessagesResponseSchema.infer

export const GetOGResponseSchema = type(
  type({
    'actions?': type(ActionSchema).array(),
    'asset_url?': type('string').describe('URL of detected video or audio'),
    'author_icon?': 'string',
    'author_link?': type('string').describe('og:site'),
    'author_name?': type('string').describe('og:site_name'),
    'color?': 'string',
    duration: 'string',
    'fallback?': 'string',
    'fields?': type(FieldSchema).array(),
    'footer?': 'string',
    'footer_icon?': 'string',
    'giphy?': ImagesSchema,
    'image_url?': type('string').describe('URL of detected image'),
    'og_scrape_url?': type('string').describe('extracted url from the text'),
    'original_height?': 'number',
    'original_width?': 'number',
    'pretext?': 'string',
    'text?': type('string').describe('og:description'),
    'thumb_url?': type('string').describe('URL of detected thumb image'),
    'title?': type('string').describe('og:title'),
    'title_link?': type('string').describe('og:url'),
    'type?': type('string').describe('Attachment type, could be empty, image, audio or video'),
    '+': 'delete',
  }),
).or('null')

export type GetOGResponseSchema = typeof GetOGResponseSchema.infer

export const LimitInfoSchema = type({
  limit: type('number').describe('The maximum number of calls allowed for the time window'),
  remaining: type('number').describe('The number of remaining calls in the current window'),
  reset: type('number').describe('The Unix timestamp of the next window'),
})

export type LimitInfoSchema = typeof LimitInfoSchema.infer

export const GetRateLimitsResponseSchema = type(
  type({
    'android?': type({ '[string]': LimitInfoSchema }).describe(
      'Map of endpoint rate limits for the Android platform',
    ),
    duration: 'string',
    'ios?': type({ '[string]': LimitInfoSchema }).describe(
      'Map of endpoint rate limits for the iOS platform',
    ),
    'server_side?': type({ '[string]': LimitInfoSchema }).describe(
      'Map of endpoint rate limits for the server-side platform',
    ),
    'web?': type({ '[string]': LimitInfoSchema }).describe(
      'Map of endpoint rate limits for the web platform',
    ),
  }),
).or('null')

export type GetRateLimitsResponseSchema = typeof GetRateLimitsResponseSchema.infer

export const GetReactionsResponseSchema = type(
  type({
    duration: 'string',
    reactions: type(ReactionSchema).array().describe('List of reactions'),
  }),
).or('null')

export type GetReactionsResponseSchema = typeof GetReactionsResponseSchema.infer

export const GetRepliesResponseSchema = type(
  type({ duration: 'string', messages: type(MessageSchema).array().describe('List of messages') }),
).or('null')

export type GetRepliesResponseSchema = typeof GetRepliesResponseSchema.infer

export const GetTaskResponseSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    duration: 'string',
    'error?': ErrorResultSchema.describe('Error produced by task'),
    'result?': type({ '[string]': 'unknown' }).describe('Result produced by task after completion'),
    status: type('string').describe('Current status of task'),
    task_id: type('string').describe('ID of task'),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
).or('null')

export type GetTaskResponseSchema = typeof GetTaskResponseSchema.infer

export const GuestRequestSchema = type(type({ user: UserObjectRequestSchema })).or('null')

export type GuestRequestSchema = typeof GuestRequestSchema.infer

export const GuestResponseSchema = type(
  type({
    access_token: type('string').describe('Authentication token to use for guest user'),
    duration: 'string',
    'user?': UserObjectSchema.describe('Created user object'),
  }),
).or('null')

export type GuestResponseSchema = typeof GuestResponseSchema.infer

export const HealthCheckEventSchema = type({
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'me?': OwnUserSchema,
  type: 'string',
})

export type HealthCheckEventSchema = typeof HealthCheckEventSchema.infer

export const HideChannelRequestSchema = type(
  type({
    'clear_history?': type('boolean').describe(
      'Whether to clear message history of the channel or not',
    ),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type HideChannelRequestSchema = typeof HideChannelRequestSchema.infer

export const HideChannelResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type HideChannelResponseSchema = typeof HideChannelResponseSchema.infer

export const HuaweiConfigRequestSchema = type({
  'Disabled?': 'boolean',
  'id?': 'string',
  'secret?': 'string',
})

export type HuaweiConfigRequestSchema = typeof HuaweiConfigRequestSchema.infer

export const ImageSizeSchema = type({
  crop: type("'top' | 'bottom' | 'left' | 'right' | 'center'").describe('Crop mode'),
  height: type('number').describe('Target image height'),
  resize: type("'clip' | 'crop' | 'scale' | 'fill'").describe('Resize method'),
  width: type('number').describe('Target image width'),
})

export type ImageSizeSchema = typeof ImageSizeSchema.infer

export const ImageSizeRequestSchema = type({
  'crop?': type("'top' | 'bottom' | 'left' | 'right' | 'center'").describe('Crop mode'),
  'height?': type('number').describe('Target image height'),
  'resize?': type("'clip' | 'crop' | 'scale' | 'fill'").describe('Resize method'),
  'width?': type('number').describe('Target image width'),
})

export type ImageSizeRequestSchema = typeof ImageSizeRequestSchema.infer

export const ImageUploadRequestSchema = type(
  type({
    'file?': 'string',
    'upload_sizes?': type(ImageSizeRequestSchema)
      .array()
      .describe('field with JSON-encoded array of image size configurations'),
    'user?': OnlyUserIDRequestSchema,
  }),
).or('null')

export type ImageUploadRequestSchema = typeof ImageUploadRequestSchema.infer

export const ImageUploadResponseSchema = type(
  type({
    duration: 'string',
    'file?': type('string').describe(
      'URL to the uploaded asset. Should be used to put to `asset_url` attachment field',
    ),
    'thumb_url?': type('string').describe(
      'URL of the file thumbnail for supported file formats. Should be put to `thumb_url` attachment field',
    ),
    'upload_sizes?': type(ImageSizeSchema).array(),
  }),
).or('null')

export type ImageUploadResponseSchema = typeof ImageUploadResponseSchema.infer

export const ListBlockListResponseSchema = type(
  type({
    blocklists: type(BlockListSchema).array(),
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type ListBlockListResponseSchema = typeof ListBlockListResponseSchema.infer

export const ListChannelTypesResponseSchema = type(
  type({
    channel_types: type({ '[string]': ChannelTypeConfigSchema }).describe(
      'Object with all channel types',
    ),
    duration: 'string',
  }),
).or('null')

export type ListChannelTypesResponseSchema = typeof ListChannelTypesResponseSchema.infer

export const ListCommandsResponseSchema = type(
  type({
    commands: type(CommandSchema).array(),
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type ListCommandsResponseSchema = typeof ListCommandsResponseSchema.infer

export const ListDevicesResponseSchema = type(
  type({ devices: type(DeviceSchema).array().describe('List of devices'), duration: 'string' }),
).or('null')

export type ListDevicesResponseSchema = typeof ListDevicesResponseSchema.infer

export const ListImportsResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    import_tasks: type(ImportTaskSchema).array(),
  }),
).or('null')

export type ListImportsResponseSchema = typeof ListImportsResponseSchema.infer

export const ListPermissionsResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    permissions: type(PermissionSchema).array(),
  }),
).or('null')

export type ListPermissionsResponseSchema = typeof ListPermissionsResponseSchema.infer

export const ListPushProvidersResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    push_providers: type(PushProviderSchema).array(),
  }),
).or('null')

export type ListPushProvidersResponseSchema = typeof ListPushProvidersResponseSchema.infer

export const ListRolesResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    roles: type(RoleSchema).array(),
  }),
).or('null')

export type ListRolesResponseSchema = typeof ListRolesResponseSchema.infer

export const MarkChannelsReadRequestSchema = type(
  type({ 'user?': UserObjectRequestSchema, 'user_id?': 'string' }),
).or('null')

export type MarkChannelsReadRequestSchema = typeof MarkChannelsReadRequestSchema.infer

export const MarkReadRequestSchema = type(
  type({
    'message_id?': type('string').describe(
      'ID of the message that is considered last read by client',
    ),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type MarkReadRequestSchema = typeof MarkReadRequestSchema.infer

export const MarkReadResponseSchema = type(
  type({ duration: 'string', 'event?': EventSchema.describe('Mark read event') }),
).or('null')

export type MarkReadResponseSchema = typeof MarkReadResponseSchema.infer

export const MarkUnreadRequestSchema = type(
  type({
    message_id: type('string').describe(
      'ID of the message from where the channel is marked unread',
    ),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type MarkUnreadRequestSchema = typeof MarkUnreadRequestSchema.infer

export const MemberAddedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'member?': ChannelMemberSchema,
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MemberAddedEventSchema = typeof MemberAddedEventSchema.infer

export const MemberRemovedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'member?': ChannelMemberSchema,
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MemberRemovedEventSchema = typeof MemberRemovedEventSchema.infer

export const MemberUpdatedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'member?': ChannelMemberSchema,
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MemberUpdatedEventSchema = typeof MemberUpdatedEventSchema.infer

export const MembersResponseSchema = type(
  type({
    duration: 'string',
    members: type(ChannelMemberSchema).array().describe('List of found members'),
  }),
).or('null')

export type MembersResponseSchema = typeof MembersResponseSchema.infer

export const MessageActionRequestSchema = type(
  type({
    'ID?': 'string',
    form_data: type({ '[string]': 'string' }).describe('Data to execute command with'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type MessageActionRequestSchema = typeof MessageActionRequestSchema.infer

export const MessageDeletedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    hard_delete: 'boolean',
    'message?': MessageSchema,
    'team?': 'string',
    'thread_participants?': type(UserObjectSchema).array(),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MessageDeletedEventSchema = typeof MessageDeletedEventSchema.infer

export const MessageFlagSchema = type(
  type({
    'approved_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    created_by_automod: 'boolean',
    'message?': MessageSchema,
    'moderation_result?': MessageModerationResultSchema,
    'rejected_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'reviewed_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'reviewed_by?': UserObjectSchema,
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'user?': UserObjectSchema,
  }),
).or('null')

export type MessageFlagSchema = typeof MessageFlagSchema.infer

export const MessageFlaggedEventSchema = type(
  type({
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'flag?': FlagSchema,
    'message?': MessageSchema,
    'thread_participants?': type(UserObjectSchema).array(),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MessageFlaggedEventSchema = typeof MessageFlaggedEventSchema.infer

export const MessageNewEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'message?': MessageSchema,
    'team?': 'string',
    'thread_participants?': type(UserObjectSchema).array(),
    type: 'string',
    'user?': UserObjectSchema,
    watcher_count: 'number',
  }),
).or('null')

export type MessageNewEventSchema = typeof MessageNewEventSchema.infer

export const MessageReadEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MessageReadEventSchema = typeof MessageReadEventSchema.infer

export const MessageRequestSchema = type({
  attachments: type(AttachmentRequestSchema).array().describe('Array of message attachments'),
  'cid?': type('number[]').describe('Channel unique identifier in <type>:<id> format'),
  'html?': type('string').describe(
    'Contains HTML markup of the message. Can only be set when using server-side API',
  ),
  'id?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Message ID is unique string identifier of the message'),
  'mentioned_users?': type('string[]').describe('List of mentioned users'),
  'mml?': type('string').describe(
    'Should be empty if `text` is provided. Can only be set when using server-side API',
  ),
  'parent?': 'number[]',
  'parent_id?': type('string').describe('ID of parent message (thread)'),
  'pin_expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when pinned message expires'),
  'pinned?': type('boolean').describe('Whether message is pinned or not'),
  'pinned_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date when message got pinned'),
  'pinned_by?': type('number[]').describe('Contains user who pinned the message'),
  'quoted_message_id?': 'string',
  'reaction_scores?': type('number[]').describe(
    'An object containing scores of reactions of each type. Key: reaction type (string), value: total score of reactions (int)',
  ),
  'show_in_channel?': type('boolean').describe(
    'Whether thread reply should be shown in the channel as well',
  ),
  'silent?': type('boolean').describe('Whether message is silent or not'),
  'text?': type('string').describe('Text of the message. Should be empty if `mml` is provided'),
  'user?': UserObjectRequestSchema.describe(
    'Sender of the message. Required when using server-side API',
  ),
  'user_id?': 'string',
  '+': 'delete',
}).describe('Represents any chat message')

export type MessageRequestSchema = typeof MessageRequestSchema.infer

export const MessageResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'message?': MessageSchema,
  }),
).or('null')

export type MessageResponseSchema = typeof MessageResponseSchema.infer

export const MessageUnblockedEventSchema = type({
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'message?': MessageSchema,
  'thread_participants?': type(UserObjectSchema).array(),
  type: 'string',
  'user?': UserObjectSchema,
})

export type MessageUnblockedEventSchema = typeof MessageUnblockedEventSchema.infer

export const MessageUpdatedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'message?': MessageSchema,
    'team?': 'string',
    'thread_participants?': type(UserObjectSchema).array(),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type MessageUpdatedEventSchema = typeof MessageUpdatedEventSchema.infer

export const MessageWithPendingMetadataResponseSchema = type(
  type({
    duration: 'string',
    'message?': MessageSchema,
    'pending_message_metadata?': type({ '[string]': 'string' }).describe(
      'Metadata attached to a message while it is pending',
    ),
  }),
).or('null')

export type MessageWithPendingMetadataResponseSchema =
  typeof MessageWithPendingMetadataResponseSchema.infer

export const MuteChannelRequestSchema = type(
  type({
    channel_cids: type('string[]').describe('Channel CIDs to mute (if multiple channels)'),
    'expiration?': type('number').describe('Duration of mute in milliseconds'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
    channel_cid: 'unknown',
  }),
).or('null')

export type MuteChannelRequestSchema = typeof MuteChannelRequestSchema.infer

export const MuteChannelResponseSchema = type(
  type({
    'channel_mute?': ChannelMuteSchema.describe(
      'Object with channel mute (if one channel was muted)',
    ),
    'channel_mutes?': type(ChannelMuteSchema)
      .array()
      .describe('Object with mutes (if multiple channels were muted)'),
    duration: 'string',
    'own_user?': OwnUserSchema.describe('Authorized user object with fresh mutes information'),
  }),
).or('null')

export type MuteChannelResponseSchema = typeof MuteChannelResponseSchema.infer

export const MuteUserRequestSchema = type(
  type({
    target_ids: type('string[]').describe('User IDs to mute (if multiple users)'),
    'timeout?': type('number >= 0').describe('Duration of mute in minutes'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
    target_id: 'unknown',
  }),
).or('null')

export type MuteUserRequestSchema = typeof MuteUserRequestSchema.infer

export const MuteUserResponseSchema = type(
  type({
    duration: 'string',
    'mute?': UserMuteSchema.describe('Object with user mute (if one user was muted)'),
    'mutes?': type(UserMuteSchema)
      .array()
      .describe('Object with mutes (if multiple users were muted)'),
    'own_user?': OwnUserSchema.describe('Authorized user object with fresh mutes information'),
  }),
).or('null')

export type MuteUserResponseSchema = typeof MuteUserResponseSchema.infer

export const NotificationAddedToChannelEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'member?': ChannelMemberSchema,
  type: 'string',
})

export type NotificationAddedToChannelEventSchema =
  typeof NotificationAddedToChannelEventSchema.infer

export const NotificationChannelDeletedEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team?': 'string',
  type: 'string',
})

export type NotificationChannelDeletedEventSchema =
  typeof NotificationChannelDeletedEventSchema.infer

export const NotificationChannelMutesUpdatedEventSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  me: OwnUserSchema,
  type: 'string',
})

export type NotificationChannelMutesUpdatedEventSchema =
  typeof NotificationChannelMutesUpdatedEventSchema.infer

export const NotificationChannelTruncatedEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
})

export type NotificationChannelTruncatedEventSchema =
  typeof NotificationChannelTruncatedEventSchema.infer

export const NotificationInviteAcceptedEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'member?': ChannelMemberSchema,
  type: 'string',
  'user?': UserObjectSchema,
})

export type NotificationInviteAcceptedEventSchema =
  typeof NotificationInviteAcceptedEventSchema.infer

export const NotificationInviteRejectedEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'member?': ChannelMemberSchema,
  type: 'string',
  'user?': UserObjectSchema,
})

export type NotificationInviteRejectedEventSchema =
  typeof NotificationInviteRejectedEventSchema.infer

export const NotificationInvitedEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'member?': ChannelMemberSchema,
  type: 'string',
  'user?': UserObjectSchema,
})

export type NotificationInvitedEventSchema = typeof NotificationInvitedEventSchema.infer

export const NotificationMarkReadEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team?': 'string',
  total_unread_count: 'number',
  type: 'string',
  unread_channels: 'number',
  unread_count: 'number',
  'user?': UserObjectSchema,
})

export type NotificationMarkReadEventSchema = typeof NotificationMarkReadEventSchema.infer

export const NotificationMarkUnreadEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team?': 'string',
  total_unread_count: 'number',
  type: 'string',
  unread_channels: 'number',
  unread_count: 'number',
  'user?': UserObjectSchema,
})

export type NotificationMarkUnreadEventSchema = typeof NotificationMarkUnreadEventSchema.infer

export const NotificationMutesUpdatedEventSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  me: OwnUserSchema,
  type: 'string',
})

export type NotificationMutesUpdatedEventSchema = typeof NotificationMutesUpdatedEventSchema.infer

export const NotificationNewMessageEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  message: MessageSchema,
  'team?': 'string',
  type: 'string',
})

export type NotificationNewMessageEventSchema = typeof NotificationNewMessageEventSchema.infer

export const NotificationRemovedFromChannelEventSchema = type({
  'channel?': ChannelResponseSchema,
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'member?': ChannelMemberSchema,
  type: 'string',
  'user?': UserObjectSchema,
})

export type NotificationRemovedFromChannelEventSchema =
  typeof NotificationRemovedFromChannelEventSchema.infer

export const PushConfigRequestSchema = type({
  'offline_only?': 'boolean',
  'version?': "'v1' | 'v2'",
})

export type PushConfigRequestSchema = typeof PushConfigRequestSchema.infer

export const PushProviderRequestSchema = type({
  'apn_auth_key?': 'string',
  'apn_auth_type?': 'string',
  'apn_development?': 'boolean',
  'apn_host?': 'string',
  'apn_key_id?': 'string',
  'apn_notification_template?': 'string',
  'apn_p12_cert?': 'string',
  'apn_team_id?': 'string',
  'apn_topic?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'disabled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'disabled_reason?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'firebase_apn_template?': 'string',
  'firebase_credentials?': 'string',
  'firebase_data_template?': 'string',
  'firebase_notification_template?': 'string',
  'firebase_server_key?': 'string',
  'huawei_app_id?': 'string',
  'huawei_app_secret?': 'string',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
  'type?': 'number',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'xiaomi_app_secret?': 'string',
  'xiaomi_package_name?': 'string',
})

export type PushProviderRequestSchema = typeof PushProviderRequestSchema.infer

export const SortParamSchema = type(type({ 'direction?': 'number', 'field?': 'string' })).or('null')

export type SortParamSchema = typeof SortParamSchema.infer

export const QueryBannedUsersRequestSchema = type({
  'created_at_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_after_or_equal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_before_or_equal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  filter_conditions: type({ '[string]': 'unknown' }),
  'limit?': 'number <= 300',
  'offset?': 'number <= 10000',
  'sort?': type(SortParamSchema).array(),
  'user?': UserObjectSchema.describe('**Server-side only**. User object which server acts upon'),
  'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
})

export type QueryBannedUsersRequestSchema = typeof QueryBannedUsersRequestSchema.infer

export const QueryBannedUsersResponseSchema = type(
  type({
    bans: type(BanResponseSchema).array(),
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type QueryBannedUsersResponseSchema = typeof QueryBannedUsersResponseSchema.infer

export const QueryCampaignsRequestSchema = type({
  filter_conditions: type({ '[string]': 'unknown' }),
  'limit?': 'number >= 1 & number <= 20',
  'sort?': CampaignSortSchema,
})

export type QueryCampaignsRequestSchema = typeof QueryCampaignsRequestSchema.infer

export const QueryCampaignsResponseSchema = type(
  type({
    campaigns: type(CampaignSchema).array(),
    channels: type({ '[string]': ChannelSchema }),
    duration: type('string').describe('Duration of the request in human-readable format'),
    segments: type({ '[string]': SegmentSchema }),
    users: type({ '[string]': UserObjectSchema }),
  }),
).or('null')

export type QueryCampaignsResponseSchema = typeof QueryCampaignsResponseSchema.infer

export const SortParamRequestSchema = type(type({ 'direction?': 'number', 'field?': 'string' })).or(
  'null',
)

export type SortParamRequestSchema = typeof SortParamRequestSchema.infer

export const QueryChannelsRequestSchema = type(
  type({
    'client_id?': 'string',
    'connection_id?': 'string',
    'filter_conditions?': type({ '[string]': 'unknown' }),
    'limit?': type('number').describe('Number of channels to limit'),
    'member_limit?': type('number >= 0 & number <= 100').describe('Number of members to limit'),
    'message_limit?': type('number >= 0').describe('Number of messages to limit'),
    'offset?': type('number').describe('Channel pagination offset'),
    'presence?': 'boolean',
    sort: type(SortParamRequestSchema).array().describe('List of sort parameters'),
    'state?': type('boolean').describe('Whether to update channel state or not'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
    'watch?': type('boolean').describe('Whether to start watching found channels or not'),
  }),
).or('null')

export type QueryChannelsRequestSchema = typeof QueryChannelsRequestSchema.infer

export const QueryMembersRequestSchema = type({
  'created_at_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_after_or_equal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_before?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at_before_or_equal?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  filter_conditions: type({ '[string]': 'unknown' }).describe('Filter to apply to members'),
  'id?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID to interact with'),
  'limit?': type('number >= 0 & number <= 300').describe('Number of records to return'),
  'members?': type(ChannelMemberSchema)
    .array()
    .describe('List of members to search in distinct channels'),
  'offset?': type('number <= 10000').describe('Number of records to offset'),
  'sort?': type(SortParamSchema).array().describe('Array of sort parameters'),
  type: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel type to interact with'),
  'user?': UserObjectSchema,
  'user_id?': 'string',
  'user_id_gt?': 'string',
  'user_id_gte?': 'string',
  'user_id_lt?': 'string',
  'user_id_lte?': 'string',
})

export type QueryMembersRequestSchema = typeof QueryMembersRequestSchema.infer

export const QueryMessageFlagsRequestSchema = type({
  'filter_conditions?': type({ '[string]': 'unknown' }),
  'limit?': 'number >= 0 & number <= 300',
  'offset?': 'number <= 10000',
  'user?': UserObjectSchema.describe('**Server-side only**. User object which server acts upon'),
  'user_id?': type('string').describe('**Server-side only**. User ID which server acts upon'),
})

export type QueryMessageFlagsRequestSchema = typeof QueryMessageFlagsRequestSchema.infer

export const QueryMessageFlagsResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    flags: type(MessageFlagSchema).array(),
  }),
).or('null')

export type QueryMessageFlagsResponseSchema = typeof QueryMessageFlagsResponseSchema.infer

export const QueryRecipientsRequestSchema = type({
  filter_conditions: type({ '[string]': 'unknown' }),
  'limit?': 'number >= 1 & number <= 20',
  'sort?': CampaignSortSchema,
})

export type QueryRecipientsRequestSchema = typeof QueryRecipientsRequestSchema.infer

export const RecipientSchema = type(
  type({
    campaign_id: 'string',
    channel_cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    details: 'string',
    message_id: 'string',
    receiver_id: 'string',
    status: 'string',
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
).or('null')

export type RecipientSchema = typeof RecipientSchema.infer

export const QueryRecipientsResponseSchema = type(
  type({
    campaigns: type({ '[string]': CampaignSchema }),
    channels: type({ '[string]': ChannelSchema }),
    duration: type('string').describe('Duration of the request in human-readable format'),
    recipients: type(RecipientSchema).array(),
    segments: type({ '[string]': SegmentSchema }),
    users: type({ '[string]': UserObjectSchema }),
  }),
).or('null')

export type QueryRecipientsResponseSchema = typeof QueryRecipientsResponseSchema.infer

export const QuerySegmentsRequestSchema = type({
  filter_conditions: type({ '[string]': 'unknown' }),
  'limit?': 'number >= 1 & number <= 20',
  'sort?': CampaignSortSchema,
})

export type QuerySegmentsRequestSchema = typeof QuerySegmentsRequestSchema.infer

export const QuerySegmentsResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    segments: type(SegmentSchema).array(),
  }),
).or('null')

export type QuerySegmentsResponseSchema = typeof QuerySegmentsResponseSchema.infer

export const QueryUsersRequestSchema = type({
  'client_id?': 'string',
  'connection_id?': 'string',
  filter_conditions: type({ '[string]': 'unknown' }).describe('User filters'),
  'id_gt?': 'string',
  'id_gte?': 'string',
  'id_lt?': 'string',
  'id_lte?': 'string',
  'limit?': 'number >= 0 & number <= 100',
  'offset?': 'number <= 1000',
  'presence?': type('boolean').describe('Request user presence status'),
  sort: type(SortParamSchema).array().describe('Array of sort parameters'),
  'user?': UserObjectSchema,
  'user_id?': 'string',
})

export type QueryUsersRequestSchema = typeof QueryUsersRequestSchema.infer

export const ReactionDeletedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'message?': MessageSchema,
    'reaction?': ReactionSchema,
    'team?': 'string',
    'thread_participants?': type(UserObjectSchema).array(),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ReactionDeletedEventSchema = typeof ReactionDeletedEventSchema.infer

export const ReactionNewEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'message?': MessageSchema,
    'reaction?': ReactionSchema,
    'team?': 'string',
    'thread_participants?': type(UserObjectSchema).array(),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ReactionNewEventSchema = typeof ReactionNewEventSchema.infer

export const ReactionRemovalResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'message?': MessageSchema,
    'reaction?': ReactionSchema,
  }),
).or('null')

export type ReactionRemovalResponseSchema = typeof ReactionRemovalResponseSchema.infer

export const ReactionResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'message?': MessageSchema,
    'reaction?': ReactionSchema,
  }),
).or('null')

export type ReactionResponseSchema = typeof ReactionResponseSchema.infer

export const ReactionUpdatedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    message: MessageSchema,
    reaction: ReactionSchema,
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type ReactionUpdatedEventSchema = typeof ReactionUpdatedEventSchema.infer

export const ReactivateUserRequestSchema = type(
  type({
    'created_by_id?': type('string').describe("ID of the user who's reactivating the user"),
    'name?': type('string').describe('Set this field to put new name for the user'),
    'restore_messages?': type('boolean').describe('Restore previously deleted messages'),
    user_id: 'string',
  }),
).or('null')

export type ReactivateUserRequestSchema = typeof ReactivateUserRequestSchema.infer

export const ReactivateUserResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'user?': UserObjectSchema,
  }),
).or('null')

export type ReactivateUserResponseSchema = typeof ReactivateUserResponseSchema.infer

export const ReactivateUsersRequestSchema = type(
  type({
    'created_by_id?': type('string').describe("ID of the user who's reactivating the users"),
    'restore_messages?': type('boolean').describe('Restore previously deleted messages'),
    user_ids: type('string[]').describe('User IDs to reactivate'),
  }),
).or('null')

export type ReactivateUsersRequestSchema = typeof ReactivateUsersRequestSchema.infer

export const ReactivateUsersResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    task_id: 'string',
  }),
).or('null')

export type ReactivateUsersResponseSchema = typeof ReactivateUsersResponseSchema.infer

export const ResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type ResponseSchema = typeof ResponseSchema.infer

export const RestoreUsersRequestSchema = type(type({ user_ids: 'string[]' })).or('null')

export type RestoreUsersRequestSchema = typeof RestoreUsersRequestSchema.infer

export const ResumeCampaignRequestSchema = type({})

export type ResumeCampaignRequestSchema = typeof ResumeCampaignRequestSchema.infer

export const ResumeCampaignResponseSchema = type(
  type({
    'campaign?': CampaignSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type ResumeCampaignResponseSchema = typeof ResumeCampaignResponseSchema.infer

export const ScheduleCampaignRequestSchema = type(type({ 'scheduled_for?': 'number >= 0' })).or(
  'null',
)

export type ScheduleCampaignRequestSchema = typeof ScheduleCampaignRequestSchema.infer

export const ScheduleCampaignResponseSchema = type(
  type({
    'campaign?': CampaignSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type ScheduleCampaignResponseSchema = typeof ScheduleCampaignResponseSchema.infer

export const SearchRequestSchema = type({
  filter_conditions: type({ '[string]': 'unknown' }).describe('Channel filter conditions'),
  'limit?': type('number').describe('Number of messages to return'),
  'message_filter_conditions?': type({ '[string]': 'unknown' }).describe(
    'Message filter conditions',
  ),
  'next?': type('string').describe('Pagination parameter. Cannot be used with non-zero offset.'),
  'offset?': type('number').describe('Pagination offset. Cannot be used with sort or next.'),
  'query?': type('string').describe('Search phrase'),
  'sort?': type(SortParamSchema)
    .array()
    .describe('Sort parameters. Cannot be used with non-zero offset'),
})

export type SearchRequestSchema = typeof SearchRequestSchema.infer

export const SearchResultMessageSchema = type({
  attachments: type(AttachmentSchema).array(),
  'before_message_send_failed?': 'boolean',
  'channel?': ChannelResponseSchema.describe('Channel object'),
  cid: 'string',
  'command?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  html: 'string',
  'i18n?': type({ '[string]': 'string' }),
  id: 'string',
  'image_labels?': type({ '[string]': 'string[]' }),
  latest_reactions: type(ReactionSchema).array(),
  mentioned_users: type(UserObjectSchema).array(),
  'mml?': 'string',
  own_reactions: type(ReactionSchema).array(),
  'parent_id?': 'string',
  'pin_expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  pinned: 'boolean',
  'pinned_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'pinned_by?': UserObjectSchema,
  'quoted_message?': MessageSchema,
  'quoted_message_id?': 'string',
  reaction_counts: type({ '[string]': 'number' }),
  reaction_scores: type({ '[string]': 'number' }),
  reply_count: 'number',
  shadowed: 'boolean',
  'show_in_channel?': 'boolean',
  silent: 'boolean',
  text: 'string',
  'thread_participants?': type(UserObjectSchema).array(),
  type: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserObjectSchema,
  '+': 'delete',
})

export type SearchResultMessageSchema = typeof SearchResultMessageSchema.infer

export const SearchResultSchema = type(
  type({ 'message?': SearchResultMessageSchema.describe('Found message') }),
).or('null')

export type SearchResultSchema = typeof SearchResultSchema.infer

export const SearchWarningSchema = type({
  'channel_search_cids?': type('string[]').describe('Channel CIDs for the searched channels'),
  'channel_search_count?': type('number').describe('Number of channels searched'),
  warning_code: type('number').describe('Code corresponding to the warning'),
  warning_description: type('string').describe('Description of the warning'),
})

export type SearchWarningSchema = typeof SearchWarningSchema.infer

export const SearchResponseSchema = type(
  type({
    duration: 'string',
    'next?': type('string').describe('Value to pass to the next search query in order to paginate'),
    'previous?': type('string').describe(
      'Value that points to the previous page. Pass as the next value in a search query to paginate backwards',
    ),
    results: type(SearchResultSchema).array().describe('Search results'),
    'results_warning?': SearchWarningSchema.describe('Warning about the search results'),
  }),
).or('null')

export type SearchResponseSchema = typeof SearchResponseSchema.infer

export const SegmentUpdateableFieldsRequestSchema = type({
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'filter?': type({ '[string]': 'unknown' }),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'type?': "'user' | 'channel'",
})

export type SegmentUpdateableFieldsRequestSchema = typeof SegmentUpdateableFieldsRequestSchema.infer

export const SendEventRequestSchema = type(type({ event: EventRequestSchema })).or('null')

export type SendEventRequestSchema = typeof SendEventRequestSchema.infer

export const SendMessageRequestSchema = type(
  type({
    'force_moderation?': type('boolean').describe('Enable moderation on server-side requests'),
    'is_pending_message?': type('boolean').describe(
      'Make the message a pending message. This message will not be viewable to others until it is committed.',
    ),
    message: MessageRequestSchema,
    'pending_message_metadata?': type({ '[string]': 'string' }),
    'skip_enrich_url?': type('boolean').describe('Do not try to enrich the links within message'),
    'skip_push?': type('boolean').describe('Disables all push notifications for this message'),
  }),
)
  .or('null')
  .describe('Contains all information needed to send new message')

export type SendMessageRequestSchema = typeof SendMessageRequestSchema.infer

export const SendReactionRequestSchema = type(
  type({
    'ID?': 'string',
    'enforce_unique?': type('boolean').describe('Whether to replace all existing user reactions'),
    reaction: ReactionRequestSchema,
    'skip_push?': type('boolean').describe('Skips any mobile push notifications'),
  }),
).or('null')

export type SendReactionRequestSchema = typeof SendReactionRequestSchema.infer

export const UserCustomEventRequestSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
  '+': 'delete',
})

export type UserCustomEventRequestSchema = typeof UserCustomEventRequestSchema.infer

export const SendUserCustomEventRequestSchema = type(
  type({ event: UserCustomEventRequestSchema }),
).or('null')

export type SendUserCustomEventRequestSchema = typeof SendUserCustomEventRequestSchema.infer

export const ShowChannelRequestSchema = type(
  type({ 'user?': UserObjectRequestSchema, 'user_id?': 'string' }),
).or('null')

export type ShowChannelRequestSchema = typeof ShowChannelRequestSchema.infer

export const ShowChannelResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type ShowChannelResponseSchema = typeof ShowChannelResponseSchema.infer

export const StopCampaignRequestSchema = type(type({})).or('null')

export type StopCampaignRequestSchema = typeof StopCampaignRequestSchema.infer

export const StopCampaignResponseSchema = type(
  type({
    'campaign?': CampaignSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type StopCampaignResponseSchema = typeof StopCampaignResponseSchema.infer

export const StopWatchingResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type StopWatchingResponseSchema = typeof StopWatchingResponseSchema.infer

export const SyncRequestSchema = type(
  type({
    'channel_cids?': type('string[]').describe('List of channel CIDs to sync'),
    'client_id?': 'string',
    'connection_id?': 'string',
    last_sync_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date from which synchronization should happen'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
    'watch?': type('boolean').describe(
      'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
    ),
    'with_inaccessible_cids?': type('boolean').describe(
      "If set to true this will add 'inaccessible_cids' to response type",
    ),
  }),
).or('null')

export type SyncRequestSchema = typeof SyncRequestSchema.infer

export const SyncResponseSchema = type(
  type({
    duration: 'string',
    events: type(EventSchema).array().describe('List of events'),
    'inaccessible_cids?': type('string[]').describe("List of CIDs that user can't access"),
  }),
).or('null')

export type SyncResponseSchema = typeof SyncResponseSchema.infer

export const TestCampaignRequestSchema = type(type({ users: 'string[]' })).or('null')

export type TestCampaignRequestSchema = typeof TestCampaignRequestSchema.infer

export const TestCampaignResponseSchema = type(
  type({
    'details?': 'string',
    duration: 'string',
    'results?': type({ '[string]': 'string' }).describe('Result of the test per user'),
    status: 'string',
  }),
).or('null')

export type TestCampaignResponseSchema = typeof TestCampaignResponseSchema.infer

export const TranslateMessageRequestSchema = type(
  type({
    language: type
      .enumerated(
        'af',
        'sq',
        'am',
        'ar',
        'az',
        'bn',
        'bs',
        'bg',
        'zh',
        'zh-TW',
        'hr',
        'cs',
        'da',
        'fa-AF',
        'nl',
        'en',
        'et',
        'fi',
        'fr',
        'fr-CA',
        'ka',
        'de',
        'el',
        'ha',
        'he',
        'hi',
        'hu',
        'id',
        'it',
        'ja',
        'ko',
        'lv',
        'ms',
        'no',
        'fa',
        'ps',
        'pl',
        'pt',
        'ro',
        'ru',
        'sr',
        'sk',
        'sl',
        'so',
        'es',
        'es-MX',
        'sw',
        'sv',
        'tl',
        'ta',
        'th',
        'tr',
        'uk',
        'ur',
        'vi',
      )
      .describe('Language to translate message to'),
  }),
).or('null')

export type TranslateMessageRequestSchema = typeof TranslateMessageRequestSchema.infer

export const TruncateChannelRequestSchema = type(
  type({
    'hard_delete?': type('boolean').describe(
      'Permanently delete channel data (messages, reactions, etc.)',
    ),
    'message?': MessageRequestSchema,
    'skip_push?': type('boolean').describe(
      'When `message` is set disables all push notifications for it',
    ),
    'truncated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Truncate channel data up to `truncated_at`. The system message (if provided) creation time is always greater than `truncated_at`',
    ),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type TruncateChannelRequestSchema = typeof TruncateChannelRequestSchema.infer

export const TruncateChannelResponseSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
    'message?': MessageSchema,
  }),
).or('null')

export type TruncateChannelResponseSchema = typeof TruncateChannelResponseSchema.infer

export const TypingStartEventSchema = type({
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parent_id?': 'string',
  type: 'string',
  'user?': UserObjectSchema,
})

export type TypingStartEventSchema = typeof TypingStartEventSchema.infer

export const TypingStopEventSchema = type({
  channel_id: 'string',
  channel_type: 'string',
  cid: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parent_id?': 'string',
  type: 'string',
  'user?': UserObjectSchema,
})

export type TypingStopEventSchema = typeof TypingStopEventSchema.infer

export const UnmuteChannelRequestSchema = type(
  type({
    channel_cid: 'string',
    channel_cids: 'string[]',
    'expiration?': 'number',
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type UnmuteChannelRequestSchema = typeof UnmuteChannelRequestSchema.infer

export const UnmuteResponseSchema = type(
  type({ duration: type('string').describe('Duration of the request in human-readable format') }),
).or('null')

export type UnmuteResponseSchema = typeof UnmuteResponseSchema.infer

export const UnmuteUserRequestSchema = type(
  type({
    target_id: 'string',
    target_ids: 'string[]',
    'timeout?': 'number >= 0',
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type UnmuteUserRequestSchema = typeof UnmuteUserRequestSchema.infer

export const XiaomiConfigRequestSchema = type({
  'Disabled?': 'boolean',
  'package_name?': 'string',
  'secret?': 'string',
})

export type XiaomiConfigRequestSchema = typeof XiaomiConfigRequestSchema.infer

export const UpdateAppRequestSchema = type(
  type({
    'agora_options?': ConfigRequestSchema,
    'apn_config?': APNConfigRequestSchema,
    'async_moderation_config?': AsyncModerationConfigurationRequestSchema,
    'async_url_enrich_enabled?': 'boolean',
    'auto_translation_enabled?': 'boolean',
    'before_message_send_hook_url?': 'string',
    'cdn_expiration_seconds?': 'number >= 14400 & number <= 1209600',
    'channel_hide_members_only?': 'boolean',
    'custom_action_handler_url?': 'string',
    'disable_auth_checks?': 'boolean',
    'disable_permissions_checks?': 'boolean',
    'enforce_unique_usernames?': "'no' | 'app' | 'team'",
    'file_upload_config?': FileUploadConfigRequestSchema,
    'firebase_config?': FirebaseConfigRequestSchema,
    'grants?': type({ '[string]': 'string[]' }),
    'hms_options?': ConfigRequestSchema,
    'huawei_config?': HuaweiConfigRequestSchema,
    'image_moderation_block_labels?': 'string[]',
    'image_moderation_enabled?': 'boolean',
    'image_moderation_labels?': 'string[]',
    'image_upload_config?': FileUploadConfigRequestSchema,
    'migrate_permissions_to_v2?': 'boolean',
    'multi_tenant_enabled?': 'boolean',
    'permission_version?': "'v1' | 'v2'",
    'push_config?': PushConfigRequestSchema,
    'reminders_interval?': 'number >= 60 & number <= 86400',
    'revoke_tokens_issued_before?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'sqs_key?': 'string',
    'sqs_secret?': 'string',
    'sqs_url?': 'string',
    'user_search_disallowed_roles?': 'string[]',
    'video_provider?': "'agora' | 'hms'",
    'webhook_events?': 'string[]',
    'webhook_url?': 'string',
    'xiaomi_config?': XiaomiConfigRequestSchema,
  }),
).or('null')

export type UpdateAppRequestSchema = typeof UpdateAppRequestSchema.infer

export const UpdateBlockListRequestSchema = type(
  type({ 'Name?': 'string', 'words?': 'string[]' }),
).or('null')

export type UpdateBlockListRequestSchema = typeof UpdateBlockListRequestSchema.infer

export const UpdateCampaignRequestSchema = type(
  type({ campaign: CampaignUpdateableFieldsRequestSchema }),
).or('null')

export type UpdateCampaignRequestSchema = typeof UpdateCampaignRequestSchema.infer

export const UpdateCampaignResponseSchema = type(
  type({
    'campaign?': CampaignSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
  }),
).or('null')

export type UpdateCampaignResponseSchema = typeof UpdateCampaignResponseSchema.infer

export const UpdateChannelPartialRequestSchema = type(
  type({
    set: type({ '[string]': 'unknown' }),
    unset: 'string[]',
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type UpdateChannelPartialRequestSchema = typeof UpdateChannelPartialRequestSchema.infer

export const UpdateChannelPartialResponseSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
    members: type(ChannelMemberSchema).array(),
  }),
).or('null')

export type UpdateChannelPartialResponseSchema = typeof UpdateChannelPartialResponseSchema.infer

export const UpdateChannelRequestSchema = type(
  type({
    'accept_invite?': type('boolean').describe('Set to `true` to accept the invite'),
    'add_members?': type(ChannelMemberRequestSchema)
      .array()
      .describe('List of user IDs to add to the channel'),
    add_moderators: type('string[]').describe('List of user IDs to make channel moderators'),
    'assign_roles?': type(ChannelMemberRequestSchema)
      .array()
      .describe(
        'List of channel member role assignments. If any specified user is not part of the channel, the request will fail',
      ),
    'cooldown?': type('number >= 0 & number <= 120').describe(
      'Sets cool down period for the channel in seconds',
    ),
    'data?': ChannelRequestSchema,
    demote_moderators: type('string[]').describe(
      'List of user IDs to take away moderators status from',
    ),
    'hide_history?': type('boolean').describe(
      "Set to `true` to hide channel's history when adding new members",
    ),
    'invites?': type(ChannelMemberRequestSchema)
      .array()
      .describe('List of user IDs to invite to the channel'),
    'message?': MessageRequestSchema.describe(
      'Message to send to the chat when channel is successfully updated',
    ),
    'reject_invite?': type('boolean').describe('Set to `true` to reject the invite'),
    remove_members: type('string[]').describe('List of user IDs to remove from the channel'),
    'skip_push?': type('boolean').describe(
      'When `message` is set disables all push notifications for it',
    ),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type UpdateChannelRequestSchema = typeof UpdateChannelRequestSchema.infer

export const UpdateChannelResponseSchema = type(
  type({
    'channel?': ChannelResponseSchema,
    duration: type('string').describe('Duration of the request in human-readable format'),
    members: type(ChannelMemberSchema).array(),
    'message?': MessageSchema,
  }),
).or('null')

export type UpdateChannelResponseSchema = typeof UpdateChannelResponseSchema.infer

export const UpdateChannelTypeRequestSchema = type(
  type({
    'NameFromPath?': 'string',
    automod: "'disabled' | 'simple' | 'AI'",
    'automod_behavior?': "'flag' | 'block'",
    'automod_thresholds?': ThresholdsRequestSchema,
    'blocklist?': 'string',
    'blocklist_behavior?': "'flag' | 'block'",
    'commands?': type('string[]').describe('List of commands that channel supports'),
    'connect_events?': 'boolean',
    'custom_events?': 'boolean',
    'grants?': type({ '[string]': 'string[]' }),
    'max_message_length?': 'number <= 20000',
    'message_retention?': 'string',
    'mutes?': 'boolean',
    'permissions?': type(PolicyRequestSchema).array(),
    'push_notifications?': 'boolean',
    'quotes?': 'boolean',
    'reactions?': 'boolean',
    'read_events?': 'boolean',
    'reminders?': 'boolean',
    'replies?': 'boolean',
    'search?': 'boolean',
    'typing_events?': 'boolean',
    'uploads?': 'boolean',
    'url_enrichment?': 'boolean',
  }),
).or('null')

export type UpdateChannelTypeRequestSchema = typeof UpdateChannelTypeRequestSchema.infer

export const UpdateChannelTypeResponseSchema = type(
  type({
    automod: "'disabled' | 'simple' | 'AI'",
    automod_behavior: "'flag' | 'block'",
    'automod_thresholds?': ThresholdsSchema,
    'blocklist?': 'string',
    'blocklist_behavior?': "'flag' | 'block'",
    commands: 'string[]',
    connect_events: 'boolean',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    custom_events: 'boolean',
    duration: 'string',
    grants: type({ '[string]': 'string[]' }),
    max_message_length: 'number <= 20000',
    message_retention: 'string',
    mutes: 'boolean',
    name: 'string',
    permissions: type(PolicyRequest1Schema).array(),
    push_notifications: 'boolean',
    quotes: 'boolean',
    reactions: 'boolean',
    read_events: 'boolean',
    reminders: 'boolean',
    replies: 'boolean',
    search: 'boolean',
    typing_events: 'boolean',
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    uploads: 'boolean',
    url_enrichment: 'boolean',
  }),
).or('null')

export type UpdateChannelTypeResponseSchema = typeof UpdateChannelTypeResponseSchema.infer

export const UpdateCommandRequestSchema = type(
  type({
    'Name?': 'string',
    'args?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Arguments help text, shown in commands auto-completion'),
    description: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Description, shown in commands auto-completion'),
    'set?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Set name used for grouping commands'),
  }),
)
  .or('null')
  .describe('Represents custom chat command')

export type UpdateCommandRequestSchema = typeof UpdateCommandRequestSchema.infer

export const UpdateCommandResponseSchema = type(
  type({ 'command?': CommandSchema, duration: 'string' }),
).or('null')

export type UpdateCommandResponseSchema = typeof UpdateCommandResponseSchema.infer

export const UpdateMessagePartialRequestSchema = type(
  type({
    set: type({ '[string]': 'unknown' }).describe('Sets new field values'),
    'skip_enrich_url?': type('boolean').describe('Do not try to enrich the links within message'),
    unset: type('string[]').describe('Array of field names to unset'),
    'user?': UserObjectRequestSchema,
    'user_id?': 'string',
  }),
).or('null')

export type UpdateMessagePartialRequestSchema = typeof UpdateMessagePartialRequestSchema.infer

export const UpdateMessageRequestSchema = type(
  type({
    message: MessageRequestSchema,
    'pending_message_metadata?': type({ '[string]': 'string' }),
    'skip_enrich_url?': type('boolean').describe('Do not try to enrich the links within message'),
  }),
)
  .or('null')
  .describe('Contains all information needed to update a message')

export type UpdateMessageRequestSchema = typeof UpdateMessageRequestSchema.infer

export const UpdateSegmentRequestSchema = type(
  type({ segment: SegmentUpdateableFieldsRequestSchema }),
).or('null')

export type UpdateSegmentRequestSchema = typeof UpdateSegmentRequestSchema.infer

export const UpdateSegmentResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    'segment?': SegmentSchema,
  }),
).or('null')

export type UpdateSegmentResponseSchema = typeof UpdateSegmentResponseSchema.infer

export const UpdateUserPartialRequestSchema = type(
  type({
    id: type('string').describe('User ID to update'),
    set: type({ '[string]': 'unknown' }),
    unset: 'string[]',
  }),
).or('null')

export type UpdateUserPartialRequestSchema = typeof UpdateUserPartialRequestSchema.infer

export const UpdateUsersRequestSchema = type(
  type({
    users: type({ '[string]': UserObjectRequestSchema }).describe('Object containing users'),
  }),
).or('null')

export type UpdateUsersRequestSchema = typeof UpdateUsersRequestSchema.infer

export const UpdateUsersResponseSchema = type(
  type({
    duration: 'string',
    users: type({ '[string]': UserObjectSchema }).describe('Object containing users'),
  }),
).or('null')

export type UpdateUsersResponseSchema = typeof UpdateUsersResponseSchema.infer

export const UpsertPushProviderRequestSchema = type(
  type({ 'push_provider?': PushProviderRequestSchema }),
).or('null')

export type UpsertPushProviderRequestSchema = typeof UpsertPushProviderRequestSchema.infer

export const UpsertPushProviderResponseSchema = type(
  type({
    duration: type('string').describe('Duration of the request in human-readable format'),
    push_provider: PushProviderSchema,
  }),
).or('null')

export type UpsertPushProviderResponseSchema = typeof UpsertPushProviderResponseSchema.infer

export const UserBannedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    created_by: UserObjectSchema,
    'expiration?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'reason?': 'string',
    shadow: 'boolean',
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserBannedEventSchema = typeof UserBannedEventSchema.infer

export const UserDeactivatedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    created_by: UserObjectSchema,
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserDeactivatedEventSchema = typeof UserDeactivatedEventSchema.infer

export const UserDeletedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    delete_conversation_channels: 'boolean',
    hard_delete: 'boolean',
    mark_messages_deleted: 'boolean',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserDeletedEventSchema = typeof UserDeletedEventSchema.infer

export const UserFlaggedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'target_user?': 'string',
    'target_users?': 'string[]',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserFlaggedEventSchema = typeof UserFlaggedEventSchema.infer

export const UserMutedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'target_user?': 'string',
    'target_users?': 'string[]',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserMutedEventSchema = typeof UserMutedEventSchema.infer

export const UserPresenceChangedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserPresenceChangedEventSchema = typeof UserPresenceChangedEventSchema.infer

export const UserReactivatedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserReactivatedEventSchema = typeof UserReactivatedEventSchema.infer

export const UserResponseSchema = type(
  type({
    'ban_expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    banned: 'boolean',
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'deactivated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'deleted_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    id: 'string',
    'invisible?': 'boolean',
    'language?': 'string',
    'last_active?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    online: 'boolean',
    'push_notifications?': PushNotificationSettingsSchema,
    'revoke_tokens_issued_before?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    role: 'string',
    shadow_banned: type('boolean').describe('Whether user is shadow banned or not'),
    'teams?': 'string[]',
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'delete',
  }),
).or('null')

export type UserResponseSchema = typeof UserResponseSchema.infer

export const UserUnbannedEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    shadow: 'boolean',
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserUnbannedEventSchema = typeof UserUnbannedEventSchema.infer

export const UserUnmutedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'target_user?': 'string',
    'target_users?': 'string[]',
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserUnmutedEventSchema = typeof UserUnmutedEventSchema.infer

export const UserUnreadReminderEventSchema = type({
  channels: type({ '[string]': ChannelMessagesSchema }),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
  'user?': UserObjectSchema,
})

export type UserUnreadReminderEventSchema = typeof UserUnreadReminderEventSchema.infer

export const UserUpdatedEventSchema = type(
  type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
    'user?': UserObjectSchema,
  }),
).or('null')

export type UserUpdatedEventSchema = typeof UserUpdatedEventSchema.infer

export const UserWatchingStartEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'team?': 'string',
    type: 'string',
    'user?': UserObjectSchema,
    watcher_count: 'number',
  }),
).or('null')

export type UserWatchingStartEventSchema = typeof UserWatchingStartEventSchema.infer

export const UserWatchingStopEventSchema = type(
  type({
    channel_id: 'string',
    channel_type: 'string',
    cid: 'string',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    type: 'string',
    'user?': UserObjectSchema,
    watcher_count: 'number',
  }),
).or('null')

export type UserWatchingStopEventSchema = typeof UserWatchingStopEventSchema.infer

export const UsersResponseSchema = type(
  type({
    duration: 'string',
    users: type(UserResponseSchema).array().describe('List of found users'),
  }),
).or('null')

export type UsersResponseSchema = typeof UsersResponseSchema.infer

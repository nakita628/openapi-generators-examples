import { type } from 'arktype'

export const AddressSchema = type({
  city: type('string').describe('City name'),
  country: type('string').describe('Full country name'),
  country_code: type('string').describe('Two-letter country abbreviation'),
  state: type('string').describe('State abbreviation'),
  street: type('string').describe('Street number and name'),
  type: type('string').describe('Standard Values: HOME, WORK'),
  zip: type('string').describe('ZIP code'),
})

export type AddressSchema = typeof AddressSchema.infer

export const MediaSchema = type({
  auto_download: type("'audio' | 'document' | 'voice' | 'video' | 'image.'")
    .array()
    .describe('An array specifying which types of media to automatically download.'),
})

export type MediaSchema = typeof MediaSchema.infer

export const WebhooksSchema = type({
  'max_concurrent_requests?': type("'6' | '12' | '18' | '24'").describe(
    'Configures the maximum number of inflight callback requests that are sent out. Can be set to 6 (default), 12, 18, or 24.',
  ),
  'url?': type('string').describe(
    'Inbound and outbound notifications are routed to this URL. A HTTPS-based endpoint is required; HTTP will not work.',
  ),
})

export type WebhooksSchema = typeof WebhooksSchema.infer

export const ApplicationSettingsSchema = type({
  'callback_backoff_delay_ms?': type('string').describe(
    'Backoff delay for a failed callback in milliseconds\nThis setting is used to configure the amount of time the backoff delays before retrying a failed callback. The backoff delay increases linearly by this value each time a callback fails to get a HTTPS 200 OK response. The backoff delay is capped by the max_callback_backoff_delay_ms setting.',
  ),
  'callback_persist?': type('boolean').describe(
    'Stores callbacks on disk until they are successfully acknowledged by the Webhook or not. Restart required.',
  ),
  'heartbeat_interval?': type('number.integer').describe(
    'Multiconnect: Interval of the Master node monitoring of Coreapp nodes in seconds',
  ),
  'max_callback_backoff_delay_ms?': type('string').describe(
    'Maximum delay for a failed callback in milliseconds',
  ),
  'media?': MediaSchema,
  'on_call_pager?': type('string').describe(
    'Set to valid WhatsApp Group with users who wish to see alerts for critical errors and messages.',
  ),
  'pass_through?': type('boolean').describe(
    "When true, removes messages from the local database after they are delivered to or read by the recipient. When false, saves all messages on local storage until they are explicitly deleted.\nWhen messages are sent, they are stored in a local database. This database is used as the application's history. Since the business keeps its own history, you can specify whether you want message pass_through or not. Restart required.",
  ),
  'sent_status?': type('boolean').describe(
    'Receive a notification that a message is sent to server. When true, you will receive a message indicating that a message has been sent. If false (default), you will not receive notification.',
  ),
  'unhealthy_interval?': type('number.integer').describe(
    'Multiconnect: Maximum amount of seconds a Master node waits for a Coreapp node to respond to a heartbeat before considering it unhealthy and starting the failover process.',
  ),
  'webhooks?': WebhooksSchema,
})

export type ApplicationSettingsSchema = typeof ApplicationSettingsSchema.infer

export const AudioByIdSchema = type({ id: 'string' })

export type AudioByIdSchema = typeof AudioByIdSchema.infer

export const ProviderSchema = type({ name: 'string' })

export type ProviderSchema = typeof ProviderSchema.infer

export const AudioByProviderSchema = type({ link: 'string', provider: ProviderSchema })

export type AudioByProviderSchema = typeof AudioByProviderSchema.infer

export const AudioSchema = type(AudioByIdSchema)
  .or(AudioByProviderSchema)
  .describe('The media object containing audio')

export type AudioSchema = typeof AudioSchema.infer

export const BackupSettingsSchema = type({
  'data?': type('string').describe('The data that has been backed up, encrypted for security.'),
}).describe('')

export type BackupSettingsSchema = typeof BackupSettingsSchema.infer

export const BackupSettingsRequestBodySchema = type({
  password: type('string').describe('Used to encrypt backup data for security'),
})

export type BackupSettingsRequestBodySchema = typeof BackupSettingsRequestBodySchema.infer

export const BackupSettingsResponseSchema = type({ 'settings?': BackupSettingsSchema }).describe(
  'Save the data value as that will be used along with your password to restore the information.',
)

export type BackupSettingsResponseSchema = typeof BackupSettingsResponseSchema.infer

export const BasicSchema = type({ 'password?': 'string', 'username?': 'string' }).describe('')

export type BasicSchema = typeof BasicSchema.infer

export const BusinessProfileSchema = type({
  address: type('string').describe('Address of the business\nMaximum of 256 characters'),
  description: type('string').describe('Description of the business\nMaximum of 256 characters'),
  email: type('string').describe(
    'Email address to contact the business\nMaximum of 128 characters',
  ),
  vertical: type('string').describe('Industry of the business\nMaximum of 128 characters'),
  websites: type('string[]').describe(
    'URLs associated with business (e.g., website, Facebook page, Instagram)\nMaximum of 2 websites with a maximum of 256 characters each',
  ),
})

export type BusinessProfileSchema = typeof BusinessProfileSchema.infer

export const BusinessSettingsBusinessSchema = type({ 'profile?': BusinessProfileSchema }).describe(
  '',
)

export type BusinessSettingsBusinessSchema = typeof BusinessSettingsBusinessSchema.infer

export const BusinessSettingsSchema = type({
  'business?': BusinessSettingsBusinessSchema,
}).describe('')

export type BusinessSettingsSchema = typeof BusinessSettingsSchema.infer

export const CheckContactSchema = type({
  'input?': type('string').describe(
    'The value you sent in the contacts field of the JSON request.',
  ),
  'status?': type("'processing' | 'valid' | 'invalid'").describe('Status of the user.'),
  'wa_id?': type('string').describe(
    'WhatsApp user identifier that can be used in other API calls. Only returned if the status is valid.',
  ),
}).describe('')

export type CheckContactSchema = typeof CheckContactSchema.infer

export const CheckContactRequestBodySchema = type({
  'blocking?': type("'no_wait' | 'wait'").describe(
    'Blocking determines whether the request should wait for the processing to complete (synchronous) or not (asynchronous).',
  ),
  contacts: type('string[]').describe(
    'Array of contact phone numbers. The numbers can be in any standard telephone number format.',
  ),
})

export type CheckContactRequestBodySchema = typeof CheckContactRequestBodySchema.infer

export const ErrorSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'See the https://developers.facebook.com/docs/whatsapp/api/errors for more information.',
  ),
  'details?': type('string').describe('error detail'),
  'href?': type('string').describe('location for error detail'),
  'title?': type('string').describe('error title'),
}).describe('')

export type ErrorSchema = typeof ErrorSchema.infer

export const MetaSchema = type({
  'api_status?': "'deprecated' | 'experimental' | 'stable'",
  'version?': 'string',
}).describe('Contains generic information such as WhatsApp Business API Client version.')

export type MetaSchema = typeof MetaSchema.infer

export const ResponseSchema = type({
  'errors?': type(ErrorSchema)
    .array()
    .describe(
      'Only returned with a failed request. Contains an array of error objects that are present when there is an error. ',
    ),
  'meta?': MetaSchema,
}).describe('')

export type ResponseSchema = typeof ResponseSchema.infer

export const CheckContactResponseSchema = type(ResponseSchema)
  .and(type({ 'contacts?': type(CheckContactSchema).array() }))
  .describe('')

export type CheckContactResponseSchema = typeof CheckContactResponseSchema.infer

export const GatewayStatusSchema = type(
  "'connected' | 'connecting' | 'disconnected' | 'uninitialized' | 'unregistered'",
).describe('')

export type GatewayStatusSchema = typeof GatewayStatusSchema.infer

export const GatewayNodeStatusSchema = type({
  'gateway_status?': 'string',
  'role?': "'primary_master' | 'secondary_master' | 'coreapp'",
}).describe('')

export type GatewayNodeStatusSchema = typeof GatewayNodeStatusSchema.infer

export const CheckHealthResponseSchema = type({
  'health?': type(GatewayStatusSchema).or(type({ '[string]': GatewayNodeStatusSchema })),
}).describe('')

export type CheckHealthResponseSchema = typeof CheckHealthResponseSchema.infer

export const ConfigBearerSchema = type({ bearer: 'string' })

export type ConfigBearerSchema = typeof ConfigBearerSchema.infer

export const ConfigBasicSchema = type({ 'basic?': BasicSchema })

export type ConfigBasicSchema = typeof ConfigBasicSchema.infer

export const ConfigSchema = type(ConfigBearerSchema).or(ConfigBasicSchema)

export type ConfigSchema = typeof ConfigSchema.infer

export const EmailSchema = type({ email: 'string', type: 'string' })

export type EmailSchema = typeof EmailSchema.infer

export const NameSchema = type({
  'first_name?': type('string').describe('First name'),
  formatted_name: type('string').describe('Full name as it normally appears'),
  'last_name?': type('string').describe('Last name'),
  'prefix?': type('string').describe('Name preffix'),
  'suffix?': type('string').describe('Name suffix'),
}).describe('Full contact name')

export type NameSchema = typeof NameSchema.infer

export const OrgSchema = type({
  company: type('string').describe("Name of the contact's company"),
  'department?': type('string').describe("Name of the contact's department"),
  'title?': type('string').describe("Contact's business title"),
}).describe('Contact organization information')

export type OrgSchema = typeof OrgSchema.infer

export const PhoneSchema = type({
  'phone?': 'string',
  'type?': type('string').describe('Standard Values: CELL, MAIN, IPHONE, HOME, WORK'),
  'wa_id?': type('string').describe('WhatsApp ID'),
})

export type PhoneSchema = typeof PhoneSchema.infer

export const UrlSchema = type({
  'type?': type('string').describe('Standard Values: HOME, WORK'),
  'url?': type('string').describe('URL'),
}).describe('Standard Values: HOME, WORK')

export type UrlSchema = typeof UrlSchema.infer

export const ContactSchema = type({
  'addresses?': type(AddressSchema).array().describe('Full contact address(es)'),
  'birthday?': type('string').describe('YYYY-MM-DD formatted string'),
  'emails?': type(EmailSchema).array().describe('Contact email address(es)'),
  'ims?': type('string[]').describe(''),
  'name?': NameSchema,
  'org?': OrgSchema,
  'phones?': type(PhoneSchema).array().describe('Contact phone number(s)'),
  'urls?': type(UrlSchema).array().describe('Contact URL(s)'),
})

export type ContactSchema = typeof ContactSchema.infer

export const CreateGroupRequestBodySchema = type({ subject: 'string' })

export type CreateGroupRequestBodySchema = typeof CreateGroupRequestBodySchema.infer

export const CreateUserRequestBodySchema = type({
  password: type('string').describe('username'),
  username: type('string').describe('password'),
})

export type CreateUserRequestBodySchema = typeof CreateUserRequestBodySchema.infer

export const CurrencySchema = type({
  amount_1000: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  currency_code: 'string',
}).describe('')

export type CurrencySchema = typeof CurrencySchema.infer

export const DateTimeComponentSchema = type({
  'day_of_month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The day of month',
  ),
  'day_of_week?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
    'Both strings and numbers are accepted. If different from the value derived from the date (if specified), use the derived value.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The hour',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minute',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The month',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The year',
  ),
}).describe('Date/time by component')

export type DateTimeComponentSchema = typeof DateTimeComponentSchema.infer

export const DateTimeUnixEpochSchema = type({
  'timestamp?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Epoch timestamp in seconds',
  ),
}).describe('Date/time by Unix epoch')

export type DateTimeUnixEpochSchema = typeof DateTimeUnixEpochSchema.infer

export const DateTimeObjectSchema = type({
  'component?': DateTimeComponentSchema,
  'unix_epoch?': DateTimeUnixEpochSchema,
}).describe(
  'The Whatsapp Business API Client will attempt to format the date/time based on a specified localization.',
)

export type DateTimeObjectSchema = typeof DateTimeObjectSchema.infer

export const UserRoleSchema = type("'ROLE_ADMIN' | 'ROLE_USER'").describe('')

export type UserRoleSchema = typeof UserRoleSchema.infer

export const DetailedUserResponseItemSchema = type({
  'ROLES?': UserRoleSchema,
  'username?': 'string',
}).describe('')

export type DetailedUserResponseItemSchema = typeof DetailedUserResponseItemSchema.infer

export const DetailedUserResponseSchema = type(ResponseSchema)
  .and(type({ 'users?': type(DetailedUserResponseItemSchema).array() }))
  .describe('')

export type DetailedUserResponseSchema = typeof DetailedUserResponseSchema.infer

export const DocumentByIdSchema = type({ caption: 'string', filename: 'string', id: 'string' })

export type DocumentByIdSchema = typeof DocumentByIdSchema.infer

export const DocumentByProviderSchema = type({
  caption: 'string',
  filename: 'string',
  link: 'string',
  provider: ProviderSchema,
})

export type DocumentByProviderSchema = typeof DocumentByProviderSchema.infer

export const DocumentSchema = type(DocumentByIdSchema)
  .or(DocumentByProviderSchema)
  .describe('The media object containing a document')

export type DocumentSchema = typeof DocumentSchema.infer

export const EnableTwoStepRequestBodySchema = type({ pin: 'string' })

export type EnableTwoStepRequestBodySchema = typeof EnableTwoStepRequestBodySchema.infer

export const GetBusinessProfileResponseSchema = type(ResponseSchema)
  .and(type({ 'settings?': BusinessSettingsSchema }))
  .describe('')

export type GetBusinessProfileResponseSchema = typeof GetBusinessProfileResponseSchema.infer

export const MediaProviderSchema = type({
  'config?': ConfigSchema,
  'name?': type('string').describe('The name for the provider'),
  'type?': type('string').describe('The type of provider'),
})

export type MediaProviderSchema = typeof MediaProviderSchema.infer

export const MediaProviderSettingsApplicationMediaSchema = type({
  'providers?': type(MediaProviderSchema).array(),
}).describe('')

export type MediaProviderSettingsApplicationMediaSchema =
  typeof MediaProviderSettingsApplicationMediaSchema.infer

export const MediaProviderSettingsApplicationSchema = type({
  'media?': MediaProviderSettingsApplicationMediaSchema,
}).describe('')

export type MediaProviderSettingsApplicationSchema =
  typeof MediaProviderSettingsApplicationSchema.infer

export const MediaProviderSettingsSchema = type({
  'application?': MediaProviderSettingsApplicationSchema,
}).describe('')

export type MediaProviderSettingsSchema = typeof MediaProviderSettingsSchema.infer

export const GetMediaProvidersResponseSchema = type(ResponseSchema)
  .and(type({ 'settings?': MediaProviderSettingsSchema }))
  .describe('')

export type GetMediaProvidersResponseSchema = typeof GetMediaProvidersResponseSchema.infer

export const ProfileAboutSchema = type({
  text: type('string').describe(
    "Text to display in your profile's About section\nThe max length for the string is 139 characters.",
  ),
})

export type ProfileAboutSchema = typeof ProfileAboutSchema.infer

export const ProfileAboutSettingsProfileSchema = type({ 'about?': ProfileAboutSchema }).describe('')

export type ProfileAboutSettingsProfileSchema = typeof ProfileAboutSettingsProfileSchema.infer

export const ProfileAboutSettingsSchema = type({
  'profile?': ProfileAboutSettingsProfileSchema,
}).describe('')

export type ProfileAboutSettingsSchema = typeof ProfileAboutSettingsSchema.infer

export const GetProfileAboutResponseSchema = type({
  'settings?': ProfileAboutSettingsSchema,
}).describe('')

export type GetProfileAboutResponseSchema = typeof GetProfileAboutResponseSchema.infer

export const ProfilePhotoSettingsSchema = type({
  'profile?': type({ 'photo?': type({ 'link?': 'string' }) }),
}).describe('')

export type ProfilePhotoSettingsSchema = typeof ProfilePhotoSettingsSchema.infer

export const GetProfilePhotoResponseSchema = type({
  'settings?': ProfilePhotoSettingsSchema,
}).describe('')

export type GetProfilePhotoResponseSchema = typeof GetProfilePhotoResponseSchema.infer

export const GroupSchema = type({
  'creation_time?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'timestamp',
  ),
  'id?': 'string',
}).describe('')

export type GroupSchema = typeof GroupSchema.infer

export const GroupAdminRequestBodySchema = type({
  wa_ids: type('string[]').describe(
    'The WhatsApp IDs of the people to be added or removed as group admins',
  ),
})

export type GroupAdminRequestBodySchema = typeof GroupAdminRequestBodySchema.infer

export const GroupInfoSchema = type({
  'admins?': type('string[]').describe(
    'Group administrators\nLists IDs of the creator of the group and any administrators added',
  ),
  'creation_time?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Group creation time',
  ),
  'creator?': type('string').describe('ID of the creator of this group'),
  'participants?': type('string[]').describe(
    'Participants of the group\nThis is an array of all the IDs of the participants in the group. Initially, this will be the creator of the group.',
  ),
  'subject?': type('string').describe('Subject of the group'),
}).describe('')

export type GroupInfoSchema = typeof GroupInfoSchema.infer

export const GroupInviteSchema = type({ 'link?': 'string' }).describe('')

export type GroupInviteSchema = typeof GroupInviteSchema.infer

export const GroupInviteResponseSchema = type(ResponseSchema)
  .and(type({ 'groups?': type(GroupInviteSchema).array() }))
  .describe('')

export type GroupInviteResponseSchema = typeof GroupInviteResponseSchema.infer

export const GroupResponseSchema = type(ResponseSchema)
  .and(type({ 'groups?': type(GroupInfoSchema).array() }))
  .describe('')

export type GroupResponseSchema = typeof GroupResponseSchema.infer

export const GroupsResponseSchema = type(ResponseSchema)
  .and(type({ 'groups?': type(GroupSchema).array() }))
  .describe('')

export type GroupsResponseSchema = typeof GroupsResponseSchema.infer

export const LanguageSchema = type({
  code: type('string').describe(
    'The code of the language or locale to use — Accepts both language and language_locale formats (e.g., en and en_US).',
  ),
  policy: type("'fallback' | 'deterministic'").describe(
    'The language policy the message should follow',
  ),
})

export type LanguageSchema = typeof LanguageSchema.infer

export const LocalizableParamSchema = type({
  'currency?': CurrencySchema,
  'date_time?': DateTimeObjectSchema,
  default: type('string').describe('Default text if localization fails'),
})

export type LocalizableParamSchema = typeof LocalizableParamSchema.infer

export const HsmSchema = type({
  element_name: type('string').describe(
    'The element name that indicates which template to use within the namespace',
  ),
  language: LanguageSchema,
  localizable_params: type(LocalizableParamSchema)
    .array()
    .describe('This field is an array of values to apply to variables in the template'),
  namespace: type('string').describe('The namespace that will be used'),
}).describe(
  'The containing element for the message content — Indicates that the message is highly structured. Parameters contained within provide the structure.',
)

export type HsmSchema = typeof HsmSchema.infer

export const ImageByIdSchema = type({ caption: 'string', id: 'string' })

export type ImageByIdSchema = typeof ImageByIdSchema.infer

export const ImageByProviderSchema = type({
  caption: 'string',
  link: 'string',
  provider: ProviderSchema,
})

export type ImageByProviderSchema = typeof ImageByProviderSchema.infer

export const ImageSchema = type(ImageByIdSchema)
  .or(ImageByProviderSchema)
  .describe('The media object containing an image')

export type ImageSchema = typeof ImageSchema.infer

export const LocationSchema = type({
  address: type('string').describe('Address of the location. Only displayed if name is present.'),
  latitude: type('string').describe('Latitude of the location'),
  longitude: type('string').describe('Longitude of the location'),
  name: type('string').describe('Name of the location'),
})

export type LocationSchema = typeof LocationSchema.infer

export const LoginAdminRequestBodySchema = type({ new_password: 'string' })

export type LoginAdminRequestBodySchema = typeof LoginAdminRequestBodySchema.infer

export const MarkMessageAsReadRequestBodySchema = type({ status: 'string' })

export type MarkMessageAsReadRequestBodySchema = typeof MarkMessageAsReadRequestBodySchema.infer

export const MessageSchema = type({ 'id?': 'string' }).describe('')

export type MessageSchema = typeof MessageSchema.infer

export const MessageContextSchema = type({
  'from?': type('string').describe('Sender Whatsapp id of context-message'),
  'group_id?': type('string').describe('GroupId of context message'),
  'id?': type('string').describe('message id'),
  'mentions?': type('string[]').describe('Whats app ids'),
}).describe('')

export type MessageContextSchema = typeof MessageContextSchema.infer

export const MessageResponseSchema = type(ResponseSchema)
  .and(type({ 'messages?': type(MessageSchema).array() }))
  .describe('')

export type MessageResponseSchema = typeof MessageResponseSchema.infer

export const MessageTypeSchema = type(
  "'audio' | 'contacts' | 'document' | 'hsm' | 'image' | 'location' | 'text' | 'video' | 'voice' | 'unknown'",
).describe('type of the message')

export type MessageTypeSchema = typeof MessageTypeSchema.infer

export const ProfilePhotoSettingsProfilePhotoSchema = type({ 'link?': 'string' }).describe('')

export type ProfilePhotoSettingsProfilePhotoSchema =
  typeof ProfilePhotoSettingsProfilePhotoSchema.infer

export const ProfilePhotoSettingsProfileSchema = type({
  'photo?': ProfilePhotoSettingsProfilePhotoSchema,
}).describe('')

export type ProfilePhotoSettingsProfileSchema = typeof ProfilePhotoSettingsProfileSchema.infer

export const RegisterAccountRequestBodySchema = type({ code: 'string' })

export type RegisterAccountRequestBodySchema = typeof RegisterAccountRequestBodySchema.infer

export const RemoveGroupParticipantRequestBodySchema = type({
  wa_ids: type('string[]').describe(''),
})

export type RemoveGroupParticipantRequestBodySchema =
  typeof RemoveGroupParticipantRequestBodySchema.infer

export const RequestCodeAccountSchema = type({ 'vname?': 'string' }).describe('')

export type RequestCodeAccountSchema = typeof RequestCodeAccountSchema.infer

export const RequestCodeRequestBodySchema = type({
  cc: type('string').describe('Numerical country code for the phone number you are registering'),
  cert: type('string').describe('Base64-encoded Verified Name certificate'),
  method: type("'sms' | 'voice'").describe('Method of receiving your registration code'),
  phone_number: type('string').describe(
    'Phone number you are registering, without the country code or plus symbol (+)',
  ),
  'pin?': type('string').describe(
    'Existing 6-digit PIN — This is only required when two-factor verification is enabled on this account.',
  ),
})

export type RequestCodeRequestBodySchema = typeof RequestCodeRequestBodySchema.infer

export const RequestCodeResponseSchema = type({
  'account?': type(RequestCodeAccountSchema).array(),
}).describe('')

export type RequestCodeResponseSchema = typeof RequestCodeResponseSchema.infer

export const RestoreSettingsRequestBodySchema = type({
  data: type('string').describe('The data that was returned by the /v1/settings/backup API call'),
  password: type('string').describe(
    'The password you used in the /v1/settings/backup API call to encrypt the backup data',
  ),
})

export type RestoreSettingsRequestBodySchema = typeof RestoreSettingsRequestBodySchema.infer

export const TextSchema = type({ body: 'string' })

export type TextSchema = typeof TextSchema.infer

export const VideoByIdSchema = type({ caption: 'string', id: 'string' })

export type VideoByIdSchema = typeof VideoByIdSchema.infer

export const VideoByProviderSchema = type({
  caption: 'string',
  link: 'string',
  provider: ProviderSchema,
})

export type VideoByProviderSchema = typeof VideoByProviderSchema.infer

export const VideoSchema = type(VideoByIdSchema)
  .or(VideoByProviderSchema)
  .describe('The media object containing a video')

export type VideoSchema = typeof VideoSchema.infer

export const SendMessageRequestBodySchema = type({
  'audio?': AudioSchema,
  'contacts?': type(ContactSchema).array().describe(''),
  'document?': DocumentSchema,
  'hsm?': HsmSchema,
  'image?': ImageSchema,
  'location?': LocationSchema,
  'preview_url?': type('boolean').describe(
    'Specifying preview_url in the request is optional when not including a URL in your message.\nTo include a URL preview, set preview_url to true in the message body and make sure the URL begins with http:// or https://. For more information, see the Sending URLs in Text Messages section.',
  ),
  'recipient_type?': type("'individual' | 'group'").describe(
    'Determines whether the recipient is an individual or a group\nSpecifying recipient_type in the request is optional when the value is individual.\nHowever, recipient_type is required when using group. If sending a text message to a group, see the Sending Group Messages documentation.',
  ),
  'text?': TextSchema,
  to: type('string').describe(
    'When recipient_type is individual, this field is the WhatsApp ID (phone number) returned from contacts endpoint. When recipient_type is group, this field is the WhatsApp group ID.',
  ),
  'ttl?': type({}),
  'type?': MessageTypeSchema,
  'video?': VideoSchema,
})

export type SendMessageRequestBodySchema = typeof SendMessageRequestBodySchema.infer

export const SetShardsRequestBodySchema = type({
  cc: 'string',
  phone_number: 'string',
  pin: 'string',
  shards: "'1' | '2' | '4' | '8' | '16' | '32'",
})

export type SetShardsRequestBodySchema = typeof SetShardsRequestBodySchema.infer

export const UpdateGroupInfoRequestBodySchema = type({ subject: 'string' })

export type UpdateGroupInfoRequestBodySchema = typeof UpdateGroupInfoRequestBodySchema.infer

export const UpdateUserRequestBodySchema = type({ password: type('string').describe('password') })

export type UpdateUserRequestBodySchema = typeof UpdateUserRequestBodySchema.infer

export const UploadMediaSchema = type({ 'id?': 'string' }).describe('')

export type UploadMediaSchema = typeof UploadMediaSchema.infer

export const UploadMediaResponseSchema = type(ResponseSchema)
  .and(type({ 'media?': type(UploadMediaSchema).array() }))
  .describe('')

export type UploadMediaResponseSchema = typeof UploadMediaResponseSchema.infer

export const UserLoginResponseItemSchema = type({
  'expires_after?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Token expiration timestamp. By default, this is 7 days.'),
  'token?': type('string').describe(
    'Authentication token to be used for all other WhatsApp Business API calls. The token must be sent in the authorization header in the format:\nAuthorization: Bearer <authentication-token>',
  ),
}).describe('')

export type UserLoginResponseItemSchema = typeof UserLoginResponseItemSchema.infer

export const UserLoginResponseSchema = type(ResponseSchema)
  .and(type({ 'users?': type(UserLoginResponseItemSchema).array() }))
  .describe('')

export type UserLoginResponseSchema = typeof UserLoginResponseSchema.infer

export const UserResponseItemSchema = type({ 'username?': 'string' }).describe('')

export type UserResponseItemSchema = typeof UserResponseItemSchema.infer

export const UserResponseSchema = type(ResponseSchema)
  .and(type({ 'users?': type(UserResponseItemSchema).array() }))
  .describe('')

export type UserResponseSchema = typeof UserResponseSchema.infer

export const WebhookAudioSchema = type({
  'caption?': type('string').describe('Optional. Only present if specified.'),
  'file?': type('string').describe(
    'Absolute filename and location on media volume. This parameter is deprecated.',
  ),
  'filename?': type('string').describe(
    "Filename on the sender's device. This will only be present in audio and document media messages.",
  ),
  'id?': type('string').describe(
    'ID of the media. Can be used to delete the media if stored locally on the client.',
  ),
  'link?': 'string',
  'mime_type?': type('string').describe('Mime type of media'),
  'sha256?': type('string').describe('Checksum'),
}).describe('')

export type WebhookAudioSchema = typeof WebhookAudioSchema.infer

export const WebhookContactProfileSchema = type({
  'name?': type('string').describe("Optional. As of v2.21.4, contains the sender's profile name."),
}).describe('')

export type WebhookContactProfileSchema = typeof WebhookContactProfileSchema.infer

export const WebhookContactSchema = type({
  'profile?': WebhookContactProfileSchema,
  'wa_id?': type('string').describe('The WhatsApp ID of the contact'),
}).describe('')

export type WebhookContactSchema = typeof WebhookContactSchema.infer

export const WebhookDocumentSchema = type({
  'caption?': type('string').describe('Optional. Only present if specified.'),
  'file?': type('string').describe(
    'Absolute filename and location on media volume. This parameter is deprecated.',
  ),
  'filename?': type('string').describe(
    "Filename on the sender's device. This will only be present in audio and document media messages.",
  ),
  'id?': type('string').describe(
    'ID of the media. Can be used to delete the media if stored locally on the client.',
  ),
  'link?': 'string',
  'mime_type?': type('string').describe('Mime type of media'),
  'sha256?': type('string').describe('Checksum'),
}).describe('')

export type WebhookDocumentSchema = typeof WebhookDocumentSchema.infer

export const WebhookImageSchema = type({
  'caption?': type('string').describe('Optional. Only present if specified.'),
  'file?': type('string').describe(
    'Absolute filename and location on media volume. This parameter is deprecated.',
  ),
  'id?': type('string').describe(
    'ID of the media. Can be used to delete the media if stored locally on the client.',
  ),
  'link?': 'string',
  'mime_type?': type('string').describe('Mime type of media'),
  'sha256?': type('string').describe('Checksum'),
}).describe('')

export type WebhookImageSchema = typeof WebhookImageSchema.infer

export const WebhookLocationSchema = type({
  'address?': type('string').describe('Address of the location'),
  'latitude?': type('number').describe('Latitude of location being sent'),
  'longitude?': type('number').describe('Longitude of location being sent'),
  'name?': type('string').describe('Name of the location'),
  'url?': type('string').describe(
    'URL for the website where the user downloaded the location information',
  ),
}).describe('')

export type WebhookLocationSchema = typeof WebhookLocationSchema.infer

export const WebhookSystemSchema = type({
  'body?': 'string',
  'type?': type
    .enumerated(
      'group_created',
      'group_user_promoted',
      'group_user_demoted',
      'group_user_joined',
      'group_user_left',
      'group_subject_changed',
      'group_description_changed',
      'group_icon_changed',
      'group_icon_deleted',
      'group_invite_link_revoked',
      'user_identity_changed',
      'group_user_changed_number',
      'group_error_fetching_photo',
      'group_error_adding_users',
      'group_error_adding_user',
      'group_error_full_adding_users',
      'group_error_removing_user',
      'broadcast_list_created',
      'group_ended',
      'group_error_blocked_adding_user',
    )
    .describe(''),
}).describe('')

export type WebhookSystemSchema = typeof WebhookSystemSchema.infer

export const WebhookTextSchema = type({
  'body?': type('string').describe('Message text'),
}).describe('')

export type WebhookTextSchema = typeof WebhookTextSchema.infer

export const WebhookVideoSchema = type({
  'caption?': type('string').describe('Optional. Only present if specified.'),
  'file?': type('string').describe(
    'Absolute filename and location on media volume. This parameter is deprecated.',
  ),
  'id?': type('string').describe(
    'ID of the media. Can be used to delete the media if stored locally on the client.',
  ),
  'link?': 'string',
  'mime_type?': type('string').describe('Mime type of media'),
  'sha256?': type('string').describe('Checksum'),
}).describe('')

export type WebhookVideoSchema = typeof WebhookVideoSchema.infer

export const WebhookVoiceSchema = type({
  'caption?': type('string').describe('Optional. Only present if specified.'),
  'file?': type('string').describe(
    'Absolute filename and location on media volume. This parameter is deprecated.',
  ),
  'id?': type('string').describe(
    'ID of the media. Can be used to delete the media if stored locally on the client.',
  ),
  'link?': 'string',
  'mime_type?': type('string').describe('Mime type of media'),
  'sha256?': type('string').describe('Checksum'),
}).describe('')

export type WebhookVoiceSchema = typeof WebhookVoiceSchema.infer

export const WebhookMessageSchema = type({
  'audio?': WebhookAudioSchema,
  'contacts?': type(ContactSchema).array(),
  'context?': MessageContextSchema,
  'document?': WebhookDocumentSchema,
  'errors?': type(ErrorSchema).array(),
  'from?': type('string').describe('WhatsApp ID of the sender'),
  'group_id?': type('string').describe('Optional. WhatsApp group ID'),
  'id?': type('string').describe('Message ID'),
  'image?': WebhookImageSchema,
  'location?': WebhookLocationSchema,
  'system?': WebhookSystemSchema,
  'text?': WebhookTextSchema,
  'timestamp?': type('string').describe('Message received timestamp'),
  'type?': MessageTypeSchema,
  'video?': WebhookVideoSchema,
  'voice?': WebhookVoiceSchema,
}).describe('')

export type WebhookMessageSchema = typeof WebhookMessageSchema.infer

export const WebhookStatusSchema = type({
  'errors?': type(ErrorSchema).array(),
  'id?': type('string').describe('Message ID'),
  'recipient_id?': type('string').describe('WhatsApp ID of recipient'),
  'status?': type("'sent' | 'delivered' | 'read' | 'failed' | 'deleted'").describe(
    'Status of message',
  ),
  'timestamp?': type('string').describe('Timestamp of the status message'),
}).describe('')

export type WebhookStatusSchema = typeof WebhookStatusSchema.infer

export const WebhookEventSchema = type({
  'contacts?': type(WebhookContactSchema).array(),
  'errors?': type(ErrorSchema).array(),
  'messages?': type(WebhookMessageSchema).array(),
  'statuses?': type(WebhookStatusSchema).array(),
}).describe('')

export type WebhookEventSchema = typeof WebhookEventSchema.infer

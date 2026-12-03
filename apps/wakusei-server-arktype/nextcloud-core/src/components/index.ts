import { type } from 'arktype'

export const AutocompleteResultSchema = type({
  id: 'string',
  label: 'string',
  icon: 'string',
  source: 'string',
  status: type(
    type({
      status: 'string',
      message: 'string | null',
      icon: 'string | null',
      clearAt: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
    }),
  ).or('string'),
  subline: 'string',
  shareWithDisplayNameUnique: 'string',
})

export type AutocompleteResultSchema = typeof AutocompleteResultSchema.infer

export const CapabilitiesSchema = type({
  core: type({
    pollinterval: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'webdav-root': 'string',
    'reference-api': 'boolean',
    'reference-regex': 'string',
    'mod-rewrite-working': 'boolean',
    previews: type({
      enabled_providers: 'string[]',
      max_width: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      max_height: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
    'user?': type({ language: 'string', locale: 'string', timezone: 'string' }),
    'can-create-app-token?': 'boolean',
  }),
})

export type CapabilitiesSchema = typeof CapabilitiesSchema.infer

export const OpenGraphObjectSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  thumb: 'string | null',
  link: 'string',
})

export type OpenGraphObjectSchema = typeof OpenGraphObjectSchema.infer

export const ResourceSchema = type({
  richObjectType: 'string',
  richObject: type({ '[string]': type(type({})).or('null') }),
  openGraphObject: OpenGraphObjectSchema,
  accessible: 'boolean',
})

export type ResourceSchema = typeof ResourceSchema.infer

export const CollectionSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  resources: type(ResourceSchema).array(),
})

export type CollectionSchema = typeof CollectionSchema.infer

export const ContactsActionSchema = type({
  title: 'string',
  icon: 'string',
  hyperlink: 'string',
  appId: 'string',
})

export type ContactsActionSchema = typeof ContactsActionSchema.infer

export const LoginFlowV2Schema = type({
  poll: type({ token: 'string', endpoint: 'string' }),
  login: 'string',
})

export type LoginFlowV2Schema = typeof LoginFlowV2Schema.infer

export const LoginFlowV2CredentialsSchema = type({
  server: 'string',
  loginName: 'string',
  appPassword: 'string',
})

export type LoginFlowV2CredentialsSchema = typeof LoginFlowV2CredentialsSchema.infer

export const NavigationEntrySchema = type({
  id: 'string',
  'order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  href: 'string',
  icon: 'string',
  type: "'link'",
  name: 'string',
  'app?': 'string',
  'default?': 'boolean',
  active: 'boolean',
  classes: 'string',
  unread: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NavigationEntrySchema = typeof NavigationEntrySchema.infer

export const NavigationSettingsEntrySchema = type({
  id: 'string',
  'order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  href: 'string',
  icon: 'string',
  type: "'settings'",
  name: 'string',
  'app?': 'string',
  'default?': 'boolean',
  active: 'boolean',
  classes: 'string',
  unread: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type NavigationSettingsEntrySchema = typeof NavigationSettingsEntrySchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMetaSchema = typeof OCSMetaSchema.infer

export const ProfileActionSchema = type({
  id: 'string',
  icon: 'string',
  title: 'string',
  target: 'string | null',
})

export type ProfileActionSchema = typeof ProfileActionSchema.infer

export const ProfileFieldsSchema = type({
  userId: 'string',
  'address?': 'string | null',
  'biography?': 'string | null',
  'displayname?': 'string | null',
  'headline?': 'string | null',
  'isUserAvatarVisible?': 'boolean',
  'organisation?': 'string | null',
  'pronouns?': 'string | null',
  'role?': 'string | null',
  actions: type(ProfileActionSchema).array(),
})

export type ProfileFieldsSchema = typeof ProfileFieldsSchema.infer

export const ProfileDataSchema = type(ProfileFieldsSchema).and(
  type({
    timezone: type('string').describe(
      'Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah',
    ),
    timezoneOffset: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Offset in seconds, negative when behind UTC, positive otherwise'),
  }),
)

export type ProfileDataSchema = typeof ProfileDataSchema.infer

export const PublicCapabilitiesSchema = type({
  bruteforce: type({
    delay: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'allow-listed': 'boolean',
  }),
})

export type PublicCapabilitiesSchema = typeof PublicCapabilitiesSchema.infer

export const ReferenceSchema = type({
  richObjectType: 'string',
  richObject: type({ '[string]': type(type({})).or('null') }),
  openGraphObject: OpenGraphObjectSchema,
  accessible: 'boolean',
})

export type ReferenceSchema = typeof ReferenceSchema.infer

export const ReferenceProviderSchema = type({
  id: 'string',
  title: 'string',
  icon_url: 'string',
  order: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  search_providers_ids: 'string[] | null',
})

export type ReferenceProviderSchema = typeof ReferenceProviderSchema.infer

export const StatusSchema = type({
  installed: 'boolean',
  maintenance: 'boolean',
  needsDbUpgrade: 'boolean',
  version: 'string',
  versionstring: 'string',
  edition: 'string',
  productname: 'string',
  extendedSupport: 'boolean',
})

export type StatusSchema = typeof StatusSchema.infer

export const TaskProcessingIOSchema = type({ '[string]': 'number | number[] | string | string[]' })

export type TaskProcessingIOSchema = typeof TaskProcessingIOSchema.infer

export const TaskProcessingShapeSchema = type({
  name: 'string',
  description: 'string',
  type: "'Number' | 'Text' | 'Audio' | 'Image' | 'Video' | 'File' | 'Enum' | 'ListOfNumbers' | 'ListOfTexts' | 'ListOfImages' | 'ListOfAudios' | 'ListOfVideos' | 'ListOfFiles'",
})

export type TaskProcessingShapeSchema = typeof TaskProcessingShapeSchema.infer

export const TaskProcessingTaskSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastUpdated: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: 'string',
  status:
    "'STATUS_CANCELLED' | 'STATUS_FAILED' | 'STATUS_SUCCESSFUL' | 'STATUS_RUNNING' | 'STATUS_SCHEDULED' | 'STATUS_UNKNOWN'",
  userId: 'string | null',
  appId: 'string',
  input: TaskProcessingIOSchema,
  output: type(TaskProcessingIOSchema).or('null'),
  customId: 'string | null',
  completionExpectedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  progress: 'number | null',
  scheduledAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  startedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  endedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  allowCleanup: 'boolean',
  includeWatermark: 'boolean',
  userFacingErrorMessage: 'string | null',
  preferStreaming: 'boolean',
})

export type TaskProcessingTaskSchema = typeof TaskProcessingTaskSchema.infer

export const TaskProcessingTaskTypeSchema = type({
  name: 'string',
  description: 'string',
  inputShape: type({ '[string]': TaskProcessingShapeSchema }),
  inputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
  inputShapeDefaults: type({ '[string]': 'number | string' }),
  optionalInputShape: type({ '[string]': TaskProcessingShapeSchema }),
  optionalInputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
  optionalInputShapeDefaults: type({ '[string]': 'number | string' }),
  outputShape: type({ '[string]': TaskProcessingShapeSchema }),
  outputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
  optionalOutputShape: type({ '[string]': TaskProcessingShapeSchema }),
  optionalOutputShapeEnumValues: type({
    '[string]': type(type({ name: 'string', value: 'string' })).array(),
  }),
})

export type TaskProcessingTaskTypeSchema = typeof TaskProcessingTaskTypeSchema.infer

export const TeamSchema = type({ teamId: 'string', displayName: 'string', link: 'string | null' })

export type TeamSchema = typeof TeamSchema.infer

export const TeamResourceSchema = type({
  id: 'string',
  label: 'string',
  url: 'string',
  iconSvg: 'string | null',
  iconURL: 'string | null',
  iconEmoji: 'string | null',
  provider: type({ id: 'string', name: 'string', icon: 'string' }),
})

export type TeamResourceSchema = typeof TeamResourceSchema.infer

export const TeamWithResourcesSchema = type(TeamSchema).and(
  type({ resources: type(TeamResourceSchema).array() }),
)

export type TeamWithResourcesSchema = typeof TeamWithResourcesSchema.infer

export const TextProcessingTaskSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  type: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n | 4n'),
  userId: 'string | null',
  appId: 'string',
  input: 'string',
  output: 'string | null',
  identifier: 'string',
  completionExpectedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
})

export type TextProcessingTaskSchema = typeof TextProcessingTaskSchema.infer

export const TextToImageTaskSchema = type({
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n | 2n | 3n | 4n'),
  userId: 'string | null',
  appId: 'string',
  input: 'string',
  identifier: 'string | null',
  numberOfImages: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  completionExpectedAt: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
})

export type TextToImageTaskSchema = typeof TextToImageTaskSchema.infer

export const UnifiedSearchProviderSchema = type({
  id: 'string',
  appId: 'string',
  name: 'string',
  icon: 'string',
  order: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isExternalProvider: 'boolean',
  triggers: 'string[]',
  filters: type({ '[string]': 'string' }),
  inAppSearch: 'boolean',
})

export type UnifiedSearchProviderSchema = typeof UnifiedSearchProviderSchema.infer

export const UnifiedSearchResultEntrySchema = type({
  thumbnailUrl: 'string',
  title: 'string',
  subline: 'string',
  resourceUrl: 'string',
  icon: 'string',
  rounded: 'boolean',
  attributes: 'string[]',
})

export type UnifiedSearchResultEntrySchema = typeof UnifiedSearchResultEntrySchema.infer

export const UnifiedSearchResultSchema = type({
  name: 'string',
  isPaginated: 'boolean',
  entries: type(UnifiedSearchResultEntrySchema).array(),
  cursor: type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  ).or('null'),
})

export type UnifiedSearchResultSchema = typeof UnifiedSearchResultSchema.infer

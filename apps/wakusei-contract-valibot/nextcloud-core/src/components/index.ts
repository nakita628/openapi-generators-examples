import * as v from 'valibot'

export const AutocompleteResultSchema = v.object({
  id: v.string(),
  label: v.string(),
  icon: v.string(),
  source: v.string(),
  status: v.union([
    v.object({
      status: v.string(),
      message: v.nullable(v.string()),
      icon: v.nullable(v.string()),
      clearAt: v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
    v.string(),
  ]),
  subline: v.string(),
  shareWithDisplayNameUnique: v.string(),
})

export type AutocompleteResultSchema = v.InferOutput<typeof AutocompleteResultSchema>

export const CapabilitiesSchema = v.object({
  core: v.object({
    pollinterval: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    'webdav-root': v.string(),
    'reference-api': v.boolean(),
    'reference-regex': v.string(),
    'mod-rewrite-working': v.boolean(),
    previews: v.object({
      enabled_providers: v.array(v.string()),
      max_width: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      max_height: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    user: v.optional(v.object({ language: v.string(), locale: v.string(), timezone: v.string() })),
    'can-create-app-token': v.optional(v.boolean()),
  }),
})

export type CapabilitiesSchema = v.InferOutput<typeof CapabilitiesSchema>

export const OpenGraphObjectSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.nullable(v.string()),
  thumb: v.nullable(v.string()),
  link: v.string(),
})

export type OpenGraphObjectSchema = v.InferOutput<typeof OpenGraphObjectSchema>

export const ResourceSchema = v.object({
  richObjectType: v.string(),
  richObject: v.record(v.string(), v.nullable(v.object({}))),
  openGraphObject: OpenGraphObjectSchema,
  accessible: v.boolean(),
})

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const CollectionSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  resources: v.array(ResourceSchema),
})

export type CollectionSchema = v.InferOutput<typeof CollectionSchema>

export const ContactsActionSchema = v.object({
  title: v.string(),
  icon: v.string(),
  hyperlink: v.string(),
  appId: v.string(),
})

export type ContactsActionSchema = v.InferOutput<typeof ContactsActionSchema>

export const LoginFlowV2Schema = v.object({
  poll: v.object({ token: v.string(), endpoint: v.string() }),
  login: v.string(),
})

export type LoginFlowV2Schema = v.InferOutput<typeof LoginFlowV2Schema>

export const LoginFlowV2CredentialsSchema = v.object({
  server: v.string(),
  loginName: v.string(),
  appPassword: v.string(),
})

export type LoginFlowV2CredentialsSchema = v.InferOutput<typeof LoginFlowV2CredentialsSchema>

export const NavigationEntrySchema = v.object({
  id: v.string(),
  order: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  href: v.string(),
  icon: v.string(),
  type: v.literal('link'),
  name: v.string(),
  app: v.optional(v.string()),
  default: v.optional(v.boolean()),
  active: v.boolean(),
  classes: v.string(),
  unread: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type NavigationEntrySchema = v.InferOutput<typeof NavigationEntrySchema>

export const NavigationSettingsEntrySchema = v.object({
  id: v.string(),
  order: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  href: v.string(),
  icon: v.string(),
  type: v.literal('settings'),
  name: v.string(),
  app: v.optional(v.string()),
  default: v.optional(v.boolean()),
  active: v.boolean(),
  classes: v.string(),
  unread: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type NavigationSettingsEntrySchema = v.InferOutput<typeof NavigationSettingsEntrySchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMetaSchema = v.InferOutput<typeof OCSMetaSchema>

export const ProfileActionSchema = v.object({
  id: v.string(),
  icon: v.string(),
  title: v.string(),
  target: v.nullable(v.string()),
})

export type ProfileActionSchema = v.InferOutput<typeof ProfileActionSchema>

export const ProfileFieldsSchema = v.object({
  userId: v.string(),
  address: v.optional(v.nullable(v.string())),
  biography: v.optional(v.nullable(v.string())),
  displayname: v.optional(v.nullable(v.string())),
  headline: v.optional(v.nullable(v.string())),
  isUserAvatarVisible: v.optional(v.boolean()),
  organisation: v.optional(v.nullable(v.string())),
  pronouns: v.optional(v.nullable(v.string())),
  role: v.optional(v.nullable(v.string())),
  actions: v.array(ProfileActionSchema),
})

export type ProfileFieldsSchema = v.InferOutput<typeof ProfileFieldsSchema>

export const ProfileDataSchema = v.intersect([
  ProfileFieldsSchema,
  v.object({
    timezone: v.pipe(
      v.string(),
      v.description('Timezone identifier like Europe/Berlin or America/North_Dakota/Beulah'),
    ),
    timezoneOffset: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Offset in seconds, negative when behind UTC, positive otherwise'),
    ),
  }),
])

export type ProfileDataSchema = v.InferOutput<typeof ProfileDataSchema>

export const PublicCapabilitiesSchema = v.object({
  bruteforce: v.object({
    delay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    'allow-listed': v.boolean(),
  }),
})

export type PublicCapabilitiesSchema = v.InferOutput<typeof PublicCapabilitiesSchema>

export const ReferenceSchema = v.object({
  richObjectType: v.string(),
  richObject: v.record(v.string(), v.nullable(v.object({}))),
  openGraphObject: OpenGraphObjectSchema,
  accessible: v.boolean(),
})

export type ReferenceSchema = v.InferOutput<typeof ReferenceSchema>

export const ReferenceProviderSchema = v.object({
  id: v.string(),
  title: v.string(),
  icon_url: v.string(),
  order: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  search_providers_ids: v.nullable(v.array(v.string())),
})

export type ReferenceProviderSchema = v.InferOutput<typeof ReferenceProviderSchema>

export const StatusSchema = v.object({
  installed: v.boolean(),
  maintenance: v.boolean(),
  needsDbUpgrade: v.boolean(),
  version: v.string(),
  versionstring: v.string(),
  edition: v.string(),
  productname: v.string(),
  extendedSupport: v.boolean(),
})

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const TaskProcessingIOSchema = v.record(
  v.string(),
  v.union([v.number(), v.array(v.number()), v.string(), v.array(v.string())]),
)

export type TaskProcessingIOSchema = v.InferOutput<typeof TaskProcessingIOSchema>

export const TaskProcessingShapeSchema = v.object({
  name: v.string(),
  description: v.string(),
  type: v.picklist([
    'Number',
    'Text',
    'Audio',
    'Image',
    'Video',
    'File',
    'Enum',
    'ListOfNumbers',
    'ListOfTexts',
    'ListOfImages',
    'ListOfAudios',
    'ListOfVideos',
    'ListOfFiles',
  ]),
})

export type TaskProcessingShapeSchema = v.InferOutput<typeof TaskProcessingShapeSchema>

export const TaskProcessingTaskSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  lastUpdated: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  type: v.string(),
  status: v.picklist([
    'STATUS_CANCELLED',
    'STATUS_FAILED',
    'STATUS_SUCCESSFUL',
    'STATUS_RUNNING',
    'STATUS_SCHEDULED',
    'STATUS_UNKNOWN',
  ]),
  userId: v.nullable(v.string()),
  appId: v.string(),
  input: TaskProcessingIOSchema,
  output: v.nullable(TaskProcessingIOSchema),
  customId: v.nullable(v.string()),
  completionExpectedAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  progress: v.nullable(v.number()),
  scheduledAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  startedAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  endedAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  allowCleanup: v.boolean(),
  includeWatermark: v.boolean(),
  userFacingErrorMessage: v.nullable(v.string()),
  preferStreaming: v.boolean(),
})

export type TaskProcessingTaskSchema = v.InferOutput<typeof TaskProcessingTaskSchema>

export const TaskProcessingTaskTypeSchema = v.object({
  name: v.string(),
  description: v.string(),
  inputShape: v.record(v.string(), TaskProcessingShapeSchema),
  inputShapeEnumValues: v.record(
    v.string(),
    v.array(v.object({ name: v.string(), value: v.string() })),
  ),
  inputShapeDefaults: v.record(v.string(), v.union([v.number(), v.string()])),
  optionalInputShape: v.record(v.string(), TaskProcessingShapeSchema),
  optionalInputShapeEnumValues: v.record(
    v.string(),
    v.array(v.object({ name: v.string(), value: v.string() })),
  ),
  optionalInputShapeDefaults: v.record(v.string(), v.union([v.number(), v.string()])),
  outputShape: v.record(v.string(), TaskProcessingShapeSchema),
  outputShapeEnumValues: v.record(
    v.string(),
    v.array(v.object({ name: v.string(), value: v.string() })),
  ),
  optionalOutputShape: v.record(v.string(), TaskProcessingShapeSchema),
  optionalOutputShapeEnumValues: v.record(
    v.string(),
    v.array(v.object({ name: v.string(), value: v.string() })),
  ),
})

export type TaskProcessingTaskTypeSchema = v.InferOutput<typeof TaskProcessingTaskTypeSchema>

export const TeamSchema = v.object({
  teamId: v.string(),
  displayName: v.string(),
  link: v.nullable(v.string()),
})

export type TeamSchema = v.InferOutput<typeof TeamSchema>

export const TeamResourceSchema = v.object({
  id: v.string(),
  label: v.string(),
  url: v.string(),
  iconSvg: v.nullable(v.string()),
  iconURL: v.nullable(v.string()),
  iconEmoji: v.nullable(v.string()),
  provider: v.object({ id: v.string(), name: v.string(), icon: v.string() }),
})

export type TeamResourceSchema = v.InferOutput<typeof TeamResourceSchema>

export const TeamWithResourcesSchema = v.intersect([
  TeamSchema,
  v.object({ resources: v.array(TeamResourceSchema) }),
])

export type TeamWithResourcesSchema = v.InferOutput<typeof TeamWithResourcesSchema>

export const TextProcessingTaskSchema = v.object({
  id: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: v.string(),
  status: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n), v.literal(4n)]),
  ),
  userId: v.nullable(v.string()),
  appId: v.string(),
  input: v.string(),
  output: v.nullable(v.string()),
  identifier: v.string(),
  completionExpectedAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type TextProcessingTaskSchema = v.InferOutput<typeof TextProcessingTaskSchema>

export const TextToImageTaskSchema = v.object({
  id: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  status: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n), v.literal(4n)]),
  ),
  userId: v.nullable(v.string()),
  appId: v.string(),
  input: v.string(),
  identifier: v.nullable(v.string()),
  numberOfImages: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  completionExpectedAt: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type TextToImageTaskSchema = v.InferOutput<typeof TextToImageTaskSchema>

export const UnifiedSearchProviderSchema = v.object({
  id: v.string(),
  appId: v.string(),
  name: v.string(),
  icon: v.string(),
  order: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isExternalProvider: v.boolean(),
  triggers: v.array(v.string()),
  filters: v.record(v.string(), v.string()),
  inAppSearch: v.boolean(),
})

export type UnifiedSearchProviderSchema = v.InferOutput<typeof UnifiedSearchProviderSchema>

export const UnifiedSearchResultEntrySchema = v.object({
  thumbnailUrl: v.string(),
  title: v.string(),
  subline: v.string(),
  resourceUrl: v.string(),
  icon: v.string(),
  rounded: v.boolean(),
  attributes: v.array(v.string()),
})

export type UnifiedSearchResultEntrySchema = v.InferOutput<typeof UnifiedSearchResultEntrySchema>

export const UnifiedSearchResultSchema = v.object({
  name: v.string(),
  isPaginated: v.boolean(),
  entries: v.array(UnifiedSearchResultEntrySchema),
  cursor: v.nullable(
    v.union([
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.string(),
    ]),
  ),
})

export type UnifiedSearchResultSchema = v.InferOutput<typeof UnifiedSearchResultSchema>

import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const RuleTagSchema = Schema.String.annotate({
  description: 'A tag meant for the labeling of user provided rules.',
  jsonSchemaExamples: ['Non-retweeted coffee Tweets'],
})

export type RuleTagSchema = Schema.Schema.Type<typeof RuleTagSchema>

export const RuleValueSchema = Schema.String.annotate({
  description: 'The filterlang value of the rule.',
  jsonSchemaExamples: ['coffee -is:retweet'],
})

export type RuleValueSchema = Schema.Schema.Type<typeof RuleValueSchema>

export const RuleNoIdSchema = Schema.Struct({
  tag: Schema.optionalKey(RuleTagSchema),
  value: RuleValueSchema,
}).annotate({ description: 'A user-provided stream filtering rule.' })

export type RuleNoIdSchema = Schema.Schema.Type<typeof RuleNoIdSchema>

export const AddRulesRequestSchema = Schema.Struct({ add: Schema.Array(RuleNoIdSchema) }).annotate({
  description: 'A request to add a user-specified stream filtering rule.',
})

export type AddRulesRequestSchema = Schema.Schema.Type<typeof AddRulesRequestSchema>

export const RuleIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description: 'Unique identifier of this rule.',
  jsonSchemaExamples: ['120897978112909812'],
})

export type RuleIdSchema = Schema.Schema.Type<typeof RuleIdSchema>

export const DeleteRulesRequestSchema = Schema.Struct({
  delete: Schema.Struct({
    ids: Schema.optionalKey(
      Schema.Array(RuleIdSchema).annotate({
        description: 'IDs of all deleted user-specified stream filtering rules.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Array(RuleValueSchema).annotate({
        description: 'Values of all deleted user-specified stream filtering rules.',
      }),
    ),
  }).annotate({
    description: 'IDs and values of all deleted user-specified stream filtering rules.',
  }),
}).annotate({ description: 'A response from deleting user-specified stream filtering rules.' })

export type DeleteRulesRequestSchema = Schema.Schema.Type<typeof DeleteRulesRequestSchema>

export const AddOrDeleteRulesRequestSchema = Schema.Union([
  AddRulesRequestSchema,
  DeleteRulesRequestSchema,
])

export type AddOrDeleteRulesRequestSchema = Schema.Schema.Type<typeof AddOrDeleteRulesRequestSchema>

export const RuleSchema = Schema.Struct({
  id: Schema.optionalKey(RuleIdSchema),
  tag: Schema.optionalKey(RuleTagSchema),
  value: RuleValueSchema,
}).annotate({ description: 'A user-provided stream filtering rule.' })

export type RuleSchema = Schema.Schema.Type<typeof RuleSchema>

export const ProblemSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.String,
  type: Schema.String,
}).annotate({
  description:
    'An HTTP Problem Details object, as defined in IETF RFC 7807 (https://tools.ietf.org/html/rfc7807).',
})

export type ProblemSchema = Schema.Schema.Type<typeof ProblemSchema>

export const NextTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'The next token.' })

export type NextTokenSchema = Schema.Schema.Type<typeof NextTokenSchema>

export const RulesRequestSummarySchema = Schema.Union([
  Schema.Struct({
    created: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of user-specified stream filtering rules that were created.',
      jsonSchemaExamples: [1],
    }),
    invalid: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of invalid user-specified stream filtering rules.',
      jsonSchemaExamples: [1],
    }),
    not_created: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of user-specified stream filtering rules that were not created.',
      jsonSchemaExamples: [1],
    }),
    valid: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of valid user-specified stream filtering rules.',
      jsonSchemaExamples: [1],
    }),
  }).annotate({
    description:
      'A summary of the results of the addition of user-specified stream filtering rules.',
  }),
  Schema.Struct({
    deleted: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of user-specified stream filtering rules that were deleted.',
    }),
    not_deleted: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of user-specified stream filtering rules that were not deleted.',
    }),
  }),
])

export type RulesRequestSummarySchema = Schema.Schema.Type<typeof RulesRequestSummarySchema>

export const RulesResponseMetadataSchema = Schema.Struct({
  next_token: Schema.optionalKey(NextTokenSchema),
  result_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of Rules in result set.',
    }),
  ),
  sent: Schema.String,
  summary: Schema.optionalKey(RulesRequestSummarySchema),
})

export type RulesResponseMetadataSchema = Schema.Schema.Type<typeof RulesResponseMetadataSchema>

export const AddOrDeleteRulesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(RuleSchema).annotate({
      description: 'All user-specified stream filtering rules that were created.',
    }),
  ),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  meta: RulesResponseMetadataSchema,
}).annotate({ description: 'A response from modifying user-specified stream filtering rules.' })

export type AddOrDeleteRulesResponseSchema = Schema.Schema.Type<
  typeof AddOrDeleteRulesResponseSchema
>

export const AggregateSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description: 'The sum of results returned in this response.',
})

export type AggregateSchema = Schema.Schema.Type<typeof AggregateSchema>

export const MediaHeightSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'The height of the media in pixels.' })

export type MediaHeightSchema = Schema.Schema.Type<typeof MediaHeightSchema>

export const MediaKeySchema = Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/)).annotate(
  { description: 'The Media Key identifier for this attachment.' },
)

export type MediaKeySchema = Schema.Schema.Type<typeof MediaKeySchema>

export const MediaWidthSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'The width of the media in pixels.' })

export type MediaWidthSchema = Schema.Schema.Type<typeof MediaWidthSchema>

export const MediaSchema = Schema.Struct({
  height: Schema.optionalKey(MediaHeightSchema),
  media_key: Schema.optionalKey(MediaKeySchema),
  type: Schema.String,
  width: Schema.optionalKey(MediaWidthSchema),
})

export type MediaSchema = Schema.Schema.Type<typeof MediaSchema>

export const VariantSchema = Schema.Struct({
  bit_rate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The bit rate of the media.' }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content type of the media.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The url to the media.',
    }),
  ),
})

export type VariantSchema = Schema.Schema.Type<typeof VariantSchema>

export const VariantsSchema = Schema.Array(VariantSchema).annotate({
  description: 'An array of all available variants of the media.',
})

export type VariantsSchema = Schema.Schema.Type<typeof VariantsSchema>

export const AnimatedGifSchema = (() => {
  const M0 = MediaSchema
  const M1 = Schema.Struct({
    preview_image_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    variants: Schema.optionalKey(VariantsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnimatedGifSchema = Schema.Schema.Type<typeof AnimatedGifSchema>

export const BlockUserMutationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ blocking: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type BlockUserMutationResponseSchema = Schema.Schema.Type<
  typeof BlockUserMutationResponseSchema
>

export const UserIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description:
    'Unique identifier of this User. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  jsonSchemaExamples: ['2244994945'],
})

export type UserIdSchema = Schema.Schema.Type<typeof UserIdSchema>

export const BlockUserRequestSchema = Schema.Struct({ target_user_id: UserIdSchema })

export type BlockUserRequestSchema = Schema.Schema.Type<typeof BlockUserRequestSchema>

export const TweetIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description:
    'Unique identifier of this Tweet. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  jsonSchemaExamples: ['1346889436626259968'],
})

export type TweetIdSchema = Schema.Schema.Type<typeof TweetIdSchema>

export const BookmarkAddRequestSchema = Schema.Struct({ tweet_id: TweetIdSchema })

export type BookmarkAddRequestSchema = Schema.Schema.Type<typeof BookmarkAddRequestSchema>

export const BookmarkMutationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ bookmarked: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type BookmarkMutationResponseSchema = Schema.Schema.Type<
  typeof BookmarkMutationResponseSchema
>

export const EntityIndicesInclusiveExclusiveSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Index (zero-based) at which position this entity ends.  The index is exclusive.',
    jsonSchemaExamples: [61],
  }),
  start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Index (zero-based) at which position this entity starts.  The index is inclusive.',
    jsonSchemaExamples: [50],
  }),
}).annotate({
  description:
    'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is exclusive.',
})

export type EntityIndicesInclusiveExclusiveSchema = Schema.Schema.Type<
  typeof EntityIndicesInclusiveExclusiveSchema
>

export const CashtagFieldsSchema = Schema.Struct({
  tag: Schema.String.annotate({ jsonSchemaExamples: ['TWTR'] }),
}).annotate({
  description:
    'Represent the portion of text recognized as a Cashtag, and its start and end position within the text.',
})

export type CashtagFieldsSchema = Schema.Schema.Type<typeof CashtagFieldsSchema>

export const CashtagEntitySchema = (() => {
  const M0 = EntityIndicesInclusiveExclusiveSchema
  const M1 = CashtagFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CashtagEntitySchema = Schema.Schema.Type<typeof CashtagEntitySchema>

export const ClientDisconnectedProblemSchema = ProblemSchema.annotate({
  description: 'Your client has gone away.',
})

export type ClientDisconnectedProblemSchema = Schema.Schema.Type<
  typeof ClientDisconnectedProblemSchema
>

export const ClientForbiddenProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    reason: Schema.optionalKey(
      Schema.Literals(['official-client-forbidden', 'client-not-enrolled']),
    ),
    registration_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'A problem that indicates your client is forbidden from making this request.',
})

export type ClientForbiddenProblemSchema = Schema.Schema.Type<typeof ClientForbiddenProblemSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Creation time of the compliance job.',
  jsonSchemaExamples: ['2021-01-06T18:40:40.000Z'],
})

export type CreatedAtSchema = Schema.Schema.Type<typeof CreatedAtSchema>

export const DownloadExpirationSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Expiration time of the download URL.',
  jsonSchemaExamples: ['2021-01-06T18:40:40.000Z'],
})

export type DownloadExpirationSchema = Schema.Schema.Type<typeof DownloadExpirationSchema>

export const DownloadUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'URL from which the user will retrieve their compliance results.' })

export type DownloadUrlSchema = Schema.Schema.Type<typeof DownloadUrlSchema>

export const JobIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description: 'Compliance Job ID.',
  jsonSchemaExamples: ['1372966999991541762'],
})

export type JobIdSchema = Schema.Schema.Type<typeof JobIdSchema>

export const ComplianceJobNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description: 'User-provided name for a compliance job.',
  jsonSchemaExamples: ['my-job'],
})

export type ComplianceJobNameSchema = Schema.Schema.Type<typeof ComplianceJobNameSchema>

export const ComplianceJobStatusSchema = Schema.Literals([
  'created',
  'in_progress',
  'failed',
  'complete',
  'expired',
]).annotate({ description: 'Status of a compliance job.' })

export type ComplianceJobStatusSchema = Schema.Schema.Type<typeof ComplianceJobStatusSchema>

export const ComplianceJobTypeSchema = Schema.Literals(['tweets', 'users']).annotate({
  description: 'Type of compliance job to list.',
})

export type ComplianceJobTypeSchema = Schema.Schema.Type<typeof ComplianceJobTypeSchema>

export const UploadExpirationSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Expiration time of the upload URL.',
  jsonSchemaExamples: ['2021-01-06T18:40:40.000Z'],
})

export type UploadExpirationSchema = Schema.Schema.Type<typeof UploadExpirationSchema>

export const UploadUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'URL to which the user will upload their Tweet or user IDs.' })

export type UploadUrlSchema = Schema.Schema.Type<typeof UploadUrlSchema>

export const ComplianceJobSchema = Schema.Struct({
  created_at: CreatedAtSchema,
  download_expires_at: DownloadExpirationSchema,
  download_url: DownloadUrlSchema,
  id: JobIdSchema,
  name: Schema.optionalKey(ComplianceJobNameSchema),
  status: ComplianceJobStatusSchema,
  type: ComplianceJobTypeSchema,
  upload_expires_at: UploadExpirationSchema,
  upload_url: UploadUrlSchema,
})

export type ComplianceJobSchema = Schema.Schema.Type<typeof ComplianceJobSchema>

export const ConflictProblemSchema = ProblemSchema.annotate({
  description: 'You cannot create a new job if one is already in progress.',
})

export type ConflictProblemSchema = Schema.Schema.Type<typeof ConflictProblemSchema>

export const ConnectionExceptionProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    connection_issue: Schema.optionalKey(
      Schema.Literals([
        'TooManyConnections',
        'ProvisioningSubscription',
        'RuleConfigurationIssue',
        'RulesInvalidIssue',
      ]),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A problem that indicates something is wrong with the connection.' })

export type ConnectionExceptionProblemSchema = Schema.Schema.Type<
  typeof ConnectionExceptionProblemSchema
>

export const ContextAnnotationDomainFieldsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the context annotation domain.' }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'The unique id for a context annotation domain.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the context annotation domain.' }),
  ),
}).annotate({ description: 'Represents the data for the context annotation domain.' })

export type ContextAnnotationDomainFieldsSchema = Schema.Schema.Type<
  typeof ContextAnnotationDomainFieldsSchema
>

export const ContextAnnotationEntityFieldsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the context annotation entity.' }),
  ),
  id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
    description: 'The unique id for a context annotation entity.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the context annotation entity.' }),
  ),
}).annotate({ description: 'Represents the data for the context annotation entity.' })

export type ContextAnnotationEntityFieldsSchema = Schema.Schema.Type<
  typeof ContextAnnotationEntityFieldsSchema
>

export const ContextAnnotationSchema = Schema.Struct({
  domain: ContextAnnotationDomainFieldsSchema,
  entity: ContextAnnotationEntityFieldsSchema,
}).annotate({ description: 'Annotation inferred from the Tweet text.' })

export type ContextAnnotationSchema = Schema.Schema.Type<typeof ContextAnnotationSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
  description: 'A two-letter ISO 3166-1 alpha-2 country code.',
  jsonSchemaExamples: ['US'],
})

export type CountryCodeSchema = Schema.Schema.Type<typeof CountryCodeSchema>

export const MediaIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description: 'The unique identifier of this Media.',
  jsonSchemaExamples: ['1146654567674912769'],
})

export type MediaIdSchema = Schema.Schema.Type<typeof MediaIdSchema>

export const DmMediaAttachmentSchema = Schema.Struct({ media_id: MediaIdSchema })

export type DmMediaAttachmentSchema = Schema.Schema.Type<typeof DmMediaAttachmentSchema>

export const DmAttachmentsSchema = Schema.Array(DmMediaAttachmentSchema).annotate({
  description: 'Attachments to a DM Event.',
})

export type DmAttachmentsSchema = Schema.Schema.Type<typeof DmAttachmentsSchema>

export const CreateAttachmentsMessageRequestSchema = Schema.Struct({
  attachments: DmAttachmentsSchema,
  text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Text of the message.' }),
  ),
})

export type CreateAttachmentsMessageRequestSchema = Schema.Schema.Type<
  typeof CreateAttachmentsMessageRequestSchema
>

export const CreateComplianceJobRequestSchema = Schema.Struct({
  name: Schema.optionalKey(ComplianceJobNameSchema),
  resumable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this endpoint will return a pre-signed URL with resumable uploads enabled.',
    }),
  ),
  type: Schema.Literals(['tweets', 'users']).annotate({
    description: 'Type of compliance job to list.',
  }),
}).annotate({ description: 'A request to create a new batch compliance job.' })

export type CreateComplianceJobRequestSchema = Schema.Schema.Type<
  typeof CreateComplianceJobRequestSchema
>

export const CreateComplianceJobResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ComplianceJobSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type CreateComplianceJobResponseSchema = Schema.Schema.Type<
  typeof CreateComplianceJobResponseSchema
>

export const CreateTextMessageRequestSchema = Schema.Struct({
  attachments: Schema.optionalKey(DmAttachmentsSchema),
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Text of the message.' }),
})

export type CreateTextMessageRequestSchema = Schema.Schema.Type<
  typeof CreateTextMessageRequestSchema
>

export const CreateMessageRequestSchema = Schema.Union([
  CreateTextMessageRequestSchema,
  CreateAttachmentsMessageRequestSchema,
])

export type CreateMessageRequestSchema = Schema.Schema.Type<typeof CreateMessageRequestSchema>

export const DmParticipantsSchema = Schema.Array(UserIdSchema)
  .check(Schema.isMinLength(2), Schema.isMaxLength(49))
  .annotate({ description: 'Participants for the DM Conversation.' })

export type DmParticipantsSchema = Schema.Schema.Type<typeof DmParticipantsSchema>

export const CreateDmConversationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    conversation_type: Schema.Literal('Group').annotate({
      description: 'The conversation type that is being created.',
    }),
    message: CreateMessageRequestSchema,
    participant_ids: DmParticipantsSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['conversation_type', 'message', 'participant_ids'].includes(key),
    ),
  ),
)

export type CreateDmConversationRequestSchema = Schema.Schema.Type<
  typeof CreateDmConversationRequestSchema
>

export const DmConversationIdSchema = Schema.String.check(
  Schema.isPattern(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/),
).annotate({
  description:
    "Unique identifier of a DM conversation. This can either be a numeric string, or a pair of numeric strings separated by a '-' character in the case of one-on-one DM Conversations.",
  jsonSchemaExamples: ['123123123-456456456'],
})

export type DmConversationIdSchema = Schema.Schema.Type<typeof DmConversationIdSchema>

export const DmEventIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description: 'Unique identifier of a DM Event.',
  jsonSchemaExamples: ['1146654567674912769'],
})

export type DmEventIdSchema = Schema.Schema.Type<typeof DmEventIdSchema>

export const CreateDmEventResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ dm_conversation_id: DmConversationIdSchema, dm_event_id: DmEventIdSchema }),
  ),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type CreateDmEventResponseSchema = Schema.Schema.Type<typeof CreateDmEventResponseSchema>

export const DisallowedResourceProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    resource_id: Schema.String,
    resource_type: Schema.Literals(['user', 'tweet', 'media', 'list', 'space']),
    section: Schema.Literals(['data', 'includes']),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A problem that indicates that the resource requested violates the precepts of this API.',
})

export type DisallowedResourceProblemSchema = Schema.Schema.Type<
  typeof DisallowedResourceProblemSchema
>

export const DmEventSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Struct({
      card_ids: Schema.optionalKey(
        Schema.Array(Schema.String)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'A list of card IDs (if cards are attached).' }),
      ),
      media_keys: Schema.optionalKey(
        Schema.Array(MediaKeySchema)
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'A list of Media Keys for each one of the media attachments (if media are attached).',
          }),
      ),
    }).annotate({ description: 'Specifies the type of attachments (if any) present in this DM.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dm_conversation_id: Schema.optionalKey(DmConversationIdSchema),
  event_type: Schema.String.annotate({ jsonSchemaExamples: ['MessageCreate'] }),
  id: DmEventIdSchema,
  participant_ids: Schema.optionalKey(
    Schema.Array(UserIdSchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'A list of participants for a ParticipantsJoin or ParticipantsLeave event_type.',
      }),
  ),
  referenced_tweets: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: TweetIdSchema }))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'A list of Tweets this DM refers to.' }),
  ),
  sender_id: Schema.optionalKey(UserIdSchema),
  text: Schema.optionalKey(Schema.String),
})

export type DmEventSchema = Schema.Schema.Type<typeof DmEventSchema>

export const DuplicateRuleProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The rule you have submitted is a duplicate.' })

export type DuplicateRuleProblemSchema = Schema.Schema.Type<typeof DuplicateRuleProblemSchema>

export const EndSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The end time of the bucket.' })

export type EndSchema = Schema.Schema.Type<typeof EndSchema>

export const EntityIndicesInclusiveInclusiveSchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Index (zero-based) at which position this entity ends.  The index is inclusive.',
    jsonSchemaExamples: [61],
  }),
  start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'Index (zero-based) at which position this entity starts.  The index is inclusive.',
    jsonSchemaExamples: [50],
  }),
}).annotate({
  description:
    'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is inclusive.',
})

export type EntityIndicesInclusiveInclusiveSchema = Schema.Schema.Type<
  typeof EntityIndicesInclusiveInclusiveSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()),
  message: Schema.String,
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const PlaceIdSchema = Schema.String.annotate({
  description: 'The identifier for this place.',
  jsonSchemaExamples: ['f7eb2fa2fea288b1'],
})

export type PlaceIdSchema = Schema.Schema.Type<typeof PlaceIdSchema>

export const PositionSchema = Schema.Array(Schema.Number)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({
    description:
      'A [GeoJson Position](https://tools.ietf.org/html/rfc7946#section-3.1.1) in the format `[longitude,latitude]`.',
    jsonSchemaExamples: [[-105.18816086351444, 40.247749999999996]],
  })

export type PositionSchema = Schema.Schema.Type<typeof PositionSchema>

export const PointSchema = Schema.Struct({
  coordinates: PositionSchema,
  type: Schema.Literal('Point').annotate({ jsonSchemaExamples: ['Point'] }),
}).annotate({
  description:
    'A [GeoJson Point](https://tools.ietf.org/html/rfc7946#section-3.1.2) geometry object.',
})

export type PointSchema = Schema.Schema.Type<typeof PointSchema>

export const GeoSchema = Schema.Struct({
  bbox: Schema.Array(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180)),
  )
    .check(Schema.isBetweenLength(4, 4))
    .annotate({ jsonSchemaExamples: [[-105.193475, 39.60973, -105.053164, 39.761974]] }),
  geometry: Schema.optionalKey(PointSchema),
  properties: Schema.Struct({}),
  type: Schema.Literal('Feature'),
})

export type GeoSchema = Schema.Schema.Type<typeof GeoSchema>

export const PlaceTypeSchema = Schema.Literals([
  'poi',
  'neighborhood',
  'city',
  'admin',
  'country',
  'unknown',
]).annotate({ jsonSchemaExamples: ['city'] })

export type PlaceTypeSchema = Schema.Schema.Type<typeof PlaceTypeSchema>

export const PlaceSchema = Schema.Struct({
  contained_within: Schema.optionalKey(Schema.Array(PlaceIdSchema).check(Schema.isMinLength(1))),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full name of the county in which this place exists.',
      jsonSchemaExamples: ['United States'],
    }),
  ),
  country_code: Schema.optionalKey(CountryCodeSchema),
  full_name: Schema.String.annotate({
    description: 'The full name of this place.',
    jsonSchemaExamples: ['Lakewood, CO'],
  }),
  geo: Schema.optionalKey(GeoSchema),
  id: PlaceIdSchema,
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human readable name of this place.',
      jsonSchemaExamples: ['Lakewood'],
    }),
  ),
  place_type: Schema.optionalKey(PlaceTypeSchema),
})

export type PlaceSchema = Schema.Schema.Type<typeof PlaceSchema>

export const PollIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description: 'Unique identifier of this poll.',
  jsonSchemaExamples: ['1365059861688410112'],
})

export type PollIdSchema = Schema.Schema.Type<typeof PollIdSchema>

export const PollOptionLabelSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 25, {
    expected: 'a string of at most 25 characters',
  }),
).annotate({ description: 'The text of a poll choice.' })

export type PollOptionLabelSchema = Schema.Schema.Type<typeof PollOptionLabelSchema>

export const PollOptionSchema = Schema.Struct({
  label: PollOptionLabelSchema,
  position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Position of this choice in the poll.',
  }),
  votes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of users who voted for this choice.',
  }),
}).annotate({ description: 'Describes a choice in a Poll object.' })

export type PollOptionSchema = Schema.Schema.Type<typeof PollOptionSchema>

export const PollSchema = Schema.Struct({
  duration_minutes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(5),
      Schema.isLessThanOrEqualTo(10080),
    ),
  ),
  end_datetime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: PollIdSchema,
  options: Schema.Array(PollOptionSchema).check(Schema.isMinLength(2), Schema.isMaxLength(4)),
  voting_status: Schema.optionalKey(Schema.Literals(['open', 'closed'])),
}).annotate({ description: 'Represent a Poll attached to a Tweet.' })

export type PollSchema = Schema.Schema.Type<typeof PollSchema>

export const TopicIdSchema = Schema.String.annotate({
  description: 'Unique identifier of this Topic.',
})

export type TopicIdSchema = Schema.Schema.Type<typeof TopicIdSchema>

export const TopicSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the given topic.',
      jsonSchemaExamples: ['All about technology'],
    }),
  ),
  id: TopicIdSchema,
  name: Schema.String.annotate({
    description: 'The name of the given topic.',
    jsonSchemaExamples: ['Technology'],
  }),
}).annotate({ description: 'The topic of a Space, as selected by its creator.' })

export type TopicSchema = Schema.Schema.Type<typeof TopicSchema>

export const HashtagFieldsSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description: 'The text of the Hashtag.',
    jsonSchemaExamples: ['MondayMotivation'],
  }),
}).annotate({
  description:
    'Represent the portion of text recognized as a Hashtag, and its start and end position within the text.',
})

export type HashtagFieldsSchema = Schema.Schema.Type<typeof HashtagFieldsSchema>

export const HashtagEntitySchema = (() => {
  const M0 = EntityIndicesInclusiveExclusiveSchema
  const M1 = HashtagFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type HashtagEntitySchema = Schema.Schema.Type<typeof HashtagEntitySchema>

export const UserNameSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/),
).annotate({ description: 'The Twitter handle (screen name) of this user.' })

export type UserNameSchema = Schema.Schema.Type<typeof UserNameSchema>

export const MentionFieldsSchema = Schema.Struct({
  id: Schema.optionalKey(UserIdSchema),
  username: UserNameSchema,
}).annotate({
  description:
    'Represent the portion of text recognized as a User mention, and its start and end position within the text.',
})

export type MentionFieldsSchema = Schema.Schema.Type<typeof MentionFieldsSchema>

export const MentionEntitySchema = (() => {
  const M0 = EntityIndicesInclusiveExclusiveSchema
  const M1 = MentionFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MentionEntitySchema = Schema.Schema.Type<typeof MentionEntitySchema>

export const UrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A validly formatted URL.',
  jsonSchemaExamples: ['https://developer.twitter.com/en/docs/twitter-api'],
})

export type UrlSchema = Schema.Schema.Type<typeof UrlSchema>

export const UrlImageSchema = Schema.Struct({
  height: Schema.optionalKey(MediaHeightSchema),
  url: Schema.optionalKey(UrlSchema),
  width: Schema.optionalKey(MediaWidthSchema),
}).annotate({ description: 'Represent the information for the URL image.' })

export type UrlImageSchema = Schema.Schema.Type<typeof UrlImageSchema>

export const HttpStatusCodeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(100),
  Schema.isLessThanOrEqualTo(599),
).annotate({ description: 'HTTP Status Code.' })

export type HttpStatusCodeSchema = Schema.Schema.Type<typeof HttpStatusCodeSchema>

export const UrlFieldsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the URL landing page.',
      jsonSchemaExamples: ['This is a description of the website.'],
    }),
  ),
  display_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL as displayed in the Twitter client.',
      jsonSchemaExamples: ['twittercommunity.com/t/introducing-…'],
    }),
  ),
  expanded_url: Schema.optionalKey(UrlSchema),
  images: Schema.optionalKey(Schema.Array(UrlImageSchema).check(Schema.isMinLength(1))),
  media_key: Schema.optionalKey(MediaKeySchema),
  status: Schema.optionalKey(HttpStatusCodeSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the page the URL points to.',
      jsonSchemaExamples: ['Introducing the v2 follow lookup endpoints'],
    }),
  ),
  unwound_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Fully resolved url.',
      jsonSchemaExamples: [
        'https://twittercommunity.com/t/introducing-the-v2-follow-lookup-endpoints/147118',
      ],
    }),
  ),
  url: UrlSchema,
}).annotate({ description: 'Represent the portion of text recognized as a URL.' })

export type UrlFieldsSchema = Schema.Schema.Type<typeof UrlFieldsSchema>

export const UrlEntitySchema = (() => {
  const M0 = EntityIndicesInclusiveExclusiveSchema
  const M1 = UrlFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'Represent the portion of text recognized as a URL, and its start and end position within the text.',
})

export type UrlEntitySchema = Schema.Schema.Type<typeof UrlEntitySchema>

export const FullTextEntitiesSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = EntityIndicesInclusiveInclusiveSchema
        const M1 = Schema.Struct({
          normalized_text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text used to determine annotation.',
              jsonSchemaExamples: ['Barack Obama'],
            }),
          ),
          probability: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({ description: 'Confidence factor for annotation type.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Annotation type.',
              jsonSchemaExamples: ['Person'],
            }),
          ),
        }).annotate({ description: 'Represents the data for the annotation.' })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: 'Annotation for entities based on the Tweet text.' }),
    ).check(Schema.isMinLength(1)),
  ),
  cashtags: Schema.optionalKey(Schema.Array(CashtagEntitySchema).check(Schema.isMinLength(1))),
  hashtags: Schema.optionalKey(Schema.Array(HashtagEntitySchema).check(Schema.isMinLength(1))),
  mentions: Schema.optionalKey(Schema.Array(MentionEntitySchema).check(Schema.isMinLength(1))),
  urls: Schema.optionalKey(Schema.Array(UrlEntitySchema).check(Schema.isMinLength(1))),
})

export type FullTextEntitiesSchema = Schema.Schema.Type<typeof FullTextEntitiesSchema>

export const ReplySettingsSchema = Schema.Literals([
  'everyone',
  'mentionedUsers',
  'following',
  'other',
]).annotate({
  description:
    'Shows who can reply a Tweet. Fields returned are everyone, mentioned_users, and following.',
})

export type ReplySettingsSchema = Schema.Schema.Type<typeof ReplySettingsSchema>

export const TweetTextSchema = Schema.String.annotate({
  description: 'The content of the Tweet.',
  jsonSchemaExamples: [
    'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
  ],
})

export type TweetTextSchema = Schema.Schema.Type<typeof TweetTextSchema>

export const TweetWithheldSchema = Schema.Struct({
  copyright: Schema.Boolean.annotate({
    description:
      'Indicates if the content is being withheld for on the basis of copyright infringement.',
  }),
  country_codes: Schema.Array(CountryCodeSchema)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'Provides a list of countries where this content is not available.' }),
  scope: Schema.optionalKey(
    Schema.Literals(['tweet', 'user']).annotate({
      description: 'Indicates whether the content being withheld is the `tweet` or a `user`.',
    }),
  ),
}).annotate({
  description:
    'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
})

export type TweetWithheldSchema = Schema.Schema.Type<typeof TweetWithheldSchema>

export const TweetSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Struct({
      media_keys: Schema.optionalKey(
        Schema.Array(MediaKeySchema)
          .check(Schema.isMinLength(1))
          .annotate({
            description:
              'A list of Media Keys for each one of the media attachments (if media are attached).',
          }),
      ),
      poll_ids: Schema.optionalKey(
        Schema.Array(PollIdSchema)
          .check(Schema.isMinLength(1))
          .annotate({ description: 'A list of poll IDs (if polls are attached).' }),
      ),
    }).annotate({
      description: 'Specifies the type of attachments (if any) present in this Tweet.',
    }),
  ),
  author_id: Schema.optionalKey(UserIdSchema),
  context_annotations: Schema.optionalKey(
    Schema.Array(ContextAnnotationSchema).check(Schema.isMinLength(1)),
  ),
  conversation_id: Schema.optionalKey(TweetIdSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Creation time of the Tweet.',
      jsonSchemaExamples: ['2021-01-06T18:40:40.000Z'],
    }),
  ),
  edit_controls: Schema.optionalKey(
    Schema.Struct({
      editable_until: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Time when Tweet is no longer editable.',
        jsonSchemaExamples: ['2021-01-06T18:40:40.000Z'],
      }),
      edits_remaining: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet can be edited.',
      }),
      is_edit_eligible: Schema.Boolean.annotate({
        description: 'Indicates if this Tweet is eligible to be edited.',
        jsonSchemaExamples: [false],
      }),
    }),
  ),
  edit_history_tweet_ids: Schema.Array(TweetIdSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'A list of Tweet Ids in this Tweet chain.' }),
  entities: Schema.optionalKey(FullTextEntitiesSchema),
  geo: Schema.optionalKey(
    Schema.Struct({
      coordinates: Schema.optionalKey(PointSchema),
      place_id: Schema.optionalKey(PlaceIdSchema),
    }).annotate({ description: 'The location tagged on the Tweet, if the user provided one.' }),
  ),
  id: TweetIdSchema,
  in_reply_to_user_id: Schema.optionalKey(UserIdSchema),
  lang: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Language of the Tweet, if detected by Twitter. Returned as a BCP47 language tag.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  non_public_metrics: Schema.optionalKey(
    Schema.Struct({
      impression_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of times this Tweet has been viewed.',
        }),
      ),
    }).annotate({
      description: 'Nonpublic engagement metrics for the Tweet at the time of the request.',
    }),
  ),
  organic_metrics: Schema.optionalKey(
    Schema.Struct({
      impression_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been viewed.',
      }),
      like_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been liked.',
      }),
      reply_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been replied to.',
      }),
      retweet_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been Retweeted.',
      }),
    }).annotate({
      description: 'Organic nonpublic engagement metrics for the Tweet at the time of the request.',
    }),
  ),
  possibly_sensitive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if this Tweet contains URLs marked as sensitive, for example content suitable for mature audiences.',
      jsonSchemaExamples: [false],
    }),
  ),
  promoted_metrics: Schema.optionalKey(
    Schema.Struct({
      impression_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of times this Tweet has been viewed.',
        }),
      ),
      like_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of times this Tweet has been liked.',
        }),
      ),
      reply_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of times this Tweet has been replied to.',
        }),
      ),
      retweet_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Number of times this Tweet has been Retweeted.',
        }),
      ),
    }).annotate({
      description:
        'Promoted nonpublic engagement metrics for the Tweet at the time of the request.',
    }),
  ),
  public_metrics: Schema.optionalKey(
    Schema.Struct({
      impression_count: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of times this Tweet has been viewed.',
      }),
      like_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been liked.',
      }),
      quote_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of times this Tweet has been quoted.',
        }),
      ),
      reply_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been replied to.',
      }),
      retweet_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this Tweet has been Retweeted.',
      }),
    }).annotate({ description: 'Engagement metrics for the Tweet at the time of the request.' }),
  ),
  referenced_tweets: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: TweetIdSchema,
        type: Schema.Literals(['retweeted', 'quoted', 'replied_to']),
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'A list of Tweets this Tweet refers to. For example, if the parent Tweet is a Retweet, a Quoted Tweet or a Reply, it will include the related Tweet referenced to by its parent.',
      }),
  ),
  reply_settings: Schema.optionalKey(ReplySettingsSchema),
  source: Schema.optionalKey(Schema.String.annotate({ description: 'This is deprecated.' })),
  text: TweetTextSchema,
  withheld: Schema.optionalKey(TweetWithheldSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      author_id: '2244994945',
      created_at: 'Wed Jan 06 18:40:40 +0000 2021',
      id: '1346889436626259968',
      text: 'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
    },
  ],
})

export type TweetSchema = Schema.Schema.Type<typeof TweetSchema>

export const UserWithheldSchema = Schema.Struct({
  country_codes: Schema.Array(CountryCodeSchema)
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({ description: 'Provides a list of countries where this content is not available.' }),
  scope: Schema.optionalKey(
    Schema.Literal('user').annotate({
      description: 'Indicates that the content being withheld is a `user`.',
    }),
  ),
}).annotate({
  description:
    'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
})

export type UserWithheldSchema = Schema.Schema.Type<typeof UserWithheldSchema>

export const UserSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Creation time of this User.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text of this User's profile description (also known as bio), if the User provided one.",
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(FullTextEntitiesSchema),
      url: Schema.optionalKey(
        Schema.Struct({
          urls: Schema.optionalKey(Schema.Array(UrlEntitySchema).check(Schema.isMinLength(1))),
        }).annotate({
          description:
            "Expanded details for the URL specified in the User's profile, with start and end indices.",
        }),
      ),
    }).annotate({ description: "A list of metadata found in the User's profile description." }),
  ),
  id: UserIdSchema,
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location, but it may be fuzzily evaluated when performing searches with location queries.",
    }),
  ),
  name: Schema.String.annotate({
    description: 'The friendly name of this User, as shown on their profile.',
  }),
  pinned_tweet_id: Schema.optionalKey(TweetIdSchema),
  profile_image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to the profile image for this User.',
    }),
  ),
  protected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates if this User has chosen to protect their Tweets (in other words, if this User's Tweets are private).",
    }),
  ),
  public_metrics: Schema.optionalKey(
    Schema.Struct({
      followers_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of Users who are following this User.',
      }),
      following_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of Users this User is following.',
      }),
      listed_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of lists that include this User.',
      }),
      tweet_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of Tweets (including Retweets) posted by this User.',
      }),
    }).annotate({ description: 'A list of metrics for this User.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL specified in the User's profile." }),
  ),
  username: UserNameSchema,
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate if this User is a verified Twitter User.' }),
  ),
  verified_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Twitter Blue verified type of the user, eg: blue, government, business or none.',
    }),
  ),
  withheld: Schema.optionalKey(UserWithheldSchema),
}).annotate({
  description: 'The Twitter User object.',
  jsonSchemaExamples: [
    {
      created_at: '2013-12-14T04:35:55Z',
      id: '2244994945',
      name: 'Twitter Dev',
      protected: false,
      username: 'TwitterDev',
    },
  ],
})

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const ExpansionsSchema = Schema.Struct({
  media: Schema.optionalKey(Schema.Array(MediaSchema).check(Schema.isMinLength(1))),
  places: Schema.optionalKey(Schema.Array(PlaceSchema).check(Schema.isMinLength(1))),
  polls: Schema.optionalKey(Schema.Array(PollSchema).check(Schema.isMinLength(1))),
  topics: Schema.optionalKey(Schema.Array(TopicSchema).check(Schema.isMinLength(1))),
  tweets: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  users: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
})

export type ExpansionsSchema = Schema.Schema.Type<typeof ExpansionsSchema>

export const FieldUnauthorizedProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    field: Schema.String,
    resource_type: Schema.Literals(['user', 'tweet', 'media', 'list', 'space']),
    section: Schema.Literals(['data', 'includes']),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A problem that indicates that you are not allowed to see a particular field on a Tweet, User, etc.',
})

export type FieldUnauthorizedProblemSchema = Schema.Schema.Type<
  typeof FieldUnauthorizedProblemSchema
>

export const FilteredStreamingTweetResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  matching_rules: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: RuleIdSchema, tag: Schema.optionalKey(RuleTagSchema) }),
    ).annotate({ description: 'The list of rules which matched the Tweet' }),
  ),
}).annotate({
  description:
    'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
})

export type FilteredStreamingTweetResponseSchema = Schema.Schema.Type<
  typeof FilteredStreamingTweetResponseSchema
>

export const GenericProblemSchema = ProblemSchema.annotate({
  description:
    'A generic problem with no additional information beyond that provided by the HTTP status code.',
})

export type GenericProblemSchema = Schema.Schema.Type<typeof GenericProblemSchema>

export const Get2ComplianceJobsIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ComplianceJobSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type Get2ComplianceJobsIdResponseSchema = Schema.Schema.Type<
  typeof Get2ComplianceJobsIdResponseSchema
>

export const ResultCountSchema = Schema.Number.check(Schema.isInt32()).annotate({
  description: 'The number of results returned in this response.',
})

export type ResultCountSchema = Schema.Schema.Type<typeof ResultCountSchema>

export const Get2ComplianceJobsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ComplianceJobSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  meta: Schema.optionalKey(Schema.Struct({ result_count: Schema.optionalKey(ResultCountSchema) })),
})

export type Get2ComplianceJobsResponseSchema = Schema.Schema.Type<
  typeof Get2ComplianceJobsResponseSchema
>

export const PreviousTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'The previous token.' })

export type PreviousTokenSchema = Schema.Schema.Type<typeof PreviousTokenSchema>

export const Get2DmConversationsIdDmEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DmEventSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2DmConversationsIdDmEventsResponseSchema = Schema.Schema.Type<
  typeof Get2DmConversationsIdDmEventsResponseSchema
>

export const Get2DmConversationsWithParticipantIdDmEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DmEventSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2DmConversationsWithParticipantIdDmEventsResponseSchema = Schema.Schema.Type<
  typeof Get2DmConversationsWithParticipantIdDmEventsResponseSchema
>

export const Get2DmEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DmEventSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2DmEventsResponseSchema = Schema.Schema.Type<typeof Get2DmEventsResponseSchema>

export const Get2ListsIdFollowersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2ListsIdFollowersResponseSchema = Schema.Schema.Type<
  typeof Get2ListsIdFollowersResponseSchema
>

export const Get2ListsIdMembersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2ListsIdMembersResponseSchema = Schema.Schema.Type<
  typeof Get2ListsIdMembersResponseSchema
>

export const ListIdSchema = Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)).annotate({
  description: 'The unique identifier of this List.',
  jsonSchemaExamples: ['1146654567674912769'],
})

export type ListIdSchema = Schema.Schema.Type<typeof ListIdSchema>

export const ListSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  follower_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: ListIdSchema,
  member_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.annotate({ description: 'The name of this List.' }),
  owner_id: Schema.optionalKey(UserIdSchema),
  private: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'A Twitter List is a curated group of accounts.' })

export type ListSchema = Schema.Schema.Type<typeof ListSchema>

export const Get2ListsIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ListSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2ListsIdResponseSchema = Schema.Schema.Type<typeof Get2ListsIdResponseSchema>

export const Get2ListsIdTweetsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2ListsIdTweetsResponseSchema = Schema.Schema.Type<
  typeof Get2ListsIdTweetsResponseSchema
>

export const SpaceIdSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,13}$/)).annotate({
  description: 'The unique identifier of this Space.',
  jsonSchemaExamples: ['1SLjjRYNejbKM'],
})

export type SpaceIdSchema = Schema.Schema.Type<typeof SpaceIdSchema>

export const SpaceSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Creation time of the Space.',
      jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'],
    }),
  ),
  creator_id: Schema.optionalKey(UserIdSchema),
  ended_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'End time of the Space.',
      jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'],
    }),
  ),
  host_ids: Schema.optionalKey(
    Schema.Array(UserIdSchema).annotate({
      description: 'The user ids for the hosts of the Space.',
    }),
  ),
  id: SpaceIdSchema,
  invited_user_ids: Schema.optionalKey(
    Schema.Array(UserIdSchema).annotate({
      description: 'An array of user ids for people who were invited to a Space.',
    }),
  ),
  is_ticketed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Denotes if the Space is a ticketed Space.',
      jsonSchemaExamples: ['false'],
    }),
  ),
  lang: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language of the Space.',
      jsonSchemaExamples: ['en'],
    }),
  ),
  participant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of participants in a Space.',
      jsonSchemaExamples: [10],
    }),
  ),
  scheduled_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A date time stamp for when a Space is scheduled to begin.',
      jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'],
    }),
  ),
  speaker_ids: Schema.optionalKey(
    Schema.Array(UserIdSchema).annotate({
      description: 'An array of user ids for people who were speakers in a Space.',
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the Space was started as a date string.',
      jsonSchemaExamples: ['2021-7-14T04:35:55Z'],
    }),
  ),
  state: Schema.Literals(['live', 'scheduled', 'ended']).annotate({
    description: 'The current state of the Space.',
    jsonSchemaExamples: ['live'],
  }),
  subscriber_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of people who have either purchased a ticket or set a reminder for this Space.',
      jsonSchemaExamples: [10],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the Space.',
      jsonSchemaExamples: ['Spaces are Awesome'],
    }),
  ),
  topics: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The description of the given topic.' }),
        ),
        id: Schema.String.annotate({ description: 'An ID suitable for use in the REST API.' }),
        name: Schema.String.annotate({ description: 'The name of the given topic.' }),
      }).annotate({
        description: 'The Twitter Topic object.',
        jsonSchemaExamples: [
          { description: 'All about technology', id: '848920371311001600', name: 'Technology' },
        ],
      }),
    ).annotate({ description: 'The topics of a Space, as selected by its creator.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the Space was last updated.',
      jsonSchemaExamples: ['2021-7-14T04:35:55Z'],
    }),
  ),
}).annotate({ description: '' })

export type SpaceSchema = Schema.Schema.Type<typeof SpaceSchema>

export const Get2SpacesByCreatorIdsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SpaceSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(Schema.Struct({ result_count: Schema.optionalKey(ResultCountSchema) })),
})

export type Get2SpacesByCreatorIdsResponseSchema = Schema.Schema.Type<
  typeof Get2SpacesByCreatorIdsResponseSchema
>

export const Get2SpacesIdBuyersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2SpacesIdBuyersResponseSchema = Schema.Schema.Type<
  typeof Get2SpacesIdBuyersResponseSchema
>

export const Get2SpacesIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SpaceSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2SpacesIdResponseSchema = Schema.Schema.Type<typeof Get2SpacesIdResponseSchema>

export const Get2SpacesIdTweetsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2SpacesIdTweetsResponseSchema = Schema.Schema.Type<
  typeof Get2SpacesIdTweetsResponseSchema
>

export const Get2SpacesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SpaceSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2SpacesResponseSchema = Schema.Schema.Type<typeof Get2SpacesResponseSchema>

export const Get2SpacesSearchResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SpaceSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(Schema.Struct({ result_count: Schema.optionalKey(ResultCountSchema) })),
})

export type Get2SpacesSearchResponseSchema = Schema.Schema.Type<
  typeof Get2SpacesSearchResponseSchema
>

export const StartSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The start time of the bucket.' })

export type StartSchema = Schema.Schema.Type<typeof StartSchema>

export const TweetCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The count for the bucket.',
})

export type TweetCountSchema = Schema.Schema.Type<typeof TweetCountSchema>

export const SearchCountSchema = Schema.Struct({
  end: EndSchema,
  start: StartSchema,
  tweet_count: TweetCountSchema,
}).annotate({ description: 'Represent a Search Count Result.' })

export type SearchCountSchema = Schema.Schema.Type<typeof SearchCountSchema>

export const NewestIdSchema = Schema.String.annotate({
  description: 'The newest id in this response.',
})

export type NewestIdSchema = Schema.Schema.Type<typeof NewestIdSchema>

export const OldestIdSchema = Schema.String.annotate({
  description: 'The oldest id in this response.',
})

export type OldestIdSchema = Schema.Schema.Type<typeof OldestIdSchema>

export const Get2TweetsCountsAllResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SearchCountSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      total_tweet_count: Schema.optionalKey(AggregateSchema),
    }),
  ),
})

export type Get2TweetsCountsAllResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsCountsAllResponseSchema
>

export const Get2TweetsCountsRecentResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SearchCountSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      total_tweet_count: Schema.optionalKey(AggregateSchema),
    }),
  ),
})

export type Get2TweetsCountsRecentResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsCountsRecentResponseSchema
>

export const Get2TweetsFirehoseStreamResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2TweetsFirehoseStreamResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsFirehoseStreamResponseSchema
>

export const Get2TweetsIdLikingUsersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2TweetsIdLikingUsersResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsIdLikingUsersResponseSchema
>

export const Get2TweetsIdQuoteTweetsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2TweetsIdQuoteTweetsResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsIdQuoteTweetsResponseSchema
>

export const Get2TweetsIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2TweetsIdResponseSchema = Schema.Schema.Type<typeof Get2TweetsIdResponseSchema>

export const Get2TweetsIdRetweetedByResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2TweetsIdRetweetedByResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsIdRetweetedByResponseSchema
>

export const Get2TweetsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2TweetsResponseSchema = Schema.Schema.Type<typeof Get2TweetsResponseSchema>

export const Get2TweetsSample10StreamResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2TweetsSample10StreamResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsSample10StreamResponseSchema
>

export const Get2TweetsSampleStreamResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2TweetsSampleStreamResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsSampleStreamResponseSchema
>

export const Get2TweetsSearchAllResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2TweetsSearchAllResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsSearchAllResponseSchema
>

export const Get2TweetsSearchRecentResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2TweetsSearchRecentResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsSearchRecentResponseSchema
>

export const Get2TweetsSearchStreamResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2TweetsSearchStreamResponseSchema = Schema.Schema.Type<
  typeof Get2TweetsSearchStreamResponseSchema
>

export const Get2UsersByResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2UsersByResponseSchema = Schema.Schema.Type<typeof Get2UsersByResponseSchema>

export const Get2UsersByUsernameUsernameResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2UsersByUsernameUsernameResponseSchema = Schema.Schema.Type<
  typeof Get2UsersByUsernameUsernameResponseSchema
>

export const Get2UsersIdBlockingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdBlockingResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdBlockingResponseSchema
>

export const Get2UsersIdBookmarksResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdBookmarksResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdBookmarksResponseSchema
>

export const Get2UsersIdFollowedListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdFollowedListsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdFollowedListsResponseSchema
>

export const Get2UsersIdFollowersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdFollowersResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdFollowersResponseSchema
>

export const Get2UsersIdFollowingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdFollowingResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdFollowingResponseSchema
>

export const Get2UsersIdLikedTweetsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdLikedTweetsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdLikedTweetsResponseSchema
>

export const Get2UsersIdListMembershipsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdListMembershipsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdListMembershipsResponseSchema
>

export const Get2UsersIdMentionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdMentionsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdMentionsResponseSchema
>

export const Get2UsersIdMutingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdMutingResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdMutingResponseSchema
>

export const Get2UsersIdOwnedListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      next_token: Schema.optionalKey(NextTokenSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdOwnedListsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdOwnedListsResponseSchema
>

export const Get2UsersIdPinnedListsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ListSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(Schema.Struct({ result_count: Schema.optionalKey(ResultCountSchema) })),
})

export type Get2UsersIdPinnedListsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdPinnedListsResponseSchema
>

export const Get2UsersIdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2UsersIdResponseSchema = Schema.Schema.Type<typeof Get2UsersIdResponseSchema>

export const Get2UsersIdTimelinesReverseChronologicalResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdTimelinesReverseChronologicalResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdTimelinesReverseChronologicalResponseSchema
>

export const Get2UsersIdTweetsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(TweetSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
  meta: Schema.optionalKey(
    Schema.Struct({
      newest_id: Schema.optionalKey(NewestIdSchema),
      next_token: Schema.optionalKey(NextTokenSchema),
      oldest_id: Schema.optionalKey(OldestIdSchema),
      previous_token: Schema.optionalKey(PreviousTokenSchema),
      result_count: Schema.optionalKey(ResultCountSchema),
    }),
  ),
})

export type Get2UsersIdTweetsResponseSchema = Schema.Schema.Type<
  typeof Get2UsersIdTweetsResponseSchema
>

export const Get2UsersMeResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2UsersMeResponseSchema = Schema.Schema.Type<typeof Get2UsersMeResponseSchema>

export const Get2UsersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema).check(Schema.isMinLength(1))),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type Get2UsersResponseSchema = Schema.Schema.Type<typeof Get2UsersResponseSchema>

export const InvalidRequestProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    errors: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
        }),
      ).check(Schema.isMinLength(1)),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A problem that indicates this request is invalid.' })

export type InvalidRequestProblemSchema = Schema.Schema.Type<typeof InvalidRequestProblemSchema>

export const InvalidRuleProblemSchema = ProblemSchema.annotate({
  description: 'The rule you have submitted is invalid.',
})

export type InvalidRuleProblemSchema = Schema.Schema.Type<typeof InvalidRuleProblemSchema>

export const ListAddUserRequestSchema = Schema.Struct({ user_id: UserIdSchema })

export type ListAddUserRequestSchema = Schema.Schema.Type<typeof ListAddUserRequestSchema>

export const ListCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
  private: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type ListCreateRequestSchema = Schema.Schema.Type<typeof ListCreateRequestSchema>

export const ListCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      id: ListIdSchema,
      name: Schema.String.annotate({ description: 'The name of this List.' }),
    }).annotate({ description: 'A Twitter List is a curated group of accounts.' }),
  ),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListCreateResponseSchema = Schema.Schema.Type<typeof ListCreateResponseSchema>

export const ListDeleteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListDeleteResponseSchema = Schema.Schema.Type<typeof ListDeleteResponseSchema>

export const ListFollowedRequestSchema = Schema.Struct({ list_id: ListIdSchema })

export type ListFollowedRequestSchema = Schema.Schema.Type<typeof ListFollowedRequestSchema>

export const ListFollowedResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ following: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListFollowedResponseSchema = Schema.Schema.Type<typeof ListFollowedResponseSchema>

export const ListMutateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ is_member: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListMutateResponseSchema = Schema.Schema.Type<typeof ListMutateResponseSchema>

export const ListPinnedRequestSchema = Schema.Struct({ list_id: ListIdSchema })

export type ListPinnedRequestSchema = Schema.Schema.Type<typeof ListPinnedRequestSchema>

export const ListPinnedResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ pinned: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListPinnedResponseSchema = Schema.Schema.Type<typeof ListPinnedResponseSchema>

export const ListUnpinResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ pinned: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListUnpinResponseSchema = Schema.Schema.Type<typeof ListUnpinResponseSchema>

export const ListUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  private: Schema.optionalKey(Schema.Boolean),
})

export type ListUpdateRequestSchema = Schema.Schema.Type<typeof ListUpdateRequestSchema>

export const ListUpdateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type ListUpdateResponseSchema = Schema.Schema.Type<typeof ListUpdateResponseSchema>

export const MuteUserMutationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ muting: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type MuteUserMutationResponseSchema = Schema.Schema.Type<
  typeof MuteUserMutationResponseSchema
>

export const MuteUserRequestSchema = Schema.Struct({ target_user_id: UserIdSchema })

export type MuteUserRequestSchema = Schema.Schema.Type<typeof MuteUserRequestSchema>

export const NonCompliantRulesProblemSchema = ProblemSchema.annotate({
  description: "A problem that indicates the user's rule set is not compliant.",
})

export type NonCompliantRulesProblemSchema = Schema.Schema.Type<
  typeof NonCompliantRulesProblemSchema
>

export const Oauth1PermissionsProblemSchema = ProblemSchema.annotate({
  description:
    'A problem that indicates your client application does not have the required OAuth1 permissions for the requested endpoint.',
})

export type Oauth1PermissionsProblemSchema = Schema.Schema.Type<
  typeof Oauth1PermissionsProblemSchema
>

export const OperationalDisconnectProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    disconnect_type: Schema.optionalKey(
      Schema.Literals([
        'OperationalDisconnect',
        'UpstreamOperationalDisconnect',
        'ForceDisconnect',
        'UpstreamUncleanDisconnect',
        'SlowReader',
        'InternalError',
        'ClientApplicationStateDegraded',
        'InvalidRules',
      ]),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'You have been disconnected for operational reasons.' })

export type OperationalDisconnectProblemSchema = Schema.Schema.Type<
  typeof OperationalDisconnectProblemSchema
>

export const PaginationToken32Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 16, {
    expected: 'a string of at least 16 characters',
  }),
).annotate({ description: 'A base32 pagination token.' })

export type PaginationToken32Schema = Schema.Schema.Type<typeof PaginationToken32Schema>

export const PaginationToken36Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'A base36 pagination token.' })

export type PaginationToken36Schema = Schema.Schema.Type<typeof PaginationToken36Schema>

export const PaginationTokenLongSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 19, {
    expected: 'a string of at most 19 characters',
  }),
).annotate({ description: "A 'long' pagination token." })

export type PaginationTokenLongSchema = Schema.Schema.Type<typeof PaginationTokenLongSchema>

export const PhotoSchema = (() => {
  const M0 = MediaSchema
  const M1 = Schema.Struct({
    alt_text: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PhotoSchema = Schema.Schema.Type<typeof PhotoSchema>

export const ResourceNotFoundProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    parameter: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    resource_id: Schema.String,
    resource_type: Schema.Literals(['user', 'tweet', 'media', 'list', 'space']),
    value: Schema.String.annotate({ description: 'Value will match the schema of the field.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'A problem that indicates that a given Tweet, User, etc. does not exist.',
})

export type ResourceNotFoundProblemSchema = Schema.Schema.Type<typeof ResourceNotFoundProblemSchema>

export const ResourceUnauthorizedProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    parameter: Schema.String,
    resource_id: Schema.String,
    resource_type: Schema.Literals(['user', 'tweet', 'media', 'list', 'space']),
    section: Schema.Literals(['data', 'includes']),
    value: Schema.String,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'A problem that indicates you are not allowed to see a particular Tweet, User, etc.',
})

export type ResourceUnauthorizedProblemSchema = Schema.Schema.Type<
  typeof ResourceUnauthorizedProblemSchema
>

export const ResourceUnavailableProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    parameter: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    resource_id: Schema.String,
    resource_type: Schema.Literals(['user', 'tweet', 'media', 'list', 'space']),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'A problem that indicates a particular Tweet, User, etc. is not available to you.',
})

export type ResourceUnavailableProblemSchema = Schema.Schema.Type<
  typeof ResourceUnavailableProblemSchema
>

export const RulesCapProblemSchema = ProblemSchema.annotate({
  description: 'You have exceeded the maximum number of rules.',
})

export type RulesCapProblemSchema = Schema.Schema.Type<typeof RulesCapProblemSchema>

export const RulesLookupResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(RuleSchema)),
  meta: RulesResponseMetadataSchema,
})

export type RulesLookupResponseSchema = Schema.Schema.Type<typeof RulesLookupResponseSchema>

export const StreamingTweetResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TweetSchema),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
  includes: Schema.optionalKey(ExpansionsSchema),
})

export type StreamingTweetResponseSchema = Schema.Schema.Type<typeof StreamingTweetResponseSchema>

export const TweetComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: Schema.optionalKey(TweetIdSchema),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetComplianceSchemaSchema = Schema.Schema.Type<typeof TweetComplianceSchemaSchema>

export const TweetDeleteComplianceSchemaSchema = Schema.Struct({
  delete: TweetComplianceSchemaSchema,
})

export type TweetDeleteComplianceSchemaSchema = Schema.Schema.Type<
  typeof TweetDeleteComplianceSchemaSchema
>

export const TweetTakedownComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: Schema.optionalKey(TweetIdSchema),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: TweetIdSchema }),
  withheld_in_countries: Schema.Array(CountryCodeSchema).check(Schema.isMinLength(1)),
})

export type TweetTakedownComplianceSchemaSchema = Schema.Schema.Type<
  typeof TweetTakedownComplianceSchemaSchema
>

export const TweetWithheldComplianceSchemaSchema = Schema.Struct({
  withheld: TweetTakedownComplianceSchemaSchema,
})

export type TweetWithheldComplianceSchemaSchema = Schema.Schema.Type<
  typeof TweetWithheldComplianceSchemaSchema
>

export const TweetDropComplianceSchemaSchema = Schema.Struct({ drop: TweetComplianceSchemaSchema })

export type TweetDropComplianceSchemaSchema = Schema.Schema.Type<
  typeof TweetDropComplianceSchemaSchema
>

export const TweetUndropComplianceSchemaSchema = Schema.Struct({
  undrop: TweetComplianceSchemaSchema,
})

export type TweetUndropComplianceSchemaSchema = Schema.Schema.Type<
  typeof TweetUndropComplianceSchemaSchema
>

export const TweetEditComplianceObjectSchemaSchema = Schema.Struct({
  edit_tweet_ids: Schema.Array(TweetIdSchema).check(Schema.isMinLength(1)),
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  initial_tweet_id: TweetIdSchema,
  tweet: Schema.Struct({ id: TweetIdSchema }),
})

export type TweetEditComplianceObjectSchemaSchema = Schema.Schema.Type<
  typeof TweetEditComplianceObjectSchemaSchema
>

export const TweetEditComplianceSchemaSchema = Schema.Struct({
  tweet_edit: TweetEditComplianceObjectSchemaSchema,
})

export type TweetEditComplianceSchemaSchema = Schema.Schema.Type<
  typeof TweetEditComplianceSchemaSchema
>

export const TweetComplianceDataSchema = Schema.Union([
  TweetDeleteComplianceSchemaSchema,
  TweetWithheldComplianceSchemaSchema,
  TweetDropComplianceSchemaSchema,
  TweetUndropComplianceSchemaSchema,
  TweetEditComplianceSchemaSchema,
]).annotate({ description: 'Tweet compliance data.' })

export type TweetComplianceDataSchema = Schema.Schema.Type<typeof TweetComplianceDataSchema>

export const TweetComplianceStreamResponseSchema = Schema.Union([
  Schema.Struct({ data: TweetComplianceDataSchema }).annotate({ description: 'Compliance event.' }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
]).annotate({ description: 'Tweet compliance stream events.' })

export type TweetComplianceStreamResponseSchema = Schema.Schema.Type<
  typeof TweetComplianceStreamResponseSchema
>

export const TweetCreateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    card_uri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Card Uri Parameter. This is mutually exclusive from Quote Tweet Id, Poll, Media, and Direct Message Deep Link.',
      }),
    ),
    direct_message_deep_link: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Link to take the conversation from the public timeline to a private Direct Message.',
      }),
    ),
    for_super_followers_only: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Exclusive Tweet for super followers.' }),
    geo: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ place_id: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ])
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['place_id'].includes(key)),
          ),
        )
        .annotate({ description: 'Place ID being attached to the Tweet for geo location.' }),
    ),
    media: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          media_ids: Schema.Array(MediaIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(4))
            .annotate({ description: 'A list of Media Ids to be attached to a created Tweet.' }),
          tagged_user_ids: Schema.optionalKey(
            Schema.Array(UserIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(10))
              .annotate({
                description: 'A list of User Ids to be tagged in the media for created Tweet.',
              }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['media_ids', 'tagged_user_ids'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Media information being attached to created Tweet. This is mutually exclusive from Quote Tweet Id, Poll, and Card URI.',
        }),
    ),
    nullcast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Nullcasted (promoted-only) Tweets do not appear in the public timeline and are not served to followers.',
    }),
    poll: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          duration_minutes: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(5),
            Schema.isLessThanOrEqualTo(10080),
          ).annotate({ description: 'Duration of the poll in minutes.' }),
          options: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).annotate({ description: 'The text of a poll choice.' }),
          ).check(Schema.isMinLength(2), Schema.isMaxLength(4)),
          reply_settings: Schema.optionalKey(
            Schema.Literals(['following', 'mentionedUsers']).annotate({
              description: 'Settings to indicate who can reply to the Tweet.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['duration_minutes', 'options', 'reply_settings'].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Poll options for a Tweet with a poll. This is mutually exclusive from Media, Quote Tweet Id, and Card URI.',
        }),
    ),
    quote_tweet_id: Schema.optionalKey(TweetIdSchema),
    reply: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          exclude_reply_user_ids: Schema.optionalKey(
            Schema.Array(UserIdSchema).annotate({
              description: 'A list of User Ids to be excluded from the reply Tweet.',
            }),
          ),
          in_reply_to_tweet_id: TweetIdSchema,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['exclude_reply_user_ids', 'in_reply_to_tweet_id'].includes(key),
            ),
          ),
        )
        .annotate({ description: 'Tweet information of the Tweet being replied to.' }),
    ),
    reply_settings: Schema.optionalKey(
      Schema.Literals(['following', 'mentionedUsers']).annotate({
        description: 'Settings to indicate who can reply to the Tweet.',
      }),
    ),
    text: Schema.optionalKey(TweetTextSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'card_uri',
        'direct_message_deep_link',
        'for_super_followers_only',
        'geo',
        'media',
        'nullcast',
        'poll',
        'quote_tweet_id',
        'reply',
        'reply_settings',
        'text',
      ].includes(key),
    ),
  ),
)

export type TweetCreateRequestSchema = Schema.Schema.Type<typeof TweetCreateRequestSchema>

export const TweetCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ id: TweetIdSchema, text: TweetTextSchema })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type TweetCreateResponseSchema = Schema.Schema.Type<typeof TweetCreateResponseSchema>

export const TweetDeleteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ deleted: Schema.Boolean })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type TweetDeleteResponseSchema = Schema.Schema.Type<typeof TweetDeleteResponseSchema>

export const TweetHideRequestSchema = Schema.Struct({ hidden: Schema.Boolean })

export type TweetHideRequestSchema = Schema.Schema.Type<typeof TweetHideRequestSchema>

export const TweetHideResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ hidden: Schema.optionalKey(Schema.Boolean) })),
})

export type TweetHideResponseSchema = Schema.Schema.Type<typeof TweetHideResponseSchema>

export const TweetNoticeSchema = Schema.Struct({
  application: Schema.String.annotate({
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
    jsonSchemaExamples: ['apply'],
  }),
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Information shown on the Tweet label' }),
  ),
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  event_type: Schema.String.annotate({
    description: 'The type of label on the Tweet',
    jsonSchemaExamples: ['misleading'],
  }),
  extended_details_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to more information about this kind of label' }),
  ),
  label_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title/header of the Tweet label' }),
  ),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetNoticeSchema = Schema.Schema.Type<typeof TweetNoticeSchema>

export const TweetNoticeSchemaSchema = Schema.Struct({ public_tweet_notice: TweetNoticeSchema })

export type TweetNoticeSchemaSchema = Schema.Schema.Type<typeof TweetNoticeSchemaSchema>

export const TweetUnviewableSchema = Schema.Struct({
  application: Schema.String.annotate({
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
    jsonSchemaExamples: ['apply'],
  }),
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  tweet: Schema.Struct({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetUnviewableSchema = Schema.Schema.Type<typeof TweetUnviewableSchema>

export const TweetUnviewableSchemaSchema = Schema.Struct({
  public_tweet_unviewable: TweetUnviewableSchema,
})

export type TweetUnviewableSchemaSchema = Schema.Schema.Type<typeof TweetUnviewableSchemaSchema>

export const TweetLabelDataSchema = Schema.Union([
  TweetNoticeSchemaSchema,
  TweetUnviewableSchemaSchema,
]).annotate({ description: 'Tweet label data.' })

export type TweetLabelDataSchema = Schema.Schema.Type<typeof TweetLabelDataSchema>

export const TweetLabelStreamResponseSchema = Schema.Union([
  Schema.Struct({ data: TweetLabelDataSchema }).annotate({ description: 'Tweet Label event.' }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
]).annotate({ description: 'Tweet label stream events.' })

export type TweetLabelStreamResponseSchema = Schema.Schema.Type<
  typeof TweetLabelStreamResponseSchema
>

export const UnsupportedAuthenticationProblemSchema = ProblemSchema.annotate({
  description: 'A problem that indicates that the authentication used is not supported.',
})

export type UnsupportedAuthenticationProblemSchema = Schema.Schema.Type<
  typeof UnsupportedAuthenticationProblemSchema
>

export const UsageCapExceededProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    period: Schema.optionalKey(Schema.Literals(['Daily', 'Monthly'])),
    scope: Schema.optionalKey(Schema.Literals(['Account', 'Product'])),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A problem that indicates that a usage cap has been exceeded.' })

export type UsageCapExceededProblemSchema = Schema.Schema.Type<typeof UsageCapExceededProblemSchema>

export const UserComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  user: Schema.Struct({ id: UserIdSchema }),
})

export type UserComplianceSchemaSchema = Schema.Schema.Type<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = Schema.Struct({
  user_protect: UserComplianceSchemaSchema,
})

export type UserProtectComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserProtectComplianceSchemaSchema
>

export const UserUnprotectComplianceSchemaSchema = Schema.Struct({
  user_unprotect: UserComplianceSchemaSchema,
})

export type UserUnprotectComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserUnprotectComplianceSchemaSchema
>

export const UserDeleteComplianceSchemaSchema = Schema.Struct({
  user_delete: UserComplianceSchemaSchema,
})

export type UserDeleteComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserDeleteComplianceSchemaSchema
>

export const UserUndeleteComplianceSchemaSchema = Schema.Struct({
  user_undelete: UserComplianceSchemaSchema,
})

export type UserUndeleteComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserUndeleteComplianceSchemaSchema
>

export const UserSuspendComplianceSchemaSchema = Schema.Struct({
  user_suspend: UserComplianceSchemaSchema,
})

export type UserSuspendComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserSuspendComplianceSchemaSchema
>

export const UserUnsuspendComplianceSchemaSchema = Schema.Struct({
  user_unsuspend: UserComplianceSchemaSchema,
})

export type UserUnsuspendComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserUnsuspendComplianceSchemaSchema
>

export const UserTakedownComplianceSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  user: Schema.Struct({ id: UserIdSchema }),
  withheld_in_countries: Schema.Array(CountryCodeSchema).check(Schema.isMinLength(1)),
})

export type UserTakedownComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserTakedownComplianceSchemaSchema
>

export const UserWithheldComplianceSchemaSchema = Schema.Struct({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export type UserWithheldComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserWithheldComplianceSchemaSchema
>

export const UserScrubGeoObjectSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  up_to_tweet_id: TweetIdSchema,
  user: Schema.Struct({ id: UserIdSchema }),
})

export type UserScrubGeoObjectSchemaSchema = Schema.Schema.Type<
  typeof UserScrubGeoObjectSchemaSchema
>

export const UserScrubGeoSchemaSchema = Schema.Struct({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export type UserScrubGeoSchemaSchema = Schema.Schema.Type<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = Schema.Struct({
  event_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Event time.', jsonSchemaExamples: ['2021-07-06T18:40:40.000Z'] }),
  new_value: Schema.String,
  profile_field: Schema.String,
  user: Schema.Struct({ id: UserIdSchema }),
})

export type UserProfileModificationObjectSchemaSchema = Schema.Schema.Type<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = Schema.Struct({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export type UserProfileModificationComplianceSchemaSchema = Schema.Schema.Type<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = Schema.Union([
  UserProtectComplianceSchemaSchema,
  UserUnprotectComplianceSchemaSchema,
  UserDeleteComplianceSchemaSchema,
  UserUndeleteComplianceSchemaSchema,
  UserSuspendComplianceSchemaSchema,
  UserUnsuspendComplianceSchemaSchema,
  UserWithheldComplianceSchemaSchema,
  UserScrubGeoSchemaSchema,
  UserProfileModificationComplianceSchemaSchema,
]).annotate({ description: 'User compliance data.' })

export type UserComplianceDataSchema = Schema.Schema.Type<typeof UserComplianceDataSchema>

export const UserComplianceStreamResponseSchema = Schema.Union([
  Schema.Struct({ data: UserComplianceDataSchema }).annotate({
    description: 'User compliance event.',
  }),
  Schema.Struct({ errors: Schema.Array(ProblemSchema).check(Schema.isMinLength(1)) }),
]).annotate({ description: 'User compliance stream events.' })

export type UserComplianceStreamResponseSchema = Schema.Schema.Type<
  typeof UserComplianceStreamResponseSchema
>

export const UserIdMatchesAuthenticatedUserSchema = Schema.String.annotate({
  description:
    'Unique identifier of this User. The value must be the same as the authenticated user.',
  jsonSchemaExamples: ['2244994945'],
})

export type UserIdMatchesAuthenticatedUserSchema = Schema.Schema.Type<
  typeof UserIdMatchesAuthenticatedUserSchema
>

export const UsersFollowingCreateRequestSchema = Schema.Struct({ target_user_id: UserIdSchema })

export type UsersFollowingCreateRequestSchema = Schema.Schema.Type<
  typeof UsersFollowingCreateRequestSchema
>

export const UsersFollowingCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      following: Schema.optionalKey(Schema.Boolean),
      pending_follow: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type UsersFollowingCreateResponseSchema = Schema.Schema.Type<
  typeof UsersFollowingCreateResponseSchema
>

export const UsersFollowingDeleteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ following: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type UsersFollowingDeleteResponseSchema = Schema.Schema.Type<
  typeof UsersFollowingDeleteResponseSchema
>

export const UsersLikesCreateRequestSchema = Schema.Struct({ tweet_id: TweetIdSchema })

export type UsersLikesCreateRequestSchema = Schema.Schema.Type<typeof UsersLikesCreateRequestSchema>

export const UsersLikesCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ liked: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type UsersLikesCreateResponseSchema = Schema.Schema.Type<
  typeof UsersLikesCreateResponseSchema
>

export const UsersLikesDeleteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ liked: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type UsersLikesDeleteResponseSchema = Schema.Schema.Type<
  typeof UsersLikesDeleteResponseSchema
>

export const UsersRetweetsCreateRequestSchema = Schema.Struct({ tweet_id: TweetIdSchema })

export type UsersRetweetsCreateRequestSchema = Schema.Schema.Type<
  typeof UsersRetweetsCreateRequestSchema
>

export const UsersRetweetsCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ retweeted: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type UsersRetweetsCreateResponseSchema = Schema.Schema.Type<
  typeof UsersRetweetsCreateResponseSchema
>

export const UsersRetweetsDeleteResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ retweeted: Schema.optionalKey(Schema.Boolean) })),
  errors: Schema.optionalKey(Schema.Array(ProblemSchema).check(Schema.isMinLength(1))),
})

export type UsersRetweetsDeleteResponseSchema = Schema.Schema.Type<
  typeof UsersRetweetsDeleteResponseSchema
>

export const VideoSchema = (() => {
  const M0 = MediaSchema
  const M1 = Schema.Struct({
    duration_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    non_public_metrics: Schema.optionalKey(
      Schema.Struct({
        playback_0_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 0% of the video.',
          }),
        ),
        playback_100_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 100% of the video.',
          }),
        ),
        playback_25_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 25% of the video.',
          }),
        ),
        playback_50_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 50% of the video.',
          }),
        ),
        playback_75_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 75% of the video.',
          }),
        ),
      }).annotate({
        description: 'Nonpublic engagement metrics for the Media at the time of the request.',
      }),
    ),
    organic_metrics: Schema.optionalKey(
      Schema.Struct({
        playback_0_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 0% of the video.',
          }),
        ),
        playback_100_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 100% of the video.',
          }),
        ),
        playback_25_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 25% of the video.',
          }),
        ),
        playback_50_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 50% of the video.',
          }),
        ),
        playback_75_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 75% of the video.',
          }),
        ),
        view_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of times this video has been viewed.',
          }),
        ),
      }).annotate({
        description:
          'Organic nonpublic engagement metrics for the Media at the time of the request.',
      }),
    ),
    preview_image_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    promoted_metrics: Schema.optionalKey(
      Schema.Struct({
        playback_0_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 0% of the video.',
          }),
        ),
        playback_100_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 100% of the video.',
          }),
        ),
        playback_25_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 25% of the video.',
          }),
        ),
        playback_50_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 50% of the video.',
          }),
        ),
        playback_75_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of users who made it through 75% of the video.',
          }),
        ),
        view_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of times this video has been viewed.',
          }),
        ),
      }).annotate({
        description:
          'Promoted nonpublic engagement metrics for the Media at the time of the request.',
      }),
    ),
    public_metrics: Schema.optionalKey(
      Schema.Struct({
        view_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Number of times this video has been viewed.',
          }),
        ),
      }).annotate({ description: 'Engagement metrics for the Media at the time of the request.' }),
    ),
    variants: Schema.optionalKey(VariantsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VideoSchema = Schema.Schema.Type<typeof VideoSchema>

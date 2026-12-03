import * as v from 'valibot'

export const TokenRoleModelSchema = v.object({
  document_id: v.optional(v.pipe(v.string(), v.description('limited to a document'))),
  inbox: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  role: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
})

export type TokenRoleModelSchema = v.InferOutput<typeof TokenRoleModelSchema>

export const APIKeyModelSchema = v.object({
  active: v.pipe(v.boolean(), v.description('Is the API Key active or not')),
  expire_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date at which the API Key will expire'),
    ),
  ),
  roles: v.optional(v.pipe(v.array(TokenRoleModelSchema), v.description('the user roles'))),
  token: v.pipe(v.string(), v.description('Token value')),
  user: v.pipe(v.string(), v.description('Bearer user')),
})

export type APIKeyModelSchema = v.InferOutput<typeof APIKeyModelSchema>

export const APIKeyRequestSchema = v.strictObject({
  active: v.optional(v.pipe(v.boolean(), v.description('Is the API Key active or not'))),
  expire_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date'),
    ),
  ),
  roles: v.pipe(
    v.array(TokenRoleModelSchema),
    v.description('Roles to grant to this token bearer'),
  ),
  user: v.pipe(v.string(), v.description('User to give to the bearer')),
})

export type APIKeyRequestSchema = v.InferOutput<typeof APIKeyRequestSchema>

export const FilterOIdModelDocSchema = v.partial(
  v.object({
    $oid: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.description('Document ID'),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type FilterOIdModelDocSchema = v.InferOutput<typeof FilterOIdModelDocSchema>

export const FilterOIdModelSchema = v.partial(
  v.object({
    $oid: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.description('Inbox ID'),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type FilterOIdModelSchema = v.InferOutput<typeof FilterOIdModelSchema>

export const FilterOIdListModelSchema = v.partial(v.object({ $in: v.array(FilterOIdModelSchema) }))

export type FilterOIdListModelSchema = v.InferOutput<typeof FilterOIdListModelSchema>

export const FilterTimingsFieldModelSchema = v.partial(
  v.object({ timeFrom: v.string(), timeTo: v.string() }),
)

export type FilterTimingsFieldModelSchema = v.InferOutput<typeof FilterTimingsFieldModelSchema>

export const FilterTimeModelSchema = v.partial(
  v.object({
    $gt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    $gte: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    $lt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    $lte: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type FilterTimeModelSchema = v.InferOutput<typeof FilterTimeModelSchema>

export const FilterTimingsModelSchema = v.partial(
  v.object({
    done_time: FilterTimeModelSchema,
    feedback_time: FilterTimeModelSchema,
    receive_time: FilterTimeModelSchema,
    review_start_time: FilterTimeModelSchema,
    start_time: FilterTimeModelSchema,
  }),
)

export type FilterTimingsModelSchema = v.InferOutput<typeof FilterTimingsModelSchema>

export const FilterModelSchema = v.partial(
  v.object({
    _id: FilterOIdModelDocSchema,
    inbox: FilterOIdListModelSchema,
    timing_fields: FilterTimingsFieldModelSchema,
    timings: FilterTimingsModelSchema,
  }),
)

export type FilterModelSchema = v.InferOutput<typeof FilterModelSchema>

export const AggregationPipelinePostSchema = v.partial(
  v.object({
    filter: FilterModelSchema,
    type: v.pipe(
      v.picklist([
        'inbox',
        'get-todo-count',
        'get-todo-escalated-count',
        'get-oldest-todo',
        'get-oldest-escalated-todo',
        'get-finished-me',
        'get-finished-team',
        'next-document',
        'prev-document',
        'get-next-uuid',
        'avg-time',
      ]),
      v.metadata({ examples: ['inbox'] }),
    ),
  }),
)

export type AggregationPipelinePostSchema = v.InferOutput<typeof AggregationPipelinePostSchema>

export const AnnotationOptionsSchema = v.object({
  add_text: v.optional(v.boolean(), false),
  include: v.optional(v.boolean(), false),
})

export type AnnotationOptionsSchema = v.InferOutput<typeof AnnotationOptionsSchema>

export const AuthModelSchema = v.object({
  password: v.pipe(v.string(), v.description('the user password')),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type AuthModelSchema = v.InferOutput<typeof AuthModelSchema>

export const ChangePasswordModelPostSchema = v.partial(
  v.object({
    new_password: v.pipe(v.string(), v.description("the new user's password")),
    old_password: v.pipe(v.string(), v.description("the old user's password")),
  }),
)

export type ChangePasswordModelPostSchema = v.InferOutput<typeof ChangePasswordModelPostSchema>

export const SequenceColumnsAtomModelSchema = v.partial(
  v.object({ checked: v.boolean(), field: v.string(), label: v.string() }),
)

export type SequenceColumnsAtomModelSchema = v.InferOutput<typeof SequenceColumnsAtomModelSchema>

export const ColumnsHeadersSchema = v.partial(
  v.object({
    columns_headers: v.array(SequenceColumnsAtomModelSchema),
    inline_headers: v.array(SequenceColumnsAtomModelSchema),
  }),
)

export type ColumnsHeadersSchema = v.InferOutput<typeof ColumnsHeadersSchema>

export const RoutingAtomSchema = v.partial(
  v.object({ and_conditions: v.object({}), target: v.string() }),
)

export type RoutingAtomSchema = v.InferOutput<typeof RoutingAtomSchema>

export const ConnectionModelPostSchema = v.object({
  event: v.pipe(
    v.picklist([
      'document_predict',
      'document_evaluate',
      'document_text',
      'document_split',
      'document_delete',
    ]),
    v.metadata({ examples: ['document_predict'] }),
  ),
  integration: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
  routing: v.optional(v.array(RoutingAtomSchema)),
  scope: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  what: v.pipe(
    v.picklist(['original', 'reply_to', 'ready', 'submit']),
    v.metadata({ examples: ['original'] }),
  ),
})

export type ConnectionModelPostSchema = v.InferOutput<typeof ConnectionModelPostSchema>

export const ConnectionModelGetSchema = v.intersect([
  ConnectionModelPostSchema,
  v.object({ id: v.string() }),
])

export type ConnectionModelGetSchema = v.InferOutput<typeof ConnectionModelGetSchema>

export const CustomAtomSchema = v.partial(v.object({}))

export type CustomAtomSchema = v.InferOutput<typeof CustomAtomSchema>

export const ExcelAtomSchema = v.object({
  add_automation_blockers: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  add_confidence: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  add_text: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  enable_key_value: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  multiple_value_separator: v.optional(
    v.pipe(v.pipe(v.string(), v.codePoints(1)), v.metadata({ examples: [';'] })),
  ),
})

export type ExcelAtomSchema = v.InferOutput<typeof ExcelAtomSchema>

export const FilterAtomSchema = v.object({
  end_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  list: v.optional(v.array(v.string())),
  start_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: v.pipe(v.picklist(['project', 'inbox', 'document']), v.metadata({ examples: ['project'] })),
})

export type FilterAtomSchema = v.InferOutput<typeof FilterAtomSchema>

export const CustomOutputPostSchema = v.partial(
  v.object({ custom: CustomAtomSchema, excel: ExcelAtomSchema, filter: FilterAtomSchema }),
)

export type CustomOutputPostSchema = v.InferOutput<typeof CustomOutputPostSchema>

export const DashboardSettingsModelGetSchema = v.partial(
  v.object({
    autolearning: v.boolean(),
    dashboard_timeout: v.pipe(v.number(), v.integer()),
    default_date_range: v.object({}),
    default_inbox_size: v.object({}),
    default_inbox_sorting: v.object({}),
    flexible_filters: v.array(v.object({})),
    navigation_menu: v.object({}),
    process_unreadable: v.boolean(),
    sequence_columns_of_inbox: ColumnsHeadersSchema,
    show_digital_annotations: v.boolean(),
    show_filters: v.object({}),
    show_inbox_actions: v.object({}),
    studio_format_options: v.object({}),
    upload_options: v.object({}),
    welcome_counters: v.boolean(),
    welcome_counters_options: v.object({}),
  }),
)

export type DashboardSettingsModelGetSchema = v.InferOutput<typeof DashboardSettingsModelGetSchema>

export const DashboardSettingsModelPatchSchema = v.partial(
  v.object({ scope: v.string(), settings: DashboardSettingsModelGetSchema }),
)

export type DashboardSettingsModelPatchSchema = v.InferOutput<
  typeof DashboardSettingsModelPatchSchema
>

export const DataRetentionAtomModelSchema = v.object({
  age: v.pipe(v.optional(v.pipe(v.number(), v.integer()), -1), v.metadata({ examples: [30] })),
  how: v.pipe(
    v.optional(v.picklist(['FULL', 'SOURCE_FILES']), 'FULL'),
    v.metadata({ examples: ['FULL'] }),
  ),
  what: v.pipe(v.optional(v.picklist(['ALL', 'DONE']), 'ALL'), v.metadata({ examples: ['ALL'] })),
})

export type DataRetentionAtomModelSchema = v.InferOutput<typeof DataRetentionAtomModelSchema>

export const ScopeModelSchema = v.partial(v.object({ id: v.string(), level: v.string() }))

export type ScopeModelSchema = v.InferOutput<typeof ScopeModelSchema>

export const DataRetentionModelSchema = v.partial(
  v.object({ scope: ScopeModelSchema, settings: v.array(DataRetentionAtomModelSchema) }),
)

export type DataRetentionModelSchema = v.InferOutput<typeof DataRetentionModelSchema>

export const DataRetentionModelPatchSchema = v.partial(
  v.object({ settings: v.array(DataRetentionAtomModelSchema) }),
)

export type DataRetentionModelPatchSchema = v.InferOutput<typeof DataRetentionModelPatchSchema>

export const DocumentIdsSchema = v.partial(
  v.object({
    document_ids: v.array(
      v.pipe(v.string(), v.metadata({ examples: ['abcdef123456789abcdef123'] })),
    ),
  }),
)

export type DocumentIdsSchema = v.InferOutput<typeof DocumentIdsSchema>

export const StateModelGetSchema = v.partial(
  v.object({
    by: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
    since: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    value: v.boolean(),
  }),
)

export type StateModelGetSchema = v.InferOutput<typeof StateModelGetSchema>

export const FileModelGetSchema = v.partial(
  v.object({
    embedded_attachment: v.boolean(),
    filehash: v.string(),
    filename: v.string(),
    leaf: v.boolean(),
    page: v.pipe(v.number(), v.integer()),
    page_count: v.pipe(v.number(), v.integer()),
  }),
)

export type FileModelGetSchema = v.InferOutput<typeof FileModelGetSchema>

export const StatusDataModelSchema = v.partial(
  v.object({
    archived: v.boolean(),
    data: v.boolean(),
    escalate: v.boolean(),
    feedback: v.boolean(),
    lock: v.boolean(),
    ready_accepted: v.boolean(),
    ready_attempts: v.pipe(v.number(), v.integer()),
    reject: v.boolean(),
    reject_accepted: v.boolean(),
    reject_attempts: v.pipe(v.number(), v.integer()),
    sampling: v.boolean(),
    submit_accepted: v.boolean(),
    submit_attempts: v.pipe(v.number(), v.integer()),
    success: v.boolean(),
  }),
)

export type StatusDataModelSchema = v.InferOutput<typeof StatusDataModelSchema>

export const TimingsModelGetSchema = v.partial(
  v.object({
    done_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    feedback_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    processing_period: v.number(),
    receive_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    submit_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TimingsModelGetSchema = v.InferOutput<typeof TimingsModelGetSchema>

export const DocumentModelGetSchema = v.object({
  escalate: v.optional(StateModelGetSchema),
  feedback: v.optional(v.object({})),
  files: v.optional(v.array(FileModelGetSchema)),
  flag_for_review: v.optional(v.boolean()),
  id: v.string(),
  inbox: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
  last_version: v.optional(v.string()),
  lock: v.optional(StateModelGetSchema),
  meta_information: v.optional(v.object({})),
  opened_by: v.optional(v.array(StateModelGetSchema)),
  original_filename: v.string(),
  page_count: v.pipe(v.number(), v.integer()),
  prediction: v.optional(v.object({})),
  reject: v.optional(StateModelGetSchema),
  status_data: v.optional(StatusDataModelSchema),
  submitted: v.optional(StateModelGetSchema),
  timings: v.optional(TimingsModelGetSchema),
  usage_data: v.optional(v.object({})),
  versions: v.optional(v.array(v.object({}))),
})

export type DocumentModelGetSchema = v.InferOutput<typeof DocumentModelGetSchema>

export const DocumentModelPaginatedSchema = v.partial(
  v.object({
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number')),
    per_page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    results: v.array(DocumentModelGetSchema),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of results')),
  }),
)

export type DocumentModelPaginatedSchema = v.InferOutput<typeof DocumentModelPaginatedSchema>

export const DocumentTypeModelSchema = v.object({
  display_name: v.optional(v.string()),
  field_name: v.string(),
})

export type DocumentTypeModelSchema = v.InferOutput<typeof DocumentTypeModelSchema>

export const DocumentTypeModelGetSchema = v.partial(
  v.object({ document_types: v.array(DocumentTypeModelSchema) }),
)

export type DocumentTypeModelGetSchema = v.InferOutput<typeof DocumentTypeModelGetSchema>

export const EnrichmentModelPostSchema = v.partial(v.object({}))

export type EnrichmentModelPostSchema = v.InferOutput<typeof EnrichmentModelPostSchema>

export const EvaluationAtomSchema = v.object({
  gold: v.string(),
  text: v.string(),
  textual_coord: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(6)),
  visual_coord: v.optional(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(6))),
})

export type EvaluationAtomSchema = v.InferOutput<typeof EvaluationAtomSchema>

export const EvaluationsOptionsSchema = v.object({
  additional_column: v.optional(v.string()),
  include: v.optional(v.boolean(), false),
})

export type EvaluationsOptionsSchema = v.InferOutput<typeof EvaluationsOptionsSchema>

export const ExtraModelSchema = v.partial(
  v.object({
    entity_id: v.pipe(
      v.string(),
      v.description('your entity id'),
      v.metadata({ examples: ['spn:d6b4feb1-a0bb-408a-b813-6e4eba3e5fef'] }),
    ),
    specification_url: v.pipe(
      v.string(),
      v.description('Federation metadata document'),
      v.metadata({
        examples: [
          'https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/federationmetadata/2007-06/federationmetadata.xml',
        ],
      }),
    ),
  }),
)

export type ExtraModelSchema = v.InferOutput<typeof ExtraModelSchema>

export const SpanDictModelSchema = v.partial(v.object({ '*': v.record(v.string(), v.string()) }))

export type SpanDictModelSchema = v.InferOutput<typeof SpanDictModelSchema>

export const FieldSettingsModelSchema = v.partial(
  v.object({
    default_value: v.string(),
    expected_pattern: v.string(),
    nested_field_patterns: SpanDictModelSchema,
    override_default_patterns: v.boolean(),
  }),
)

export type FieldSettingsModelSchema = v.InferOutput<typeof FieldSettingsModelSchema>

export const FieldSettingsDictModelSchema = v.partial(
  v.object({ '*': v.record(v.string(), FieldSettingsModelSchema) }),
)

export type FieldSettingsDictModelSchema = v.InferOutput<typeof FieldSettingsDictModelSchema>

export const FieldsInMetadataSchema = v.partial(
  v.object({
    annotations: v.array(v.string()),
    lines: v.array(v.string()),
    meta_information: v.array(v.string()),
  }),
)

export type FieldsInMetadataSchema = v.InferOutput<typeof FieldsInMetadataSchema>

export const OptionModelSchema = v.object({
  active: v.boolean(),
  display_name: v.optional(v.string()),
  name: v.string(),
})

export type OptionModelSchema = v.InferOutput<typeof OptionModelSchema>

export const LabelModelSchema = v.object({
  category: v.pipe(
    v.optional(v.picklist(['annotation', 'tag', 'separator', 'computed']), 'annotation'),
    v.metadata({ examples: ['annotation'] }),
  ),
  count_in_evaluation: v.pipe(
    v.optional(v.boolean(), true),
    v.description('A flag that determines whether to count this field for evaluation'),
  ),
  description: v.optional(v.pipe(v.string(), v.description('A description of this field'))),
  display_name: v.optional(v.string()),
  field_name: v.string(),
  formula: v.optional(
    v.pipe(v.string(), v.description('An excel-like formula for conditional logic')),
  ),
  initialized: v.optional(v.boolean(), true),
  is_library: v.optional(v.boolean(), false),
  mandatory: v.optional(v.boolean(), true),
  mandatory_if: v.optional(
    v.pipe(v.object({}), v.description('A value to decide if mandatory based on other field')),
  ),
  multiple: v.optional(v.boolean(), true),
  options: v.optional(v.array(OptionModelSchema)),
  scope: v.pipe(
    v.optional(v.picklist(['document', 'page', 'section']), 'section'),
    v.metadata({ examples: ['section'] }),
  ),
  type: v.pipe(
    v.optional(
      v.picklist([
        'string',
        'date',
        'integer',
        'float',
        'currency',
        'alphanumeric',
        'national_identification_number_be',
        'boolean',
        'datetime',
        'address',
      ]),
      'string',
    ),
    v.metadata({ examples: ['string'] }),
  ),
  visible: v.optional(v.boolean(), true),
  visible_if: v.optional(v.pipe(v.object({}), v.description('A value to decide if shown in UI'))),
})

export type LabelModelSchema = v.InferOutput<typeof LabelModelSchema>

export const SectionModelSchema = v.object({
  name: v.string(),
  page: v.pipe(v.number(), v.integer()),
})

export type SectionModelSchema = v.InferOutput<typeof SectionModelSchema>

export const TableModelSchema = v.object({
  collapsed: v.optional(v.boolean()),
  columns: v.optional(v.array(LabelModelSchema)),
  contains_line_items: v.optional(v.boolean()),
  initialized: v.optional(v.boolean()),
  label: v.optional(v.string()),
  scope: v.pipe(
    v.optional(v.picklist(['document', 'page', 'section']), 'section'),
    v.metadata({ examples: ['section'] }),
  ),
})

export type TableModelSchema = v.InferOutput<typeof TableModelSchema>

export const FormatModelGetSchema = v.object({
  document_types: v.optional(v.array(DocumentTypeModelSchema)),
  id: v.string(),
  labels: v.optional(v.array(LabelModelSchema)),
  name: v.optional(v.string()),
  separators: v.optional(v.array(SectionModelSchema), []),
  table_types: v.optional(v.array(TableModelSchema)),
})

export type FormatModelGetSchema = v.InferOutput<typeof FormatModelGetSchema>

export const FormatModelPatchSchema = v.object({
  display_name: v.optional(v.string()),
  document_types: v.optional(v.array(DocumentTypeModelSchema)),
  labels: v.optional(v.array(LabelModelSchema)),
  name: v.optional(v.string()),
  separators: v.optional(v.array(SectionModelSchema), []),
  table_types: v.optional(v.array(TableModelSchema)),
})

export type FormatModelPatchSchema = v.InferOutput<typeof FormatModelPatchSchema>

export const FormatModelPostSchema = v.object({
  display_name: v.optional(v.string()),
  document_types: v.optional(v.array(DocumentTypeModelSchema)),
  labels: v.array(LabelModelSchema),
  name: v.string(),
  separators: v.optional(v.array(SectionModelSchema), []),
  table_types: v.optional(v.array(TableModelSchema)),
})

export type FormatModelPostSchema = v.InferOutput<typeof FormatModelPostSchema>

export const InboxModelPostSchema = v.object({
  name: v.string(),
  project: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
})

export type InboxModelPostSchema = v.InferOutput<typeof InboxModelPostSchema>

export const InboxModelGetSchema = v.intersect([InboxModelPostSchema, v.object({ id: v.string() })])

export type InboxModelGetSchema = v.InferOutput<typeof InboxModelGetSchema>

export const InboxModelPatchSchema = v.partial(
  v.object({
    name: v.string(),
    project: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type InboxModelPatchSchema = v.InferOutput<typeof InboxModelPatchSchema>

export const IntegrationModelGetSchema = v.partial(
  v.object({
    type: v.pipe(
      v.picklist([
        'webhook',
        'dropbox',
        'office365',
        'email',
        'imap',
        'sftp',
        'smtp',
        'service_bus',
      ]),
      v.metadata({ examples: ['webhook'] }),
    ),
  }),
)

export type IntegrationModelGetSchema = v.InferOutput<typeof IntegrationModelGetSchema>

export const KeyValyePairSettingsModelSchema = v.partial(
  v.object({
    classification_cutoff: v.pipe(v.number(), v.integer()),
    rule_config: v.object({}),
    splitting_cutoff: v.pipe(v.number(), v.integer()),
    uer_pre_config: v.object({}),
  }),
)

export type KeyValyePairSettingsModelSchema = v.InferOutput<typeof KeyValyePairSettingsModelSchema>

export const MetadataOptionsSchema = v.object({
  columns: v.optional(v.array(v.string())),
  fields: v.optional(FieldsInMetadataSchema),
  include: v.optional(v.boolean(), false),
  rename: v.optional(v.object({})),
})

export type MetadataOptionsSchema = v.InferOutput<typeof MetadataOptionsSchema>

export const PermissionsModelSchema = v.object({
  create_dropbox_user: v.optional(v.boolean(), false),
  create_inbox: v.optional(v.boolean(), false),
  create_webhook: v.optional(v.boolean(), false),
  de_escalate_document: v.optional(v.boolean(), false),
  delete_tenant: v.optional(v.boolean(), false),
  delete_webhook: v.optional(v.boolean(), false),
  edit_backend_settings: v.optional(v.boolean(), false),
  edit_beats: v.optional(v.boolean(), false),
  edit_dashboard_settings: v.optional(v.boolean(), false),
  edit_data_retention_settings: v.optional(v.boolean(), false),
  edit_flow_settings: v.optional(v.boolean(), false),
  edit_format_settings: v.optional(v.boolean(), false),
  edit_integration_settings: v.optional(v.boolean(), false),
  edit_integrations: v.optional(v.boolean(), false),
  edit_predictor_settings: v.optional(v.boolean(), false),
  edit_reports: v.optional(v.boolean(), false),
  edit_retention_settings: v.optional(v.boolean(), false),
  edit_review_settings: v.optional(v.boolean(), false),
  edit_roles: v.optional(v.boolean(), false),
  edit_sampling_settings: v.optional(v.boolean(), false),
  edit_security_settings: v.optional(v.boolean(), false),
  edit_templates: v.optional(v.boolean(), false),
  edit_thresholds_settings: v.optional(v.boolean(), false),
  edit_translations: v.optional(v.boolean(), false),
  edit_users: v.optional(v.boolean(), false),
  escalate_document: v.optional(v.boolean(), false),
  never_twice: v.optional(v.boolean(), false),
  pick_next_escalated: v.optional(v.boolean(), false),
  read_beats: v.optional(v.boolean(), false),
  read_data_retention_settings: v.optional(v.boolean(), false),
  read_feedback: v.optional(v.boolean(), false),
  read_integrations: v.optional(v.boolean(), false),
  read_release_notes: v.optional(v.boolean(), false),
  read_reports: v.optional(v.boolean(), false),
  read_thresholds_settings: v.optional(v.boolean(), false),
  read_webhook: v.optional(v.boolean(), false),
  reject_document: v.optional(v.boolean(), false),
  release_lock: v.optional(v.boolean(), false),
  review: v.optional(v.boolean(), false),
  submit: v.optional(v.boolean(), false),
  update_webhook: v.optional(v.boolean(), false),
  upload: v.optional(v.boolean(), false),
  versions: v.optional(v.boolean(), false),
  view_api_keys: v.optional(v.boolean(), false),
  view_list: v.optional(v.boolean(), false),
  view_projects: v.optional(v.boolean(), false),
  view_statistics: v.optional(v.boolean(), false),
  view_templates: v.optional(v.boolean(), false),
  write_feedback: v.optional(v.boolean(), false),
  write_release_notes: v.optional(v.boolean(), false),
})

export type PermissionsModelSchema = v.InferOutput<typeof PermissionsModelSchema>

export const TableExtractionSettingsModelSchema = v.partial(
  v.object({ field_settings: FieldSettingsDictModelSchema }),
)

export type TableExtractionSettingsModelSchema = v.InferOutput<
  typeof TableExtractionSettingsModelSchema
>

export const PredictorSettingModelSchema = v.partial(
  v.object({
    blacklist: v.object({}),
    expected_values: v.object({}),
    fallback: v.object({}),
    key_value_pairs: KeyValyePairSettingsModelSchema,
    table_extraction_settings: TableExtractionSettingsModelSchema,
    whitelist: v.object({}),
  }),
)

export type PredictorSettingModelSchema = v.InferOutput<typeof PredictorSettingModelSchema>

export const PredictorModelGetSchema = v.intersect([
  PredictorSettingModelSchema,
  v.object({ scope: v.string() }),
])

export type PredictorModelGetSchema = v.InferOutput<typeof PredictorModelGetSchema>

export const ProjectModelPatchSchema = v.partial(
  v.object({
    default_document_type: v.pipe(v.string(), v.description('This format is chosen as fallback')),
    default_format: v.pipe(v.string(), v.description('This format is chosen as fallback')),
    formats: v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
    name: v.string(),
    split_into_sections: v.boolean(),
    sub_page_splitting: v.boolean(),
    timeout: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
  }),
)

export type ProjectModelPatchSchema = v.InferOutput<typeof ProjectModelPatchSchema>

export const ProjectModelPostSchema = v.object({
  default_document_type: v.optional(
    v.pipe(v.string(), v.description('This format is chosen as fallback')),
  ),
  default_format: v.optional(
    v.pipe(v.string(), v.description('This format is chosen as fallback')),
  ),
  formats: v.pipe(v.array(v.pipe(v.string(), v.description('format IDs'))), v.minLength(1)),
  name: v.string(),
  split_into_sections: v.optional(v.boolean(), true),
  sub_page_splitting: v.optional(v.boolean(), false),
  timeout: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
})

export type ProjectModelPostSchema = v.InferOutput<typeof ProjectModelPostSchema>

export const SimpleIncludeSchema = v.object({ include: v.optional(v.boolean(), false) })

export type SimpleIncludeSchema = v.InferOutput<typeof SimpleIncludeSchema>

export const ReportModelPostSchema = v.object({
  annotations: v.optional(AnnotationOptionsSchema),
  automation_blockers: v.optional(SimpleIncludeSchema),
  automation_score: v.optional(SimpleIncludeSchema),
  automation_what_if: v.optional(SimpleIncludeSchema),
  cover: v.optional(SimpleIncludeSchema),
  documents: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
  ),
  elapse_time: v.optional(SimpleIncludeSchema),
  evaluations: v.optional(EvaluationsOptionsSchema),
  field_automation: v.optional(SimpleIncludeSchema),
  inboxes: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
  ),
  lines: v.optional(SimpleIncludeSchema),
  metadata: v.optional(MetadataOptionsSchema),
  name: v.optional(v.string()),
  page_classification: v.optional(SimpleIncludeSchema),
  projects: v.optional(
    v.array(
      v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
    ),
  ),
  sections: v.optional(SimpleIncludeSchema),
  separator: v.optional(v.string(), '|'),
  sources: v.optional(
    v.array(v.pipe(v.picklist(['human', 'machine']), v.metadata({ examples: ['human'] }))),
    ['human', 'machine'],
  ),
  text: v.optional(SimpleIncludeSchema),
  version_name: v.optional(v.string()),
})

export type ReportModelPostSchema = v.InferOutput<typeof ReportModelPostSchema>

export const ReportModelFullGenerateSchema = v.intersect([
  ReportModelPostSchema,
  v.object({
    delivery_method: v.pipe(
      v.optional(v.picklist(['email', 'download']), 'download'),
      v.metadata({ examples: ['email'] }),
    ),
    email: v.optional(v.string()),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
])

export type ReportModelFullGenerateSchema = v.InferOutput<typeof ReportModelFullGenerateSchema>

export const ReportModelGetSchema = v.intersect([
  ReportModelPostSchema,
  v.object({ id: v.string() }),
])

export type ReportModelGetSchema = v.InferOutput<typeof ReportModelGetSchema>

export const ResetPasswordModelPostSchema = v.partial(
  v.object({
    new_password: v.pipe(v.string(), v.description("the new user's password")),
    token: v.pipe(v.string(), v.description('the token to reset the password')),
    user_name: v.pipe(v.string(), v.description('the username')),
  }),
)

export type ResetPasswordModelPostSchema = v.InferOutput<typeof ResetPasswordModelPostSchema>

export const ReviewSettingsModelGetSchema = v.partial(
  v.object({
    default_zoom: v.object({}),
    first_toolbar: v.object({}),
    lock_expiry: v.object({}),
    review_options: v.object({}),
    second_toolbar: v.object({}),
  }),
)

export type ReviewSettingsModelGetSchema = v.InferOutput<typeof ReviewSettingsModelGetSchema>

export const ReviewSettingsModelPatchSchema = v.partial(
  v.object({ scope: v.string(), settings: ReviewSettingsModelGetSchema }),
)

export type ReviewSettingsModelPatchSchema = v.InferOutput<typeof ReviewSettingsModelPatchSchema>

export const RoleModelPostSchema = v.object({
  name: v.string(),
  permissions: PermissionsModelSchema,
})

export type RoleModelPostSchema = v.InferOutput<typeof RoleModelPostSchema>

export const RoleModelGetSchema = v.intersect([RoleModelPostSchema, v.object({ id: v.string() })])

export type RoleModelGetSchema = v.InferOutput<typeof RoleModelGetSchema>

export const RoleModelPatchSchema = v.partial(
  v.object({ name: v.string(), permissions: PermissionsModelSchema }),
)

export type RoleModelPatchSchema = v.InferOutput<typeof RoleModelPatchSchema>

export const RuleConfigModelSchema = v.partial(v.object({ rule_config: v.object({}) }))

export type RuleConfigModelSchema = v.InferOutput<typeof RuleConfigModelSchema>

export const RuleConfigModelGetSchema = v.intersect([
  RuleConfigModelSchema,
  v.object({ scope: v.string() }),
])

export type RuleConfigModelGetSchema = v.InferOutput<typeof RuleConfigModelGetSchema>

export const SamplingModelPatchSchema = v.partial(
  v.object({
    auto_reject_FFR: v.pipe(v.number(), v.integer()),
    auto_submit_FFR: v.pipe(v.number(), v.integer()),
    second_pass_FFR: v.pipe(v.number(), v.integer()),
    second_pass_STP: v.pipe(v.number(), v.integer()),
  }),
)

export type SamplingModelPatchSchema = v.InferOutput<typeof SamplingModelPatchSchema>

export const SamplingModelGetSchema = v.intersect([
  SamplingModelPatchSchema,
  v.object({ scope: v.string() }),
])

export type SamplingModelGetSchema = v.InferOutput<typeof SamplingModelGetSchema>

export const SectionAtomSchema = v.object({
  confidence: v.optional(v.pipe(v.number(), v.integer())),
  document_type: v.optional(v.string()),
  format: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  page: v.pipe(v.number(), v.integer()),
})

export type SectionAtomSchema = v.InferOutput<typeof SectionAtomSchema>

export const ThresholdModelSchema = v.partial(
  v.object({ annotations: v.object({}), lines: v.object({}), sections: v.object({}) }),
)

export type ThresholdModelSchema = v.InferOutput<typeof ThresholdModelSchema>

export const SettingThresholdModelPatchSchema = v.partial(
  v.object({ thresholds: ThresholdModelSchema }),
)

export type SettingThresholdModelPatchSchema = v.InferOutput<
  typeof SettingThresholdModelPatchSchema
>

export const SettingThresholdModelGetSchema = v.intersect([
  SettingThresholdModelPatchSchema,
  v.object({ scope: v.optional(v.string(), '') }),
])

export type SettingThresholdModelGetSchema = v.InferOutput<typeof SettingThresholdModelGetSchema>

export const SsoConfigModelSchema = v.object({
  extra: v.optional(ExtraModelSchema),
  provider: v.pipe(
    v.string(),
    v.description(
      'usually your company name, only used for visualisation: log in as <provider> employee',
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('saml'), 'saml'),
    v.description('Type of SSO integration, for now only SAML is supported'),
    v.metadata({ examples: ['saml'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('SAML-P sign-on endpoint'),
      v.metadata({
        examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
      }),
    ),
  ),
})

export type SsoConfigModelSchema = v.InferOutput<typeof SsoConfigModelSchema>

export const SsoConfigModelGetSchema = v.object({
  extra: v.optional(ExtraModelSchema),
  id: v.string(),
  provider: v.pipe(
    v.string(),
    v.description(
      'usually your company name, only used for visualisation: log in as <provider> employee',
    ),
  ),
  type: v.pipe(
    v.optional(v.literal('saml'), 'saml'),
    v.description('Type of SSO integration, for now only SAML is supported'),
    v.metadata({ examples: ['saml'] }),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description('SAML-P sign-on endpoint'),
      v.metadata({
        examples: ['https://login.microsoftonline.com/e8656a10-4ec3-4cea-aa49-cbe9424c312d/saml2'],
      }),
    ),
  ),
})

export type SsoConfigModelGetSchema = v.InferOutput<typeof SsoConfigModelGetSchema>

export const SsoModelSchema = v.partial(
  v.object({
    token: v.pipe(v.string(), v.description('the access token (JWT for oauth or SAML response)')),
    type: v.pipe(
      v.picklist(['oauth', 'saml']),
      v.description('the type of SSO token'),
      v.metadata({ examples: ['oauth'] }),
    ),
  }),
)

export type SsoModelSchema = v.InferOutput<typeof SsoModelSchema>

export const StatusDataPostSchema = v.partial(
  v.object({
    escalate: StateModelGetSchema,
    last_version: v.string(),
    lock: StateModelGetSchema,
    opened_by: StateModelGetSchema,
    reject: StateModelGetSchema,
    status_data: StatusDataModelSchema,
    submitted: StateModelGetSchema,
    timings: TimingsModelGetSchema,
  }),
)

export type StatusDataPostSchema = v.InferOutput<typeof StatusDataPostSchema>

export const ColumnBoundSchema = v.partial(
  v.object({
    field_name: v.string(),
    x_bounds: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
  }),
)

export type ColumnBoundSchema = v.InferOutput<typeof ColumnBoundSchema>

export const TableAnnotationPostSchema = v.partial(
  v.object({
    bottom_right: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3)),
    columns: v.array(ColumnBoundSchema),
    first_row_y_bounds: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
    header_bottom_y: v.pipe(v.number(), v.integer()),
    name: v.string(),
    top_left: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(3)),
  }),
)

export type TableAnnotationPostSchema = v.InferOutput<typeof TableAnnotationPostSchema>

export const TagFieldModelGetSchema = v.partial(v.object({ tag_fields: v.object({}) }))

export type TagFieldModelGetSchema = v.InferOutput<typeof TagFieldModelGetSchema>

export const TenantModelGetSchema = v.object({ id: v.string() })

export type TenantModelGetSchema = v.InferOutput<typeof TenantModelGetSchema>

export const TenantModelPatchSchema = v.partial(
  v.object({ code: v.pipe(v.number(), v.integer()), email: v.string() }),
)

export type TenantModelPatchSchema = v.InferOutput<typeof TenantModelPatchSchema>

export const TokenModelBaseSchema = v.object({
  roles: v.optional(v.pipe(v.array(TokenRoleModelSchema), v.description('the user roles'))),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type TokenModelBaseSchema = v.InferOutput<typeof TokenModelBaseSchema>

export const TokenReplyModelSchema = v.object({ authentication_token: v.string() })

export type TokenReplyModelSchema = v.InferOutput<typeof TokenReplyModelSchema>

export const UserRoleModelSchema = v.object({
  document_id: v.optional(v.pipe(v.string(), v.description('limited to a document'))),
  inbox: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  ),
  role: v.pipe(
    v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
    v.metadata({ examples: ['abcdef123456789abcdef123'] }),
  ),
})

export type UserRoleModelSchema = v.InferOutput<typeof UserRoleModelSchema>

export const UserModelGetSchema = v.object({
  active: v.pipe(v.boolean(), v.description('Inactive users have to reset their password first')),
  confirmed_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: v.string(),
  roles: v.pipe(v.array(UserRoleModelSchema), v.description('the user roles')),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type UserModelGetSchema = v.InferOutput<typeof UserModelGetSchema>

export const UserRoleModelPatchSchema = v.partial(
  v.object({
    inbox: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
    role: v.pipe(
      v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
      v.metadata({ examples: ['abcdef123456789abcdef123'] }),
    ),
  }),
)

export type UserRoleModelPatchSchema = v.InferOutput<typeof UserRoleModelPatchSchema>

export const UserModelPatchSchema = v.partial(
  v.object({
    roles: v.pipe(v.array(UserRoleModelPatchSchema), v.description('the user roles')),
    username: v.pipe(v.string(), v.description('the user username')),
  }),
)

export type UserModelPatchSchema = v.InferOutput<typeof UserModelPatchSchema>

export const UserModelPostSchema = v.object({
  active: v.pipe(v.boolean(), v.description('Inactive users have to reset their password first')),
  password: v.optional(v.pipe(v.string(), v.description('the user password'))),
  roles: v.pipe(v.array(UserRoleModelSchema), v.description('the user roles')),
  username: v.pipe(v.string(), v.description('the user username')),
})

export type UserModelPostSchema = v.InferOutput<typeof UserModelPostSchema>

export const VersionCompareSchema = v.object({
  cmp_version_1: v.string(),
  cmp_version_2: v.string(),
  name: v.string(),
})

export type VersionCompareSchema = v.InferOutput<typeof VersionCompareSchema>

export const AnnotationsSchema = v.partial(v.object({ string: v.array(EvaluationAtomSchema) }))

export type AnnotationsSchema = v.InferOutput<typeof AnnotationsSchema>

export const CellsSchema = v.partial(v.object({ string: EvaluationAtomSchema }))

export type CellsSchema = v.InferOutput<typeof CellsSchema>

export const LinesSchema = v.partial(v.object({ string: v.array(CellsSchema) }))

export type LinesSchema = v.InferOutput<typeof LinesSchema>

export const VersionPostSchema = v.object({
  annotations: v.optional(AnnotationsSchema),
  cmp_version: v.optional(v.string()),
  evaluate: v.optional(v.boolean(), true),
  lines: v.optional(LinesSchema),
  name: v.optional(v.string()),
  sections: v.optional(v.array(SectionAtomSchema)),
})

export type VersionPostSchema = v.InferOutput<typeof VersionPostSchema>

export const WorkflowModelSchema = v.partial(
  v.object({ graph: v.object({}), links: v.object({}), nodes: v.object({}) }),
)

export type WorkflowModelSchema = v.InferOutput<typeof WorkflowModelSchema>

export const DictionarySchema = v.partial(v.object({}))

export type DictionarySchema = v.InferOutput<typeof DictionarySchema>

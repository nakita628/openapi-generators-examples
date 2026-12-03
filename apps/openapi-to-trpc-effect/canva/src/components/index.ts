import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const CreditQuotaUsageSummarySchema = Schema.Struct({
  used_percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        "The percentage of the caller's credit quota that has been consumed in the current\nbilling interval, from 0 to 100.",
    }),
  ),
  resets_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unix timestamp (seconds from the Unix epoch) of when the credit quota resets for\nthe caller.',
      }),
  ),
  using_bonus_credits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the caller is currently consuming bonus credits (credits beyond their base\nplan allocation).',
    }),
  ),
}).annotate({
  description: "A summary of the caller's credit quota usage at the time of the request.",
})

export type CreditQuotaUsageSummarySchema = Schema.Schema.Type<typeof CreditQuotaUsageSummarySchema>

export const CreditQuotaSuccessInfoSchema = (() => {
  const M0 = CreditQuotaUsageSummarySchema
  const M1 = Schema.Struct({
    usage_review_link: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A URL to the Canva credit usage dashboard where the caller can review their\ncurrent credit consumption. Not present if unavailable.',
      }),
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
  description: 'Credit quota usage information returned on a successful generation request.',
})

export type CreditQuotaSuccessInfoSchema = Schema.Schema.Type<typeof CreditQuotaSuccessInfoSchema>

export const CreditQuotaErrorInfoSchema = (() => {
  const M0 = CreditQuotaUsageSummarySchema
  const M1 = Schema.Struct({
    upgrade_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "URL built from the user's current plan and eligibility for an AI pass. Not present\nif no upgrade path is available (e.g. already on highest plan or ineligible for AI pass).",
      }),
    ),
    cooldown_ends_at: Schema.optionalKey(
      Schema.Union([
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
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Unix timestamp (seconds from the Unix epoch) of when the cooldown period ends. Only\nset when `code` is `credit_quota_cooldown`. Not present for `credit_quota_exceeded`\nerrors.',
        }),
    ),
    is_admin: Schema.Boolean.annotate({
      description:
        'Whether the caller is a team admin. Allows clients to tailor error messaging\n(e.g. "contact your admin" vs "upgrade your plan").',
    }),
    generation_pending: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if another generation is currently in flight and consuming quota. Only\nmeaningful for paid users with cooldown enabled. Not present for free users where this\ncannot be determined.',
      }),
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
  description:
    'Credit quota information returned when a request is rejected due to quota exhaustion\nor a cooldown period.',
})

export type CreditQuotaErrorInfoSchema = Schema.Schema.Type<typeof CreditQuotaErrorInfoSchema>

export const ErrorCodeSchema = Schema.Literals([
  'internal_error',
  'invalid_field',
  'invalid_header_value',
  'permission_denied',
  'too_many_requests',
  'not_found',
  'bad_request_body',
  'bad_http_method',
  'bad_request_params',
  'bad_query_params',
  'user_role_required',
  'endpoint_not_found',
  'endpoint_gone',
  'unsupported_version',
  'invalid_access_token',
  'revoked_access_token',
  'missing_field',
  'missing_scope',
  'invalid_grant',
  'invalid_request',
  'invalid_client',
  'unauthorized_client',
  'unsupported_grant_type',
  'invalid_scope',
  'invalid_basic_header',
  'invalid_file_format',
  'quota_exceeded',
  'credit_quota_exceeded',
  'credit_quota_cooldown',
  'app_credit_quota_exceeded',
  'unsupported_content_type',
  'request_too_large',
  'model_capacity_reached',
  'folder_not_found',
  'item_in_multiple_folders',
  'asset_not_found',
  'unsupported_asset',
  'asset_not_ready',
  'max_limit_reached',
  'permission_not_found',
  'permission_exists',
  'unauthorized_user',
  'user_not_found',
  'user_not_eligible',
  'group_not_found',
  'app_not_found',
  'app_has_non_draft_versions',
  'invalid_status_transition',
  'translation_validation_failed',
  'content_not_found',
  'doctype_not_found',
  'design_not_found',
  'offset_too_large',
  'page_not_found',
  'design_or_comment_not_found',
  'design_or_thread_not_found',
  'review_dismissed',
  'design_type_not_found',
  'team_not_found',
  'team_is_default',
  'comment_not_found',
  'too_many_comments',
  'too_many_replies',
  'message_too_long',
  'thread_not_found',
  'reply_not_found',
  'design_not_fillable',
  'autofill_data_invalid',
  'feature_not_available',
  'unsupported_design_type',
  'design_generation_not_enabled',
  'design_generation_rejected',
  'license_required',
  'input_unsafe',
  'display_name_unavailable',
  'user_not_managed',
  'saml_team_id_conflict',
  'saml_name_id_not_available',
  'user_linked_to_another_idp',
  'user_email_unverified',
  'user_not_active',
  'user_pending_consent',
  'account_exists',
  'domain_restricted',
  'user_already_member',
]).annotate({
  description:
    'A short string indicating what failed. This field can be used to handle errors programmatically.\n',
})

export type ErrorCodeSchema = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorSchema = Schema.Struct({
  code: ErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const CreditQuotaErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    quota_usage: Schema.optionalKey(
      CreditQuotaErrorInfoSchema.annotate({
        description:
          'Credit quota usage at the time of the error. Not present if quota data is unavailable.',
      }),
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
  description:
    'Returned when a request is rejected because the caller has exceeded their credit quota\nor is in a cooldown period after heavy usage.',
})

export type CreditQuotaErrorSchema = Schema.Schema.Type<typeof CreditQuotaErrorSchema>

export const GetDesignAnalyticsResponseSchema = Schema.Struct({
  average_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The average view duration in seconds.', jsonSchemaExamples: [42] }),
  ),
  total_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total view duration in seconds.', jsonSchemaExamples: [5040] }),
  ),
  unique_view_count: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of unique viewers.', jsonSchemaExamples: [87] }),
  total_view_count: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The total number of views.', jsonSchemaExamples: [120] }),
}).annotate({ description: 'Aggregated analytics metrics for a design.' })

export type GetDesignAnalyticsResponseSchema = Schema.Schema.Type<
  typeof GetDesignAnalyticsResponseSchema
>

export const TeamUserSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user.',
      jsonSchemaExamples: ['auDAbliZ2rQNNOsUl5OLu'],
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the user's Canva Team.",
      jsonSchemaExamples: ['Oi2RJILTrKk0KRhRUZozX'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the Canva UI.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
}).annotate({
  description: 'Metadata for the user, consisting of the User ID, Team ID, and display name.',
})

export type TeamUserSchema = Schema.Schema.Type<typeof TeamUserSchema>

export const DesignAnalyticsViewerTypeSchema = Schema.Literals([
  'editor',
  'commenter',
  'viewer',
]).annotate({ description: 'How the viewer accessed the design.' })

export type DesignAnalyticsViewerTypeSchema = Schema.Schema.Type<
  typeof DesignAnalyticsViewerTypeSchema
>

export const DesignAnalyticsViewerVisibilitySchema = Schema.Literals([
  'shown',
  'anonymous',
  'opt_out',
  'another_team',
  'deleted',
]).annotate({ description: 'How this viewer should be presented to the caller.' })

export type DesignAnalyticsViewerVisibilitySchema = Schema.Schema.Type<
  typeof DesignAnalyticsViewerVisibilitySchema
>

export const DesignAnalyticsViewerFormFactorSchema = Schema.Literals(['small', 'large']).annotate({
  description: 'The device form factor used to view the design.',
})

export type DesignAnalyticsViewerFormFactorSchema = Schema.Schema.Type<
  typeof DesignAnalyticsViewerFormFactorSchema
>

export const ViewerSchema = Schema.Struct({
  viewer_id: Schema.String.annotate({
    description:
      'An opaque identifier for the viewer. Use this value when filtering page view results by viewer.',
    jsonSchemaExamples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
  }),
  user: Schema.optionalKey(
    TeamUserSchema.annotate({
      description:
        'The user details of the viewer. This is omitted for viewers whose identity is not visible.',
    }),
  ),
  last_viewed_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the viewer most recently opened the design, as a Unix timestamp (in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1748044800],
    }),
  viewer_type: DesignAnalyticsViewerTypeSchema,
  visibility: DesignAnalyticsViewerVisibilitySchema,
  total_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total time this viewer has spent viewing the design, in seconds.',
        jsonSchemaExamples: [312],
      }),
  ),
  first_viewed_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the viewer first viewed the design, as a Unix timestamp (in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1745452800],
      }),
  ),
  pages_viewed: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of pages this viewer viewed for more than one second.',
        jsonSchemaExamples: [8],
      }),
  ),
  form_factor: Schema.optionalKey(DesignAnalyticsViewerFormFactorSchema),
  device_operating_system: Schema.optionalKey(
    Schema.String.annotate({
      description: "The simplified operating system name for the viewer's device.",
      jsonSchemaExamples: ['macOS'],
    }),
  ),
  city_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The viewer location as city and country. This is only returned for anonymous viewers.',
      jsonSchemaExamples: ['Sydney, Australia'],
    }),
  ),
  total_view_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of times this viewer opened the design.',
        jsonSchemaExamples: [14],
      }),
  ),
}).annotate({ description: 'A viewer and their engagement metrics for the design.' })

export type ViewerSchema = Schema.Schema.Type<typeof ViewerSchema>

export const GetDesignAnalyticsViewersResponseSchema = Schema.Struct({
  items: Schema.Array(ViewerSchema).annotate({ description: 'The list of viewers.' }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more viewers you can list. You can use this token as a query parameter and retrieve more viewers from the list, for example `/v1/designs/{designId}/analytics/viewers?continuation={continuation}`.\n\nTo retrieve all viewers, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignAnalyticsViewers` request.' })

export type GetDesignAnalyticsViewersResponseSchema = Schema.Schema.Type<
  typeof GetDesignAnalyticsViewersResponseSchema
>

export const ViewsAtTimeSchema = Schema.Struct({
  count: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The number of views in this bucket.', jsonSchemaExamples: [15] }),
  bucket_start_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When this time bucket starts, as a Unix timestamp (in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1745452800],
    }),
}).annotate({ description: 'A single time bucket of view counts.' })

export type ViewsAtTimeSchema = Schema.Schema.Type<typeof ViewsAtTimeSchema>

export const GetDesignAnalyticsViewsOverTimeResponseSchema = Schema.Struct({
  items: Schema.Array(ViewsAtTimeSchema).annotate({ description: 'The list of time buckets.' }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more time buckets you can list. You can use this token as a query parameter and retrieve more time buckets from the list, for example `/v1/designs/{designId}/analytics/views-over-time?continuation={continuation}`.\n\nTo retrieve all time buckets, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({
  description: 'Successful response from a `getDesignAnalyticsViewsOverTime` request.',
})

export type GetDesignAnalyticsViewsOverTimeResponseSchema = Schema.Schema.Type<
  typeof GetDesignAnalyticsViewsOverTimeResponseSchema
>

export const PageViewFilterByViewerSchema = Schema.Struct({
  type: Schema.Literal('by_viewer').annotate({ jsonSchemaExamples: ['by_viewer'] }),
  link_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filters to viewer traffic from a specific trackable link. Omit this field to target viewer traffic that did not come from a trackable link.',
      jsonSchemaExamples: ['hddb98a3716'],
    }),
  ),
  viewer_id: Schema.String.annotate({
    description: 'The viewer ID to filter by.',
    jsonSchemaExamples: ['b2d44753-f996-46ff-8f01-d4143911550f'],
  }),
})

export type PageViewFilterByViewerSchema = Schema.Schema.Type<typeof PageViewFilterByViewerSchema>

export const PageViewFilterForEditorSchema = Schema.Struct({
  type: Schema.Literal('for_editor').annotate({ jsonSchemaExamples: ['for_editor'] }),
})

export type PageViewFilterForEditorSchema = Schema.Schema.Type<typeof PageViewFilterForEditorSchema>

export const PageViewFilterByLinkSchema = Schema.Struct({
  type: Schema.Literal('by_link').annotate({ jsonSchemaExamples: ['by_link'] }),
  link_id: Schema.String.annotate({
    description: 'The trackable link ID to filter by.',
    jsonSchemaExamples: ['hddb98a3716'],
  }),
})

export type PageViewFilterByLinkSchema = Schema.Schema.Type<typeof PageViewFilterByLinkSchema>

export const PageViewFilterSchema = Schema.Union([
  (() => {
    const M0 = PageViewFilterByViewerSchema
    const M1 = Schema.Struct({ type: Schema.Literal('by_viewer') })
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
  })(),
  (() => {
    const M0 = PageViewFilterForEditorSchema
    const M1 = Schema.Struct({ type: Schema.Literal('for_editor') })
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
  })(),
  (() => {
    const M0 = PageViewFilterByLinkSchema
    const M1 = Schema.Struct({ type: Schema.Literal('by_link') })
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
  })(),
]).annotate({ description: 'A filter for page view data.' })

export type PageViewFilterSchema = Schema.Schema.Type<typeof PageViewFilterSchema>

export const GetDesignAnalyticsPageViewsRequestSchema = Schema.Struct({
  page_ids: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['PBBKfZml7MRHRQVw'] }))
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description: 'The design page IDs to retrieve view duration data for.',
      jsonSchemaExamples: [['PBBKfZml7MRHRQVw', 'PBBKfZml7Mghjsdg']],
    }),
  limit: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
    .annotate({
      description: 'The maximum number of page results to return per page.',
      jsonSchemaExamples: [50],
    }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  filter: Schema.optionalKey(PageViewFilterSchema),
}).annotate({ description: 'Filters and pagination controls for page-level analytics.' })

export type GetDesignAnalyticsPageViewsRequestSchema = Schema.Schema.Type<
  typeof GetDesignAnalyticsPageViewsRequestSchema
>

export const PageViewDurationSchema = Schema.Struct({
  page_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page ID. This is omitted for design types that do not support page IDs.',
      jsonSchemaExamples: ['PBBKfZml7MRHRQVw'],
    }),
  ),
  total_view_duration_seconds: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total time spent viewing this page, in seconds.',
      jsonSchemaExamples: [1860],
    }),
  average_duration_seconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The average time spent viewing this page, in seconds. This is omitted for `by_viewer` filters.',
      jsonSchemaExamples: [21.5],
    }),
  ),
  unique_view_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of unique viewers for this page. This is omitted for `by_viewer` filters.',
        jsonSchemaExamples: [87],
      }),
  ),
}).annotate({ description: 'View duration metrics for a single page.' })

export type PageViewDurationSchema = Schema.Schema.Type<typeof PageViewDurationSchema>

export const GetDesignAnalyticsPageViewsResponseSchema = Schema.Struct({
  items: Schema.Array(PageViewDurationSchema).annotate({
    description: 'The list of page view durations.',
  }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignAnalyticsPageViews` request.' })

export type GetDesignAnalyticsPageViewsResponseSchema = Schema.Schema.Type<
  typeof GetDesignAnalyticsPageViewsResponseSchema
>

export const TrackableLinkSchema = Schema.Struct({
  link_id: Schema.String.annotate({
    description: 'The ID of the trackable link.',
    jsonSchemaExamples: ['hddb98a3716'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-visible name of the trackable link.',
      jsonSchemaExamples: ['Newsletter link'],
    }),
  ),
  total_view_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total number of views for this link.',
        jsonSchemaExamples: [64],
      }),
  ),
  unique_view_count: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of unique viewers for this link.',
        jsonSchemaExamples: [41],
      }),
  ),
  total_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total time this link has been viewed, in seconds.',
        jsonSchemaExamples: [2580],
      }),
  ),
  average_view_duration_seconds: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The average time this link has been viewed, in seconds.',
        jsonSchemaExamples: [40],
      }),
  ),
  last_viewed_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When this link was most recently viewed, as a Unix timestamp (in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1748044800],
      }),
  ),
}).annotate({ description: 'Metrics for a trackable link.' })

export type TrackableLinkSchema = Schema.Schema.Type<typeof TrackableLinkSchema>

export const GetDesignAnalyticsLinksResponseSchema = Schema.Struct({
  items: Schema.Array(TrackableLinkSchema).annotate({
    description: 'The list of trackable links.',
  }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, there are more links you can list. You can use this token as a query parameter and retrieve more links from the list, for example `/v1/designs/{designId}/analytics/links?continuation={continuation}`.\n\nTo retrieve all links, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignAnalyticsLinks` request.' })

export type GetDesignAnalyticsLinksResponseSchema = Schema.Schema.Type<
  typeof GetDesignAnalyticsLinksResponseSchema
>

export const JsonWebKeySchema = Schema.Struct({
  alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
  ),
  kid: Schema.String.annotate({
    description:
      'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover. When "kid" values are used within a JWK Set,\ndifferent keys within the JWK Set SHOULD use distinct "kid" values.\nThe "kid" value is a case-sensitive string.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  }),
  kty: Schema.String.annotate({
    description:
      'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". The "kty" value is a\ncase-sensitive string. At the moment, only "RSA" is supported.\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
  }),
  n: Schema.String.annotate({
    description:
      'The "n" (modulus) parameter contains the modulus value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
  }),
  e: Schema.String.annotate({
    description:
      'The "e" (exponent) parameter contains the exponent value for the RSA\n   public key.  It is represented as a Base64urlUInt-encoded value.\nSee https://www.rfc-editor.org/rfc/rfc7518.html#section-6.3',
  }),
  use: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).\nSee https://www.rfc-editor.org/rfc/rfc7517#section-4',
    }),
  ),
}).annotate({
  description:
    'Standard Json Web Key specification following https://www.rfc-editor.org/rfc/rfc7517 and\nhttps://www.rfc-editor.org/rfc/rfc7518.html.',
})

export type JsonWebKeySchema = Schema.Schema.Type<typeof JsonWebKeySchema>

export const GetAppJwksResponseSchema = Schema.Struct({
  keys: Schema.Array(JsonWebKeySchema).annotate({
    description:
      'The value of the "keys" parameter is an array of JWK values. The order of keys has no\nmeaning.',
  }),
})

export type GetAppJwksResponseSchema = Schema.Schema.Type<typeof GetAppJwksResponseSchema>

export const CreateUrlAssetUploadJobRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'A name for the asset.', jsonSchemaExamples: ['My Awesome Asset'] }),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
    jsonSchemaExamples: ['https://example.com/my_asset_to_upload.jpg'],
  }),
})

export type CreateUrlAssetUploadJobRequestSchema = Schema.Schema.Type<
  typeof CreateUrlAssetUploadJobRequestSchema
>

export const AssetUploadStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({ description: 'Status of the asset upload job.', jsonSchemaExamples: ['success'] })

export type AssetUploadStatusSchema = Schema.Schema.Type<typeof AssetUploadStatusSchema>

export const AssetUploadErrorCodeSchema = Schema.Literals([
  'file_too_big',
  'import_failed',
  'fetch_failed',
]).annotate({
  description:
    'A short string indicating why the upload failed. This field can be used to handle errors\nprogrammatically.',
  jsonSchemaExamples: ['file_too_big'],
})

export type AssetUploadErrorCodeSchema = Schema.Schema.Type<typeof AssetUploadErrorCodeSchema>

export const AssetUploadErrorSchema = Schema.Struct({
  code: AssetUploadErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: ['Failed to import because the file is too big.'],
  }),
}).annotate({ description: 'If the upload fails, this object provides details about the error.' })

export type AssetUploadErrorSchema = Schema.Schema.Type<typeof AssetUploadErrorSchema>

export const AssetTypeSchema = Schema.Literals(['image', 'video']).annotate({
  description: 'Type of an asset.',
  jsonSchemaExamples: ['image'],
})

export type AssetTypeSchema = Schema.Schema.Type<typeof AssetTypeSchema>

export const ImportStatusStateSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description: 'State of the import job for an uploaded asset.',
  jsonSchemaExamples: ['success'],
  jsonSchemaDeprecated: true,
})

export type ImportStatusStateSchema = Schema.Schema.Type<typeof ImportStatusStateSchema>

export const ImportErrorCodeSchema = Schema.Literals(['file_too_big', 'import_failed']).annotate({
  description:
    'A short string indicating why the upload failed. This field can be used to handle errors programmatically.\n',
  jsonSchemaDeprecated: true,
})

export type ImportErrorCodeSchema = Schema.Schema.Type<typeof ImportErrorCodeSchema>

export const ImportErrorSchema = Schema.Struct({
  code: ImportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description: 'If the import fails, this object provides details about the error.',
  jsonSchemaDeprecated: true,
})

export type ImportErrorSchema = Schema.Schema.Type<typeof ImportErrorSchema>

export const ImportStatusSchema = Schema.Struct({
  state: ImportStatusStateSchema,
  error: Schema.optionalKey(ImportErrorSchema),
}).annotate({ description: 'The import status of the asset.', jsonSchemaDeprecated: true })

export type ImportStatusSchema = Schema.Schema.Type<typeof ImportStatusSchema>

export const TeamUserSummarySchema = Schema.Struct({
  user_id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['auDAbliZ2rQNNOsUl5OLu'],
  }),
  team_id: Schema.String.annotate({
    description: "The ID of the user's Canva Team.",
    jsonSchemaExamples: ['Oi2RJILTrKk0KRhRUZozX'],
  }),
}).annotate({ description: 'Metadata for the user, consisting of the User ID and Team ID.' })

export type TeamUserSummarySchema = Schema.Schema.Type<typeof TeamUserSummarySchema>

export const ThumbnailSchema = Schema.Struct({
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the thumbnail image in pixels.',
    jsonSchemaExamples: [595],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the thumbnail image in pixels.',
    jsonSchemaExamples: [335],
  }),
  url: Schema.String.annotate({
    description:
      "A URL for retrieving the thumbnail image.\nThis URL expires after 15 minutes. This URL includes a query string\nthat's required for retrieving the thumbnail.",
    jsonSchemaExamples: [
      'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
    ],
  }),
}).annotate({ description: 'A thumbnail image representing the object.' })

export type ThumbnailSchema = Schema.Schema.Type<typeof ThumbnailSchema>

export const ImageMetadataSchema = Schema.Struct({
  type: Schema.Literal('image'),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the image in pixels.',
      jsonSchemaExamples: [1920],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the image in pixels.',
      jsonSchemaExamples: [1080],
    }),
  ),
  smart_tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description: 'AI-generated tags for the image.',
      jsonSchemaExamples: [['landscape', 'sunset', 'mountains', 'nature']],
    }),
  ),
})

export type ImageMetadataSchema = Schema.Schema.Type<typeof ImageMetadataSchema>

export const VideoMetadataSchema = Schema.Struct({
  type: Schema.Literal('video'),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the video in pixels.',
    jsonSchemaExamples: [1920],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the video in pixels.',
    jsonSchemaExamples: [1080],
  }),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The duration of the video in seconds.',
      jsonSchemaExamples: [60],
    }),
  ),
})

export type VideoMetadataSchema = Schema.Schema.Type<typeof VideoMetadataSchema>

export const AssetMetadataSchema = Schema.Union([
  (() => {
    const M0 = ImageMetadataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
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
  })(),
  (() => {
    const M0 = VideoMetadataSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video') })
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
  })(),
]).annotate({ description: 'Type-specific metadata for the asset.' })

export type AssetMetadataSchema = Schema.Schema.Type<typeof AssetMetadataSchema>

export const AssetSchema = Schema.Struct({
  type: AssetTypeSchema,
  id: Schema.String.annotate({
    description: 'The ID of the asset.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the asset.',
    jsonSchemaExamples: ['My Awesome Upload'],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description:
      'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
    jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
  }),
  import_status: Schema.optionalKey(ImportStatusSchema),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  owner: TeamUserSummarySchema,
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  metadata: Schema.optionalKey(AssetMetadataSchema),
}).annotate({ description: 'The asset object, which contains metadata about the asset.' })

export type AssetSchema = Schema.Schema.Type<typeof AssetSchema>

export const AssetUploadJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the asset upload job.',
    jsonSchemaExamples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
  }),
  status: AssetUploadStatusSchema,
  error: Schema.optionalKey(AssetUploadErrorSchema),
  asset: Schema.optionalKey(AssetSchema),
}).annotate({
  description: 'The status of the asset upload job.',
  jsonSchemaExamples: [
    {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      asset: {
        id: 'Msd59349ff',
        type: 'image',
        name: 'My Awesome Upload',
        tags: ['image', 'holiday', 'best day ever'],
        owner: { user_id: 'oU123456AbCdE', team_id: 'oB123456AbCdE' },
        created_at: 1377396000,
        updated_at: 1692928800,
        thumbnail: {
          width: 595,
          height: 335,
          url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
        },
      },
    },
  ],
})

export type AssetUploadJobSchema = Schema.Schema.Type<typeof AssetUploadJobSchema>

export const CreateUrlAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type CreateUrlAssetUploadJobResponseSchema = Schema.Schema.Type<
  typeof CreateUrlAssetUploadJobResponseSchema
>

export const GetUrlAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type GetUrlAssetUploadJobResponseSchema = Schema.Schema.Type<
  typeof GetUrlAssetUploadJobResponseSchema
>

export const GetAssetResponseSchema = Schema.Struct({ asset: AssetSchema })

export type GetAssetResponseSchema = Schema.Schema.Type<typeof GetAssetResponseSchema>

export const UpdateAssetRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
      jsonSchemaExamples: ['My Awesome Upload'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(50))
      .annotate({
        description:
          'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
        jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
      }),
  ),
})

export type UpdateAssetRequestSchema = Schema.Schema.Type<typeof UpdateAssetRequestSchema>

export const UpdateAssetResponseSchema = Schema.Struct({ asset: AssetSchema })

export type UpdateAssetResponseSchema = Schema.Schema.Type<typeof UpdateAssetResponseSchema>

export const AssetSummarySchema = Schema.Struct({
  type: AssetTypeSchema,
  id: Schema.String.annotate({
    description: 'The ID of the asset.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the asset.',
    jsonSchemaExamples: ['My Awesome Upload'],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description:
      'The user-facing tags attached to the asset.\nUsers can add these tags to their uploaded assets, and they can search their uploaded\nassets in the Canva UI by searching for these tags. For information on how users use\ntags, see the\n[Canva Help Center page on asset tags](https://www.canva.com/help/add-edit-tags/).',
    jsonSchemaExamples: [['image', 'holiday', 'best day ever']],
  }),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was added to Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the asset was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
}).annotate({ description: 'An object representing an asset with associated metadata.' })

export type AssetSummarySchema = Schema.Schema.Type<typeof AssetSummarySchema>

export const CreateAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type CreateAssetUploadJobResponseSchema = Schema.Schema.Type<
  typeof CreateAssetUploadJobResponseSchema
>

export const GetAssetUploadJobResponseSchema = Schema.Struct({ job: AssetUploadJobSchema })

export type GetAssetUploadJobResponseSchema = Schema.Schema.Type<
  typeof GetAssetUploadJobResponseSchema
>

export const AssetUploadMetadataSchema = Schema.Struct({
  name_base64: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The asset\'s name, encoded in Base64.\n\nThe maximum length of an asset name in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows names containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Upload 🚀" Base64 encoded\nis `TXkgQXdlc29tZSBVcGxvYWQg8J+agA==`.',
    jsonSchemaExamples: ['TXkgQXdlc29tZSBVcGxvYWQg8J+agA=='],
  }),
}).annotate({ description: 'Metadata for the asset being uploaded.' })

export type AssetUploadMetadataSchema = Schema.Schema.Type<typeof AssetUploadMetadataSchema>

export const DatasetImageValueSchema = Schema.Struct({
  type: Schema.Literal('image'),
  asset_id: Schema.String.annotate({
    description: '`asset_id` of the image to insert into the template element.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
}).annotate({ description: 'If the data field is an image field.' })

export type DatasetImageValueSchema = Schema.Schema.Type<typeof DatasetImageValueSchema>

export const DatasetVideoValueSchema = Schema.Struct({
  type: Schema.Literal('video'),
  asset_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: '`asset_id` of the video to insert into the template element.',
    jsonSchemaExamples: ['VAHCkrNUANI'],
  }),
}).annotate({ description: 'If autofilling a video into an image data field.' })

export type DatasetVideoValueSchema = Schema.Schema.Type<typeof DatasetVideoValueSchema>

export const DatasetTextValueSchema = Schema.Struct({
  type: Schema.Literal('text'),
  text: Schema.String.annotate({
    description: 'Text to insert into the template element.',
    jsonSchemaExamples: ['It was like this when I got here!'],
  }),
}).annotate({ description: 'If the data field is a text field.' })

export type DatasetTextValueSchema = Schema.Schema.Type<typeof DatasetTextValueSchema>

export const ColumnDataTypeSchema = Schema.Literals([
  'string',
  'number',
  'date',
  'boolean',
  'media',
  'variant',
]).annotate({ description: 'Expected data type for cells in this column.' })

export type ColumnDataTypeSchema = Schema.Schema.Type<typeof ColumnDataTypeSchema>

export const ColumnConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name for the column, displayed as header text.' }),
  ),
  type: ColumnDataTypeSchema,
}).annotate({ description: 'Configuration for a data table column.' })

export type ColumnConfigSchema = Schema.Schema.Type<typeof ColumnConfigSchema>

export const StringDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('string'),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ),
  ),
}).annotate({ description: 'A string tabular data cell.' })

export type StringDataTableCellSchema = Schema.Schema.Type<typeof StringDataTableCellSchema>

export const NumberCellMetadataSchema = Schema.Struct({
  formatting: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Formatting pattern using Office Open XML Format.\n\nThese patterns control how numbers are displayed to users, including currency symbols,\ndecimal places, and separators.',
    }),
  ),
}).annotate({ description: 'Formatting metadata for number cells.' })

export type NumberCellMetadataSchema = Schema.Schema.Type<typeof NumberCellMetadataSchema>

export const NumberDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('number'),
  value: Schema.optionalKey(Schema.Number),
  metadata: Schema.optionalKey(NumberCellMetadataSchema),
}).annotate({ description: 'A number tabular data cell.' })

export type NumberDataTableCellSchema = Schema.Schema.Type<typeof NumberDataTableCellSchema>

export const BooleanDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('boolean'),
  value: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'A boolean tabular data cell.' })

export type BooleanDataTableCellSchema = Schema.Schema.Type<typeof BooleanDataTableCellSchema>

export const DateDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('date'),
  value: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description:
    'A date tabular data cell.\n\nSpecified as a Unix timestamp (in seconds since the Unix Epoch).',
})

export type DateDataTableCellSchema = Schema.Schema.Type<typeof DateDataTableCellSchema>

export const DataTableImageMimeTypeSchema = Schema.Literals([
  'image/jpeg',
  'image/heic',
  'image/png',
  'image/svg+xml',
  'image/webp',
  'image/tiff',
]).annotate({ description: "The MIME type of an image file that's supported by Canva's backend." })

export type DataTableImageMimeTypeSchema = Schema.Schema.Type<typeof DataTableImageMimeTypeSchema>

export const DataTableAiDisclosureSchema = Schema.Literals(['app_generated', 'none']).annotate({
  description: 'A disclosure identifying if the app generated this media asset using AI.',
})

export type DataTableAiDisclosureSchema = Schema.Schema.Type<typeof DataTableAiDisclosureSchema>

export const DataTableImageUploadSchema = Schema.Struct({
  type: Schema.Literal('image_upload'),
  url: Schema.String.annotate({
    description: 'The URL of the image file to upload.\nThis can be an external URL or a data URL.',
  }),
  thumbnail_url: Schema.String.annotate({
    description:
      'The URL of a thumbnail image to display while the image is queued for upload.\nThis can be an external URL or a data URL.',
  }),
  mime_type: DataTableImageMimeTypeSchema,
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the image in pixels.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the image in pixels.',
    }),
  ),
  ai_disclosure: DataTableAiDisclosureSchema,
}).annotate({ description: 'Options for uploading an image asset.' })

export type DataTableImageUploadSchema = Schema.Schema.Type<typeof DataTableImageUploadSchema>

export const DataTableVideoMimeTypeSchema = Schema.Literals([
  'video/avi',
  'video/x-msvideo',
  'image/gif',
  'video/x-m4v',
  'video/x-matroska',
  'video/quicktime',
  'video/mp4',
  'video/mpeg',
  'video/webm',
  'application/json',
]).annotate({ description: "The MIME type of a video file that's supported by Canva's backend." })

export type DataTableVideoMimeTypeSchema = Schema.Schema.Type<typeof DataTableVideoMimeTypeSchema>

export const DataTableVideoUploadSchema = Schema.Struct({
  type: Schema.Literal('video_upload'),
  url: Schema.String.annotate({ description: 'The URL of the video file to upload.' }),
  thumbnail_image_url: Schema.String.annotate({
    description:
      "The URL of a thumbnail image to use as a fallback if thumbnailVideoUrl isn't provided.\nThis can be an external URL or a data URL.",
  }),
  thumbnail_video_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of a thumbnail video to display while the video is queued for upload.',
    }),
  ),
  mime_type: DataTableVideoMimeTypeSchema,
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the video in pixels.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the video in pixels.',
    }),
  ),
  ai_disclosure: DataTableAiDisclosureSchema,
}).annotate({ description: 'Options for uploading a video asset.' })

export type DataTableVideoUploadSchema = Schema.Schema.Type<typeof DataTableVideoUploadSchema>

export const DataTableMediaSchema = Schema.Union([
  (() => {
    const M0 = DataTableImageUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image_upload') })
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
  })(),
  (() => {
    const M0 = DataTableVideoUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video_upload') })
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
  })(),
])

export type DataTableMediaSchema = Schema.Schema.Type<typeof DataTableMediaSchema>

export const MediaCollectionDataTableCellSchema = Schema.Struct({
  type: Schema.Literal('media'),
  value: Schema.Array(DataTableMediaSchema)
    .check(Schema.isMaxLength(20))
    .annotate({
      description: 'Media collection values.\n\nProvide an empty array for an empty cell.',
    }),
}).annotate({ description: 'Cell containing a media collection.' })

export type MediaCollectionDataTableCellSchema = Schema.Schema.Type<
  typeof MediaCollectionDataTableCellSchema
>

export const DataTableCellSchema = Schema.Union([
  (() => {
    const M0 = StringDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('string') })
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
  })(),
  (() => {
    const M0 = NumberDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('number') })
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
  })(),
  (() => {
    const M0 = BooleanDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('boolean') })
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
  })(),
  (() => {
    const M0 = DateDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('date') })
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
  })(),
  (() => {
    const M0 = MediaCollectionDataTableCellSchema
    const M1 = Schema.Struct({ type: Schema.Literal('media') })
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
  })(),
]).annotate({ description: 'A single tabular data cell.' })

export type DataTableCellSchema = Schema.Schema.Type<typeof DataTableCellSchema>

export const DataTableRowSchema = Schema.Struct({
  cells: Schema.Array(DataTableCellSchema).annotate({
    description: 'Cells of data in row.\n\nAll rows must have the same number of cells.',
  }),
}).annotate({ description: 'A single row of tabular data.' })

export type DataTableRowSchema = Schema.Schema.Type<typeof DataTableRowSchema>

export const DataTableSchema = Schema.Struct({
  column_configs: Schema.optionalKey(
    Schema.Array(ColumnConfigSchema).annotate({
      description: 'Column definitions with names and data types.',
    }),
  ),
  rows: Schema.Array(DataTableRowSchema).annotate({ description: 'Rows of data.' }),
}).annotate({
  description:
    'Tabular data, structured in rows of cells.\n\n- Each cell must have a data type configured.\n- All rows must have the same number of cells.\n- The number of entries in `column_configs` must match the number of columns in the data.',
  jsonSchemaExamples: [
    {
      column_configs: [
        { name: 'Geographic Region', type: 'string' },
        { name: 'Sales (millions AUD)', type: 'number' },
        { name: 'Target (millions AUD)', type: 'number' },
        { name: 'Target met?', type: 'boolean' },
        { name: 'Date met', type: 'date' },
        { name: 'Logo', type: 'media' },
      ],
      rows: [
        {
          cells: [
            { type: 'string', value: 'Asia Pacific' },
            { type: 'number', value: 10.2, metadata: { formatting: '#,##0.0' } },
            { type: 'number', value: 10, metadata: { formatting: '#,##0.0' } },
            { type: 'boolean', value: true },
            { type: 'date', value: 1721944387 },
            {
              type: 'media',
              value: [
                {
                  type: 'image_upload',
                  url: 'https://example.com/apac-logo.png',
                  thumbnail_url: 'https://example.com/apac-logo-thumb.png',
                  mime_type: 'image/png',
                  ai_disclosure: 'none',
                },
                {
                  type: 'video_upload',
                  url: 'https://example.com/apac-logo.mp4',
                  thumbnail_image_url: 'https://example.com/apac-logo-thumb.png',
                  thumbnail_video_url: 'https://example.com/apac-logo-thumb.mp4',
                  mime_type: 'video/mp4',
                  ai_disclosure: 'none',
                },
              ],
            },
          ],
        },
        {
          cells: [
            { type: 'string', value: 'EMEA' },
            { type: 'number', value: 13.8, metadata: { formatting: '#,##0.0' } },
            { type: 'number', value: 14, metadata: { formatting: '#,##0.0' } },
            { type: 'boolean', value: false },
            { type: 'date' },
            { type: 'media', value: [] },
          ],
        },
      ],
    },
  ],
})

export type DataTableSchema = Schema.Schema.Type<typeof DataTableSchema>

export const DatasetChartValueSchema = Schema.Struct({
  type: Schema.Literal('chart'),
  chart_data: DataTableSchema,
}).annotate({
  description:
    'If the data field is a chart.\n\nNote the following behavior:\n- If `column_configs` is not provided, the first row is assumed to contain column headers where applicable.\n- Chart autofill supports a maximum of 100 rows and 20 columns.\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for chart autofill and will result in an error response.',
})

export type DatasetChartValueSchema = Schema.Schema.Type<typeof DatasetChartValueSchema>

export const DatasetSheetValueSchema = Schema.Struct({
  type: Schema.Literal('sheet'),
  sheet_data: DataTableSchema,
}).annotate({
  description:
    'If the data field is a sheet element.\n\nNote the following behavior:\n- `number` cells with formatting metadata are not currently supported for autofill and will result in an error response.\n- `media` cells are not supported for sheet autofill and will result in an error response.',
})

export type DatasetSheetValueSchema = Schema.Schema.Type<typeof DatasetSheetValueSchema>

export const DatasetValueSchema = Schema.Union([
  (() => {
    const M0 = DatasetImageValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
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
  })(),
  (() => {
    const M0 = DatasetVideoValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video') })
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
  })(),
  (() => {
    const M0 = DatasetTextValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
  })(),
  (() => {
    const M0 = DatasetChartValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('chart') })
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
  })(),
  (() => {
    const M0 = DatasetSheetValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sheet') })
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
  })(),
]).annotate({ description: 'The data field to autofill.' })

export type DatasetValueSchema = Schema.Schema.Type<typeof DatasetValueSchema>

export const CreateFromBrandTemplateAutofillJobRequestSchema = Schema.Struct({
  type: Schema.Literal('create_from_brand_template').annotate({
    description:
      "For backward compatibility, if `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`.",
  }),
  brand_template_id: Schema.String.annotate({
    description: 'ID of the input brand template.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the brand template.',
      jsonSchemaExamples: ['My autofilled design'],
    }),
  ),
  data: Schema.Record(Schema.String, DatasetValueSchema).annotate({
    description: 'Data object containing the data fields and values to autofill.',
    jsonSchemaExamples: [
      {
        cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
        cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
        cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
        cute_pet_sales_chart: {
          type: 'chart',
          chart_data: {
            column_configs: [
              { name: 'Geographic Region', type: 'string' },
              { name: 'Sales (millions AUD)', type: 'number' },
              { name: 'Target (millions AUD)', type: 'number' },
              { name: 'Target met?', type: 'boolean' },
              { name: 'Date met', type: 'date' },
            ],
            rows: [
              {
                cells: [
                  { type: 'string', value: 'Asia Pacific' },
                  { type: 'number', value: 10.2 },
                  { type: 'number', value: 10 },
                  { type: 'boolean', value: true },
                  { type: 'date', value: 1721944387 },
                ],
              },
              {
                cells: [
                  { type: 'string', value: 'EMEA' },
                  { type: 'number', value: 13.8 },
                  { type: 'number', value: 14 },
                  { type: 'boolean', value: false },
                  { type: 'date' },
                ],
              },
            ],
          },
        },
        cute_pet_sales_sheet: {
          type: 'sheet',
          sheet_data: {
            column_configs: [
              { name: 'Geographic Region', type: 'string' },
              { name: 'Sales (millions AUD)', type: 'number' },
              { name: 'Target (millions AUD)', type: 'number' },
              { name: 'Target met?', type: 'boolean' },
              { name: 'Date met', type: 'date' },
            ],
            rows: [
              {
                cells: [
                  { type: 'string', value: 'Asia Pacific' },
                  { type: 'number', value: 10.2 },
                  { type: 'number', value: 10 },
                  { type: 'boolean', value: true },
                  { type: 'date', value: 1721944387 },
                ],
              },
              {
                cells: [
                  { type: 'string', value: 'EMEA' },
                  { type: 'number', value: 13.8 },
                  { type: 'number', value: 14 },
                  { type: 'boolean', value: false },
                  { type: 'date' },
                ],
              },
            ],
          },
        },
      },
    ],
  }),
}).annotate({ description: 'Create a new autofilled design from a brand template.' })

export type CreateFromBrandTemplateAutofillJobRequestSchema = Schema.Schema.Type<
  typeof CreateFromBrandTemplateAutofillJobRequestSchema
>

export const CreateFromDesignAutofillJobRequestSchema = Schema.Struct({
  type: Schema.Literal('create_from_design'),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'ID of the design to use as the autofill source.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Title to use for the autofilled design.\n\nIf no design title is provided, the autofilled design will have the same title as the source design.',
      jsonSchemaExamples: ['My autofilled design'],
    }),
  ),
  data: Schema.Record(Schema.String, DatasetValueSchema).annotate({
    description: 'Data object containing the data fields and values to autofill.',
    jsonSchemaExamples: [
      {
        cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
        cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
        cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
        cute_pet_sales_chart: {
          type: 'chart',
          chart_data: {
            column_configs: [
              { name: 'Geographic Region', type: 'string' },
              { name: 'Sales (millions AUD)', type: 'number' },
              { name: 'Target (millions AUD)', type: 'number' },
              { name: 'Target met?', type: 'boolean' },
              { name: 'Date met', type: 'date' },
            ],
            rows: [
              {
                cells: [
                  { type: 'string', value: 'Asia Pacific' },
                  { type: 'number', value: 10.2 },
                  { type: 'number', value: 10 },
                  { type: 'boolean', value: true },
                  { type: 'date', value: 1721944387 },
                ],
              },
              {
                cells: [
                  { type: 'string', value: 'EMEA' },
                  { type: 'number', value: 13.8 },
                  { type: 'number', value: 14 },
                  { type: 'boolean', value: false },
                  { type: 'date' },
                ],
              },
            ],
          },
        },
        cute_pet_sales_sheet: {
          type: 'sheet',
          sheet_data: {
            column_configs: [
              { name: 'Geographic Region', type: 'string' },
              { name: 'Sales (millions AUD)', type: 'number' },
              { name: 'Target (millions AUD)', type: 'number' },
              { name: 'Target met?', type: 'boolean' },
              { name: 'Date met', type: 'date' },
            ],
            rows: [
              {
                cells: [
                  { type: 'string', value: 'Asia Pacific' },
                  { type: 'number', value: 10.2 },
                  { type: 'number', value: 10 },
                  { type: 'boolean', value: true },
                  { type: 'date', value: 1721944387 },
                ],
              },
              {
                cells: [
                  { type: 'string', value: 'EMEA' },
                  { type: 'number', value: 13.8 },
                  { type: 'number', value: 14 },
                  { type: 'boolean', value: false },
                  { type: 'date' },
                ],
              },
            ],
          },
        },
      },
    ],
  }),
}).annotate({
  description:
    'Create a new autofilled design from an existing design that contains autofill data fields.',
})

export type CreateFromDesignAutofillJobRequestSchema = Schema.Schema.Type<
  typeof CreateFromDesignAutofillJobRequestSchema
>

export const UpdateDesignAutofillJobRequestSchema = Schema.Struct({
  type: Schema.Literal('update_design'),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'ID of the design to autofill in place.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  data: Schema.Record(Schema.String, DatasetValueSchema).annotate({
    description: 'Data object containing the data fields and values to autofill.',
    jsonSchemaExamples: [
      {
        cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
        cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
        cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
        cute_pet_sales_chart: {
          type: 'chart',
          chart_data: {
            column_configs: [
              { name: 'Geographic Region', type: 'string' },
              { name: 'Sales (millions AUD)', type: 'number' },
              { name: 'Target (millions AUD)', type: 'number' },
              { name: 'Target met?', type: 'boolean' },
              { name: 'Date met', type: 'date' },
            ],
            rows: [
              {
                cells: [
                  { type: 'string', value: 'Asia Pacific' },
                  { type: 'number', value: 10.2 },
                  { type: 'number', value: 10 },
                  { type: 'boolean', value: true },
                  { type: 'date', value: 1721944387 },
                ],
              },
              {
                cells: [
                  { type: 'string', value: 'EMEA' },
                  { type: 'number', value: 13.8 },
                  { type: 'number', value: 14 },
                  { type: 'boolean', value: false },
                  { type: 'date' },
                ],
              },
            ],
          },
        },
        cute_pet_sales_sheet: {
          type: 'sheet',
          sheet_data: {
            column_configs: [
              { name: 'Geographic Region', type: 'string' },
              { name: 'Sales (millions AUD)', type: 'number' },
              { name: 'Target (millions AUD)', type: 'number' },
              { name: 'Target met?', type: 'boolean' },
              { name: 'Date met', type: 'date' },
            ],
            rows: [
              {
                cells: [
                  { type: 'string', value: 'Asia Pacific' },
                  { type: 'number', value: 10.2 },
                  { type: 'number', value: 10 },
                  { type: 'boolean', value: true },
                  { type: 'date', value: 1721944387 },
                ],
              },
              {
                cells: [
                  { type: 'string', value: 'EMEA' },
                  { type: 'number', value: 13.8 },
                  { type: 'number', value: 14 },
                  { type: 'boolean', value: false },
                  { type: 'date' },
                ],
              },
            ],
          },
        },
      },
    ],
  }),
}).annotate({ description: 'Autofill an existing design in place with the provided data.' })

export type UpdateDesignAutofillJobRequestSchema = Schema.Schema.Type<
  typeof UpdateDesignAutofillJobRequestSchema
>

export const CreateDesignAutofillJobRequestSchema = Schema.Union([
  (() => {
    const M0 = CreateFromBrandTemplateAutofillJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_from_brand_template') })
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
  })(),
  (() => {
    const M0 = CreateFromDesignAutofillJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_from_design') })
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
  })(),
  (() => {
    const M0 = UpdateDesignAutofillJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('update_design') })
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
  })(),
]).annotate({
  description:
    "Body parameters for creating a new autofill job. Use the `type` discriminator to choose\nthe autofill mode:\n\n- Use `create_from_brand_template` to create a new design from a brand template.\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type is assumed to be `create_from_brand_template`.",
})

export type CreateDesignAutofillJobRequestSchema = Schema.Schema.Type<
  typeof CreateDesignAutofillJobRequestSchema
>

export const DesignAutofillStatusSchema = Schema.Literals([
  'in_progress',
  'success',
  'failed',
]).annotate({ description: 'Status of the design autofill job.', jsonSchemaExamples: ['success'] })

export type DesignAutofillStatusSchema = Schema.Schema.Type<typeof DesignAutofillStatusSchema>

export const DesignLinksSchema = Schema.Struct({
  edit_url: Schema.String.annotate({
    description:
      'A temporary editing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.',
    jsonSchemaExamples: [
      'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/edit',
    ],
  }),
  view_url: Schema.String.annotate({
    description:
      'A temporary viewing URL for the design. This URL is only accessible to the user that made the API request, and is designed to support [return navigation](https://www.canva.dev/docs/apps/rest-apis/return-navigation-guide/) workflows.\n\nNOTE: This is not a permanent URL, it is only valid for 30 days.\n',
    jsonSchemaExamples: [
      'https://www.canva.com/api/design/eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwiZXhwaXJ5IjoxNzQyMDk5NDAzMDc5fQ..GKLx2hrJa3wSSDKQ.hk3HA59qJyxehR-ejzt2DThBW0cbRdMBz7Fb5uCpwD-4o485pCf4kcXt_ypUYX0qMHVeZ131YvfwGPIhbk-C245D8c12IIJSDbZUZTS7WiCOJZQ.sNz3mPSQxsETBvl_-upMYA/view',
    ],
  }),
}).annotate({ description: 'A temporary set of URLs for viewing or editing the design.' })

export type DesignLinksSchema = Schema.Schema.Type<typeof DesignLinksSchema>

export const DesignSummarySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The design ID.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design title.',
      jsonSchemaExamples: ['My summer holiday'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the design.',
      jsonSchemaExamples: ['https://www.canva.com/design/DAFVztcvd9z/edit'],
    }),
  ),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  urls: DesignLinksSchema,
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({
  description: "Basic details about the design, such as the design's ID, title, and URL.",
})

export type DesignSummarySchema = Schema.Schema.Type<typeof DesignSummarySchema>

export const AutofillTrialInformationSchema = Schema.Struct({
  uses_remaining: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of uses remaining in the free trial.',
    jsonSchemaExamples: [0],
  }),
  upgrade_url: Schema.String.annotate({
    description:
      'The URL for a user to upgrade their Canva account to a plan with autofill access.',
    jsonSchemaExamples: ['https://www.canva.com/pro/'],
  }),
}).annotate({
  description:
    "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for users on a Canva plan that doesn't include autofill access. These\nusers have a limited number of autofill uses. Once the trial is exhausted, users must\nupgrade their Canva plan (such as to Canva Pro, Canva Teams, or Canva Enterprise) to\ncontinue using the Autofill API.",
})

export type AutofillTrialInformationSchema = Schema.Schema.Type<
  typeof AutofillTrialInformationSchema
>

export const CreateDesignAutofillJobResultSchema = Schema.Struct({
  type: Schema.Literal('create_design'),
  design: DesignSummarySchema,
  trial_information: Schema.optionalKey(AutofillTrialInformationSchema),
}).annotate({
  description: "A new autofilled design has been created and saved to the user's root folder.",
})

export type CreateDesignAutofillJobResultSchema = Schema.Schema.Type<
  typeof CreateDesignAutofillJobResultSchema
>

export const UpdateDesignAutofillJobResultSchema = Schema.Struct({
  type: Schema.Literal('update_design'),
  design: DesignSummarySchema,
}).annotate({ description: 'The existing design has been autofilled in place.' })

export type UpdateDesignAutofillJobResultSchema = Schema.Schema.Type<
  typeof UpdateDesignAutofillJobResultSchema
>

export const DesignAutofillJobResultSchema = Schema.Union([
  (() => {
    const M0 = CreateDesignAutofillJobResultSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_design') })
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
  })(),
  (() => {
    const M0 = UpdateDesignAutofillJobResultSchema
    const M1 = Schema.Struct({ type: Schema.Literal('update_design') })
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
  })(),
]).annotate({
  description: 'Result of the design autofill job. Only present if job status is `success`.',
})

export type DesignAutofillJobResultSchema = Schema.Schema.Type<typeof DesignAutofillJobResultSchema>

export const AutofillErrorCodeSchema = Schema.Literals([
  'autofill_error',
  'thumbnail_generation_error',
  'create_design_error',
  'design_approval_error',
  'trial_quota_exceeded',
  'design_update_error',
])

export type AutofillErrorCodeSchema = Schema.Schema.Type<typeof AutofillErrorCodeSchema>

export const AutofillErrorSchema = Schema.Struct({
  code: AutofillErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description: 'If the autofill job fails, this object provides details about the error.',
})

export type AutofillErrorSchema = Schema.Schema.Type<typeof AutofillErrorSchema>

export const DesignAutofillJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'ID of the asynchronous job that is creating the design using the provided data.',
    jsonSchemaExamples: ['450a76e7-f96f-43ae-9c37-0e1ce492ac72'],
  }),
  status: DesignAutofillStatusSchema,
  result: Schema.optionalKey(DesignAutofillJobResultSchema),
  error: Schema.optionalKey(AutofillErrorSchema),
}).annotate({ description: 'Details about the autofill job.' })

export type DesignAutofillJobSchema = Schema.Schema.Type<typeof DesignAutofillJobSchema>

export const CreateDesignAutofillJobResponseSchema = Schema.Struct({ job: DesignAutofillJobSchema })

export type CreateDesignAutofillJobResponseSchema = Schema.Schema.Type<
  typeof CreateDesignAutofillJobResponseSchema
>

export const DatasetSchema = Schema.Record(Schema.String, DatasetValueSchema).annotate({
  description: 'Data object containing the data fields and values to autofill.',
  jsonSchemaExamples: [
    {
      cute_pet_image_of_the_day: { type: 'image', asset_id: 'Msd59349ff' },
      cute_pet_video_of_the_day: { type: 'video', asset_id: 'VAHCkrNUANI' },
      cute_pet_witty_pet_says: { type: 'text', text: 'It was like this when I got here!' },
      cute_pet_sales_chart: {
        type: 'chart',
        chart_data: {
          column_configs: [
            { name: 'Geographic Region', type: 'string' },
            { name: 'Sales (millions AUD)', type: 'number' },
            { name: 'Target (millions AUD)', type: 'number' },
            { name: 'Target met?', type: 'boolean' },
            { name: 'Date met', type: 'date' },
          ],
          rows: [
            {
              cells: [
                { type: 'string', value: 'Asia Pacific' },
                { type: 'number', value: 10.2 },
                { type: 'number', value: 10 },
                { type: 'boolean', value: true },
                { type: 'date', value: 1721944387 },
              ],
            },
            {
              cells: [
                { type: 'string', value: 'EMEA' },
                { type: 'number', value: 13.8 },
                { type: 'number', value: 14 },
                { type: 'boolean', value: false },
                { type: 'date' },
              ],
            },
          ],
        },
      },
      cute_pet_sales_sheet: {
        type: 'sheet',
        sheet_data: {
          column_configs: [
            { name: 'Geographic Region', type: 'string' },
            { name: 'Sales (millions AUD)', type: 'number' },
            { name: 'Target (millions AUD)', type: 'number' },
            { name: 'Target met?', type: 'boolean' },
            { name: 'Date met', type: 'date' },
          ],
          rows: [
            {
              cells: [
                { type: 'string', value: 'Asia Pacific' },
                { type: 'number', value: 10.2 },
                { type: 'number', value: 10 },
                { type: 'boolean', value: true },
                { type: 'date', value: 1721944387 },
              ],
            },
            {
              cells: [
                { type: 'string', value: 'EMEA' },
                { type: 'number', value: 13.8 },
                { type: 'number', value: 14 },
                { type: 'boolean', value: false },
                { type: 'date' },
              ],
            },
          ],
        },
      },
    },
  ],
})

export type DatasetSchema = Schema.Schema.Type<typeof DatasetSchema>

export const GetDesignAutofillJobResponseSchema = Schema.Struct({ job: DesignAutofillJobSchema })

export type GetDesignAutofillJobResponseSchema = Schema.Schema.Type<
  typeof GetDesignAutofillJobResponseSchema
>

export const DatasetFilterSchema = Schema.Literals(['any', 'non_empty']).pipe(
  Schema.withDecodingDefault(Effect.succeed('any')),
)

export type DatasetFilterSchema = Schema.Schema.Type<typeof DatasetFilterSchema>

export const BrandTemplateSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The brand template ID.',
    jsonSchemaExamples: ['DEMzWSwy3BI'],
  }),
  title: Schema.String.annotate({
    description: 'The brand template title, as shown in the Canva UI.',
    jsonSchemaExamples: ['Advertisement Template'],
  }),
  view_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to view the brand template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
  }),
  create_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to create a new design from the template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
  }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1704110400],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1719835200],
    }),
}).annotate({ description: 'An object representing a brand template with associated metadata.' })

export type BrandTemplateSchema = Schema.Schema.Type<typeof BrandTemplateSchema>

export const ListBrandTemplatesResponseSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, the user has access to more\nbrand templates you can list. You can use this token as a query parameter and retrieve\nmore templates from the list, for example\n`/v1/brand-templates?continuation={continuation}`.\nTo retrieve all the brand templates available to the user, you might need to make\nmultiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  items: Schema.Array(BrandTemplateSchema).annotate({
    description: 'The list of brand templates.',
  }),
})

export type ListBrandTemplatesResponseSchema = Schema.Schema.Type<
  typeof ListBrandTemplatesResponseSchema
>

export const GetBrandTemplateResponseSchema = Schema.Struct({
  brand_template: BrandTemplateSchema,
}).annotate({ description: 'Successful response from a `getBrandTemplate` request.' })

export type GetBrandTemplateResponseSchema = Schema.Schema.Type<
  typeof GetBrandTemplateResponseSchema
>

export const BrandTemplateSummarySchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The brand template ID.',
    jsonSchemaExamples: ['DEMzWSwy3BI'],
  }),
  title: Schema.String.annotate({
    description: 'The brand template title, as shown in the Canva UI.',
    jsonSchemaExamples: ['Advertisement Template'],
  }),
  view_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to view the brand template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/view'],
  }),
  create_url: Schema.String.annotate({
    description: 'A URL Canva users can visit to create a new design from the template.',
    jsonSchemaExamples: ['https://www.canva.com/design/DAE35hE8FA4/remix'],
  }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1704110400],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the brand template was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1719835200],
    }),
}).annotate({ description: 'An object representing a brand template with associated metadata.' })

export type BrandTemplateSummarySchema = Schema.Schema.Type<typeof BrandTemplateSummarySchema>

export const ImageDataFieldSchema = Schema.Struct({ type: Schema.Literal('image') }).annotate({
  description:
    'An image data field. You can autofill it with an image by providing its `asset_id`.\n\nYou can also autofill it with a video asset.',
})

export type ImageDataFieldSchema = Schema.Schema.Type<typeof ImageDataFieldSchema>

export const TextDataFieldSchema = Schema.Struct({ type: Schema.Literal('text') }).annotate({
  description: 'A text data field. You can autofill it with a text value.',
})

export type TextDataFieldSchema = Schema.Schema.Type<typeof TextDataFieldSchema>

export const ChartDataFieldSchema = Schema.Struct({ type: Schema.Literal('chart') }).annotate({
  description: 'A chart data field. You can autofill it with tabular data.',
})

export type ChartDataFieldSchema = Schema.Schema.Type<typeof ChartDataFieldSchema>

export const SheetDataFieldSchema = Schema.Struct({ type: Schema.Literal('sheet') }).annotate({
  description: 'A sheet data field. You can autofill it with tabular sheet data.',
})

export type SheetDataFieldSchema = Schema.Schema.Type<typeof SheetDataFieldSchema>

export const DataFieldSchema = Schema.Union([
  (() => {
    const M0 = ImageDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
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
  })(),
  (() => {
    const M0 = TextDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
  })(),
  (() => {
    const M0 = ChartDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('chart') })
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
  })(),
  (() => {
    const M0 = SheetDataFieldSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sheet') })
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
  })(),
]).annotate({ description: 'A named data field that can be autofilled.' })

export type DataFieldSchema = Schema.Schema.Type<typeof DataFieldSchema>

export const GetBrandTemplateDatasetResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.Record(Schema.String, DataFieldSchema).annotate({
      description:
        'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
      jsonSchemaExamples: [
        {
          cute_pet_image_of_the_day: { type: 'image' },
          cute_pet_witty_pet_says: { type: 'text' },
          cute_pet_sales_chart: { type: 'chart' },
        },
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getBrandTemplateDataset` request.' })

export type GetBrandTemplateDatasetResponseSchema = Schema.Schema.Type<
  typeof GetBrandTemplateDatasetResponseSchema
>

export const PublishBrandTemplateRequestSchema = Schema.Struct({
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description:
      'The ID of the design to publish as a brand template. If this design is a draft of an existing brand template, that template will be updated. Otherwise, a new brand template is created.',
    jsonSchemaExamples: ['DABCdesign123'],
  }),
}).annotate({ description: 'Request body for publishing a design as a brand template' })

export type PublishBrandTemplateRequestSchema = Schema.Schema.Type<
  typeof PublishBrandTemplateRequestSchema
>

export const PublishBrandTemplateResponseSchema = Schema.Struct({
  brand_template: BrandTemplateSchema,
}).annotate({
  description:
    'Response from a successful publishBrandTemplate request. Contains the published brand template with all its metadata. Note that the `thumbnail` field might be `null` initially as thumbnails are generated asynchronously.',
})

export type PublishBrandTemplateResponseSchema = Schema.Schema.Type<
  typeof PublishBrandTemplateResponseSchema
>

export const CapabilitySchema = Schema.Literals([
  'analytics',
  'autofill',
  'background_removal',
  'brand_template',
  'design_generation',
  'export_png_transparency',
  'image_generation',
  'image_to_design_imports',
  'resize',
  'team_restricted_app',
]).annotate({
  description:
    'Some APIs are annotated with required capabilities. These endpoints require the user to\npossess the required capabilities in order to be called successfully.',
})

export type CapabilitySchema = Schema.Schema.Type<typeof CapabilitySchema>

export const DesignCommentObjectInputSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design_id: Schema.String.annotate({
    description: 'The ID of the design you want to attach this comment to.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
}).annotate({ description: 'If the comment is attached to a Canva Design.' })

export type DesignCommentObjectInputSchema = Schema.Schema.Type<
  typeof DesignCommentObjectInputSchema
>

export const CommentObjectInputSchema = Schema.Union([
  (() => {
    const M0 = DesignCommentObjectInputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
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
  })(),
]).annotate({
  description:
    'An object containing identifying information for the design or other object you want to\nattach the comment to.',
  jsonSchemaExamples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
})

export type CommentObjectInputSchema = Schema.Schema.Type<typeof CommentObjectInputSchema>

export const CreateCommentRequestSchema = Schema.Struct({
  attached_to: CommentObjectInputSchema,
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The comment message. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o'],
    }),
  ),
})

export type CreateCommentRequestSchema = Schema.Schema.Type<typeof CreateCommentRequestSchema>

export const CreateReplyV2RequestSchema = Schema.Struct({
  message_plaintext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Thanks!'],
  }),
})

export type CreateReplyV2RequestSchema = Schema.Schema.Type<typeof CreateReplyV2RequestSchema>

export const DesignCommentObjectSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design_id: Schema.String.annotate({
    description: 'The ID of the design this comment is attached to.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
}).annotate({
  description: 'If the comment is attached to a Canva Design.',
  jsonSchemaDeprecated: true,
})

export type DesignCommentObjectSchema = Schema.Schema.Type<typeof DesignCommentObjectSchema>

export const CommentObjectSchema = Schema.Union([
  (() => {
    const M0 = DesignCommentObjectSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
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
  })(),
]).annotate({
  description:
    'Identifying information about the object (such as a design) that the comment is attached to.',
  jsonSchemaExamples: [{ design_id: 'DAFVztcvd9z', type: 'design' }],
  jsonSchemaDeprecated: true,
})

export type CommentObjectSchema = Schema.Schema.Type<typeof CommentObjectSchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the user.',
    jsonSchemaExamples: ['uKakKUfI03Fg8k2gZ6OkT'],
  }),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the Canva UI.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
}).annotate({ description: 'Metadata for the user, consisting of the User ID and display name.' })

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const ParentCommentSchema = Schema.Struct({
  type: Schema.Literal('parent'),
  id: Schema.String.annotate({
    description:
      'The ID of the comment.\n\nYou can use this ID to create replies to the comment using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
  attached_to: Schema.optionalKey(CommentObjectSchema),
  message: Schema.String.annotate({
    description:
      'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  author: UserSchema,
  created_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692928800],
      }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692928900],
      }),
  ),
  mentions: Schema.Record(Schema.String, TeamUserSchema).annotate({
    description: 'The Canva users mentioned in the comment.',
    jsonSchemaExamples: [
      {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
    ],
    jsonSchemaDeprecated: true,
  }),
  assignee: Schema.optionalKey(UserSchema),
  resolver: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'Data about the comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
  jsonSchemaDeprecated: true,
})

export type ParentCommentSchema = Schema.Schema.Type<typeof ParentCommentSchema>

export const CreateCommentResponseSchema = Schema.Struct({ comment: ParentCommentSchema })

export type CreateCommentResponseSchema = Schema.Schema.Type<typeof CreateCommentResponseSchema>

export const CommentContentSchema = Schema.Struct({
  plaintext: Schema.String.annotate({
    description:
      'The content in plaintext.\nAny user mention tags are shown in the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  markdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content in markdown.\nAny user mention tags are shown in the format `[user_id:team_id]`',
      jsonSchemaExamples: ['*_Great work_* [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
    }),
  ),
}).annotate({ description: 'The content of a comment thread or reply.' })

export type CommentContentSchema = Schema.Schema.Type<typeof CommentContentSchema>

export const UserMentionSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description:
      "The mention tag for the user mentioned in the comment thread or reply content. This has the format of the user's user ID and team ID separated by a colon (`user_id:team_id`).",
    jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP'],
  }),
  user: TeamUserSchema,
}).annotate({
  description:
    "Information about the user mentioned in a comment thread or reply. Each user mention is keyed using the user's user ID and team ID separated by a colon (`user_id:team_id`).",
})

export type UserMentionSchema = Schema.Schema.Type<typeof UserMentionSchema>

export const CommentThreadTypeSchema = Schema.Struct({
  type: Schema.Literal('comment'),
  content: CommentContentSchema,
  mentions: Schema.Record(Schema.String, UserMentionSchema).annotate({
    description: 'The Canva users mentioned in the comment thread or reply.',
    jsonSchemaExamples: [
      {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
          user: {
            user_id: 'oUnPjZ2k2yuhftbWF7873o',
            team_id: 'oBpVhLW22VrqtwKgaayRbP',
            display_name: 'John Doe',
          },
        },
      },
    ],
  }),
  assignee: Schema.optionalKey(UserSchema),
  resolver: Schema.optionalKey(UserSchema),
}).annotate({ description: 'A comment thread.' })

export type CommentThreadTypeSchema = Schema.Schema.Type<typeof CommentThreadTypeSchema>

export const AddSuggestedEditSchema = Schema.Struct({
  type: Schema.Literal('add'),
  text: Schema.String.annotate({ jsonSchemaExamples: ['fantastic'] }),
}).annotate({ description: 'A suggestion to add some text.' })

export type AddSuggestedEditSchema = Schema.Schema.Type<typeof AddSuggestedEditSchema>

export const DeleteSuggestedEditSchema = Schema.Struct({
  type: Schema.Literal('delete'),
  text: Schema.String.annotate({ jsonSchemaExamples: ['just'] }),
}).annotate({ description: 'A suggestion to delete some text.' })

export type DeleteSuggestedEditSchema = Schema.Schema.Type<typeof DeleteSuggestedEditSchema>

export const SuggestionFormatSchema = Schema.Literals([
  'font_family',
  'font_size',
  'font_weight',
  'font_style',
  'color',
  'background_color',
  'decoration',
  'strikethrough',
  'link',
  'letter_spacing',
  'line_height',
  'direction',
  'text_align',
  'list_marker',
  'list_level',
  'margin_inline_start',
  'text_indent',
  'font_size_modifier',
  'vertical_align',
]).annotate({ description: 'The suggested format change.', jsonSchemaExamples: ['font_style'] })

export type SuggestionFormatSchema = Schema.Schema.Type<typeof SuggestionFormatSchema>

export const FormatSuggestedEditSchema = Schema.Struct({
  type: Schema.Literal('format'),
  format: SuggestionFormatSchema,
}).annotate({ description: 'A suggestion to format some text.' })

export type FormatSuggestedEditSchema = Schema.Schema.Type<typeof FormatSuggestedEditSchema>

export const SuggestedEditSchema = Schema.Union([
  (() => {
    const M0 = AddSuggestedEditSchema
    const M1 = Schema.Struct({ type: Schema.Literal('add') })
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
  })(),
  (() => {
    const M0 = DeleteSuggestedEditSchema
    const M1 = Schema.Struct({ type: Schema.Literal('delete') })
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
  })(),
  (() => {
    const M0 = FormatSuggestedEditSchema
    const M1 = Schema.Struct({ type: Schema.Literal('format') })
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
  })(),
]).annotate({
  description: 'The type of the suggested edit, along with additional type-specific properties.',
})

export type SuggestedEditSchema = Schema.Schema.Type<typeof SuggestedEditSchema>

export const SuggestionStatusSchema = Schema.Literals(['open', 'accepted', 'rejected']).annotate({
  description: 'The current status of the suggestion.',
})

export type SuggestionStatusSchema = Schema.Schema.Type<typeof SuggestionStatusSchema>

export const SuggestionThreadTypeSchema = Schema.Struct({
  type: Schema.Literal('suggestion'),
  suggested_edits: Schema.Array(SuggestedEditSchema).check(Schema.isMinLength(1)),
  status: SuggestionStatusSchema,
}).annotate({ description: 'A suggestion thread.' })

export type SuggestionThreadTypeSchema = Schema.Schema.Type<typeof SuggestionThreadTypeSchema>

export const ThreadTypeSchema = Schema.Union([
  (() => {
    const M0 = CommentThreadTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('comment') })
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
  })(),
  (() => {
    const M0 = SuggestionThreadTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('suggestion') })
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
  })(),
]).annotate({
  description: 'The type of the discussion thread, along with additional type-specific properties.',
})

export type ThreadTypeSchema = Schema.Schema.Type<typeof ThreadTypeSchema>

export const ThreadSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The ID of the thread.\n\nYou can use this ID to create replies to the thread using the [Create reply API](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-reply/).',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
  design_id: Schema.String.annotate({
    description: 'The ID of the design that the discussion thread is on.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  thread_type: ThreadTypeSchema,
  author: Schema.optionalKey(UserSchema),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the thread was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the thread was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692928900],
    }),
}).annotate({
  description:
    'A discussion thread on a design.\n\nThe `type` of the thread can be found in the `thread_type` object, along with additional type-specific properties.\nThe `author` of the thread might be missing if that user account no longer exists.',
})

export type ThreadSchema = Schema.Schema.Type<typeof ThreadSchema>

export const CreateThreadResponseSchema = Schema.Struct({ thread: ThreadSchema })

export type CreateThreadResponseSchema = Schema.Schema.Type<typeof CreateThreadResponseSchema>

export const CreateThreadRequestSchema = Schema.Struct({
  message_plaintext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
    jsonSchemaExamples: ['Great work [oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP]!'],
  }),
  assignee_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
      jsonSchemaExamples: ['oUnPjZ2k2yuhftbWF7873o'],
    }),
  ),
})

export type CreateThreadRequestSchema = Schema.Schema.Type<typeof CreateThreadRequestSchema>

export const ReplySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the reply.',
    jsonSchemaExamples: ['KeAZEAjijEb'],
  }),
  design_id: Schema.String.annotate({
    description: 'The ID of the design that the thread for this reply is attached to.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  thread_id: Schema.String.annotate({
    description: 'The ID of the thread this reply is in.',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
  author: Schema.optionalKey(UserSchema),
  content: CommentContentSchema,
  mentions: Schema.Record(Schema.String, UserMentionSchema).annotate({
    description: 'The Canva users mentioned in the comment thread or reply.',
    jsonSchemaExamples: [
      {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
          user: {
            user_id: 'oUnPjZ2k2yuhftbWF7873o',
            team_id: 'oBpVhLW22VrqtwKgaayRbP',
            display_name: 'John Doe',
          },
        },
      },
    ],
  }),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692929800],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
      jsonSchemaExamples: [1692929900],
    }),
}).annotate({
  description:
    'A reply to a thread.\n\nThe `author` of the reply might be missing if that user account no longer exists.',
})

export type ReplySchema = Schema.Schema.Type<typeof ReplySchema>

export const CreateReplyV2ResponseSchema = Schema.Struct({ reply: ReplySchema })

export type CreateReplyV2ResponseSchema = Schema.Schema.Type<typeof CreateReplyV2ResponseSchema>

export const ReplyCommentSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  id: Schema.String.annotate({
    description: 'The ID of the comment.',
    jsonSchemaExamples: ['KeAZEAjijEb'],
  }),
  attached_to: Schema.optionalKey(CommentObjectSchema),
  message: Schema.String.annotate({
    description:
      'The comment message. This is the comment body shown in the Canva UI.\nUser mentions are shown here in the format `[user_id:team_id]`.',
    jsonSchemaExamples: ['Thanks!'],
  }),
  author: UserSchema,
  created_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was created, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692929800],
      }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the comment or reply was last updated, as a Unix timestamp\n(in seconds since the Unix Epoch).',
        jsonSchemaExamples: [1692929900],
      }),
  ),
  mentions: Schema.Record(Schema.String, TeamUserSchema).annotate({
    description: 'The Canva users mentioned in the comment.',
    jsonSchemaExamples: [
      {
        'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
    ],
    jsonSchemaDeprecated: true,
  }),
  thread_id: Schema.String.annotate({
    description:
      'The ID of the comment thread this reply is in. This ID is the same as the `id` of the\nparent comment.',
    jsonSchemaExamples: ['KeAbiEAjZEj'],
  }),
}).annotate({
  description:
    'Data about the reply comment, including the message, author, and\nthe object (such as a design) the comment is attached to.',
  jsonSchemaDeprecated: true,
})

export type ReplyCommentSchema = Schema.Schema.Type<typeof ReplyCommentSchema>

export const CommentSchema = Schema.Union([
  (() => {
    const M0 = ParentCommentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('parent') })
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
  })(),
  (() => {
    const M0 = ReplyCommentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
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
  })(),
]).annotate({
  description:
    'The comment object, which contains metadata about the comment.\nDeprecated in favor of the new `thread` object.',
  jsonSchemaDeprecated: true,
})

export type CommentSchema = Schema.Schema.Type<typeof CommentSchema>

export const GetThreadResponseSchema = Schema.Struct({
  comment: Schema.optionalKey(CommentSchema),
  thread: Schema.optionalKey(ThreadSchema),
}).annotate({
  description:
    'Successful response from a `getThread` request.\n\nThe `comment` property is deprecated.\nFor details of a comment thread, please use the `thread` property.',
})

export type GetThreadResponseSchema = Schema.Schema.Type<typeof GetThreadResponseSchema>

export const GetReplyResponseSchema = Schema.Struct({ reply: ReplySchema }).annotate({
  description: 'Successful response from a `getReply` request.',
})

export type GetReplyResponseSchema = Schema.Schema.Type<typeof GetReplyResponseSchema>

export const CommentEventTypeEnumSchema = Schema.Literals([
  'comment',
  'reply',
  'mention',
  'assign',
  'resolve',
]).annotate({ description: 'The type of comment event.', jsonSchemaDeprecated: true })

export type CommentEventTypeEnumSchema = Schema.Schema.Type<typeof CommentEventTypeEnumSchema>

export const CommentEventDeprecatedSchema = Schema.Struct({
  type: CommentEventTypeEnumSchema,
  data: CommentSchema,
}).annotate({
  description:
    'Basic details about the comment.\n\nThe `comment` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
  jsonSchemaDeprecated: true,
})

export type CommentEventDeprecatedSchema = Schema.Schema.Type<typeof CommentEventDeprecatedSchema>

export const MentionsSchema = Schema.Record(Schema.String, TeamUserSchema).annotate({
  description: 'The Canva users mentioned in the comment.',
  jsonSchemaExamples: [
    {
      'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
        user_id: 'oUnPjZ2k2yuhftbWF7873o',
        team_id: 'oBpVhLW22VrqtwKgaayRbP',
        display_name: 'John Doe',
      },
    },
  ],
  jsonSchemaDeprecated: true,
})

export type MentionsSchema = Schema.Schema.Type<typeof MentionsSchema>

export const NewCommentEventSchema = Schema.Struct({
  type: Schema.Literal('new'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Event type for a new comment thread.' })

export type NewCommentEventSchema = Schema.Schema.Type<typeof NewCommentEventSchema>

export const AssignedCommentEventSchema = Schema.Struct({
  type: Schema.Literal('assigned'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Event type for a comment thread that has been assigned.' })

export type AssignedCommentEventSchema = Schema.Schema.Type<typeof AssignedCommentEventSchema>

export const ResolvedCommentEventSchema = Schema.Struct({
  type: Schema.Literal('resolved'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Event type for a comment thread that has been resolved.' })

export type ResolvedCommentEventSchema = Schema.Schema.Type<typeof ResolvedCommentEventSchema>

export const ReplyCommentEventSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Event type for a reply to a comment thread.' })

export type ReplyCommentEventSchema = Schema.Schema.Type<typeof ReplyCommentEventSchema>

export const ThreadMentionEventContentSchema = Schema.Struct({
  type: Schema.Literal('thread'),
  comment_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment thread.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  comment: ThreadSchema,
}).annotate({ description: 'Content for a mention in a comment thread.' })

export type ThreadMentionEventContentSchema = Schema.Schema.Type<
  typeof ThreadMentionEventContentSchema
>

export const ReplyMentionEventContentSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the comment reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Content for a mention in a comment reply.' })

export type ReplyMentionEventContentSchema = Schema.Schema.Type<
  typeof ReplyMentionEventContentSchema
>

export const MentionEventContentSchema = Schema.Union([
  (() => {
    const M0 = ThreadMentionEventContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('thread') })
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
  })(),
  (() => {
    const M0 = ReplyMentionEventContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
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
  })(),
]).annotate({
  description: 'The type of mention event content, along with additional type-specific properties.',
})

export type MentionEventContentSchema = Schema.Schema.Type<typeof MentionEventContentSchema>

export const MentionCommentEventSchema = Schema.Struct({
  type: Schema.Literal('mention'),
  content: MentionEventContentSchema,
}).annotate({ description: 'Event type for a mention in a comment thread or reply.' })

export type MentionCommentEventSchema = Schema.Schema.Type<typeof MentionCommentEventSchema>

export const CommentEventSchema = Schema.Union([
  (() => {
    const M0 = NewCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('new') })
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
  })(),
  (() => {
    const M0 = AssignedCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('assigned') })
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
  })(),
  (() => {
    const M0 = ResolvedCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('resolved') })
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
  })(),
  (() => {
    const M0 = ReplyCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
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
  })(),
  (() => {
    const M0 = MentionCommentEventSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mention') })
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
  })(),
]).annotate({
  description: 'The type of comment event, including additional type-specific properties.',
})

export type CommentEventSchema = Schema.Schema.Type<typeof CommentEventSchema>

export const ListRepliesResponseSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, the list contains more items\nyou can list. You can use this token as a query parameter and retrieve more items\nfrom the list, for example `?continuation={continuation}`.\n\nTo retrieve all items, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  items: Schema.Array(ReplySchema),
}).annotate({ description: 'Successful response from a `listReplies` request.' })

export type ListRepliesResponseSchema = Schema.Schema.Type<typeof ListRepliesResponseSchema>

export const NewSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('new'),
  suggestion_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  suggestion: ThreadSchema,
}).annotate({ description: 'Event type for a new suggestion.' })

export type NewSuggestionEventTypeSchema = Schema.Schema.Type<typeof NewSuggestionEventTypeSchema>

export const AcceptedSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('accepted'),
  suggestion_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  suggestion: ThreadSchema,
}).annotate({ description: 'Event type for a suggestion that has been accepted.' })

export type AcceptedSuggestionEventTypeSchema = Schema.Schema.Type<
  typeof AcceptedSuggestionEventTypeSchema
>

export const RejectedSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('rejected'),
  suggestion_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  suggestion: ThreadSchema,
}).annotate({ description: 'Event type for a suggestion that has been rejected.' })

export type RejectedSuggestionEventTypeSchema = Schema.Schema.Type<
  typeof RejectedSuggestionEventTypeSchema
>

export const ReplySuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('reply'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Event type for a reply to a suggestion.' })

export type ReplySuggestionEventTypeSchema = Schema.Schema.Type<
  typeof ReplySuggestionEventTypeSchema
>

export const MentionSuggestionEventTypeSchema = Schema.Struct({
  type: Schema.Literal('mention'),
  reply_url: Schema.String.annotate({
    description: 'A URL to the design, focused on the suggestion reply.',
    jsonSchemaExamples: [
      'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
    ],
  }),
  reply: ReplySchema,
}).annotate({ description: 'Event type for a mention in a reply to a suggestion.' })

export type MentionSuggestionEventTypeSchema = Schema.Schema.Type<
  typeof MentionSuggestionEventTypeSchema
>

export const SuggestionEventTypeSchema = Schema.Union([
  (() => {
    const M0 = NewSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('new') })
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
  })(),
  (() => {
    const M0 = AcceptedSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('accepted') })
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
  })(),
  (() => {
    const M0 = RejectedSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('rejected') })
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
  })(),
  (() => {
    const M0 = ReplySuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reply') })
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
  })(),
  (() => {
    const M0 = MentionSuggestionEventTypeSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mention') })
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
  })(),
]).annotate({
  description: 'The type of suggestion event, along with additional type-specific properties.',
})

export type SuggestionEventTypeSchema = Schema.Schema.Type<typeof SuggestionEventTypeSchema>

export const UserMentionsSchema = Schema.Record(Schema.String, UserMentionSchema).annotate({
  description: 'The Canva users mentioned in the comment thread or reply.',
  jsonSchemaExamples: [
    {
      'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP': {
        tag: 'oUnPjZ2k2yuhftbWF7873o:oBpVhLW22VrqtwKgaayRbP',
        user: {
          user_id: 'oUnPjZ2k2yuhftbWF7873o',
          team_id: 'oBpVhLW22VrqtwKgaayRbP',
          display_name: 'John Doe',
        },
      },
    },
  ],
})

export type UserMentionsSchema = Schema.Schema.Type<typeof UserMentionsSchema>

export const EdDsaJwkSchema = Schema.Struct({
  kid: Schema.String.annotate({
    description:
      'The `kid` (key ID) is a unique identifier for a public key. When the keys used\nto sign webhooks are rotated, you can use this ID to select the correct key\nwithin a JWK Set during the key rollover. The `kid` value is case-sensitive.',
  }),
  kty: Schema.String.annotate({
    description:
      'The `kty` (key type) identifies the cryptographic algorithm family used with\nthe key, such as "RSA" or "EC". Only Octet Key Pairs\n(`OKPs`) are supported.\nThe `kty` value is case-sensitive. For more information on the `kty` property\nand OKPs, see [RFC-8037 — "kty" (Key Type)\nParameter](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
  }),
  crv: Schema.String.annotate({
    description:
      'The `crv` (curve) property identifies the curve used for elliptical curve\nencryptions. Only "Ed25519" is supported. For more information on the `crv`\nproperty, see [RFC-8037 — Key Type\n"OKP"](https://www.rfc-editor.org/rfc/rfc8037.html#section-2).',
  }),
  x: Schema.String.annotate({
    description:
      'The `x` property is the public key of an elliptical curve encryption. The key\nis Base64urlUInt-encoded. For more information on the `x` property, see\n[RFC-8037 — "x" (X Coordinate)\nParameter](https://www.rfc-editor.org/rfc/rfc8037#section-2).',
  }),
}).annotate({
  description:
    'A JSON Web Key Set (JWKS) using the Edwards-curve Digital Signature Algorithm (EdDSA), as\ndescribed in [RFC-8037](https://www.rfc-editor.org/rfc/rfc8037.html#appendix-A).',
})

export type EdDsaJwkSchema = Schema.Schema.Type<typeof EdDsaJwkSchema>

export const GetSigningPublicKeysResponseSchema = Schema.Struct({
  keys: Schema.Array(EdDsaJwkSchema).annotate({
    description:
      'A Json Web Key Set (JWKS) with public keys used for signing webhooks. You can use this JWKS\nto verify that a webhook was sent from Canva.',
    jsonSchemaExamples: [
      [
        {
          kid: 'a418dc7d-ecc5-5c4b-85ce-e1104a8addbe',
          kty: 'OKP',
          crv: 'Ed25519',
          x: 'aIQtqd0nDfB-ug0DrzZbwTum-1ITdXvKxGFak_1VB2j',
        },
        {
          kid: 'c8de5bec1-1b88-4ddaae04acc-ce415-5d7',
          kty: 'OKP',
          crv: 'Ed25519',
          x: 'm2d1FT-gfBXxIzKwdQVTra0D-aBq_ubZ1jI0GuvkDtn',
        },
      ],
    ],
  }),
})

export type GetSigningPublicKeysResponseSchema = Schema.Schema.Type<
  typeof GetSigningPublicKeysResponseSchema
>

export const SortByTypeSchema = Schema.Literals([
  'relevance',
  'modified_descending',
  'modified_ascending',
  'title_descending',
  'title_ascending',
]).pipe(Schema.withDecodingDefault(Effect.succeed('relevance')))

export type SortByTypeSchema = Schema.Schema.Type<typeof SortByTypeSchema>

export const OwnershipTypeSchema = Schema.Literals(['any', 'owned', 'shared']).pipe(
  Schema.withDecodingDefault(Effect.succeed('any')),
)

export type OwnershipTypeSchema = Schema.Schema.Type<typeof OwnershipTypeSchema>

export const DesignTypeOutputNameSchema = Schema.Literals([
  'doc',
  'email',
  'presentation',
  'sheet',
  'whiteboard',
  'custom',
  'unknown',
]).annotate({
  description:
    "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
  jsonSchemaExamples: ['presentation'],
})

export type DesignTypeOutputNameSchema = Schema.Schema.Type<typeof DesignTypeOutputNameSchema>

export const DesignSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The design ID.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The design title.',
      jsonSchemaExamples: ['My summer holiday'],
    }),
  ),
  owner: TeamUserSummarySchema,
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  urls: DesignLinksSchema,
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was created in Canva, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the design was last updated in Canva, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  page_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "The total number of pages in the design. Some design types don't have pages (for example, Canva docs).",
      jsonSchemaExamples: [5],
    }),
  ),
  design_types: Schema.Array(DesignTypeOutputNameSchema).annotate({
    description:
      "The type of content a design or page contains. The list of design types may grow over time. The `unknown` value represents design types that haven't been added to the list.",
    jsonSchemaExamples: [['presentation']],
  }),
}).annotate({ description: 'The design object, which contains metadata about the design.' })

export type DesignSchema = Schema.Schema.Type<typeof DesignSchema>

export const GetListDesignResponseSchema = Schema.Struct({
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A continuation token.\nIf the success response contains a continuation token, the list contains more designs\nyou can list. You can use this token as a query parameter and retrieve more\ndesigns from the list, for example\n`/v1/designs?continuation={continuation}`.\n\nTo retrieve all of a user's designs, you might need to make multiple requests.",
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
  items: Schema.Array(DesignSchema).annotate({ description: 'The list of designs.' }),
})

export type GetListDesignResponseSchema = Schema.Schema.Type<typeof GetListDesignResponseSchema>

export const PresetDesignTypeNameSchema = Schema.Literals([
  'doc',
  'email',
  'presentation',
  'whiteboard',
]).annotate({ description: 'The name of the design type.' })

export type PresetDesignTypeNameSchema = Schema.Schema.Type<typeof PresetDesignTypeNameSchema>

export const PresetDesignTypeInputSchema = Schema.Struct({
  type: Schema.Literal('preset'),
  name: PresetDesignTypeNameSchema,
}).annotate({ description: 'Provide the common design type.' })

export type PresetDesignTypeInputSchema = Schema.Schema.Type<typeof PresetDesignTypeInputSchema>

export const CustomDesignTypeInputSchema = Schema.Struct({
  type: Schema.Literal('custom'),
  width: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(40),
    Schema.isLessThanOrEqualTo(8000),
  ).annotate({ description: 'The width of the design, in pixels.', jsonSchemaExamples: [320] }),
  height: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(40),
    Schema.isLessThanOrEqualTo(8000),
  ).annotate({ description: 'The height of the design, in pixels.', jsonSchemaExamples: [200] }),
}).annotate({
  description:
    'Provide the width and height to define a custom design type.\n\nEach dimension must be between 40 and 8000 pixels, and the\ntotal area (width × height) must not exceed 25,000,000 pixels\nsquared. For example, a design with a width of 8000 pixels can\nhave a maximum height of 3125 pixels.',
})

export type CustomDesignTypeInputSchema = Schema.Schema.Type<typeof CustomDesignTypeInputSchema>

export const DesignTypeInputSchema = Schema.Union([
  (() => {
    const M0 = PresetDesignTypeInputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('preset') })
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
  })(),
  (() => {
    const M0 = CustomDesignTypeInputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('custom') })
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
  })(),
]).annotate({ description: 'The desired design type.' })

export type DesignTypeInputSchema = Schema.Schema.Type<typeof DesignTypeInputSchema>

export const DesignTypeCreateDesignRequestSchema = Schema.Struct({
  type: Schema.Literal('type_and_asset').annotate({
    description:
      "For backward compatibility, if `type` isn't specified in the request, the request type will be assumed to be `type_and_asset`.",
  }),
  design_type: Schema.optionalKey(DesignTypeInputSchema),
  asset_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of an asset to insert into the created design. Currently, this only supports image assets.',
      jsonSchemaExamples: ['Msd59349ff'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the design.',
      jsonSchemaExamples: ['My Holiday Presentation'],
    }),
  ),
}).annotate({
  description:
    'Create a design by specifying the design type and/or an asset.\nAt least one of `design_type` or `asset_id` must be defined.',
})

export type DesignTypeCreateDesignRequestSchema = Schema.Schema.Type<
  typeof DesignTypeCreateDesignRequestSchema
>

export const DesignCreateDesignRequestSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the design to copy.',
    jsonSchemaExamples: ['DAFVztcvetc'],
  }),
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The pages to copy from the source design. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
  ),
}).annotate({
  description:
    "<Warning>\n\nCreating a copy of an existing design is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy of an existing design.",
})

export type DesignCreateDesignRequestSchema = Schema.Schema.Type<
  typeof DesignCreateDesignRequestSchema
>

export const BrandTemplateCreateDesignRequestSchema = Schema.Struct({
  type: Schema.Literal('brand_template'),
  brand_template_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the brand template used to create a design copy.',
    jsonSchemaExamples: ['EDMzWSwy3BI'],
  }),
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The pages to copy from the brand template. If not specified, all pages are copied.\nPages are indexed using one-based numbering.',
      }),
  ),
}).annotate({
  description:
    "<Warning>\n\nCreating a copy from a brand template is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview features won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview features will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nBody parameters for creating a copy from a brand template.",
})

export type BrandTemplateCreateDesignRequestSchema = Schema.Schema.Type<
  typeof BrandTemplateCreateDesignRequestSchema
>

export const CreateDesignRequestSchema = Schema.Union([
  (() => {
    const M0 = DesignTypeCreateDesignRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('type_and_asset') })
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
  })(),
  (() => {
    const M0 = DesignCreateDesignRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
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
  })(),
  (() => {
    const M0 = BrandTemplateCreateDesignRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('brand_template') })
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
  })(),
]).annotate({
  description:
    "Body parameters for creating a new design. Use the `type` discriminator to choose the creation mode:\n\n- Use `type_and_asset` to create a design by specifying the design type and/or an asset.\n- Use `design` to create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Use `brand_template` to create a design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nNOTE: For backward compatibility, if `type` isn't specified in the request,\nthe request type will be assumed to be `type_and_asset`.",
})

export type CreateDesignRequestSchema = Schema.Schema.Type<typeof CreateDesignRequestSchema>

export const CreateDesignResponseSchema = Schema.Struct({ design: DesignSchema }).annotate({
  description: 'Details about the new design.',
})

export type CreateDesignResponseSchema = Schema.Schema.Type<typeof CreateDesignResponseSchema>

export const PrintPartnerDesignDimensionsUnitsSchema = Schema.Literals(['in', 'cm', 'mm']).annotate(
  { description: 'The units of the dimensions.' },
)

export type PrintPartnerDesignDimensionsUnitsSchema = Schema.Schema.Type<
  typeof PrintPartnerDesignDimensionsUnitsSchema
>

export const PrintPartnerDesignDimensionsSchema = Schema.Struct({
  width: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The width of the design.',
    jsonSchemaExamples: [595],
  }),
  height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The height of the design.',
    jsonSchemaExamples: [1295],
  }),
  units: PrintPartnerDesignDimensionsUnitsSchema,
}).annotate({
  description:
    'Dimensions of the design. Used to match a product type, or to create a custom-size design if\nno product matches.\n\nWhen no matching product is found, the dimensions of each side, converted to pixels, must be\nbetween 40 and 8000, and the total area (width × height) must not exceed 25,000,000 pixels\nsquared.',
})

export type PrintPartnerDesignDimensionsSchema = Schema.Schema.Type<
  typeof PrintPartnerDesignDimensionsSchema
>

export const PrintPartnerDimensionsDesignSourceSchema = Schema.Struct({
  type: Schema.Literal('dimensions'),
  dimensions: PrintPartnerDesignDimensionsSchema,
  product_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The product type is used alongside your dimensions to find a matching product in Canva Print's product catalogue, and templates for that product are recommended. If no match is found, only dimensions are used, so templates may include unrelated product types.",
      jsonSchemaExamples: ['tshirt'],
    }),
  ),
}).annotate({
  description:
    'Creates a design that matches your dimensions. Add a product type for more precise template matches.',
})

export type PrintPartnerDimensionsDesignSourceSchema = Schema.Schema.Type<
  typeof PrintPartnerDimensionsDesignSourceSchema
>

export const PrintPartnerProductIdDesignSourceSchema = Schema.Struct({
  type: Schema.Literal('partner_product_id'),
  partner_product_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the partner-defined product.',
    jsonSchemaExamples: ['CVAFDC1091'],
  }),
}).annotate({ description: 'Creates a design using an external partner product ID.' })

export type PrintPartnerProductIdDesignSourceSchema = Schema.Schema.Type<
  typeof PrintPartnerProductIdDesignSourceSchema
>

export const PrintPartnerDesignSourceSchema = Schema.Union([
  (() => {
    const M0 = PrintPartnerDimensionsDesignSourceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('dimensions') })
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
  })(),
  (() => {
    const M0 = PrintPartnerProductIdDesignSourceSchema
    const M1 = Schema.Struct({ type: Schema.Literal('partner_product_id') })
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
  })(),
]).annotate({ description: 'The desired source for the design creation.' })

export type PrintPartnerDesignSourceSchema = Schema.Schema.Type<
  typeof PrintPartnerDesignSourceSchema
>

export const CreatePrintPartnerDesignRequestSchema = Schema.Struct({
  design_source: PrintPartnerDesignSourceSchema,
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The name of the design.',
      jsonSchemaExamples: ['My Holiday Presentation'],
    }),
  ),
  bleed: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(150000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3000)))
    .annotate({
      description:
        'Bleed in microns to apply around the design in the editor. Bleed is the area\noutside the trim line used to avoid white edges after cutting. Use 0 for no bleed. If bleed is not\nspecified, a default of 3000 microns is used.',
    }),
  min_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({
      description:
        'Minimum number of pages the design must have in the editor. The user cannot\nreduce the page count below this value. If both min_pages and max_pages are\nprovided, min_pages must be less than or equal to max_pages.',
    }),
  ),
  max_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({
      description:
        'Maximum number of pages the design can have in the editor. The user cannot\nadd pages beyond this value. If both min_pages and max_pages are provided,\nmin_pages must be less than or equal to max_pages.',
    }),
  ),
}).annotate({ description: 'Body parameters for creating a new design for a Print Partner.' })

export type CreatePrintPartnerDesignRequestSchema = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignRequestSchema
>

export const CreatePrintPartnerDesignResponseSchema = Schema.Struct({
  design: DesignSchema,
}).annotate({ description: 'Details about the new design.' })

export type CreatePrintPartnerDesignResponseSchema = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignResponseSchema
>

export const GetDesignResponseSchema = Schema.Struct({ design: DesignSchema }).annotate({
  description: 'Successful response from a `getDesign` request.',
})

export type GetDesignResponseSchema = Schema.Schema.Type<typeof GetDesignResponseSchema>

export const GetPrintPartnerDesignResponseSchema = Schema.Struct({ design: DesignSchema }).annotate(
  { description: 'Successful response from a `getPrintPartnerDesign` request.' },
)

export type GetPrintPartnerDesignResponseSchema = Schema.Schema.Type<
  typeof GetPrintPartnerDesignResponseSchema
>

export const PageDimensionsSchema = Schema.Struct({
  width: Schema.Number.annotate({
    description: 'The width of the design page in pixels.',
    jsonSchemaExamples: [595],
  }),
  height: Schema.Number.annotate({
    description: 'The height of the design page in pixels.',
    jsonSchemaExamples: [1295],
  }),
}).annotate({
  description:
    'The dimensions of a design page, if it is bounded. Design pages for non-bounded designs like Whiteboards and Docs will not include this property.',
})

export type PageDimensionsSchema = Schema.Schema.Type<typeof PageDimensionsSchema>

export const DesignPageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the page. This ID is unique within the design and can be used to\ncorrelate a page with per-page data from other APIs.\n\nSome designs might not have page IDs, in which case this property is omitted.',
      jsonSchemaExamples: ['PB2NFQ9W78kLDFCK'],
    }),
  ),
  index: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(500),
  ).annotate({
    description:
      'WARNING: This property is deprecated. Use `page_number` instead, which returns an identical value.\n\nThe index of the page in the design. The first page in a design has the index value `1`.',
    jsonSchemaDeprecated: true,
  }),
  page_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(500),
  ).annotate({
    description:
      'The 1-based page number within the design. The first page in a design has the value `1`.',
    jsonSchemaExamples: [1],
  }),
  dimensions: Schema.optionalKey(PageDimensionsSchema),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
  design_type: DesignTypeOutputNameSchema,
}).annotate({
  description: 'Basic details about a page in a design, such as the page number and thumbnail.',
})

export type DesignPageSchema = Schema.Schema.Type<typeof DesignPageSchema>

export const GetDesignPagesResponseSchema = Schema.Struct({
  items: Schema.Array(DesignPageSchema).annotate({ description: 'The list of pages.' }),
}).annotate({ description: 'Successful response from a `getDesignPages` request.' })

export type GetDesignPagesResponseSchema = Schema.Schema.Type<typeof GetDesignPagesResponseSchema>

export const PdfExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a PDF.' })

export type PdfExportFormatOptionSchema = Schema.Schema.Type<typeof PdfExportFormatOptionSchema>

export const JpgExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a JPEG.' })

export type JpgExportFormatOptionSchema = Schema.Schema.Type<typeof JpgExportFormatOptionSchema>

export const PngExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a PNG.' })

export type PngExportFormatOptionSchema = Schema.Schema.Type<typeof PngExportFormatOptionSchema>

export const SvgExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an SVG.' })

export type SvgExportFormatOptionSchema = Schema.Schema.Type<typeof SvgExportFormatOptionSchema>

export const PptxExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a PPTX.' })

export type PptxExportFormatOptionSchema = Schema.Schema.Type<typeof PptxExportFormatOptionSchema>

export const GifExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a GIF.' })

export type GifExportFormatOptionSchema = Schema.Schema.Type<typeof GifExportFormatOptionSchema>

export const Mp4ExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an MP4.' })

export type Mp4ExportFormatOptionSchema = Schema.Schema.Type<typeof Mp4ExportFormatOptionSchema>

export const HtmlBundleExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an HTML bundle.' })

export type HtmlBundleExportFormatOptionSchema = Schema.Schema.Type<
  typeof HtmlBundleExportFormatOptionSchema
>

export const HtmlStandaloneExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as an standalone HTML file.' })

export type HtmlStandaloneExportFormatOptionSchema = Schema.Schema.Type<
  typeof HtmlStandaloneExportFormatOptionSchema
>

export const CsvExportFormatOptionSchema = Schema.Struct({
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'The page numbers in the design that support this export format, in ascending order. The first page in a design is page `1`. If omitted, the format is supported by all pages in the design.',
      jsonSchemaExamples: [[1, 2, 3]],
    }),
  ),
}).annotate({ description: 'Whether the design can be exported as a CSV file.' })

export type CsvExportFormatOptionSchema = Schema.Schema.Type<typeof CsvExportFormatOptionSchema>

export const ExportFormatOptionsSchema = Schema.Struct({
  pdf: Schema.optionalKey(PdfExportFormatOptionSchema),
  jpg: Schema.optionalKey(JpgExportFormatOptionSchema),
  png: Schema.optionalKey(PngExportFormatOptionSchema),
  svg: Schema.optionalKey(SvgExportFormatOptionSchema),
  pptx: Schema.optionalKey(PptxExportFormatOptionSchema),
  gif: Schema.optionalKey(GifExportFormatOptionSchema),
  mp4: Schema.optionalKey(Mp4ExportFormatOptionSchema),
  html_bundle: Schema.optionalKey(HtmlBundleExportFormatOptionSchema),
  html_standalone: Schema.optionalKey(HtmlStandaloneExportFormatOptionSchema),
  csv: Schema.optionalKey(CsvExportFormatOptionSchema),
}).annotate({ description: 'The available file formats for exporting the design.' })

export type ExportFormatOptionsSchema = Schema.Schema.Type<typeof ExportFormatOptionsSchema>

export const GetDesignExportFormatsResponseSchema = Schema.Struct({
  formats: ExportFormatOptionsSchema,
}).annotate({ description: 'Successful response from a `getDesignExportFormats` request.' })

export type GetDesignExportFormatsResponseSchema = Schema.Schema.Type<
  typeof GetDesignExportFormatsResponseSchema
>

export const PageNumberSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(500),
).annotate({
  description:
    'The 1-based page number within the design. The first page in a design has the value `1`.',
  jsonSchemaExamples: [1],
})

export type PageNumberSchema = Schema.Schema.Type<typeof PageNumberSchema>

export const GetDesignDatasetResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.Record(Schema.String, DataFieldSchema).annotate({
      description:
        'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
      jsonSchemaExamples: [
        {
          cute_pet_image_of_the_day: { type: 'image' },
          cute_pet_witty_pet_says: { type: 'text' },
          cute_pet_sales_chart: { type: 'chart' },
        },
      ],
    }),
  ),
}).annotate({ description: 'Successful response from a `getDesignDataset` request.' })

export type GetDesignDatasetResponseSchema = Schema.Schema.Type<
  typeof GetDesignDatasetResponseSchema
>

export const DatasetDefinitionSchema = Schema.Record(Schema.String, DataFieldSchema).annotate({
  description:
    'The dataset definition. It contains the data inputs available for use with the\n[Create design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).',
  jsonSchemaExamples: [
    {
      cute_pet_image_of_the_day: { type: 'image' },
      cute_pet_witty_pet_says: { type: 'text' },
      cute_pet_sales_chart: { type: 'chart' },
    },
  ],
})

export type DatasetDefinitionSchema = Schema.Schema.Type<typeof DatasetDefinitionSchema>

export const DesignGenerationDesignTypeV2Schema = Schema.Literal('preset').annotate({
  description: 'The kind of design type to generate.',
})

export type DesignGenerationDesignTypeV2Schema = Schema.Schema.Type<
  typeof DesignGenerationDesignTypeV2Schema
>

export const DesignGenerationDesignTypeNameV2Schema = Schema.Literals([
  'doc',
  'presentation',
]).annotate({ description: 'The name of the design type to generate.' })

export type DesignGenerationDesignTypeNameV2Schema = Schema.Schema.Type<
  typeof DesignGenerationDesignTypeNameV2Schema
>

export const DesignGenerationDesignTypeInputV2Schema = Schema.Struct({
  type: DesignGenerationDesignTypeV2Schema,
  name: DesignGenerationDesignTypeNameV2Schema,
}).annotate({ description: 'The preset Canva design type to generate.' })

export type DesignGenerationDesignTypeInputV2Schema = Schema.Schema.Type<
  typeof DesignGenerationDesignTypeInputV2Schema
>

export const DesignGenerationOutlineSectionV2Schema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The slide title.', jsonSchemaExamples: ['The problem'] }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'A short description of what the slide should cover.',
      jsonSchemaExamples: ['Rooftop solar installations still take more than six weeks to quote.'],
    }),
  ),
  points: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(50))
      .annotate({ description: 'Optional individual points the slide should make.' }),
  ),
}).annotate({ description: 'One slide in a presentation outline.' })

export type DesignGenerationOutlineSectionV2Schema = Schema.Schema.Type<
  typeof DesignGenerationOutlineSectionV2Schema
>

export const DesignGenerationOutlineV2Schema = Schema.Struct({
  sections: Schema.Array(DesignGenerationOutlineSectionV2Schema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
  ),
}).annotate({ description: 'The ordered slide structure for a generated presentation.' })

export type DesignGenerationOutlineV2Schema = Schema.Schema.Type<
  typeof DesignGenerationOutlineV2Schema
>

export const CreateDesignGenerationJobRequestV2Schema = Schema.Struct({
  brief: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5000, {
      expected: 'a string of at most 5000 characters',
    }),
  ).annotate({
    description:
      'A description of the design to generate, including its subject, purpose,\nrequired wording, tone, and visual direction.',
    jsonSchemaExamples: [
      'A 3-slide pitch deck for a solar-panel startup with an energetic, modern, blue-and-white visual direction.',
    ],
  }),
  design_type: DesignGenerationDesignTypeInputV2Schema.annotate({
    description: 'The preset Canva design type to generate. Supports `doc` and `presentation`.',
  }),
  outline: Schema.optionalKey(
    DesignGenerationOutlineV2Schema.annotate({
      description:
        'The slide structure to follow. This property is supported only when\n`design_type.name` is `presentation`.',
    }),
  ),
}).annotate({
  description: 'The brief, design type, and optional presentation outline for generation.',
})

export type CreateDesignGenerationJobRequestV2Schema = Schema.Schema.Type<
  typeof CreateDesignGenerationJobRequestV2Schema
>

export const DesignGenerationJobStatusV2Schema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    'The public status of the job. `result` is present only for `success`, and\n`error` is present only for `failed`.',
})

export type DesignGenerationJobStatusV2Schema = Schema.Schema.Type<
  typeof DesignGenerationJobStatusV2Schema
>

export const DesignGenerationJobResultV2Schema = Schema.Struct({
  design: DesignSummarySchema,
}).annotate({ description: 'Present only when the job status is `success`.' })

export type DesignGenerationJobResultV2Schema = Schema.Schema.Type<
  typeof DesignGenerationJobResultV2Schema
>

export const DesignGenerationJobErrorCodeV2Schema = Schema.Literals([
  'content_not_allowed',
  'generation_failed',
]).annotate({ description: 'The reason the design generation job failed.' })

export type DesignGenerationJobErrorCodeV2Schema = Schema.Schema.Type<
  typeof DesignGenerationJobErrorCodeV2Schema
>

export const DesignGenerationJobErrorV2Schema = Schema.Struct({
  code: DesignGenerationJobErrorCodeV2Schema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({ description: 'Details about a failed design generation job.' })

export type DesignGenerationJobErrorV2Schema = Schema.Schema.Type<
  typeof DesignGenerationJobErrorV2Schema
>

export const DesignGenerationJobV2Schema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The public design generation job ID.',
    jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
  }),
  status: DesignGenerationJobStatusV2Schema,
  result: Schema.optionalKey(DesignGenerationJobResultV2Schema),
  error: Schema.optionalKey(DesignGenerationJobErrorV2Schema),
}).annotate({ description: 'The status and result of a public design generation job.' })

export type DesignGenerationJobV2Schema = Schema.Schema.Type<typeof DesignGenerationJobV2Schema>

export const CreateDesignGenerationJobResponseV2Schema = Schema.Struct({
  job: DesignGenerationJobV2Schema,
})

export type CreateDesignGenerationJobResponseV2Schema = Schema.Schema.Type<
  typeof CreateDesignGenerationJobResponseV2Schema
>

export const GetDesignGenerationJobResponseV2Schema = Schema.Struct({
  job: DesignGenerationJobV2Schema,
})

export type GetDesignGenerationJobResponseV2Schema = Schema.Schema.Type<
  typeof GetDesignGenerationJobResponseV2Schema
>

export const DesignImportMetadataSchema = Schema.Struct({
  title_base64: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The design\'s title, encoded in Base64.\n\nThe maximum length of a design title in Canva (unencoded) is 50 characters.\n\nBase64 encoding allows titles containing emojis and other special\ncharacters to be sent using HTTP headers.\nFor example, "My Awesome Design 😍" Base64 encoded\nis `TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ==`.',
    jsonSchemaExamples: ['TXkgQXdlc29tZSBEZXNpZ24g8J+YjQ=='],
  }),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      jsonSchemaExamples: ['application/pdf'],
    }),
  ),
}).annotate({
  description:
    'Metadata about the design that you include as a header parameter when importing a design.',
})

export type DesignImportMetadataSchema = Schema.Schema.Type<typeof DesignImportMetadataSchema>

export const DesignImportStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description: 'The status of the design import job.',
  jsonSchemaExamples: ['success'],
})

export type DesignImportStatusSchema = Schema.Schema.Type<typeof DesignImportStatusSchema>

export const DesignImportJobResultSchema = Schema.Struct({
  designs: Schema.Array(DesignSummarySchema).annotate({
    description:
      'A list of designs imported from the external file. It usually contains one item.\nImports with a large number of pages or assets are split into multiple designs.',
  }),
})

export type DesignImportJobResultSchema = Schema.Schema.Type<typeof DesignImportJobResultSchema>

export const DesignImportErrorCodeSchema = Schema.Literals([
  'design_creation_throttled',
  'design_import_throttled',
  'duplicate_import',
  'internal_error',
  'invalid_file',
  'fetch_failed',
]).annotate({
  description:
    'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
  jsonSchemaExamples: ['design_creation_throttled'],
})

export type DesignImportErrorCodeSchema = Schema.Schema.Type<typeof DesignImportErrorCodeSchema>

export const DesignImportErrorSchema = Schema.Struct({
  code: DesignImportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: [
      "We're sorry, but the file upload quota has exceeded. Please try again later.",
    ],
  }),
}).annotate({
  description: 'If the import job fails, this object provides details about the error.',
})

export type DesignImportErrorSchema = Schema.Schema.Type<typeof DesignImportErrorSchema>

export const DesignImportJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the design import job.',
    jsonSchemaExamples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
  }),
  status: DesignImportStatusSchema,
  result: Schema.optionalKey(DesignImportJobResultSchema),
  error: Schema.optionalKey(DesignImportErrorSchema),
}).annotate({ description: 'The status of the design import job.' })

export type DesignImportJobSchema = Schema.Schema.Type<typeof DesignImportJobSchema>

export const CreateDesignImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type CreateDesignImportJobResponseSchema = Schema.Schema.Type<
  typeof CreateDesignImportJobResponseSchema
>

export const GetDesignImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type GetDesignImportJobResponseSchema = Schema.Schema.Type<
  typeof GetDesignImportJobResponseSchema
>

export const CreateUrlImportJobRequestSchema = Schema.Struct({
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'A title for the design.', jsonSchemaExamples: ['My Awesome Design'] }),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description:
      'The URL of the file to import. This URL must be accessible from the internet and be publicly available.',
  }),
  mime_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The MIME type of the file being imported. If not provided, Canva attempts to automatically detect the type of the file.',
      jsonSchemaExamples: ['application/vnd.apple.keynote'],
    }),
  ),
})

export type CreateUrlImportJobRequestSchema = Schema.Schema.Type<
  typeof CreateUrlImportJobRequestSchema
>

export const CreateUrlImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type CreateUrlImportJobResponseSchema = Schema.Schema.Type<
  typeof CreateUrlImportJobResponseSchema
>

export const GetUrlImportJobResponseSchema = Schema.Struct({ job: DesignImportJobSchema })

export type GetUrlImportJobResponseSchema = Schema.Schema.Type<typeof GetUrlImportJobResponseSchema>

export const ImageSourceSchema = Schema.Struct({
  asset_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description:
      "The ID of an image asset in the user's Canva account.\n\nThe asset must be one of the following image types: `png`, `jpeg`, `gif`,\n`webp`, `heic`, `heif`, `avif`, `tiff`, `jp2`, `jpx`, `jpm`, or `jxr`. Video\nassets are not supported.",
    jsonSchemaExamples: ['Msd59349ff'],
  }),
}).annotate({ description: 'The image to convert into a design.' })

export type ImageSourceSchema = Schema.Schema.Type<typeof ImageSourceSchema>

export const CreateImageToDesignImportJobRequestSchema = Schema.Struct({
  image: ImageSourceSchema,
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'A title for the created design. If not provided, Canva generates a title.',
      jsonSchemaExamples: ['My Image Design'],
    }),
  ),
})

export type CreateImageToDesignImportJobRequestSchema = Schema.Schema.Type<
  typeof CreateImageToDesignImportJobRequestSchema
>

export const ImageToDesignImportJobResultSchema = Schema.Struct({ design: DesignSummarySchema })

export type ImageToDesignImportJobResultSchema = Schema.Schema.Type<
  typeof ImageToDesignImportJobResultSchema
>

export const ImageToDesignImportErrorCodeSchema = Schema.Literals([
  'bad_input',
  'moderation_error',
  'quota_exceeded',
  'design_creation_throttled',
  'internal_error',
]).annotate({
  description:
    'A short string about why the import failed. This field can be used to handle errors\nprogrammatically.',
  jsonSchemaExamples: ['bad_input'],
})

export type ImageToDesignImportErrorCodeSchema = Schema.Schema.Type<
  typeof ImageToDesignImportErrorCodeSchema
>

export const ImageToDesignImportErrorSchema = Schema.Struct({
  code: ImageToDesignImportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: ['The image could not be converted into a design.'],
  }),
}).annotate({
  description: 'If the import job fails, this object provides details about the error.',
})

export type ImageToDesignImportErrorSchema = Schema.Schema.Type<
  typeof ImageToDesignImportErrorSchema
>

export const ImageToDesignImportJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the image-to-design import job.',
    jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
  }),
  status: DesignImportStatusSchema,
  result: Schema.optionalKey(ImageToDesignImportJobResultSchema),
  error: Schema.optionalKey(ImageToDesignImportErrorSchema),
}).annotate({ description: 'The status and result of an image-to-design import job.' })

export type ImageToDesignImportJobSchema = Schema.Schema.Type<typeof ImageToDesignImportJobSchema>

export const CreateImageToDesignImportJobResponseSchema = Schema.Struct({
  job: ImageToDesignImportJobSchema,
})

export type CreateImageToDesignImportJobResponseSchema = Schema.Schema.Type<
  typeof CreateImageToDesignImportJobResponseSchema
>

export const GetImageToDesignImportJobResponseSchema = Schema.Struct({
  job: ImageToDesignImportJobSchema,
})

export type GetImageToDesignImportJobResponseSchema = Schema.Schema.Type<
  typeof GetImageToDesignImportJobResponseSchema
>

export const FeatureQuotaExceededErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    upsell_url: Schema.String.annotate({
      description: 'URL to redirect users to upgrade their Canva account and reset their quota.',
    }),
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
})().annotate({ description: 'Feature quota exceeded' })

export type FeatureQuotaExceededErrorSchema = Schema.Schema.Type<
  typeof FeatureQuotaExceededErrorSchema
>

export const OauthErrorSchema = Schema.Struct({
  error: ErrorCodeSchema,
  error_description: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
})

export type OauthErrorSchema = Schema.Schema.Type<typeof OauthErrorSchema>

export const ExportQualitySchema = Schema.Literals(['regular', 'pro'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('regular')))
  .annotate({ description: 'Specifies the export quality of the design.' })

export type ExportQualitySchema = Schema.Schema.Type<typeof ExportQualitySchema>

export const ExportPageSizeSchema = Schema.Literals(['a4', 'a3', 'letter', 'legal'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('a4')))
  .annotate({
    description:
      'The paper size of the export PDF file. The `size` attribute is only supported for Documents (Canva Docs).',
    jsonSchemaExamples: ['a4'],
  })

export type ExportPageSizeSchema = Schema.Schema.Type<typeof ExportPageSizeSchema>

export const PdfExportFormatSchema = Schema.Struct({
  type: Schema.Literal('pdf'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  size: Schema.optionalKey(ExportPageSizeSchema),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({ description: 'Export the design as a PDF. Providing a paper size is optional.' })

export type PdfExportFormatSchema = Schema.Schema.Type<typeof PdfExportFormatSchema>

export const JpgExportFormatSchema = Schema.Struct({
  type: Schema.Literal('jpg'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  quality: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({
    description:
      'For the `jpg` type, the `quality` of the exported JPEG determines how compressed the exported file should be. A _low_ `quality` value will create a file with a smaller file size, but the resulting file will have pixelated artifacts when compared to a file created with a _high_ `quality` value.',
    jsonSchemaExamples: [80],
  }),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    "Export the design as a JPEG. Compression quality must be provided. Height or width (or both)\nmay be specified, otherwise the file will be exported at it's default size.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
})

export type JpgExportFormatSchema = Schema.Schema.Type<typeof JpgExportFormatSchema>

export const PngExportFormatSchema = Schema.Struct({
  type: Schema.Literal('png'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  lossless: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'If set to `true` (default), the PNG is exported without compression.\n\nIf set to `false`, the PNG is compressed using a lossy compression algorithm.\n\nAVAILABILITY: Lossy PNG compression is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `false`, the export operation will fail.',
  }),
  transparent_background: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If set to `true`, the PNG is exported with a transparent background.\n\nAVAILABILITY: This option is only available to users on a Canva plan that has premium features, such as Canva Pro. If the user is on the Canva Free plan and this parameter is set to `true`, the export operation will fail.',
  }),
  as_single_image: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When `true`, multi-page designs are merged into a single image.\nWhen `false` (default), each page is exported as a separate image.',
  }),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    "Export the design as a PNG. Height or width (or both) may be specified, otherwise\nthe file will be exported at it's default size. You may also specify whether to export the\nfile losslessly, and whether to export a multi-page design as a single image.\n\nIf the user is on the Canva Free plan, the export height and width for a fixed-dimension design can't be upscaled by more than a factor of `1.125`.",
})

export type PngExportFormatSchema = Schema.Schema.Type<typeof PngExportFormatSchema>

export const PptxExportFormatSchema = Schema.Struct({
  type: Schema.Literal('pptx'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({ description: 'Export the design as a PPTX.' })

export type PptxExportFormatSchema = Schema.Schema.Type<typeof PptxExportFormatSchema>

export const GifExportFormatSchema = Schema.Struct({
  type: Schema.Literal('gif'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(40),
      Schema.isLessThanOrEqualTo(25000),
    ).annotate({
      description:
        "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
      jsonSchemaExamples: [400],
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    "Export the design as a GIF. Height or width (or both) may be specified, otherwise the file\nwill be exported at it's default size. Large designs will be scaled down, and aspect ratio\nwill always be maintained.",
})

export type GifExportFormatSchema = Schema.Schema.Type<typeof GifExportFormatSchema>

export const Mp4ExportQualitySchema = Schema.Literals([
  'horizontal_480p',
  'horizontal_720p',
  'horizontal_1080p',
  'horizontal_4k',
  'vertical_480p',
  'vertical_720p',
  'vertical_1080p',
  'vertical_4k',
]).annotate({
  description:
    "The resolution of the exported video, as a target number of pixels. The resolution is one of\n`480p`, `720p`, `1080p` or `4k`.\n\nThe exported video always has the same aspect ratio as the design, which matches creating a\ndownload from the Canva editor. The resolution sets how many pixels to target, and the\ndesign's aspect ratio decides how they're split between width and height, so the\n`horizontal` and `vertical` values of a given resolution produce the same output:\n\n- A 2160x3840 portrait design exported as `horizontal_4k` is 2160x3840, not 3840x2160. The\n  orientation in the value's name doesn't rotate or crop the design.\n- A 1000x2000 design exported as `horizontal_720p` is 678x1357, the 1:2 size closest to the\n  921,600 pixels of 1280x720. Aspect ratios that don't match a standard video size aren't\n  rounded to one.\n- A square design exported as `horizontal_4k` or `vertical_4k` is 2880x2880, the square with\n  the same number of pixels as 3840x2160.",
})

export type Mp4ExportQualitySchema = Schema.Schema.Type<typeof Mp4ExportQualitySchema>

export const Mp4ExportFormatSchema = Schema.Struct({
  type: Schema.Literal('mp4'),
  export_quality: Schema.optionalKey(ExportQualitySchema),
  quality: Mp4ExportQualitySchema,
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description: 'Export the design as an MP4. You must specify the quality of the exported video.',
})

export type Mp4ExportFormatSchema = Schema.Schema.Type<typeof Mp4ExportFormatSchema>

export const HtmlBundleExportFormatSchema = Schema.Struct({
  type: Schema.Literal('html_bundle'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        jsonSchemaExamples: [[1]],
      }),
  ),
}).annotate({
  description:
    'Export the email design as an HTML bundle. An HTML bundle is a zip file that contains an HTML file and the associated assets.',
})

export type HtmlBundleExportFormatSchema = Schema.Schema.Type<typeof HtmlBundleExportFormatSchema>

export const HtmlStandaloneExportFormatSchema = Schema.Struct({
  type: Schema.Literal('html_standalone'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isBetweenLength(1, 1))
      .annotate({
        description:
          'The pages of the design to export. Currently only a single page can be exported. If not provided,\nthe first page of the design is used.',
        jsonSchemaExamples: [[1]],
      }),
  ),
}).annotate({
  description: 'Export the email design as a standalone HTML file with hosted assets.',
})

export type HtmlStandaloneExportFormatSchema = Schema.Schema.Type<
  typeof HtmlStandaloneExportFormatSchema
>

export const CsvExportFormatSchema = Schema.Struct({
  type: Schema.Literal('csv'),
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page numbers as\nan array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    'Export the design as a CSV file. CSV export is only available for designs that contain\ntabular data, such as Canva Sheets.',
})

export type CsvExportFormatSchema = Schema.Schema.Type<typeof CsvExportFormatSchema>

export const ExportFormatSchema = Schema.Union([
  (() => {
    const M0 = PdfExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pdf') })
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
  })(),
  (() => {
    const M0 = JpgExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('jpg') })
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
  })(),
  (() => {
    const M0 = PngExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('png') })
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
  })(),
  (() => {
    const M0 = PptxExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pptx') })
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
  })(),
  (() => {
    const M0 = GifExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('gif') })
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
  })(),
  (() => {
    const M0 = Mp4ExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('mp4') })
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
  })(),
  (() => {
    const M0 = HtmlBundleExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('html_bundle') })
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
  })(),
  (() => {
    const M0 = HtmlStandaloneExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('html_standalone') })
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
  })(),
  (() => {
    const M0 = CsvExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('csv') })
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
  })(),
]).annotate({ description: 'Details about the desired export format.' })

export type ExportFormatSchema = Schema.Schema.Type<typeof ExportFormatSchema>

export const CreateDesignExportJobRequestSchema = Schema.Struct({
  design_id: Schema.String.annotate({ description: 'The design ID.' }),
  format: ExportFormatSchema,
}).annotate({
  description:
    'Body parameters for starting an export job for a design.\nIt must include a design ID, and one of the supported export formats.',
  jsonSchemaExamples: [
    { design_id: 'DAVZr1z5464', format: { type: 'pdf', size: 'a4', pages: [2, 3, 4] } },
  ],
})

export type CreateDesignExportJobRequestSchema = Schema.Schema.Type<
  typeof CreateDesignExportJobRequestSchema
>

export const DesignExportStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    'The export status of the job. A newly created job will be `in_progress` and will eventually\nbecome `success` or `failed`.',
})

export type DesignExportStatusSchema = Schema.Schema.Type<typeof DesignExportStatusSchema>

export const ExportErrorCodeSchema = Schema.Literals([
  'license_required',
  'approval_required',
  'internal_failure',
]).annotate({ description: 'If the export failed, this specifies the reason why it failed.' })

export type ExportErrorCodeSchema = Schema.Schema.Type<typeof ExportErrorCodeSchema>

export const ExportErrorSchema = Schema.Struct({
  code: ExportErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({ description: 'If the export fails, this object provides details about the error.' })

export type ExportErrorSchema = Schema.Schema.Type<typeof ExportErrorSchema>

export const ExportJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The export job ID.',
    jsonSchemaExamples: ['e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8'],
  }),
  status: DesignExportStatusSchema,
  urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Download URL(s) for the completed export job. These URLs expire after 24 hours.\n\nDepending on the design type and export format, there is a download URL for each page in the design. The list is sorted by page order.',
      jsonSchemaExamples: [['https://export-download.canva.com/...']],
    }),
  ),
  error: Schema.optionalKey(ExportErrorSchema),
}).annotate({ description: 'The status of the export job.' })

export type ExportJobSchema = Schema.Schema.Type<typeof ExportJobSchema>

export const CreateDesignExportJobResponseSchema = Schema.Struct({ job: ExportJobSchema })

export type CreateDesignExportJobResponseSchema = Schema.Schema.Type<
  typeof CreateDesignExportJobResponseSchema
>

export const PrintPartnerExportDimensionsUnitsSchema = Schema.Literals(['px', 'in', 'cm', 'mm'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('px')))
  .annotate({
    description: 'The units of the dimensions. If no units are specified, pixels are used.',
  })

export type PrintPartnerExportDimensionsUnitsSchema = Schema.Schema.Type<
  typeof PrintPartnerExportDimensionsUnitsSchema
>

export const PrintPartnerExportDimensionsSchema = Schema.Struct({
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The width of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The height of the exported image.  Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
    }),
  ),
  units: Schema.optionalKey(PrintPartnerExportDimensionsUnitsSchema),
}).annotate({
  description:
    'Dimensions of the export in the specified units. The design dimensions must be\nwithin a scale factor of 0.3 and 3 of the requested export dimensions.',
})

export type PrintPartnerExportDimensionsSchema = Schema.Schema.Type<
  typeof PrintPartnerExportDimensionsSchema
>

export const PrintPartnerPdfExportFormatSchema = Schema.Struct({
  type: Schema.Literal('pdf'),
  bleed: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(150000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3000)))
    .annotate({
      description:
        'The size of the bleed that should be added to the design. The units of the bleed must be microns. This should match the bleed value used when creating the design with the [Create print partner design API](https://www.canva.dev/docs/apps/rest-apis/reference/print-partner/create-print-partner-design/). Use 0 for no bleed. If bleed is not specified, a default of 3000 microns is used.',
    }),
  crop_marks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether crop marks should be added to the image.',
  }),
  cmyk: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the PDF color space should be converted to CMYK.',
  }),
  pdfx: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the PDF standard should be updated to PDF/X, a printer friendly\nstandard.',
  }),
}).annotate({ description: 'Export the design as a Print-quality PDF.' })

export type PrintPartnerPdfExportFormatSchema = Schema.Schema.Type<
  typeof PrintPartnerPdfExportFormatSchema
>

export const PrintPartnerJpgExportFormatSchema = Schema.Struct({
  type: Schema.Literal('jpg'),
}).annotate({ description: 'Export the design as a print-quality JPEG.' })

export type PrintPartnerJpgExportFormatSchema = Schema.Schema.Type<
  typeof PrintPartnerJpgExportFormatSchema
>

export const PrintPartnerPngExportFormatSchema = Schema.Struct({
  type: Schema.Literal('png'),
}).annotate({ description: 'Export the design as a print-quality PNG.' })

export type PrintPartnerPngExportFormatSchema = Schema.Schema.Type<
  typeof PrintPartnerPngExportFormatSchema
>

export const PrintPartnerExportFormatSchema = Schema.Union([
  (() => {
    const M0 = PrintPartnerPdfExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('pdf') })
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
  })(),
  (() => {
    const M0 = PrintPartnerJpgExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('jpg') })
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
  })(),
  (() => {
    const M0 = PrintPartnerPngExportFormatSchema
    const M1 = Schema.Struct({ type: Schema.Literal('png') })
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
  })(),
]).annotate({ description: 'Details about the desired export format.' })

export type PrintPartnerExportFormatSchema = Schema.Schema.Type<
  typeof PrintPartnerExportFormatSchema
>

export const CreatePrintPartnerDesignExportJobRequestSchema = Schema.Struct({
  design_id: Schema.String.annotate({ description: 'The design ID.' }),
  dimensions: Schema.optionalKey(PrintPartnerExportDimensionsSchema),
  format: PrintPartnerExportFormatSchema,
  pages: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        "To specify which pages to export in a multi-page design, provide the page\nnumbers as an array. The first page in a design is page `1`.\nIf `pages` isn't specified, all the pages are exported.",
      jsonSchemaExamples: [[2, 3, 4]],
    }),
  ),
}).annotate({
  description:
    'Body parameters for starting a Print Partner export job for a design.\nIt must include a design ID. Canva Docs are not supported for export.',
  jsonSchemaExamples: [
    {
      design_id: 'DAVZr1z5464',
      format: { type: 'pdf' },
      pages: [2, 3, 4],
      dimensions: { width: 200, height: 300, units: 'px' },
    },
  ],
})

export type CreatePrintPartnerDesignExportJobRequestSchema = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignExportJobRequestSchema
>

export const CreatePrintPartnerDesignExportJobResponseSchema = Schema.Struct({
  job: ExportJobSchema,
})

export type CreatePrintPartnerDesignExportJobResponseSchema = Schema.Schema.Type<
  typeof CreatePrintPartnerDesignExportJobResponseSchema
>

export const GetDesignExportJobResponseSchema = Schema.Struct({ job: ExportJobSchema })

export type GetDesignExportJobResponseSchema = Schema.Schema.Type<
  typeof GetDesignExportJobResponseSchema
>

export const ExportHeightSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(40),
  Schema.isLessThanOrEqualTo(25000),
).annotate({
  description:
    "Specify the height in pixels of the exported image. Note the following behavior:\n\n- If no height or width is specified, the image is exported using the dimensions of the design.\n- If only one of height or width is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the height and width are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  jsonSchemaExamples: [400],
})

export type ExportHeightSchema = Schema.Schema.Type<typeof ExportHeightSchema>

export const ExportWidthSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(40),
  Schema.isLessThanOrEqualTo(25000),
).annotate({
  description:
    "Specify the width in pixels of the exported image. Note the following behavior:\n\n- If no width or height is specified, the image is exported using the dimensions of the design.\n- If only one of width or height is specified, then the image is scaled to match that dimension, respecting the design's aspect ratio.\n- If both the width and height are specified, but the values don't match the design's aspect ratio, the export defaults to the larger dimension.",
  jsonSchemaExamples: [400],
})

export type ExportWidthSchema = Schema.Schema.Type<typeof ExportWidthSchema>

export const FolderItemSortBySchema = Schema.Literals([
  'created_ascending',
  'created_descending',
  'modified_ascending',
  'modified_descending',
  'title_ascending',
  'title_descending',
]).pipe(Schema.withDecodingDefault(Effect.succeed('modified_descending')))

export type FolderItemSortBySchema = Schema.Schema.Type<typeof FolderItemSortBySchema>

export const FolderItemTypeSchema = Schema.Literals(['design', 'folder', 'image', 'brand_template'])

export type FolderItemTypeSchema = Schema.Schema.Type<typeof FolderItemTypeSchema>

export const FolderItemPinStatusSchema = Schema.Literals(['any', 'pinned'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
  .annotate({ description: 'Filter folder items by their pinned status.' })

export type FolderItemPinStatusSchema = Schema.Schema.Type<typeof FolderItemPinStatusSchema>

export const FolderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The folder ID.',
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
  name: Schema.String.annotate({
    description: 'The folder name.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  thumbnail: Schema.optionalKey(ThumbnailSchema),
}).annotate({ description: 'The folder object, which contains metadata about the folder.' })

export type FolderSchema = Schema.Schema.Type<typeof FolderSchema>

export const GetFolderResponseSchema = Schema.Struct({ folder: FolderSchema }).annotate({
  description: 'The folder ID.',
})

export type GetFolderResponseSchema = Schema.Schema.Type<typeof GetFolderResponseSchema>

export const CreateFolderRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The name of the folder.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
  parent_folder_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      "The folder ID of the parent folder. To create a new folder at the top level of a user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.\nTo create it in their Uploads folder, use `uploads`.",
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
}).annotate({ description: 'Body parameters for creating a new folder.' })

export type CreateFolderRequestSchema = Schema.Schema.Type<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = Schema.Struct({
  folder: Schema.optionalKey(FolderSchema),
}).annotate({ description: 'Details about the new folder.' })

export type CreateFolderResponseSchema = Schema.Schema.Type<typeof CreateFolderResponseSchema>

export const UpdateFolderRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The folder name, as shown in the Canva UI.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
}).annotate({ description: "Body parameters for updating the folder's details." })

export type UpdateFolderRequestSchema = Schema.Schema.Type<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = Schema.Struct({
  folder: Schema.optionalKey(FolderSchema),
}).annotate({ description: 'Details about the updated folder.' })

export type UpdateFolderResponseSchema = Schema.Schema.Type<typeof UpdateFolderResponseSchema>

export const FolderItemSchema = Schema.Struct({
  type: Schema.Literal('folder'),
  folder: FolderSchema,
}).annotate({ description: 'Details about the folder.' })

export type FolderItemSchema = Schema.Schema.Type<typeof FolderItemSchema>

export const DesignItemSchema = Schema.Struct({
  type: Schema.Literal('design'),
  design: DesignSummarySchema,
}).annotate({ description: 'Details about the design.' })

export type DesignItemSchema = Schema.Schema.Type<typeof DesignItemSchema>

export const ImageItemSchema = Schema.Struct({
  type: Schema.Literal('image'),
  image: AssetSummarySchema,
}).annotate({ description: 'Details about the image asset.' })

export type ImageItemSchema = Schema.Schema.Type<typeof ImageItemSchema>

export const BrandTemplateItemSchema = Schema.Struct({
  type: Schema.Literal('brand_template'),
  brand_template: BrandTemplateSummarySchema,
}).annotate({ description: 'Details about the brand template.' })

export type BrandTemplateItemSchema = Schema.Schema.Type<typeof BrandTemplateItemSchema>

export const FolderItemSummarySchema = Schema.Union([
  (() => {
    const M0 = FolderItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('folder') })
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
  })(),
  (() => {
    const M0 = DesignItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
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
  })(),
  (() => {
    const M0 = ImageItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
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
  })(),
  (() => {
    const M0 = BrandTemplateItemSchema
    const M1 = Schema.Struct({ type: Schema.Literal('brand_template') })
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
  })(),
]).annotate({ description: 'Details about the folder item.' })

export type FolderItemSummarySchema = Schema.Schema.Type<typeof FolderItemSummarySchema>

export const ListFolderItemsResponseSchema = Schema.Struct({
  items: Schema.Array(FolderItemSummarySchema).annotate({
    description: 'An array of items in the folder.',
  }),
  continuation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
      jsonSchemaExamples: [
        'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      ],
    }),
  ),
}).annotate({
  description:
    'A list of the items in a folder.\nIf the success response contains a continuation token, the folder contains more items\nyou can list. You can use this token as a query parameter and retrieve more\nitems from the list, for example\n`/v1/folders/{folderId}/items?continuation={continuation}`.\n\nTo retrieve all the items in a folder, you might need to make multiple requests.',
})

export type ListFolderItemsResponseSchema = Schema.Schema.Type<typeof ListFolderItemsResponseSchema>

export const MoveFolderItemRequestSchema = Schema.Struct({
  to_folder_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description:
      "The ID of the folder you want to move the item to (the destination folder).\nIf you want to move the item to the top level of a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/), use the ID `root`.",
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
  item_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({
    description: 'The ID of the item you want to move. Currently, video assets are not supported.',
    jsonSchemaExamples: ['Msd59349ff'],
  }),
}).annotate({ description: 'Body parameters for moving the folder.' })

export type MoveFolderItemRequestSchema = Schema.Schema.Type<typeof MoveFolderItemRequestSchema>

export const FolderSummarySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The folder ID.',
    jsonSchemaExamples: ['FAF2lZtloor'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The folder name, as shown in the Canva UI. This property is deprecated, so you should\nuse the `name` property instead.',
      jsonSchemaExamples: ['My awesome holiday'],
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.String.annotate({
    description: 'The folder name, as shown in the Canva UI.',
    jsonSchemaExamples: ['My awesome holiday'],
  }),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was created, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1377396000],
    }),
  updated_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the folder was last updated, as a Unix timestamp (in seconds since the\nUnix Epoch).',
      jsonSchemaExamples: [1692928800],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The folder URL.',
      jsonSchemaExamples: ['https://www.canva.com/folder/FAF2lZtloor'],
    }),
  ),
}).annotate({
  description:
    'This object contains some folder metadata. You can retrieve additional metadata\nusing the folder ID and the `/v1/folders/{folderId}` endpoint.',
})

export type FolderSummarySchema = Schema.Schema.Type<typeof FolderSummarySchema>

export const GroupSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the group with permissions to access the design.',
    jsonSchemaExamples: ['dl9n9SoWoExMsw6Ri1iTg'],
  }),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the group.',
      jsonSchemaExamples: ['Sales team'],
    }),
  ),
  external: Schema.Boolean.annotate({
    description:
      "Is the user making the API call (the authenticated user) and the Canva Group\nfrom different Canva Teams?\n\n- When `true`, the user and the group aren't in the same Canva Team.\n- When `false`, the user and the group are in the same Canva Team.",
  }),
}).annotate({
  description:
    "Metadata for the Canva Group, consisting of the Group ID,\ndisplay name, and whether it's an external Canva Group.",
})

export type GroupSchema = Schema.Schema.Type<typeof GroupSchema>

export const ImageGenerationAspectRatioSchema = Schema.Literals([
  'square',
  'landscape',
  'portrait',
  'landscape_3_2',
  'portrait_2_3',
  'portrait_4_5',
  'landscape_4_3',
  'portrait_3_4',
  'landscape_5_4',
  'landscape_2_1',
  'portrait_1_2',
]).annotate({
  description:
    "The aspect ratio of the generated image. Every aspect ratio is supported by every model\nyou can select with `model`, so the choice of model never limits the aspect ratios you\ncan use. The pixel dimensions of the output depend on the model. The job result reports\nthe actual `width` and `height`. If you omit the aspect ratio, Canva chooses one for the\nimage. Don't rely on a specific default: set the aspect ratio when the shape matters.",
})

export type ImageGenerationAspectRatioSchema = Schema.Schema.Type<
  typeof ImageGenerationAspectRatioSchema
>

export const ImageGenerationModelSchema = Schema.Literals([
  'craft_v1_2k',
  'lucid_origin',
  'z_image_turbo',
]).annotate({
  description:
    "The model to use for image generation. We recommend omitting this parameter: Canva\nthen selects the best available model for the request and falls back to another\nmodel if one is temporarily unavailable. Set it only if you need a specific model's\noutput. If the requested model can't serve the request, the job fails. Canva never\nuses a different model to serve the request.\n\nThe model strengths below are based on Canva's evaluations. Results vary by\nprompt, so test with your own prompts before pinning a model.",
})

export type ImageGenerationModelSchema = Schema.Schema.Type<typeof ImageGenerationModelSchema>

export const NoneImageGenerationAssetUploadSchema = Schema.Struct({
  type: Schema.Literal('none'),
}).annotate({
  description: "Don't save the generated image. The result contains only its download URL.",
})

export type NoneImageGenerationAssetUploadSchema = Schema.Schema.Type<
  typeof NoneImageGenerationAssetUploadSchema
>

export const UploadImageGenerationAssetUploadSchema = Schema.Struct({
  type: Schema.Literal('upload'),
  asset_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "A name for the image asset. Canva doesn't localize this value, so provide a name in\nthe user's language. If omitted, Canva generates a name for the asset.",
      jsonSchemaExamples: ['Red apple on a wooden table'],
    }),
  ),
}).annotate({
  description:
    "Save the generated image as an image asset in the user's Canva account. The asset appears\nin the user's Uploads, and the generated image in the result includes the `asset`\nalongside its download `url`.",
})

export type UploadImageGenerationAssetUploadSchema = Schema.Schema.Type<
  typeof UploadImageGenerationAssetUploadSchema
>

export const ImageGenerationAssetUploadSchema = Schema.Union([
  (() => {
    const M0 = NoneImageGenerationAssetUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('none') })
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
  })(),
  (() => {
    const M0 = UploadImageGenerationAssetUploadSchema
    const M1 = Schema.Struct({ type: Schema.Literal('upload') })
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
  })(),
]).annotate({
  description:
    "Whether to save the generated image as an image asset in the user's Canva account.\nOmitting `asset_upload` (or using `type: none`) returns only a download URL.\n\nSaving the asset (`type: upload`) requires a user access token.",
})

export type ImageGenerationAssetUploadSchema = Schema.Schema.Type<
  typeof ImageGenerationAssetUploadSchema
>

export const CreateImageGenerationJobRequestSchema = Schema.Struct({
  prompt: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 10000, {
      expected: 'a string of at most 10000 characters',
    }),
  ).annotate({ description: 'A plain-text description of the image to generate.' }),
  aspect_ratio: Schema.optionalKey(ImageGenerationAspectRatioSchema),
  model: Schema.optionalKey(ImageGenerationModelSchema),
  idempotency_key: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A key to make create requests idempotent. Retrying with the same key returns the\noriginal job without creating a duplicate, even if the other request parameters\ndiffer. Keys are held for 24 hours from job creation.',
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
  asset_upload: Schema.optionalKey(ImageGenerationAssetUploadSchema),
})

export type CreateImageGenerationJobRequestSchema = Schema.Schema.Type<
  typeof CreateImageGenerationJobRequestSchema
>

export const ImageGenerationJobStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    "The status of the image generation job. A newly created job will be `in_progress` and\nwill eventually become `success` or `failed`. If the status is `success`, the job's\n`result` is present.",
})

export type ImageGenerationJobStatusSchema = Schema.Schema.Type<
  typeof ImageGenerationJobStatusSchema
>

export const GeneratedImageSchema = Schema.Struct({
  url: Schema.String.annotate({
    description:
      'A download URL for the generated image. The download URL is only valid for 24\nhours.',
  }),
  asset: Schema.optionalKey(
    AssetSummarySchema.annotate({
      description:
        "The image asset the generated image was saved as. Only present if the job was created\nwith `asset_upload` set to `type: upload` and the asset still exists (for example, it's\nabsent if the user has since deleted the asset).",
    }),
  ),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the generated image in pixels.',
    jsonSchemaExamples: [1024],
  }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the generated image in pixels.',
    jsonSchemaExamples: [1024],
  }),
}).annotate({ description: 'A generated image.' })

export type GeneratedImageSchema = Schema.Schema.Type<typeof GeneratedImageSchema>

export const ImageGenerationJobResultSchema = Schema.Struct({
  image: GeneratedImageSchema,
}).annotate({
  description: 'Result of the image generation job. Only present if job status is `success`.',
})

export type ImageGenerationJobResultSchema = Schema.Schema.Type<
  typeof ImageGenerationJobResultSchema
>

export const ImageGenerationErrorCodeSchema = Schema.Literals([
  'unsafe_input',
  'timeout',
  'model_not_available',
  'model_retired',
  'internal_error',
]).annotate({ description: 'Error code indicating what went wrong with the image generation.' })

export type ImageGenerationErrorCodeSchema = Schema.Schema.Type<
  typeof ImageGenerationErrorCodeSchema
>

export const ImageGenerationErrorSchema = Schema.Struct({
  code: ImageGenerationErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description:
    'If the image generation job fails, this object provides details about the error. Only present if status is `failed`.',
})

export type ImageGenerationErrorSchema = Schema.Schema.Type<typeof ImageGenerationErrorSchema>

export const ImageGenerationJobSchema = Schema.Struct({
  id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The image generation job ID.',
  }),
  status: ImageGenerationJobStatusSchema,
  result: Schema.optionalKey(ImageGenerationJobResultSchema),
  error: Schema.optionalKey(ImageGenerationErrorSchema),
}).annotate({
  description:
    "Details about the image generation job. If the job status is `success`, the job's\n`result` is present.",
})

export type ImageGenerationJobSchema = Schema.Schema.Type<typeof ImageGenerationJobSchema>

export const ImageGenerationModelExpirySchema = Schema.Struct({
  model: ImageGenerationModelSchema,
  expires_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the model stops being available, as a Unix timestamp (in seconds since the Unix\nEpoch).',
      jsonSchemaExamples: [1798761600],
    }),
}).annotate({
  description:
    "Notice that the `model` requested is scheduled for retirement. Only present when the\nrequest pins a model that has an expiry time. From the expiry time, new jobs that pin the\nmodel fail with the `model_retired` error code and don't include this notice. Canva doesn't\nguarantee a minimum notice period, so handle this notice as soon as it appears: switch to a\ndifferent model, or omit `model` to let Canva select one.",
})

export type ImageGenerationModelExpirySchema = Schema.Schema.Type<
  typeof ImageGenerationModelExpirySchema
>

export const CreateImageGenerationJobResponseSchema = Schema.Struct({
  job: ImageGenerationJobSchema,
  model_expiry: Schema.optionalKey(ImageGenerationModelExpirySchema),
})

export type CreateImageGenerationJobResponseSchema = Schema.Schema.Type<
  typeof CreateImageGenerationJobResponseSchema
>

export const GetImageGenerationJobResponseSchema = Schema.Struct({ job: ImageGenerationJobSchema })

export type GetImageGenerationJobResponseSchema = Schema.Schema.Type<
  typeof GetImageGenerationJobResponseSchema
>

export const BackgroundRemovalImageTransformationSchema = Schema.Struct({
  type: Schema.Literal('background_removal').annotate({
    description:
      'The type of transformation to apply. Currently, the only supported value is\n`background_removal`.',
    jsonSchemaExamples: ['background_removal'],
  }),
}).annotate({
  description:
    'Removes the background from an image, keeping the foreground subject. The resulting\nimage has a transparent background. This transformation takes no parameters.\n\nThe output image is limited to a maximum of 25 megapixels. If the source image is\nlarger, the output image is scaled down to stay within this limit.\n\nRequires the user to have the `background_removal` capability. To check this before\ncreating a job, use the\n[Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).',
})

export type BackgroundRemovalImageTransformationSchema = Schema.Schema.Type<
  typeof BackgroundRemovalImageTransformationSchema
>

export const ImageTransformationTypeSchema = Schema.Union([
  (() => {
    const M0 = BackgroundRemovalImageTransformationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('background_removal') })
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
  })(),
]).annotate({
  description:
    'A transformation to apply to the image asset. Each transformation type is identified\nby its `type` value and declares its own parameters; `background_removal` takes no\nparameters.',
})

export type ImageTransformationTypeSchema = Schema.Schema.Type<typeof ImageTransformationTypeSchema>

export const CreateImageTransformationJobRequestSchema = Schema.Struct({
  asset_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description:
      "The ID of the source asset to transform. The asset must be an image asset;\nreferencing any other asset type (such as a video) fails with an\n`unsupported_content_type` error.\n\nThe asset must also have finished uploading. An asset that is still uploading has no\nimage to transform yet and fails with an `asset_not_ready` error. If you've just\ncreated the asset, poll its upload job — for example with the\n[Get asset upload job](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/)\nendpoint — until it returns a `success` status before starting a transformation.",
    jsonSchemaExamples: ['Msd59349ff'],
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "A name for the new image asset that the job produces. Canva doesn't localize this\nvalue, so provide a name in the user's language. When omitted, the new asset inherits\nthe name of the source asset.",
      jsonSchemaExamples: ['My Awesome Upload with the background removed'],
    }),
  ),
  transformations: Schema.Array(ImageTransformationTypeSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(20))
    .annotate({
      description:
        "The transformations to apply, in order. Must contain at least one transformation.\nEach transformation is stacked on the result of the previous one. The job's result\nis a single new image asset with all of the transformations applied; intermediate\nresults are not returned.",
    }),
  idempotency_key: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "A key that makes the request idempotent. If you retry a request with the same key,\nthe API returns the original job instead of starting a new transformation, even if\nthe other request parameters differ. Canva keeps each key for 24 hours after the job\nis created. If you don't specify a key, each request starts a new job.",
      jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
})

export type CreateImageTransformationJobRequestSchema = Schema.Schema.Type<
  typeof CreateImageTransformationJobRequestSchema
>

export const ImageTransformationJobStatusSchema = Schema.Literals([
  'failed',
  'in_progress',
  'success',
]).annotate({
  description:
    "The status of the image transformation job. A newly created job will be `in_progress`\nand will eventually become `success` or `failed`. A job may also complete\nimmediately, returning `success` or `failed` from job creation. If the status is\n`success`, the job's `result` is present.",
})

export type ImageTransformationJobStatusSchema = Schema.Schema.Type<
  typeof ImageTransformationJobStatusSchema
>

export const ImageTransformationJobResultSchema = Schema.Struct({
  asset: AssetSchema.annotate({
    description: 'The new image asset produced by applying all of the requested transformations.',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A URL for retrieving the transformed image at full resolution.\nThis URL is temporary and includes a query string that's required for retrieving the\nimage. To get a new URL, call the\n[Get image transformation job](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/)\nAPI again.\n\nOnly present if the user is allowed to access the transformed image at full\nresolution. For example, it's omitted if the source asset contains premium content\nthat the user doesn't have a license for.",
      jsonSchemaExamples: [
        'https://media-private.canva.com/Vczz9/zF9vzVtdADc/1/p.png?<query-string>',
      ],
    }),
  ),
}).annotate({
  description:
    'Result of the image transformation job. Only present if the job status is `success`.',
})

export type ImageTransformationJobResultSchema = Schema.Schema.Type<
  typeof ImageTransformationJobResultSchema
>

export const ImageTransformationErrorCodeSchema = Schema.Literals([
  'no_foreground_found',
  'quota_exceeded',
  'internal_error',
]).annotate({ description: 'Error code indicating what went wrong with the image transformation.' })

export type ImageTransformationErrorCodeSchema = Schema.Schema.Type<
  typeof ImageTransformationErrorCodeSchema
>

export const ImageTransformationErrorSchema = Schema.Struct({
  code: ImageTransformationErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description:
    'If the image transformation job fails, this object provides details about the error.\nOnly present if the job status is `failed`.',
})

export type ImageTransformationErrorSchema = Schema.Schema.Type<
  typeof ImageTransformationErrorSchema
>

export const ImageTransformationJobSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
      description:
        'The image transformation job ID. Only present if the job status is `in_progress`.\nA job that completes immediately returns its `result` or `error` directly and has\nno ID to poll.',
    }),
  ),
  status: ImageTransformationJobStatusSchema,
  result: Schema.optionalKey(ImageTransformationJobResultSchema),
  error: Schema.optionalKey(ImageTransformationErrorSchema),
}).annotate({
  description:
    "Details about the image transformation job. If the job status is `success`, the job's\n`result` is present.",
})

export type ImageTransformationJobSchema = Schema.Schema.Type<typeof ImageTransformationJobSchema>

export const CreateImageTransformationJobResponseSchema = Schema.Struct({
  job: ImageTransformationJobSchema,
})

export type CreateImageTransformationJobResponseSchema = Schema.Schema.Type<
  typeof CreateImageTransformationJobResponseSchema
>

export const GetImageTransformationJobResponseSchema = Schema.Struct({
  job: ImageTransformationJobSchema,
})

export type GetImageTransformationJobResponseSchema = Schema.Schema.Type<
  typeof GetImageTransformationJobResponseSchema
>

export const JsonWebKeySetSchema = Schema.Struct({
  keys: Schema.Array(JsonWebKeySchema).annotate({
    description: 'An array of JSON Web Key values. The order of keys has no meaning.',
  }),
})

export type JsonWebKeySetSchema = Schema.Schema.Type<typeof JsonWebKeySetSchema>

export const DesignMergeSourceForInsertPagesOperationSchema = Schema.Struct({
  type: Schema.Literal('design').annotate({
    description: 'The type of source to insert pages from.',
    jsonSchemaExamples: ['design'],
  }),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the source design.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  page_numbers: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'One-based page numbers to insert from the source design. If omitted, all pages from the design are inserted.',
        jsonSchemaExamples: [[1, 2]],
      }),
  ),
}).annotate({ description: 'A design source from which pages are inserted.' })

export type DesignMergeSourceForInsertPagesOperationSchema = Schema.Schema.Type<
  typeof DesignMergeSourceForInsertPagesOperationSchema
>

export const MergeSourceForInsertPagesOperationSchema = Schema.Union([
  (() => {
    const M0 = DesignMergeSourceForInsertPagesOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design') })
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
  })(),
])

export type MergeSourceForInsertPagesOperationSchema = Schema.Schema.Type<
  typeof MergeSourceForInsertPagesOperationSchema
>

export const InsertPagesDesignMergeOperationSchema = Schema.Struct({
  type: Schema.Literal('insert_pages').annotate({
    description: 'The type of merge operation.',
    jsonSchemaExamples: ['insert_pages'],
  }),
  source: MergeSourceForInsertPagesOperationSchema,
  after_page_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Insert after this one-based page number in the evolving target layout. Use 0 to insert at the beginning, and the default is inserting at the end (append).\n',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ description: 'Inserts pages from a source design into the target design.' })

export type InsertPagesDesignMergeOperationSchema = Schema.Schema.Type<
  typeof InsertPagesDesignMergeOperationSchema
>

export const MovePagesDesignMergeOperationSchema = Schema.Struct({
  type: Schema.Literal('move_pages').annotate({
    description: 'The type of merge operation.',
    jsonSchemaExamples: ['move_pages'],
  }),
  from_page_numbers: Schema.Array(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'One-based number of the pages to move (evaluated at the time this operation runs). Pages are moved in order.',
      jsonSchemaExamples: [[1, 3]],
    }),
  to_after_page_number: Schema.Number.check(
    Schema.isInt32(),
    Schema.isGreaterThanOrEqualTo(0),
  ).annotate({
    description:
      'Destination position: insert the moved pages after this one-based page number. Use 0 to move to the beginning.\n',
    jsonSchemaExamples: [2],
  }),
}).annotate({ description: 'Moves pages within the target design to a new position.' })

export type MovePagesDesignMergeOperationSchema = Schema.Schema.Type<
  typeof MovePagesDesignMergeOperationSchema
>

export const DeletePagesDesignMergeOperationSchema = Schema.Struct({
  type: Schema.Literal('delete_pages').annotate({
    description: 'The type of merge operation.',
    jsonSchemaExamples: ['delete_pages'],
  }),
  page_numbers: Schema.Array(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'One-based numbers of the pages to delete (evaluated at the time this operation runs). Pages are deleted in reverse order to maintain page numbers.',
      jsonSchemaExamples: [[2, 4]],
    }),
}).annotate({ description: 'Deletes pages from the target design.' })

export type DeletePagesDesignMergeOperationSchema = Schema.Schema.Type<
  typeof DeletePagesDesignMergeOperationSchema
>

export const DesignMergeOperationSchema = Schema.Union([
  (() => {
    const M0 = InsertPagesDesignMergeOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('insert_pages') })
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
  })(),
  (() => {
    const M0 = MovePagesDesignMergeOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('move_pages') })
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
  })(),
  (() => {
    const M0 = DeletePagesDesignMergeOperationSchema
    const M1 = Schema.Struct({ type: Schema.Literal('delete_pages') })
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
  })(),
])

export type DesignMergeOperationSchema = Schema.Schema.Type<typeof DesignMergeOperationSchema>

export const NewDesignCreateDesignMergeJobRequestSchema = Schema.Struct({
  type: Schema.Literal('create_new_design').annotate({
    description: 'The type of merge job to create.',
    jsonSchemaExamples: ['create_new_design'],
  }),
  operations: Schema.Array(DesignMergeOperationSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(500))
    .annotate({ description: 'For this job type, only insert operations are supported.' }),
  title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'Title for the new design.',
    jsonSchemaExamples: ['My merged design'],
  }),
}).annotate({ description: 'Creates a new design by inserting pages from other designs.' })

export type NewDesignCreateDesignMergeJobRequestSchema = Schema.Schema.Type<
  typeof NewDesignCreateDesignMergeJobRequestSchema
>

export const ModifyDesignCreateDesignMergeJobRequestSchema = Schema.Struct({
  type: Schema.Literal('modify_existing_design').annotate({
    description: 'The type of merge job to create.',
    jsonSchemaExamples: ['modify_existing_design'],
  }),
  design_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
    description: 'The ID of the design to modify.',
    jsonSchemaExamples: ['DAFVztcvd9z'],
  }),
  operations: Schema.Array(DesignMergeOperationSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(500))
    .annotate({ description: 'Supports insert, move, and delete operations.' }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Optional new title for the design.',
      jsonSchemaExamples: ['My updated design'],
    }),
  ),
}).annotate({ description: 'Modifies an existing design by inserting, moving, or deleting pages.' })

export type ModifyDesignCreateDesignMergeJobRequestSchema = Schema.Schema.Type<
  typeof ModifyDesignCreateDesignMergeJobRequestSchema
>

export const CreateDesignMergeJobRequestSchema = Schema.Union([
  (() => {
    const M0 = NewDesignCreateDesignMergeJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('create_new_design') })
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
  })(),
  (() => {
    const M0 = ModifyDesignCreateDesignMergeJobRequestSchema
    const M1 = Schema.Struct({ type: Schema.Literal('modify_existing_design') })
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
  })(),
])

export type CreateDesignMergeJobRequestSchema = Schema.Schema.Type<
  typeof CreateDesignMergeJobRequestSchema
>

export const DesignMergeJobStatusSchema = Schema.Literals(['in_progress', 'success', 'failed'])

export type DesignMergeJobStatusSchema = Schema.Schema.Type<typeof DesignMergeJobStatusSchema>

export const DesignMergeJobResultSchema = Schema.Struct({ design: DesignSummarySchema })

export type DesignMergeJobResultSchema = Schema.Schema.Type<typeof DesignMergeJobResultSchema>

export const DesignMergeErrorCodeSchema = Schema.Literals([
  'thumbnail_generation_error',
  'merge_error',
  'create_design_error',
  'modify_design_error',
])

export type DesignMergeErrorCodeSchema = Schema.Schema.Type<typeof DesignMergeErrorCodeSchema>

export const DesignMergeErrorSchema = Schema.Struct({
  code: DesignMergeErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
    jsonSchemaExamples: ['The merge job failed due to an internal error.'],
  }),
}).annotate({
  description: 'If the merge job fails, this object provides details about the error.',
})

export type DesignMergeErrorSchema = Schema.Schema.Type<typeof DesignMergeErrorSchema>

export const DesignMergeJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the design merge job.',
    jsonSchemaExamples: ['a7by3wd-abc123'],
  }),
  status: DesignMergeJobStatusSchema,
  result: Schema.optionalKey(DesignMergeJobResultSchema),
  error: Schema.optionalKey(DesignMergeErrorSchema),
}).annotate({ description: 'The details of a design merge job.' })

export type DesignMergeJobSchema = Schema.Schema.Type<typeof DesignMergeJobSchema>

export const CreateDesignMergeJobResponseSchema = Schema.Struct({ job: DesignMergeJobSchema })

export type CreateDesignMergeJobResponseSchema = Schema.Schema.Type<
  typeof CreateDesignMergeJobResponseSchema
>

export const GetDesignMergeJobResponseSchema = Schema.Struct({ job: DesignMergeJobSchema })

export type GetDesignMergeJobResponseSchema = Schema.Schema.Type<
  typeof GetDesignMergeJobResponseSchema
>

export const ExchangeAuthCodeRequestSchema = Schema.Struct({
  grant_type: Schema.Literal('authorization_code').annotate({
    description: 'For exchanging an authorization code for an access token.',
    jsonSchemaExamples: ['authorization_code'],
  }),
  code_verifier: Schema.String.annotate({
    description:
      'The `code_verifier` value that you generated when creating the user authorization URL.',
    jsonSchemaExamples: ['i541qdcfkb4htnork0w92lnu43en99ls5a48ittv6udqgiflqon8vusojojakbq4'],
  }),
  code: Schema.String.annotate({
    description: 'The authorization code you received after the user authorized the app.',
    jsonSchemaExamples: [
      'kp8nnroja7qnx00.opyc1p76rcbyflsxbycjqfp3ub8vzsvltpzwafy9q5l45dn5fxzhe7i7a6mg1i2t8jpsa6sebdeumkzzhicskabgevrxsssec4dvjwfvhq4gs3ugghguar0voiqpfb7axsapiojoter8v3w2s5s3st84jpv2l06h667iw241xngy9c8=vu1tnjp7sz',
    ],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
  redirect_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only required if a redirect URL was supplied when you [created the user authorization URL](https://www.canva.dev/docs/apps/rest-apis/authentication/#create-the-authorization-url).\n\nMust be one of those already specified by the client. If not supplied, the first redirect_uri defined for the client will be used by default.\n',
      jsonSchemaExamples: ['https://example.com/process-auth'],
    }),
  ),
})

export type ExchangeAuthCodeRequestSchema = Schema.Schema.Type<typeof ExchangeAuthCodeRequestSchema>

export const ExchangeRefreshTokenRequestSchema = Schema.Struct({
  grant_type: Schema.Literal('refresh_token').annotate({
    description: 'For generating an access token using a refresh token.',
    jsonSchemaExamples: ['refresh_token'],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
  refresh_token: Schema.String.annotate({
    description:
      'The refresh token to be exchanged. You can copy this value from the successful response received when generating an access token.',
    jsonSchemaExamples: [
      'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
    ],
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional scope value when refreshing an access token. Separate multiple [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) with a single space between each scope.\n\nThe requested scope cannot include any permissions not already granted, so this parameter allows you to limit the scope when refreshing a token. If omitted, the scope for the token remains unchanged.\n',
      jsonSchemaExamples: ['design:meta:read'],
    }),
  ),
})

export type ExchangeRefreshTokenRequestSchema = Schema.Schema.Type<
  typeof ExchangeRefreshTokenRequestSchema
>

export const ExchangeClientCredentialsRequestSchema = Schema.Struct({
  grant_type: Schema.Literal('client_credentials').annotate({
    description:
      "For generating an access token using your app's client credentials. Only service apps can use this grant type.",
    jsonSchemaExamples: ['client_credentials'],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional scope value when generating an access token using client credentials. Separate multiple [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps) with a single space between each scope.\n\nThe requested scopes must be enabled for your app in the Developer Portal. If omitted, the token is granted all the scopes that are enabled for your app.\n',
      jsonSchemaExamples: ['service:design:meta:read'],
    }),
  ),
})

export type ExchangeClientCredentialsRequestSchema = Schema.Schema.Type<
  typeof ExchangeClientCredentialsRequestSchema
>

export const ExchangeAccessTokenRequestSchema = Schema.Union([
  (() => {
    const M0 = ExchangeAuthCodeRequestSchema
    const M1 = Schema.Struct({ grant_type: Schema.Literal('authorization_code') })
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
  })(),
  (() => {
    const M0 = ExchangeRefreshTokenRequestSchema
    const M1 = Schema.Struct({ grant_type: Schema.Literal('refresh_token') })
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
  })(),
  (() => {
    const M0 = ExchangeClientCredentialsRequestSchema
    const M1 = Schema.Struct({ grant_type: Schema.Literal('client_credentials') })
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
  })(),
])

export type ExchangeAccessTokenRequestSchema = Schema.Schema.Type<
  typeof ExchangeAccessTokenRequestSchema
>

export const ExchangeAccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description:
      'The bearer access token to use to authenticate to Canva REST API endpoints. If requested using `authorization_code` or `refresh_token`, this allows you to act on behalf of a user. If requested using `client_credentials`, this allows your service app to act on its own behalf.',
    jsonSchemaExamples: [
      'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    ],
  }),
  refresh_token: Schema.String.annotate({
    description:
      "The token that you can use to refresh the access token.\n\nThis is only returned when the access token was requested using `authorization_code` or `refresh_token`. Access tokens requested using `client_credentials` don't have a refresh token, so service apps generate a new access token instead.\n",
    jsonSchemaExamples: [
      'JABix5nolsk9k8n2r0f8nq1gw4zjo40ht6sb4i573wgdzmkwdmiy6muh897hp0bxyab276wtgqkvtob2mg9aidt5d6rcltcbcgs101',
    ],
  }),
  token_type: Schema.String.annotate({
    description: 'The token type returned. This is always `Bearer`.',
    jsonSchemaExamples: ['Bearer'],
  }),
  expires_in: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The expiry time (in seconds) for the access token.',
      jsonSchemaExamples: [14400],
    }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
      jsonSchemaExamples: ['asset:read design:meta:read design:permission:read folder:read'],
    }),
  ),
}).annotate({ description: 'Exchange auth token to access token.' })

export type ExchangeAccessTokenResponseSchema = Schema.Schema.Type<
  typeof ExchangeAccessTokenResponseSchema
>

export const IntrospectTokenRequestSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The token to introspect.',
    jsonSchemaExamples: [
      'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    ],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
})

export type IntrospectTokenRequestSchema = Schema.Schema.Type<typeof IntrospectTokenRequestSchema>

export const IntrospectTokenResponseSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description:
      'Whether the access token is active.\n\nIf `true`, the access token is valid and active. If `false`, the access token is invalid.\n',
    jsonSchemaExamples: [true],
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
      jsonSchemaExamples: ['asset:read design:meta:read design:permission:read folder:read'],
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the client that requested the token.',
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  exp: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The expiration time of the token, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        jsonSchemaExamples: [1712216144],
      }),
  ),
  iat: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'When the token was issued, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        jsonSchemaExamples: [1712201744],
      }),
  ),
  nbf: Schema.optionalKey(
    Schema.Union([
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The "not before" time of the token, which specifies the time before which the access token most not be accepted, as a [Unix timestamp](https://en.wikipedia.org/wiki/Unix_time) in seconds.',
        jsonSchemaExamples: [1712201744],
      }),
  ),
  jti: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique ID for the access token.',
      jsonSchemaExamples: ['AbC1d-efgHIJKLMN2oPqrS'],
    }),
  ),
  sub: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subject of the claim. This is the ID of the Canva user that the access token acts on behalf of.\n\nThis is an obfuscated value, so a single user has a unique ID for each app. If the same user authorizes another app, their ID in that other app is different.\n',
      jsonSchemaExamples: ['oBCdEF1Gh2i3jkLmno-pq'],
    }),
  ),
}).annotate({ description: 'Introspection result of access or refresh tokens' })

export type IntrospectTokenResponseSchema = Schema.Schema.Type<typeof IntrospectTokenResponseSchema>

export const RevokeTokensRequestSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The token to revoke.',
    jsonSchemaExamples: [
      'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
    ],
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
    }),
  ),
}).annotate({ description: 'Supply an access token or refresh token to have its lineage revoked.' })

export type RevokeTokensRequestSchema = Schema.Schema.Type<typeof RevokeTokensRequestSchema>

export const RevokeTokensResponseSchema = Schema.Struct({}).annotate({
  description: 'The response on a successful token revocation.',
})

export type RevokeTokensResponseSchema = Schema.Schema.Type<typeof RevokeTokensResponseSchema>

export const ScopeResponseSchema = Schema.String.annotate({
  description:
    'The [scopes](https://www.canva.dev/docs/apps/rest-apis/scopes/) that the token has been granted.',
  jsonSchemaExamples: ['asset:read design:meta:read design:permission:read folder:read'],
})

export type ScopeResponseSchema = Schema.Schema.Type<typeof ScopeResponseSchema>

export const ClientIdSchema = Schema.String.annotate({
  description:
    "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  jsonSchemaExamples: ['OC-FAB12-AbCdEf'],
})

export type ClientIdSchema = Schema.Schema.Type<typeof ClientIdSchema>

export const ClientSecretSchema = Schema.String.annotate({
  description:
    "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
  jsonSchemaExamples: ['cnvcaAbcdefg12345_hijklm6789'],
})

export type ClientSecretSchema = Schema.Schema.Type<typeof ClientSecretSchema>

export const UserInfoResponseSchema = Schema.Struct({
  sub: Schema.String.annotate({ description: 'Identifier for the End-User at the Issuer.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "End-User's full name in displayable form including all name parts, possibly including\ntitles and suffixes, ordered according to the End-User's locale and preferences.",
    }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Given name(s) or first name(s) of the End-User. Note that in some cultures, people can\nhave multiple given names; all can be present, with the names being separated by space\ncharacters.',
    }),
  ),
  family_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Surname(s) or last name(s) of the End-User. Note that in some cultures, people can have\nmultiple family names or no family name; all can be present, with the names being\nseparated by space characters.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        "End-User's preferred e-mail address. Its value MUST conform to the RFC 5322 [RFC5322]\naddr-spec syntax. The RP MUST NOT rely upon this value being unique, as discussed in\nSection 5.7.",
    }),
  ),
  email_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the End-User's e-mail address has been verified; otherwise false. When this\nClaim Value is true, this means that the OP took affirmative steps to ensure that this\ne-mail address was controlled by the End-User at the time the verification was\nperformed. The means by which an e-mail address is verified is context specific,\nand dependent upon the trust framework or contractual agreements within which the\nparties are operating.",
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      sub: 'UAAAAAAAAA',
      name: 'Alice Person',
      given_name: 'Alice',
      family_name: 'Person',
      email: 'alice.person@example.com',
      email_verified: true,
    },
  ],
})

export type UserInfoResponseSchema = Schema.Schema.Type<typeof UserInfoResponseSchema>

export const IntervalSchema = Schema.Literals(['day', 'week', 'month', 'year', 'never']).annotate({
  description:
    "The interval at which the usage resets. 'never' means lifetime quota that never resets.",
})

export type IntervalSchema = Schema.Schema.Type<typeof IntervalSchema>

export const FeatureIdSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9-]+\.[a-z0-9-]+$/),
).annotate({
  description:
    'Unique identification string for the feature. Need to be in `{application-id}.{feature-name}` pattern',
  jsonSchemaExamples: ['ingredient-generation.generate-image'],
})

export type FeatureIdSchema = Schema.Schema.Type<typeof FeatureIdSchema>

export const FeatureQuotaLimitSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    'The quota limit set by the caller for this feature. This limit is used to determine if usage exceeds the customer-defined threshold.\nIf not provided, we assume the usage is unlimited.\n',
})

export type FeatureQuotaLimitSchema = Schema.Schema.Type<typeof FeatureQuotaLimitSchema>

export const CreateDesignResizeJobRequestSchema = Schema.Struct({
  design_id: Schema.String.annotate({ description: 'The design ID.' }),
  design_type: DesignTypeInputSchema,
}).annotate({
  description:
    'Body parameters for starting a resize job for a design.\nIt must include a design ID, and one of the supported design type.',
})

export type CreateDesignResizeJobRequestSchema = Schema.Schema.Type<
  typeof CreateDesignResizeJobRequestSchema
>

export const DesignResizeStatusSchema = Schema.Literals([
  'in_progress',
  'success',
  'failed',
]).annotate({ description: 'Status of the design resize job.', jsonSchemaExamples: ['success'] })

export type DesignResizeStatusSchema = Schema.Schema.Type<typeof DesignResizeStatusSchema>

export const TrialInformationSchema = Schema.Struct({
  uses_remaining: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of uses remaining in the free trial.',
    jsonSchemaExamples: [0],
  }),
  upgrade_url: Schema.String.annotate({
    description: 'The URL for a user to upgrade their Canva account.',
    jsonSchemaExamples: ['https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W'],
  }),
}).annotate({
  description:
    "WARNING: Trials and trial information are a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis).\nThere might be unannounced breaking changes to this feature which won't produce a new API version.\n\nTrial information for non-qualifying users. Non-qualifying users have a limited number of\nresize uses. Once the trial is exhausted, users must upgrade to a Canva plan with premium\nfeatures (such as Canva Pro) to continue using the Resize API.",
})

export type TrialInformationSchema = Schema.Schema.Type<typeof TrialInformationSchema>

export const DesignResizeJobResultSchema = Schema.Struct({
  design: DesignSummarySchema,
  trial_information: Schema.optionalKey(TrialInformationSchema),
}).annotate({
  description:
    "Design has been created and saved to user's root\n([projects](https://www.canva.com/help/find-designs-and-folders/)) folder.",
})

export type DesignResizeJobResultSchema = Schema.Schema.Type<typeof DesignResizeJobResultSchema>

export const DesignResizeErrorCodeSchema = Schema.Literals([
  'thumbnail_generation_error',
  'design_resize_error',
  'create_design_error',
  'trial_quota_exceeded',
])

export type DesignResizeErrorCodeSchema = Schema.Schema.Type<typeof DesignResizeErrorCodeSchema>

export const DesignResizeErrorSchema = Schema.Struct({
  code: DesignResizeErrorCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of what went wrong.',
  }),
}).annotate({
  description: 'If the design resize job fails, this object provides details about the error.',
})

export type DesignResizeErrorSchema = Schema.Schema.Type<typeof DesignResizeErrorSchema>

export const DesignResizeJobSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The design resize job ID.',
    jsonSchemaExamples: ['bbd8dfcd-ead1-4871-81d5-962bfec82274'],
  }),
  status: DesignResizeStatusSchema,
  result: Schema.optionalKey(DesignResizeJobResultSchema),
  error: Schema.optionalKey(DesignResizeErrorSchema),
}).annotate({ description: 'Details about the design resize job.' })

export type DesignResizeJobSchema = Schema.Schema.Type<typeof DesignResizeJobSchema>

export const CreateDesignResizeJobResponseSchema = Schema.Struct({ job: DesignResizeJobSchema })

export type CreateDesignResizeJobResponseSchema = Schema.Schema.Type<
  typeof CreateDesignResizeJobResponseSchema
>

export const GetDesignResizeJobResponseSchema = Schema.Struct({ job: DesignResizeJobSchema })

export type GetDesignResizeJobResponseSchema = Schema.Schema.Type<
  typeof GetDesignResizeJobResponseSchema
>

export const TeamSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the Canva Team.',
    jsonSchemaExamples: ['Oi2RJILTrKk0KRhRUZozX'],
  }),
  display_name: Schema.String.annotate({
    description: 'The name of the Canva Team as shown in the Canva UI.',
    jsonSchemaExamples: ['Acme Corporation'],
  }),
  external: Schema.Boolean.annotate({
    description:
      "Is the user making the API call (the authenticated user) from the Canva Team shown?\n\n- When `true`, the user isn't in the Canva Team shown.\n- When `false`, the user is in the Canva Team shown.",
  }),
}).annotate({
  description:
    "Metadata for the Canva Team, consisting of the Team ID,\ndisplay name, and whether it's an external Canva Team.",
})

export type TeamSchema = Schema.Schema.Type<typeof TeamSchema>

export const UserProfileSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user as shown in the Canva UI.',
      jsonSchemaExamples: ['Jane Doe'],
    }),
  ),
}).annotate({
  description: 'Profile for the user, consisting of the display name and other attributes.',
})

export type UserProfileSchema = Schema.Schema.Type<typeof UserProfileSchema>

export const UsersMeResponseSchema = Schema.Struct({ team_user: TeamUserSummarySchema })

export type UsersMeResponseSchema = Schema.Schema.Type<typeof UsersMeResponseSchema>

export const UserProfileResponseSchema = Schema.Struct({ profile: UserProfileSchema })

export type UserProfileResponseSchema = Schema.Schema.Type<typeof UserProfileResponseSchema>

export const GetUserCapabilitiesResponseSchema = Schema.Struct({
  capabilities: Schema.optionalKey(Schema.Array(CapabilitySchema)),
})

export type GetUserCapabilitiesResponseSchema = Schema.Schema.Type<
  typeof GetUserCapabilitiesResponseSchema
>

export const ShareActionSchema = Schema.Struct({
  message: Schema.String.annotate({
    description:
      'The optional message users can include when sharing something with another\nuser using the Canva UI.',
    jsonSchemaExamples: ['Check this out!'],
  }),
}).annotate({ description: 'Metadata about the share event.' })

export type ShareActionSchema = Schema.Schema.Type<typeof ShareActionSchema>

export const ShareDesignNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('share_design').annotate({ jsonSchemaExamples: ['share_design'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  share_url: Schema.String.annotate({
    description:
      'A URL that the user who receives the notification can use to access the shared design.',
    jsonSchemaExamples: [
      'https://www.canva.com/api/action?token=zWiz3GqRaWVkolwSgfBa9sKbsKgfHAoxv_mjs-mlX2M',
    ],
  }),
  share: Schema.optionalKey(ShareActionSchema),
}).annotate({ description: 'The notification content for when someone shares a design.' })

export type ShareDesignNotificationContentSchema = Schema.Schema.Type<
  typeof ShareDesignNotificationContentSchema
>

export const ShareFolderNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('share_folder').annotate({ jsonSchemaExamples: ['share_folder'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  folder: FolderSummarySchema,
  share: Schema.optionalKey(ShareActionSchema),
}).annotate({ description: 'The notification content for when someone shares a folder.' })

export type ShareFolderNotificationContentSchema = Schema.Schema.Type<
  typeof ShareFolderNotificationContentSchema
>

export const CommentNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('comment').annotate({ jsonSchemaExamples: ['comment'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  comment_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to the design, focused on the new comment.\n\nThe `comment_url` property is deprecated.\nFor details of the comment event, use the `comment_event` property instead.',
      jsonSchemaExamples: [
        'https://www.canva.com/design/3WCduQdjayTcPVM/z128cqanFu7E3/edit?ui=OdllGgZ4Snnq3MD8uI10bfA',
      ],
      jsonSchemaDeprecated: true,
    }),
  ),
  comment: Schema.optionalKey(CommentEventDeprecatedSchema),
  comment_event: Schema.optionalKey(CommentEventSchema),
}).annotate({ description: 'The notification content for when someone comments on a design.' })

export type CommentNotificationContentSchema = Schema.Schema.Type<
  typeof CommentNotificationContentSchema
>

export const DesignAccessRequestedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_access_requested').annotate({
    jsonSchemaExamples: ['design_access_requested'],
  }),
  triggering_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  grant_access_url: Schema.String.annotate({
    description:
      'A URL, which is scoped only to the user that can grant the requested access to the\ndesign, that approves the requested access.',
    jsonSchemaExamples: [
      'https://www.canva.com/api/action?token=OosRN8M_eO2-QbLpUmP5JCwTMSXWfadtQYWuj9WKzoE',
    ],
  }),
}).annotate({
  description: 'The notification content for when someone requests access to a design.',
})

export type DesignAccessRequestedNotificationContentSchema = Schema.Schema.Type<
  typeof DesignAccessRequestedNotificationContentSchema
>

export const ApprovalRequestActionSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message included by the user when requesting a design approval.',
      jsonSchemaExamples: ['LGTM!'],
    }),
  ),
}).annotate({ description: 'Metadata about the design approval request.' })

export type ApprovalRequestActionSchema = Schema.Schema.Type<typeof ApprovalRequestActionSchema>

export const DesignApprovalRequestedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_approval_requested').annotate({
    jsonSchemaExamples: ['design_approval_requested'],
  }),
  triggering_user: UserSchema,
  initial_requesting_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  requested_groups: Schema.Array(GroupSchema),
  design: DesignSummarySchema,
  approve_url: Schema.String.annotate({
    description:
      'A URL, which is scoped only to the user requested to review the design, that links to\nthe design with the approval UI opened.',
    jsonSchemaExamples: [
      'https://canva.com/api/action?token=HZb0lLHaEhNkT1qQrAwoe0-8SqyXUgJ4vnHGvN2rLZ0',
    ],
  }),
  approval_request: ApprovalRequestActionSchema,
}).annotate({
  description:
    'The notification content for when someone requests a user to\n[approve a design](https://www.canva.com/help/get-approval/).',
})

export type DesignApprovalRequestedNotificationContentSchema = Schema.Schema.Type<
  typeof DesignApprovalRequestedNotificationContentSchema
>

export const ApprovalResponseActionSchema = Schema.Struct({
  approved: Schema.Boolean.annotate({
    description:
      'Whether the design was approved. When `true`, the reviewer has approved\nthe design.',
  }),
  ready_to_publish: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the design is ready to publish. When `true`, the design has been approved\nby all reviewers and can be published.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message included by a user responding to a design approval request.',
    }),
  ),
}).annotate({ description: 'Metadata about the design approval response.' })

export type ApprovalResponseActionSchema = Schema.Schema.Type<typeof ApprovalResponseActionSchema>

export const DesignApprovalResponseNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_approval_response').annotate({
    jsonSchemaExamples: ['design_approval_response'],
  }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  initial_requesting_user: TeamUserSchema,
  responding_groups: Schema.Array(GroupSchema),
  design: DesignSummarySchema,
  approval_response: ApprovalResponseActionSchema,
}).annotate({
  description: 'The notification content for when someone approves a design or gives feedback.',
})

export type DesignApprovalResponseNotificationContentSchema = Schema.Schema.Type<
  typeof DesignApprovalResponseNotificationContentSchema
>

export const DesignApprovalReviewerInvalidatedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_approval_reviewer_invalidated').annotate({
    jsonSchemaExamples: ['design_approval_reviewer_invalidated'],
  }),
  receiving_team_user: TeamUserSummarySchema,
  design: DesignSummarySchema,
}).annotate({
  description: 'The notification content for when a reviewer in a design is invalidated.',
})

export type DesignApprovalReviewerInvalidatedNotificationContentSchema = Schema.Schema.Type<
  typeof DesignApprovalReviewerInvalidatedNotificationContentSchema
>

export const DesignMentionNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('design_mention').annotate({ jsonSchemaExamples: ['design_mention'] }),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
}).annotate({
  description:
    'The notification content for when someone mentions a user in a design.\n\nThe link to the design in this notification is valid for 30 days, and can only be opened by\nthe recipient of the notification.',
})

export type DesignMentionNotificationContentSchema = Schema.Schema.Type<
  typeof DesignMentionNotificationContentSchema
>

export const TeamInviteNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('team_invite').annotate({ jsonSchemaExamples: ['team_invite'] }),
  triggering_user: UserSchema,
  receiving_user: UserSchema,
  inviting_team: TeamSchema,
}).annotate({
  description:
    'The notification content for when someone is invited to a\n[Canva team](https://www.canva.com/help/about-canva-for-teams/).',
})

export type TeamInviteNotificationContentSchema = Schema.Schema.Type<
  typeof TeamInviteNotificationContentSchema
>

export const FolderAccessRequestedNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('folder_access_requested').annotate({
    jsonSchemaExamples: ['folder_access_requested'],
  }),
  triggering_user: TeamUserSchema,
  receiving_team_user: TeamUserSchema,
  folder: FolderSummarySchema,
}).annotate({
  description: 'The notification content for when someone requests access to a folder.',
})

export type FolderAccessRequestedNotificationContentSchema = Schema.Schema.Type<
  typeof FolderAccessRequestedNotificationContentSchema
>

export const SuggestionNotificationContentSchema = Schema.Struct({
  type: Schema.Literal('suggestion'),
  triggering_user: UserSchema,
  receiving_team_user: TeamUserSchema,
  design: DesignSummarySchema,
  suggestion_event_type: SuggestionEventTypeSchema,
}).annotate({
  description:
    'The notification content when someone does one of the following actions:\n\n - Suggests edits to a design.\n - Applies or rejects a suggestion.\n - Replies to a suggestion.\n - Mentions a user in a reply to a suggestion.',
})

export type SuggestionNotificationContentSchema = Schema.Schema.Type<
  typeof SuggestionNotificationContentSchema
>

export const NotificationContentSchema = Schema.Union([
  (() => {
    const M0 = ShareDesignNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('share_design') })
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
  })(),
  (() => {
    const M0 = ShareFolderNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('share_folder') })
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
  })(),
  (() => {
    const M0 = CommentNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('comment') })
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
  })(),
  (() => {
    const M0 = DesignAccessRequestedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_access_requested') })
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
  })(),
  (() => {
    const M0 = DesignApprovalRequestedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_approval_requested') })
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
  })(),
  (() => {
    const M0 = DesignApprovalResponseNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_approval_response') })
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
  })(),
  (() => {
    const M0 = DesignApprovalReviewerInvalidatedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_approval_reviewer_invalidated') })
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
  })(),
  (() => {
    const M0 = DesignMentionNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('design_mention') })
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
  })(),
  (() => {
    const M0 = TeamInviteNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('team_invite') })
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
  })(),
  (() => {
    const M0 = FolderAccessRequestedNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('folder_access_requested') })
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
  })(),
  (() => {
    const M0 = SuggestionNotificationContentSchema
    const M1 = Schema.Struct({ type: Schema.Literal('suggestion') })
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
  })(),
]).annotate({
  description: 'The notification content object, which contains metadata about the event.',
})

export type NotificationContentSchema = Schema.Schema.Type<typeof NotificationContentSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the notification.',
    jsonSchemaExamples: ['eb595730'],
  }),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'When the notification was created, as a UNIX timestamp (in seconds\nsince the UNIX epoch).',
      jsonSchemaExamples: [1377396000],
    }),
  content: NotificationContentSchema,
})

export type NotificationSchema = Schema.Schema.Type<typeof NotificationSchema>

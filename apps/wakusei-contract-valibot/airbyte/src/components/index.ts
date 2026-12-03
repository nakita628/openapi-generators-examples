import * as v from 'valibot'

export const FusionUsageWindowSchema = v.object({
  limit: v.pipe(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    v.description('Resolved allowance; null means unlimited.'),
  ),
  used: v.pipe(
    v.nullable(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    v.description(
      'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
    ),
  ),
  windowStart: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Start of the UTC calendar window.'),
  ),
  resetsAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Exclusive end of the UTC calendar window.'),
  ),
})

export type FusionUsageWindowSchema = v.InferOutput<typeof FusionUsageWindowSchema>

export const FusionUsageReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  freeCapsApplicable: v.pipe(
    v.boolean(),
    v.description('Whether free tool-call allowances apply to this organization.'),
  ),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
})

export type FusionUsageReadSchema = v.InferOutput<typeof FusionUsageReadSchema>

export const FusionSourceEnablementStateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
})

export type FusionSourceEnablementStateSchema = v.InferOutput<
  typeof FusionSourceEnablementStateSchema
>

export const FusionSourceEnablementCreateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
})

export type FusionSourceEnablementCreateSchema = v.InferOutput<
  typeof FusionSourceEnablementCreateSchema
>

export const FusionSourceEnablementUpdateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  expectedState: FusionSourceEnablementStateSchema,
})

export type FusionSourceEnablementUpdateSchema = v.InferOutput<
  typeof FusionSourceEnablementUpdateSchema
>

export const ActorTypeSchema = v.picklist(['source', 'destination'])

export type ActorTypeSchema = v.InferOutput<typeof ActorTypeSchema>

export const FusionSourceEnablementReadSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorType: ActorTypeSchema,
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
})

export type FusionSourceEnablementReadSchema = v.InferOutput<
  typeof FusionSourceEnablementReadSchema
>

export const FusionDestinationEnablementStateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
})

export type FusionDestinationEnablementStateSchema = v.InferOutput<
  typeof FusionDestinationEnablementStateSchema
>

export const FusionDestinationEnablementCreateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
})

export type FusionDestinationEnablementCreateSchema = v.InferOutput<
  typeof FusionDestinationEnablementCreateSchema
>

export const FusionDestinationEnablementUpdateSchema = v.strictObject({
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
  expectedState: FusionDestinationEnablementStateSchema,
})

export type FusionDestinationEnablementUpdateSchema = v.InferOutput<
  typeof FusionDestinationEnablementUpdateSchema
>

export const FusionDestinationEnablementReadSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actorType: ActorTypeSchema,
  enable_agent_access: v.boolean(),
  enable_indexing: v.boolean(),
  enable_backfill: v.boolean(),
  backfill_start_time: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
      ),
    ),
  ),
})

export type FusionDestinationEnablementReadSchema = v.InferOutput<
  typeof FusionDestinationEnablementReadSchema
>

export const FusionConnectionEnablementStateSchema = v.strictObject({
  enable_indexing: v.boolean(),
})

export type FusionConnectionEnablementStateSchema = v.InferOutput<
  typeof FusionConnectionEnablementStateSchema
>

export const FusionConnectionEnablementCreateSchema = v.strictObject({
  enable_indexing: v.boolean(),
})

export type FusionConnectionEnablementCreateSchema = v.InferOutput<
  typeof FusionConnectionEnablementCreateSchema
>

export const FusionConnectionEnablementUpdateSchema = v.strictObject({
  enable_indexing: v.boolean(),
  expectedState: FusionConnectionEnablementStateSchema,
})

export type FusionConnectionEnablementUpdateSchema = v.InferOutput<
  typeof FusionConnectionEnablementUpdateSchema
>

export const FusionConnectionEnablementReadSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enable_indexing: v.boolean(),
})

export type FusionConnectionEnablementReadSchema = v.InferOutput<
  typeof FusionConnectionEnablementReadSchema
>

export const FusionEnablementResolveRequestSchema = v.strictObject({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  sourceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destinationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplaneGroupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workloadId: v.pipe(v.string(), v.minCodePoints(1)),
})

export type FusionEnablementResolveRequestSchema = v.InferOutput<
  typeof FusionEnablementResolveRequestSchema
>

export const FusionEnablementResolveResponseSchema = v.object({
  destinationEnvironment: v.record(v.string(), v.string()),
  injectAwsBootstrapCredentials: v.boolean(),
  reason: v.picklist(['rollout_disabled', 'not_enabled', 'enabled']),
})

export type FusionEnablementResolveResponseSchema = v.InferOutput<
  typeof FusionEnablementResolveResponseSchema
>

export const PrivateLinkStatusSchema = v.picklist([
  'creating',
  'pending_acceptance',
  'configuring',
  'available',
  'create_failed',
  'deleting',
  'delete_failed',
  'deleted',
])

export type PrivateLinkStatusSchema = v.InferOutput<typeof PrivateLinkStatusSchema>

export const PrivateLinkServiceTypeSchema = v.picklist(['endpoint', 'storage'])

export type PrivateLinkServiceTypeSchema = v.InferOutput<typeof PrivateLinkServiceTypeSchema>

export const WorkspaceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type WorkspaceIdSchema = v.InferOutput<typeof WorkspaceIdSchema>

export const EndpointPrivateLinkServiceConfigSchema = v.object({
  type: v.literal('endpoint'),
  name: v.pipe(
    v.string(),
    v.regex(/^com\.amazonaws\.vpce\.[a-z0-9-]+\.vpce-svc-[a-z0-9]+$/),
    v.maxCodePoints(255),
  ),
  region: v.pipe(v.string(), v.regex(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/), v.maxCodePoints(30)),
})

export type EndpointPrivateLinkServiceConfigSchema = v.InferOutput<
  typeof EndpointPrivateLinkServiceConfigSchema
>

export const StoragePrivateLinkServiceConfigSchema = v.object({
  type: v.literal('storage'),
  region: v.pipe(v.string(), v.regex(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/), v.maxCodePoints(30)),
  bucket: v.pipe(
    v.string(),
    v.regex(/^(?!.*\.\.)(?!\d+\.\d+\.\d+\.\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/),
    v.minCodePoints(3),
    v.maxCodePoints(63),
  ),
})

export type StoragePrivateLinkServiceConfigSchema = v.InferOutput<
  typeof StoragePrivateLinkServiceConfigSchema
>

export const PrivateLinkServiceConfigSchema = v.pipe(
  v.union([EndpointPrivateLinkServiceConfigSchema, StoragePrivateLinkServiceConfigSchema]),
  v.description('Variant config selected by the `type` field (endpoint or storage).'),
)

export type PrivateLinkServiceConfigSchema = v.InferOutput<typeof PrivateLinkServiceConfigSchema>

export const PrivateLinkCreateRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/), v.maxCodePoints(63)),
  serviceConfig: PrivateLinkServiceConfigSchema,
})

export type PrivateLinkCreateRequestBodySchema = v.InferOutput<
  typeof PrivateLinkCreateRequestBodySchema
>

export const PrivateLinkListRequestBodySchema = v.object({ workspaceId: WorkspaceIdSchema })

export type PrivateLinkListRequestBodySchema = v.InferOutput<
  typeof PrivateLinkListRequestBodySchema
>

export const PrivateLinkListByStatusRequestBodySchema = v.object({
  status: PrivateLinkStatusSchema,
})

export type PrivateLinkListByStatusRequestBodySchema = v.InferOutput<
  typeof PrivateLinkListByStatusRequestBodySchema
>

export const PrivateLinkIdRequestBodySchema = v.object({
  privateLinkId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: WorkspaceIdSchema,
})

export type PrivateLinkIdRequestBodySchema = v.InferOutput<typeof PrivateLinkIdRequestBodySchema>

export const PrivateLinkInternalIdRequestBodySchema = v.pipe(
  v.object({
    privateLinkId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).',
  ),
)

export type PrivateLinkInternalIdRequestBodySchema = v.InferOutput<
  typeof PrivateLinkInternalIdRequestBodySchema
>

export const PrivateLinkUpdateRequestBodySchema = v.pipe(
  v.object({
    privateLinkId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.optional(PrivateLinkStatusSchema),
    endpointId: v.optional(v.string()),
    dnsName: v.optional(v.string()),
    scopedConfigurationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    clearScopedConfigurationId: v.optional(v.boolean()),
  }),
  v.description(
    'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  ),
)

export type PrivateLinkUpdateRequestBodySchema = v.InferOutput<
  typeof PrivateLinkUpdateRequestBodySchema
>

export const PrivateLinkReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplaneRegion: v.optional(
    v.pipe(v.string(), v.description("Region where the private link's VPC endpoint is deployed.")),
  ),
  name: v.string(),
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  endpointId: v.optional(v.string()),
  dnsName: v.optional(v.string()),
  scopedConfigurationId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type PrivateLinkReadSchema = v.InferOutput<typeof PrivateLinkReadSchema>

export const PrivateLinkReadListSchema = v.object({ privateLinks: v.array(PrivateLinkReadSchema) })

export type PrivateLinkReadListSchema = v.InferOutput<typeof PrivateLinkReadListSchema>

export const ScopedConfigurationReadSchema = v.partial(
  v.object({
    id: v.string(),
    value: v.string(),
    value_name: v.string(),
    description: v.string(),
    reference_url: v.string(),
    config_key: v.string(),
    resource_id: v.string(),
    resource_name: v.string(),
    resource_type: v.string(),
    scope_id: v.string(),
    scope_type: v.string(),
    scope_name: v.string(),
    origin: v.string(),
    origin_type: v.string(),
    origin_name: v.string(),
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
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type ScopedConfigurationReadSchema = v.InferOutput<typeof ScopedConfigurationReadSchema>

export const ScopedConfigurationListRequestBodySchema = v.pipe(
  v.partial(
    v.looseObject({
      config_key: v.pipe(v.string(), v.description('Key of the configuration to filter by')),
      origin_type: v.pipe(v.string(), v.description('Type of origin to filter by')),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
  v.check((input) => Object.keys(input).length <= 1),
)

export type ScopedConfigurationListRequestBodySchema = v.InferOutput<
  typeof ScopedConfigurationListRequestBodySchema
>

export const ScopedConfigurationListResponseSchema = v.partial(
  v.object({ scopedConfigurations: v.array(ScopedConfigurationReadSchema) }),
)

export type ScopedConfigurationListResponseSchema = v.InferOutput<
  typeof ScopedConfigurationListResponseSchema
>

export const ScopedConfigurationCreateRequestBodySchema = v.object({
  value: v.string(),
  description: v.optional(v.string()),
  reference_url: v.optional(v.string()),
  config_key: v.string(),
  resource_id: v.optional(v.string()),
  resource_type: v.optional(v.string()),
  scope_id: v.string(),
  scope_type: v.string(),
  origin: v.string(),
  origin_type: v.string(),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
})

export type ScopedConfigurationCreateRequestBodySchema = v.InferOutput<
  typeof ScopedConfigurationCreateRequestBodySchema
>

export const ScopedConfigurationCreateResponseSchema = v.partial(
  v.object({ data: ScopedConfigurationReadSchema }),
)

export type ScopedConfigurationCreateResponseSchema = v.InferOutput<
  typeof ScopedConfigurationCreateResponseSchema
>

export const ScopedConfigurationContextRequestBodySchema = v.object({
  config_key: v.string(),
  resource_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  resource_type: v.string(),
  scope_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  scope_type: v.string(),
})

export type ScopedConfigurationContextRequestBodySchema = v.InferOutput<
  typeof ScopedConfigurationContextRequestBodySchema
>

export const ScopedConfigurationContextResponseSchema = v.partial(
  v.object({
    activeConfiguration: ScopedConfigurationReadSchema,
    ancestorConfigurations: v.pipe(
      v.array(ScopedConfigurationReadSchema),
      v.description(
        'List of configurations that have been created that will get overridden by the scope currently being configured.',
      ),
    ),
    descendantConfigurations: v.pipe(
      v.array(ScopedConfigurationReadSchema),
      v.description(
        'List of configurations that have been created that will override the scope currently being configured.',
      ),
    ),
  }),
)

export type ScopedConfigurationContextResponseSchema = v.InferOutput<
  typeof ScopedConfigurationContextResponseSchema
>

export const ScopedConfigurationReadRequestBodySchema = v.object({
  scopedConfigurationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ScopedConfigurationReadRequestBodySchema = v.InferOutput<
  typeof ScopedConfigurationReadRequestBodySchema
>

export const ScopedConfigurationReadResponseSchema = v.partial(
  v.object({ data: ScopedConfigurationReadSchema }),
)

export type ScopedConfigurationReadResponseSchema = v.InferOutput<
  typeof ScopedConfigurationReadResponseSchema
>

export const ScopedConfigurationUpdateRequestBodySchema = v.object({
  scopedConfigurationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  data: ScopedConfigurationCreateRequestBodySchema,
})

export type ScopedConfigurationUpdateRequestBodySchema = v.InferOutput<
  typeof ScopedConfigurationUpdateRequestBodySchema
>

export const ScopedConfigurationUpdateResponseSchema = v.partial(
  v.object({ data: ScopedConfigurationReadSchema }),
)

export type ScopedConfigurationUpdateResponseSchema = v.InferOutput<
  typeof ScopedConfigurationUpdateResponseSchema
>

export const ScopedConfigurationDeleteRequestBodySchema = v.object({
  scopedConfigurationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ScopedConfigurationDeleteRequestBodySchema = v.InferOutput<
  typeof ScopedConfigurationDeleteRequestBodySchema
>

export const ScopedConfigurationDeleteResponseSchema = v.partial(
  v.object({
    scopedConfigurationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ScopedConfigurationDeleteResponseSchema = v.InferOutput<
  typeof ScopedConfigurationDeleteResponseSchema
>

export const ConnectorRolloutStateSchema = v.picklist([
  'initialized',
  'workflow_started',
  'in_progress',
  'paused',
  'finalizing',
  'succeeded',
  'errored',
  'failed_rolled_back',
  'canceled',
])

export type ConnectorRolloutStateSchema = v.InferOutput<typeof ConnectorRolloutStateSchema>

export const ConnectorRolloutStrategySchema = v.picklist(['manual', 'automated', 'overridden'])

export type ConnectorRolloutStrategySchema = v.InferOutput<typeof ConnectorRolloutStrategySchema>

export const ConnectorRolloutActorSelectionInfoSchema = v.object({
  num_actors: v.pipe(v.number(), v.integer()),
  num_actors_eligible_or_already_pinned: v.pipe(v.number(), v.integer()),
  num_pinned_to_connector_rollout: v.pipe(v.number(), v.integer()),
})

export type ConnectorRolloutActorSelectionInfoSchema = v.InferOutput<
  typeof ConnectorRolloutActorSelectionInfoSchema
>

export const ConnectorRolloutActorSyncInfoSchema = v.object({
  actor_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  num_succeeded: v.pipe(v.number(), v.integer()),
  num_failed: v.pipe(v.number(), v.integer()),
  num_connections: v.pipe(v.number(), v.integer()),
})

export type ConnectorRolloutActorSyncInfoSchema = v.InferOutput<
  typeof ConnectorRolloutActorSyncInfoSchema
>

export const CustomerTierSchema = v.picklist(['TIER_0', 'TIER_1', 'TIER_2', 'ALL'])

export type CustomerTierSchema = v.InferOutput<typeof CustomerTierSchema>

export const ConnectorRolloutReadSchema = v.object({
  docker_repository: v.optional(v.string()),
  docker_image_tag: v.optional(v.string()),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workflow_run_id: v.optional(v.string()),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  release_candidate_version_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  initial_version_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  state: ConnectorRolloutStateSchema,
  initial_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  current_target_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  final_target_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  has_breaking_changes: v.optional(v.boolean()),
  max_step_wait_time_mins: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  ),
  updated_by: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  paused_reason: v.optional(v.string()),
  rollout_strategy: v.optional(ConnectorRolloutStrategySchema),
  actor_selection_info: v.optional(ConnectorRolloutActorSelectionInfoSchema),
  actor_syncs: v.optional(v.record(v.string(), ConnectorRolloutActorSyncInfoSchema)),
  tier: v.optional(CustomerTierSchema),
  tag: v.optional(v.string()),
})

export type ConnectorRolloutReadSchema = v.InferOutput<typeof ConnectorRolloutReadSchema>

export const ConnectorRolloutStateTerminalSchema = v.picklist([
  'succeeded',
  'failed_rolled_back',
  'canceled',
])

export type ConnectorRolloutStateTerminalSchema = v.InferOutput<
  typeof ConnectorRolloutStateTerminalSchema
>

export const ConnectorRolloutTierFilterSchema = v.partial(v.object({ tier: CustomerTierSchema }))

export type ConnectorRolloutTierFilterSchema = v.InferOutput<
  typeof ConnectorRolloutTierFilterSchema
>

export const ConnectorRolloutJobBypassFilterSchema = v.partial(
  v.object({ shouldIgnoreJobs: v.boolean() }),
)

export type ConnectorRolloutJobBypassFilterSchema = v.InferOutput<
  typeof ConnectorRolloutJobBypassFilterSchema
>

export const ConnectorRolloutFiltersSchema = v.partial(
  v.object({
    tierFilter: ConnectorRolloutTierFilterSchema,
    jobBypassFilter: ConnectorRolloutJobBypassFilterSchema,
  }),
)

export type ConnectorRolloutFiltersSchema = v.InferOutput<typeof ConnectorRolloutFiltersSchema>

export const ConnectorRolloutListRequestBodySchema = v.object({
  docker_repository: v.optional(v.string()),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutListRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutListRequestBodySchema
>

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = v.object({
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutListByActorDefinitionIdRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema
>

export const ConnectorRolloutListResponseSchema = v.partial(
  v.object({ connectorRollouts: v.array(ConnectorRolloutReadSchema) }),
)

export type ConnectorRolloutListResponseSchema = v.InferOutput<
  typeof ConnectorRolloutListResponseSchema
>

export const ConnectorRolloutReadRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutReadRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutReadRequestBodySchema
>

export const ConnectorRolloutReadResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutReadResponseSchema = v.InferOutput<
  typeof ConnectorRolloutReadResponseSchema
>

export const ConnectorRolloutStartRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workflow_run_id: v.string(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  migrate_pins: v.optional(v.boolean(), true),
})

export type ConnectorRolloutStartRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutStartRequestBodySchema
>

export const ConnectorRolloutStartResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutStartResponseSchema = v.InferOutput<
  typeof ConnectorRolloutStartResponseSchema
>

export const ActorIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('A unique identifier for an actor.'),
)

export type ActorIdSchema = v.InferOutput<typeof ActorIdSchema>

export const ConnectorRolloutRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actor_ids: v.optional(v.array(ActorIdSchema)),
  target_percentage: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
  ),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type ConnectorRolloutRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutRequestBodySchema
>

export const ConnectorRolloutResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutResponseSchema = v.InferOutput<typeof ConnectorRolloutResponseSchema>

export const ConnectorRolloutUpdateStateRequestBodySchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  docker_repository: v.optional(v.string()),
  docker_image_tag: v.optional(v.string()),
  actor_definition_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  state: ConnectorRolloutStateSchema,
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  paused_reason: v.optional(v.string()),
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type ConnectorRolloutUpdateStateRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutUpdateStateRequestBodySchema
>

export const ConnectorRolloutFinalizeRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  retain_pins_on_cancellation: v.optional(v.boolean(), true),
})

export type ConnectorRolloutFinalizeRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutFinalizeRequestBodySchema
>

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ConnectorRolloutGetActorSyncInfoRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema
>

export const ConnectorRolloutActorSyncInfoResponseSchema = v.object({
  data: v.partial(
    v.object({
      actor_selection_info: ConnectorRolloutActorSelectionInfoSchema,
      syncs: v.record(v.string(), ConnectorRolloutActorSyncInfoSchema),
    }),
  ),
})

export type ConnectorRolloutActorSyncInfoResponseSchema = v.InferOutput<
  typeof ConnectorRolloutActorSyncInfoResponseSchema
>

export const ConnectorRolloutManualRolloutResponseSchema = v.pipe(
  v.looseObject({ status: v.optional(v.string()) }),
  v.check((input) => ['data'].every((key) => key in input)),
)

export type ConnectorRolloutManualRolloutResponseSchema = v.InferOutput<
  typeof ConnectorRolloutManualRolloutResponseSchema
>

export const ConnectorRolloutManualFinalizeResponseSchema = v.pipe(
  v.looseObject({ status: v.optional(v.string()) }),
  v.check((input) => ['data'].every((key) => key in input)),
)

export type ConnectorRolloutManualFinalizeResponseSchema = v.InferOutput<
  typeof ConnectorRolloutManualFinalizeResponseSchema
>

export const ConnectorRolloutFinalizeResponseSchema = v.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutFinalizeResponseSchema = v.InferOutput<
  typeof ConnectorRolloutFinalizeResponseSchema
>

export const ConnectorRolloutManualStartRequestBodySchema = v.object({
  docker_repository: v.string(),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  updated_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  rollout_strategy: ConnectorRolloutStrategySchema,
  initial_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  final_target_rollout_pct: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(100),
    ),
  ),
  migrate_pins: v.optional(v.boolean(), true),
  filters: v.optional(ConnectorRolloutFiltersSchema),
})

export type ConnectorRolloutManualStartRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutManualStartRequestBodySchema
>

export const ConnectorRolloutManualRolloutRequestBodySchema = v.object({
  docker_repository: v.string(),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  updated_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  actor_ids: v.optional(v.array(ActorIdSchema)),
  target_percentage: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
  ),
  migrate_pins: v.optional(v.boolean(), true),
  filters: v.optional(ConnectorRolloutFiltersSchema),
})

export type ConnectorRolloutManualRolloutRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutManualRolloutRequestBodySchema
>

export const ConnectorRolloutManualFinalizeRequestBodySchema = v.object({
  docker_repository: v.string(),
  docker_image_tag: v.string(),
  actor_definition_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  updated_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: v.optional(v.string()),
  failed_reason: v.optional(v.string()),
  retain_pins_on_cancellation: v.optional(v.boolean(), true),
})

export type ConnectorRolloutManualFinalizeRequestBodySchema = v.InferOutput<
  typeof ConnectorRolloutManualFinalizeRequestBodySchema
>

export const OrganizationIsEntitledRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  feature_id: v.string(),
})

export type OrganizationIsEntitledRequestBodySchema = v.InferOutput<
  typeof OrganizationIsEntitledRequestBodySchema
>

export const OrganizationIsEntitledResponseSchema = v.object({
  feature_id: v.string(),
  is_entitled: v.boolean(),
  access_denied_reason: v.optional(v.string()),
  feature_name: v.optional(v.string()),
  value: v.optional(
    v.pipe(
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
      v.description(
        'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
      ),
    ),
  ),
  is_unlimited: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when the entitlement is a granted numeric entitlement that is unlimited.',
      ),
    ),
  ),
})

export type OrganizationIsEntitledResponseSchema = v.InferOutput<
  typeof OrganizationIsEntitledResponseSchema
>

export const GetEntitlementsByOrganizationIdRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GetEntitlementsByOrganizationIdRequestBodySchema = v.InferOutput<
  typeof GetEntitlementsByOrganizationIdRequestBodySchema
>

export const GetEntitlementsByOrganizationIdResponseSchema = v.object({
  entitlements: v.array(OrganizationIsEntitledResponseSchema),
})

export type GetEntitlementsByOrganizationIdResponseSchema = v.InferOutput<
  typeof GetEntitlementsByOrganizationIdResponseSchema
>

export const EntitlementPlanInfoSchema = v.object({ plan_id: v.string(), plan_name: v.string() })

export type EntitlementPlanInfoSchema = v.InferOutput<typeof EntitlementPlanInfoSchema>

export const ListAllEntitlementPlansResponseSchema = v.object({
  plans: v.array(EntitlementPlanInfoSchema),
})

export type ListAllEntitlementPlansResponseSchema = v.InferOutput<
  typeof ListAllEntitlementPlansResponseSchema
>

export const UpdateOrganizationEntitlementPlanRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  plan_name: v.picklist([
    'CORE',
    'STANDARD',
    'STANDARD_TRIAL',
    'PRO',
    'PARTNER',
    'POV',
    'FLEX',
    'EMBEDDED_PAYG',
    'EMBEDDED_ANNUAL_COMMITMENT',
  ]),
})

export type UpdateOrganizationEntitlementPlanRequestBodySchema = v.InferOutput<
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema
>

export const UpdateOrganizationEntitlementPlanResponseSchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  plan_name: v.string(),
})

export type UpdateOrganizationEntitlementPlanResponseSchema = v.InferOutput<
  typeof UpdateOrganizationEntitlementPlanResponseSchema
>

export const DomainVerificationCreateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  domain: v.string(),
})

export type DomainVerificationCreateRequestBodySchema = v.InferOutput<
  typeof DomainVerificationCreateRequestBodySchema
>

export const DomainVerificationResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  domain: v.string(),
  verificationMethod: v.picklist(['DNS_TXT', 'LEGACY']),
  status: v.picklist(['PENDING', 'VERIFIED', 'FAILED', 'EXPIRED']),
  dnsRecordName: v.optional(v.nullable(v.string())),
  dnsRecordValue: v.optional(v.nullable(v.string())),
  attempts: v.pipe(v.number(), v.integer()),
  expiresAt: v.optional(
    v.nullable(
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
  ),
  verifiedAt: v.optional(
    v.nullable(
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
  ),
  lastCheckedAt: v.optional(
    v.nullable(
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
  ),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type DomainVerificationResponseSchema = v.InferOutput<
  typeof DomainVerificationResponseSchema
>

export const DomainVerificationListResponseSchema = v.object({
  domainVerifications: v.array(DomainVerificationResponseSchema),
})

export type DomainVerificationListResponseSchema = v.InferOutput<
  typeof DomainVerificationListResponseSchema
>

export const AirbyteReleaseCreateRequestBodySchema = v.object({
  version: v.pipe(v.string(), v.description('Published application version, such as 2.1.0.')),
  sourceCommit: v.pipe(v.string(), v.description('Full commit SHA the release was built from.')),
  publishedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When chart publication completed.'),
  ),
})

export type AirbyteReleaseCreateRequestBodySchema = v.InferOutput<
  typeof AirbyteReleaseCreateRequestBodySchema
>

export const AirbyteReleaseReadSchema = v.object({
  version: v.pipe(v.string(), v.description('Published application version, such as 2.1.0.')),
  sourceCommit: v.pipe(v.string(), v.description('Full commit SHA the release was built from.')),
  publishedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When chart publication completed.'),
  ),
})

export type AirbyteReleaseReadSchema = v.InferOutput<typeof AirbyteReleaseReadSchema>

export const CustomerIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type CustomerIdSchema = v.InferOutput<typeof CustomerIdSchema>

export const NotificationTypeSchema = v.picklist(['slack', 'customerio'])

export type NotificationTypeSchema = v.InferOutput<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = v.object({ webhook: v.string() })

export type SlackNotificationConfigurationSchema = v.InferOutput<
  typeof SlackNotificationConfigurationSchema
>

export const CustomerioNotificationConfigurationSchema = v.object({})

export type CustomerioNotificationConfigurationSchema = v.InferOutput<
  typeof CustomerioNotificationConfigurationSchema
>

export const NotificationSchema = v.object({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: v.optional(v.boolean(), false),
  sendOnFailure: v.optional(v.boolean(), true),
  slackConfiguration: v.optional(SlackNotificationConfigurationSchema),
  customerioConfiguration: v.optional(CustomerioNotificationConfigurationSchema),
})

export type NotificationSchema = v.InferOutput<typeof NotificationSchema>

export const NotificationItemSchema = v.partial(
  v.object({
    notificationType: v.array(NotificationTypeSchema),
    slackConfiguration: SlackNotificationConfigurationSchema,
    customerioConfiguration: CustomerioNotificationConfigurationSchema,
  }),
)

export type NotificationItemSchema = v.InferOutput<typeof NotificationItemSchema>

export const NotificationSettingsSchema = v.partial(
  v.object({
    sendOnSuccess: NotificationItemSchema,
    sendOnFailure: NotificationItemSchema,
    sendOnSyncDisabled: NotificationItemSchema,
    sendOnSyncDisabledWarning: NotificationItemSchema,
    sendOnConnectionUpdate: NotificationItemSchema,
    sendOnConnectionUpdateActionRequired: NotificationItemSchema,
    sendOnBreakingChangeWarning: NotificationItemSchema,
    sendOnBreakingChangeSyncsDisabled: NotificationItemSchema,
    sendOnConnectionSyncQueued: NotificationItemSchema,
  }),
)

export type NotificationSettingsSchema = v.InferOutput<typeof NotificationSettingsSchema>

export const WebhookConfigWriteSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('human readable name for this webhook e.g. for UI display.'),
    ),
    authToken: v.pipe(
      v.string(),
      v.description(
        'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
      ),
    ),
    validationUrl: v.pipe(
      v.string(),
      v.description(
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
      ),
    ),
    customDbtHost: v.pipe(
      v.string(),
      v.description(
        'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
      ),
    ),
  }),
)

export type WebhookConfigWriteSchema = v.InferOutput<typeof WebhookConfigWriteSchema>

export const OrganizationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type OrganizationIdSchema = v.InferOutput<typeof OrganizationIdSchema>

export const WorkspaceCreateSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.email())),
  anonymousDataCollection: v.optional(v.boolean()),
  name: v.string(),
  news: v.optional(v.boolean()),
  securityUpdates: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  notificationSettings: v.optional(NotificationSettingsSchema),
  displaySetupWizard: v.optional(v.boolean()),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  webhookConfigs: v.optional(v.array(WebhookConfigWriteSchema)),
  organizationId: OrganizationIdSchema,
})

export type WorkspaceCreateSchema = v.InferOutput<typeof WorkspaceCreateSchema>

export const WorkspaceCreateWithIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.email())),
  anonymousDataCollection: v.optional(v.boolean()),
  name: v.string(),
  news: v.optional(v.boolean()),
  securityUpdates: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  notificationSettings: v.optional(NotificationSettingsSchema),
  displaySetupWizard: v.optional(v.boolean()),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  webhookConfigs: v.optional(v.array(WebhookConfigWriteSchema)),
  organizationId: v.optional(
    v.pipe(
      OrganizationIdSchema,
      v.description(
        "Required by create_if_not_exist. Absent when bootstrapping a new user's first workspace, which finds or creates the user's organization.",
      ),
    ),
  ),
})

export type WorkspaceCreateWithIdSchema = v.InferOutput<typeof WorkspaceCreateWithIdSchema>

export const NotificationTriggerSchema = v.picklist([
  'sync_success',
  'sync_failure',
  'sync_disabled',
  'sync_disabled_warning',
  'connection_update',
  'connection_update_action_required',
  'breaking_change_warning',
  'breaking_change_syncs_disabled',
  'connection_sync_queued',
])

export type NotificationTriggerSchema = v.InferOutput<typeof NotificationTriggerSchema>

export const NotificationReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  message: v.optional(v.string()),
})

export type NotificationReadSchema = v.InferOutput<typeof NotificationReadSchema>

export const WorkspaceIdRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: v.optional(v.boolean()),
})

export type WorkspaceIdRequestBodySchema = v.InferOutput<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceIdActorDefinitionRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: v.optional(v.boolean()),
  filterByUsed: v.optional(v.boolean(), false),
})

export type WorkspaceIdActorDefinitionRequestBodySchema = v.InferOutput<
  typeof WorkspaceIdActorDefinitionRequestBodySchema
>

export const PaginationSchema = v.partial(
  v.object({
    pageSize: v.pipe(v.number(), v.integer()),
    rowOffset: v.pipe(v.number(), v.integer()),
  }),
)

export type PaginationSchema = v.InferOutput<typeof PaginationSchema>

export const TagIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type TagIdSchema = v.InferOutput<typeof TagIdSchema>

export const ListConnectionsForWorkspacesRequestBodySchema = v.object({
  workspaceIds: v.array(WorkspaceIdSchema),
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  includeDeleted: v.optional(v.boolean(), false),
  tagIds: v.optional(v.array(TagIdSchema)),
})

export type ListConnectionsForWorkspacesRequestBodySchema = v.InferOutput<
  typeof ListConnectionsForWorkspacesRequestBodySchema
>

export const ListResourcesForWorkspacesRequestBodySchema = v.object({
  workspaceIds: v.array(WorkspaceIdSchema),
  includeDeleted: v.optional(v.boolean(), false),
  pagination: PaginationSchema,
  nameContains: v.optional(v.string()),
})

export type ListResourcesForWorkspacesRequestBodySchema = v.InferOutput<
  typeof ListResourcesForWorkspacesRequestBodySchema
>

export const WebhookConfigReadSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('human-readable name e.g. for display in UI')),
    ),
    customDbtHost: v.optional(
      v.pipe(v.string(), v.description('If this is a dbt Cloud webhook, this is the custom host')),
    ),
  }),
  v.description('the readable info for a webhook config; omits sensitive info e.g. auth token'),
)

export type WebhookConfigReadSchema = v.InferOutput<typeof WebhookConfigReadSchema>

export const LimitSchema = v.object({
  current: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  max: v.optional(
    v.pipe(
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
      v.description('Absent when the dimension has no limit.'),
    ),
  ),
})

export type LimitSchema = v.InferOutput<typeof LimitSchema>

export const WorkspaceLimitsSchema = v.object({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
})

export type WorkspaceLimitsSchema = v.InferOutput<typeof WorkspaceLimitsSchema>

export const WorkspaceReadSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  email: v.optional(v.pipe(v.string(), v.email())),
  name: v.string(),
  slug: v.string(),
  initialSetupComplete: v.boolean(),
  displaySetupWizard: v.optional(v.boolean()),
  anonymousDataCollection: v.optional(v.boolean()),
  news: v.optional(v.boolean()),
  securityUpdates: v.optional(v.boolean()),
  notifications: v.optional(v.array(NotificationSchema)),
  notificationSettings: v.optional(NotificationSettingsSchema),
  firstCompletedSync: v.optional(v.boolean()),
  feedbackDone: v.optional(v.boolean()),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  webhookConfigs: v.optional(v.array(WebhookConfigReadSchema)),
  organizationId: OrganizationIdSchema,
  tombstone: v.optional(v.boolean()),
  workspaceLimits: v.optional(WorkspaceLimitsSchema),
})

export type WorkspaceReadSchema = v.InferOutput<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = v.object({
  workspaces: v.array(WorkspaceReadSchema),
  total_workspace_count: v.optional(
    v.pipe(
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
      v.description(
        'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
      ),
    ),
  ),
})

export type WorkspaceReadListSchema = v.InferOutput<typeof WorkspaceReadListSchema>

export const TimeWindowRequestBodySchema = v.pipe(
  v.object({
    timeWindowInHours: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Time window value (in hours), e.g. 48'),
    ),
  }),
  v.description(
    'Input to filter workspaces with most recently running jobs within the given time window',
  ),
)

export type TimeWindowRequestBodySchema = v.InferOutput<typeof TimeWindowRequestBodySchema>

export const WorkspaceIdListSchema = v.pipe(
  v.object({ workspaceIds: v.array(WorkspaceIdSchema) }),
  v.description('List of workspace IDs'),
)

export type WorkspaceIdListSchema = v.InferOutput<typeof WorkspaceIdListSchema>

export const WorkspaceUpdateNameSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
})

export type WorkspaceUpdateNameSchema = v.InferOutput<typeof WorkspaceUpdateNameSchema>

export const WorkspaceUpdateOrganizationSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceUpdateOrganizationSchema = v.InferOutput<
  typeof WorkspaceUpdateOrganizationSchema
>

export const EmailNotificationConfigSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.description('Configures an email notification.'),
)

export type EmailNotificationConfigSchema = v.InferOutput<typeof EmailNotificationConfigSchema>

export const WebhookNotificationConfigSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean(), url: v.string() })),
  v.description('Configures a webhook notification.'),
)

export type WebhookNotificationConfigSchema = v.InferOutput<typeof WebhookNotificationConfigSchema>

export const NotificationConfigSchema = v.pipe(
  v.partial(
    v.object({ email: EmailNotificationConfigSchema, webhook: WebhookNotificationConfigSchema }),
  ),
  v.description('Configures a notification.'),
)

export type NotificationConfigSchema = v.InferOutput<typeof NotificationConfigSchema>

export const NotificationsConfigSchema = v.pipe(
  v.partial(
    v.object({
      failure: NotificationConfigSchema,
      success: NotificationConfigSchema,
      connectionUpdate: NotificationConfigSchema,
      connectionUpdateActionRequired: NotificationConfigSchema,
      syncDisabled: NotificationConfigSchema,
      syncDisabledWarning: NotificationConfigSchema,
    }),
  ),
  v.description('Configures workspace notifications.'),
)

export type NotificationsConfigSchema = v.InferOutput<typeof NotificationsConfigSchema>

export const WorkspaceUpdateSchema = v.pipe(
  v.object({
    workspaceId: WorkspaceIdSchema,
    name: v.optional(v.string()),
    email: v.optional(v.pipe(v.string(), v.email())),
    initialSetupComplete: v.optional(v.boolean()),
    displaySetupWizard: v.optional(v.boolean()),
    anonymousDataCollection: v.optional(v.boolean()),
    news: v.optional(v.boolean()),
    securityUpdates: v.optional(v.boolean()),
    notifications: v.optional(v.array(NotificationSchema)),
    notificationSettings: v.optional(NotificationSettingsSchema),
    notificationsConfig: v.optional(NotificationsConfigSchema),
    dataplaneGroupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    webhookConfigs: v.optional(
      v.pipe(
        v.nullable(v.array(WebhookConfigWriteSchema)),
        v.description(
          'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
        ),
      ),
    ),
  }),
  v.description(
    'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  ),
)

export type WorkspaceUpdateSchema = v.InferOutput<typeof WorkspaceUpdateSchema>

export const WorkspaceGetDbtJobsRequestSchema = v.pipe(
  v.object({
    workspaceId: WorkspaceIdSchema,
    dbtConfigId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
      ),
    ),
  }),
  v.description('Get the available dbt Cloud jobs associated with the given workspace config.'),
)

export type WorkspaceGetDbtJobsRequestSchema = v.InferOutput<
  typeof WorkspaceGetDbtJobsRequestSchema
>

export const DbtCloudJobInfoSchema = v.pipe(
  v.object({
    accountId: v.pipe(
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
      v.description('The account id associated with the job'),
    ),
    jobId: v.pipe(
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
      v.description('The the specific job id returned by the dbt Cloud API'),
    ),
    jobName: v.pipe(
      v.string(),
      v.description('The human-readable name of the job returned by the dbt Cloud API'),
    ),
  }),
  v.description('A dbt Cloud job'),
)

export type DbtCloudJobInfoSchema = v.InferOutput<typeof DbtCloudJobInfoSchema>

export const WorkspaceGetDbtJobsResponseSchema = v.pipe(
  v.object({ availableDbtJobs: v.array(DbtCloudJobInfoSchema) }),
  v.description('The available dbt Cloud jobs for the requested workspace config'),
)

export type WorkspaceGetDbtJobsResponseSchema = v.InferOutput<
  typeof WorkspaceGetDbtJobsResponseSchema
>

export const ConsumptionTimeWindowSchema = v.optional(
  v.picklist(['lastMonth', 'lastSixMonths', 'lastYear']),
  'lastMonth',
)

export type ConsumptionTimeWindowSchema = v.InferOutput<typeof ConsumptionTimeWindowSchema>

export const WorkspaceUsageRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type WorkspaceUsageRequestBodySchema = v.InferOutput<typeof WorkspaceUsageRequestBodySchema>

export const ConnectionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectionIdSchema = v.InferOutput<typeof ConnectionIdSchema>

export const NamespaceDefinitionTypeSchema = v.pipe(
  v.picklist(['source', 'destination', 'customformat']),
  v.description('Method used for computing final namespace in destination'),
)

export type NamespaceDefinitionTypeSchema = v.InferOutput<typeof NamespaceDefinitionTypeSchema>

export const SourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SourceIdSchema = v.InferOutput<typeof SourceIdSchema>

export const DestinationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type DestinationIdSchema = v.InferOutput<typeof DestinationIdSchema>

export const OperationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type OperationIdSchema = v.InferOutput<typeof OperationIdSchema>

export const StreamJsonSchemaSchema = v.pipe(
  v.object({}),
  v.description('Stream schema using Json Schema specs.'),
)

export type StreamJsonSchemaSchema = v.InferOutput<typeof StreamJsonSchemaSchema>

export const SyncModeSchema = v.picklist(['full_refresh', 'incremental'])

export type SyncModeSchema = v.InferOutput<typeof SyncModeSchema>

export const AirbyteStreamSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.description("Stream's name.")),
      jsonSchema: v.optional(StreamJsonSchemaSchema),
      supportedSyncModes: v.optional(v.array(SyncModeSchema)),
      sourceDefinedCursor: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
          ),
        ),
      ),
      defaultCursorField: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
          ),
        ),
      ),
      sourceDefinedPrimaryKey: v.optional(
        v.pipe(
          v.array(v.array(v.string())),
          v.description(
            'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
          ),
        ),
      ),
      namespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
          ),
        ),
      ),
      isResumable: v.optional(v.boolean()),
      isFileBased: v.optional(
        v.pipe(v.boolean(), v.description('If the stream supports FileReference.')),
      ),
    }),
    v.check((input) => ['json_schema'].every((key) => key in input)),
  ),
  v.description('the immutable schema defined by the source'),
)

export type AirbyteStreamSchema = v.InferOutput<typeof AirbyteStreamSchema>

export const DestinationSyncModeSchema = v.picklist([
  'append',
  'overwrite',
  'append_dedup',
  'overwrite_dedup',
  'update',
  'soft_delete',
])

export type DestinationSyncModeSchema = v.InferOutput<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = v.pipe(
  v.partial(v.object({ fieldPath: v.array(v.string()) })),
  v.description(
    'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  ),
)

export type SelectedFieldInfoSchema = v.InferOutput<typeof SelectedFieldInfoSchema>

export const SelectedFieldsSchema = v.pipe(
  v.array(SelectedFieldInfoSchema),
  v.description('Paths to the fields that will be included in the configured catalog.'),
)

export type SelectedFieldsSchema = v.InferOutput<typeof SelectedFieldsSchema>

export const StreamMapperTypeSchema = v.picklist([
  'hashing',
  'field-renaming',
  'row-filtering',
  'encryption',
  'field-filtering',
])

export type StreamMapperTypeSchema = v.InferOutput<typeof StreamMapperTypeSchema>

export const HashingMapperConfigurationSchema = v.object({
  fieldNameSuffix: v.pipe(
    v.string(),
    v.description('The suffix to append to the field name after hashing.'),
  ),
  method: v.pipe(
    v.picklist(['MD2', 'MD5', 'SHA-1', 'SHA-224', 'SHA-256', 'SHA-384', 'SHA-512']),
    v.description('The hashing algorithm to use.'),
  ),
  targetField: v.pipe(v.string(), v.description('The name of the field to be hashed.')),
})

export type HashingMapperConfigurationSchema = v.InferOutput<
  typeof HashingMapperConfigurationSchema
>

export const FieldFilteringMapperConfigurationSchema = v.object({
  targetField: v.pipe(v.string(), v.description('The name of the field to filter.')),
})

export type FieldFilteringMapperConfigurationSchema = v.InferOutput<
  typeof FieldFilteringMapperConfigurationSchema
>

export const FieldRenamingMapperConfigurationSchema = v.object({
  newFieldName: v.pipe(v.string(), v.description('The new name for the field after renaming.')),
  originalFieldName: v.pipe(v.string(), v.description('The current name of the field to rename.')),
})

export type FieldRenamingMapperConfigurationSchema = v.InferOutput<
  typeof FieldRenamingMapperConfigurationSchema
>

export const RowFilteringOperationTypeSchema = v.picklist(['EQUAL', 'NOT'])

export type RowFilteringOperationTypeSchema = v.InferOutput<typeof RowFilteringOperationTypeSchema>

export const RowFilteringOperationEqualSchema = v.object({
  comparisonValue: v.pipe(v.string(), v.description('The value to compare the field against.')),
  fieldName: v.pipe(v.string(), v.description('The name of the field to apply the operation on.')),
  type: RowFilteringOperationTypeSchema,
})

export type RowFilteringOperationEqualSchema = v.InferOutput<
  typeof RowFilteringOperationEqualSchema
>

type RowFilteringOperationType2 =
  | v.InferOutput<typeof RowFilteringOperationEqualSchema>
  | v.InferOutput<typeof RowFilteringOperationNotSchema>

export const RowFilteringOperationSchema: v.GenericSchema<RowFilteringOperationType2> = v.union([
  v.intersect([RowFilteringOperationEqualSchema, v.object({ type: v.literal('EQUAL') })]),
  v.intersect([v.lazy(() => RowFilteringOperationNotSchema), v.object({ type: v.literal('NOT') })]),
])

export type RowFilteringOperationSchema = v.InferOutput<typeof RowFilteringOperationSchema>

type RowFilteringOperationNotType = {
  conditions: v.InferOutput<typeof RowFilteringOperationSchema>[]
  type: v.InferOutput<typeof RowFilteringOperationTypeSchema>
}

export const RowFilteringOperationNotSchema: v.GenericSchema<RowFilteringOperationNotType> =
  v.object({
    conditions: v.pipe(
      v.pipe(v.array(v.lazy(() => RowFilteringOperationSchema)), v.minLength(1)),
      v.description('Conditions to evaluate with the NOT operator.'),
    ),
    type: RowFilteringOperationTypeSchema,
  })

export type RowFilteringOperationNotSchema = v.InferOutput<typeof RowFilteringOperationNotSchema>

export const RowFilteringMapperConfigurationSchema = v.object({
  conditions: RowFilteringOperationSchema,
})

export type RowFilteringMapperConfigurationSchema = v.InferOutput<
  typeof RowFilteringMapperConfigurationSchema
>

export const EncryptionMapperAlgorithmSchema = v.picklist(['RSA', 'AES'])

export type EncryptionMapperAlgorithmSchema = v.InferOutput<typeof EncryptionMapperAlgorithmSchema>

export const EncryptionMapperRSAConfigurationSchema = v.object({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: v.string(),
  publicKey: v.string(),
  targetField: v.string(),
})

export type EncryptionMapperRSAConfigurationSchema = v.InferOutput<
  typeof EncryptionMapperRSAConfigurationSchema
>

export const EncryptionMapperAESConfigurationSchema = v.object({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: v.string(),
  key: v.string(),
  mode: v.picklist(['CBC', 'CFB', 'OFB', 'CTR', 'GCM', 'ECB']),
  padding: v.picklist(['NoPadding', 'PKCS5Padding']),
  targetField: v.string(),
})

export type EncryptionMapperAESConfigurationSchema = v.InferOutput<
  typeof EncryptionMapperAESConfigurationSchema
>

export const EncryptionMapperConfigurationSchema = v.union([
  v.intersect([EncryptionMapperRSAConfigurationSchema, v.object({ algorithm: v.literal('RSA') })]),
  v.intersect([EncryptionMapperAESConfigurationSchema, v.object({ algorithm: v.literal('AES') })]),
])

export type EncryptionMapperConfigurationSchema = v.InferOutput<
  typeof EncryptionMapperConfigurationSchema
>

export const MapperConfigurationSchema = v.pipe(
  v.union([
    HashingMapperConfigurationSchema,
    FieldFilteringMapperConfigurationSchema,
    FieldRenamingMapperConfigurationSchema,
    RowFilteringMapperConfigurationSchema,
    EncryptionMapperConfigurationSchema,
  ]),
  v.description('The values required to configure the mapper.'),
)

export type MapperConfigurationSchema = v.InferOutput<typeof MapperConfigurationSchema>

export const ConfiguredStreamMapperSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
})

export type ConfiguredStreamMapperSchema = v.InferOutput<typeof ConfiguredStreamMapperSchema>

export const AirbyteStreamConfigurationSchema = v.pipe(
  v.strictObject({
    syncMode: SyncModeSchema,
    cursorField: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
        ),
      ),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    namespace: v.optional(v.pipe(v.string(), v.description('Namespace of the stream.'))),
    primaryKey: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
        ),
      ),
    ),
    aliasName: v.optional(
      v.pipe(v.string(), v.description('Alias name to the stream to be used in the destination')),
    ),
    selected: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
        ),
      ),
    ),
    suggested: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Does the connector suggest that this stream be enabled by default?'),
      ),
    ),
    destinationObjectName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
        ),
      ),
    ),
    includeFiles: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Should the sync move raw files from the source to the destination?'),
      ),
    ),
    fieldSelectionEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
        ),
      ),
    ),
    selectedFields: v.optional(
      v.pipe(
        SelectedFieldsSchema,
        v.description(
          'This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
        ),
      ),
    ),
    hashedFields: v.optional(
      v.pipe(
        SelectedFieldsSchema,
        v.description(
          'Fields that should be hashed before being written to the destination. Deprecated, use `mappers` instead.',
        ),
      ),
    ),
    mappers: v.optional(
      v.pipe(
        v.array(ConfiguredStreamMapperSchema),
        v.description(
          'Mappers that should be applied to the stream before writing to the destination.',
        ),
      ),
    ),
    minimumGenerationId: v.optional(
      v.pipe(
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
        v.description('The minimum generation Id of the stream'),
      ),
    ),
    generationId: v.optional(
      v.pipe(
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
        v.description('Generation Id of the stream'),
      ),
    ),
    syncId: v.optional(
      v.pipe(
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
        v.description('Sync id of the stream.'),
      ),
    ),
  }),
  v.description('the mutable part of the stream to configure the destination'),
)

export type AirbyteStreamConfigurationSchema = v.InferOutput<
  typeof AirbyteStreamConfigurationSchema
>

export const AirbyteStreamAndConfigurationSchema = v.pipe(
  v.partial(
    v.strictObject({ stream: AirbyteStreamSchema, config: AirbyteStreamConfigurationSchema }),
  ),
  v.description(
    'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  ),
)

export type AirbyteStreamAndConfigurationSchema = v.InferOutput<
  typeof AirbyteStreamAndConfigurationSchema
>

export const AirbyteCatalogSchema = v.pipe(
  v.object({ streams: v.array(AirbyteStreamAndConfigurationSchema) }),
  v.description('describes the available schema (catalog).'),
)

export type AirbyteCatalogSchema = v.InferOutput<typeof AirbyteCatalogSchema>

export const ConnectionScheduleSchema = v.pipe(
  v.object({
    units: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    timeUnit: v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
  }),
  v.description('if null, then no schedule is set.'),
)

export type ConnectionScheduleSchema = v.InferOutput<typeof ConnectionScheduleSchema>

export const ConnectionScheduleTypeSchema = v.pipe(
  v.picklist(['manual', 'basic', 'cron']),
  v.description('determine how the schedule data should be interpreted'),
)

export type ConnectionScheduleTypeSchema = v.InferOutput<typeof ConnectionScheduleTypeSchema>

export const ConnectionScheduleDataSchema = v.pipe(
  v.partial(
    v.object({
      basicSchedule: v.object({
        timeUnit: v.picklist(['minutes', 'hours', 'days', 'weeks', 'months']),
        units: v.pipe(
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
      cron: v.object({ cronExpression: v.string(), cronTimeZone: v.string() }),
    }),
  ),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type ConnectionScheduleDataSchema = v.InferOutput<typeof ConnectionScheduleDataSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['active', 'inactive', 'deprecated', 'locked']),
  v.description(
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  ),
)

export type ConnectionStatusSchema = v.InferOutput<typeof ConnectionStatusSchema>

export const ResourceRequirementsSchema = v.pipe(
  v.partial(
    v.object({
      cpu_request: v.string(),
      cpu_limit: v.string(),
      memory_request: v.string(),
      memory_limit: v.string(),
      ephemeral_storage_request: v.string(),
      ephemeral_storage_limit: v.string(),
    }),
  ),
  v.description('optional resource requirements to run workers (blank for unbounded allocations)'),
)

export type ResourceRequirementsSchema = v.InferOutput<typeof ResourceRequirementsSchema>

export const NonBreakingChangesPreferenceSchema = v.picklist([
  'ignore',
  'disable',
  'propagate_columns',
  'propagate_fully',
])

export type NonBreakingChangesPreferenceSchema = v.InferOutput<
  typeof NonBreakingChangesPreferenceSchema
>

export const SchemaChangeBackfillPreferenceSchema = v.picklist(['enabled', 'disabled'])

export type SchemaChangeBackfillPreferenceSchema = v.InferOutput<
  typeof SchemaChangeBackfillPreferenceSchema
>

export const TagSchema = v.pipe(
  v.object({
    tagId: TagIdSchema,
    workspaceId: WorkspaceIdSchema,
    name: v.string(),
    color: v.string(),
  }),
  v.description(
    'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const ConnectionReadSchema = v.object({
  connectionId: ConnectionIdSchema,
  name: v.string(),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: v.optional(v.array(OperationIdSchema)),
  syncCatalog: AirbyteCatalogSchema,
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional reason explaining the current status of the connection'),
    ),
  ),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  breakingChange: v.boolean(),
  notifySchemaChanges: v.optional(v.boolean()),
  notifySchemaChangesByEmail: v.optional(v.boolean()),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  created_at: v.optional(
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
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  workspaceId: v.optional(WorkspaceIdSchema),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  tags: v.optional(v.array(TagSchema)),
  onDemandEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      ),
    ),
  ),
  enableIndexing: v.optional(
    v.pipe(v.boolean(), v.description('Whether Fusion indexing is enabled for this connection.')),
  ),
})

export type ConnectionReadSchema = v.InferOutput<typeof ConnectionReadSchema>

export const SourceDefinitionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SourceDefinitionIdSchema = v.InferOutput<typeof SourceDefinitionIdSchema>

export const SourceConfigurationSchema = v.pipe(
  v.object({}),
  v.description(
    'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  ),
  v.metadata({ examples: [{ user: 'charles' }] }),
)

export type SourceConfigurationSchema = v.InferOutput<typeof SourceConfigurationSchema>

export const DeadlineActionSchema = v.picklist(['auto_upgrade', 'disable'])

export type DeadlineActionSchema = v.InferOutput<typeof DeadlineActionSchema>

export const ActorDefinitionBreakingChangeSchema = v.object({
  version: v.string(),
  message: v.string(),
  upgradeDeadline: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  migrationDocumentationUrl: v.string(),
  deadlineAction: v.optional(DeadlineActionSchema),
})

export type ActorDefinitionBreakingChangeSchema = v.InferOutput<
  typeof ActorDefinitionBreakingChangeSchema
>

export const ActorDefinitionVersionBreakingChangesSchema = v.object({
  upcomingBreakingChanges: v.array(ActorDefinitionBreakingChangeSchema),
  minUpgradeDeadline: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  deadlineAction: v.optional(DeadlineActionSchema),
})

export type ActorDefinitionVersionBreakingChangesSchema = v.InferOutput<
  typeof ActorDefinitionVersionBreakingChangesSchema
>

export const SupportStateSchema = v.picklist(['supported', 'unsupported', 'deprecated'])

export type SupportStateSchema = v.InferOutput<typeof SupportStateSchema>

export const ActorStatusSchema = v.pipe(
  v.picklist(['active', 'inactive']),
  v.description(
    'An actor(source/destination) is active if it has at least one active or manual connection.',
  ),
)

export type ActorStatusSchema = v.InferOutput<typeof ActorStatusSchema>

export const JobTypeSchema = v.pipe(
  v.picklist([
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ]),
  v.description('enum that describes the different types of jobs that the platform runs.'),
)

export type JobTypeSchema = v.InferOutput<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = v.pipe(
  v.strictObject({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema }),
  v.description(
    'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  ),
)

export type JobTypeResourceLimitSchema = v.InferOutput<typeof JobTypeResourceLimitSchema>

export const ScopedResourceRequirementsSchema = v.pipe(
  v.partial(
    v.strictObject({
      default: ResourceRequirementsSchema,
      jobSpecific: v.array(JobTypeResourceLimitSchema),
    }),
  ),
  v.description(
    'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  ),
)

export type ScopedResourceRequirementsSchema = v.InferOutput<
  typeof ScopedResourceRequirementsSchema
>

export const SourceReadSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: v.string(),
  sourceName: v.string(),
  icon: v.optional(v.string()),
  isVersionOverrideApplied: v.optional(v.boolean()),
  isEntitled: v.optional(v.boolean()),
  breakingChanges: v.optional(ActorDefinitionVersionBreakingChangesSchema),
  supportState: v.optional(SupportStateSchema),
  status: v.optional(ActorStatusSchema),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isDraft: v.optional(v.boolean()),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  numConnections: v.optional(v.pipe(v.number(), v.integer())),
  lastSync: v.optional(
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
  connectionJobStatuses: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('Map of job status to count of connections whose latest job has that status'),
    ),
  ),
})

export type SourceReadSchema = v.InferOutput<typeof SourceReadSchema>

export const SupportLevelSchema = v.picklist(['community', 'certified', 'archived', 'none'])

export type SupportLevelSchema = v.InferOutput<typeof SupportLevelSchema>

export const ReleaseStageSchema = v.picklist(['alpha', 'beta', 'generally_available', 'custom'])

export type ReleaseStageSchema = v.InferOutput<typeof ReleaseStageSchema>

export const ISO8601DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ISO8601DateTimeSchema = v.InferOutput<typeof ISO8601DateTimeSchema>

export const SourceDefinitionReadSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.optional(v.pipe(v.string(), v.url())),
  icon: v.optional(v.string()),
  protocolVersion: v.optional(
    v.pipe(v.string(), v.description('The Airbyte Protocol version supported by the connector')),
  ),
  custom: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is custom or not'),
  ),
  enterprise: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is an enterprise connector'),
  ),
  supportLevel: v.optional(SupportLevelSchema),
  releaseStage: v.optional(ReleaseStageSchema),
  releaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when this connector was first released, in yyyy-mm-dd format.'),
    ),
  ),
  sourceType: v.optional(v.picklist(['api', 'file', 'database', 'custom'])),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  maxSecondsBetweenMessages: v.optional(
    v.pipe(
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
      v.description(
        'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
      ),
    ),
  ),
  lastPublished: v.optional(
    v.pipe(
      ISO8601DateTimeSchema,
      v.description('The time the connector was modified in the codebase.'),
    ),
  ),
  cdkVersion: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      ),
    ),
  ),
  metrics: v.optional(v.pipe(v.object({}), v.description('Public metrics for the connector'))),
  language: v.optional(
    v.pipe(v.string(), v.description('The language the connector is written in')),
  ),
})

export type SourceDefinitionReadSchema = v.InferOutput<typeof SourceDefinitionReadSchema>

export const DestinationDefinitionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type DestinationDefinitionIdSchema = v.InferOutput<typeof DestinationDefinitionIdSchema>

export const DestinationConfigurationSchema = v.pipe(
  v.object({}),
  v.description(
    'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  ),
  v.metadata({ examples: [{ user: 'charles' }] }),
)

export type DestinationConfigurationSchema = v.InferOutput<typeof DestinationConfigurationSchema>

export const DestinationReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: v.string(),
  destinationName: v.string(),
  icon: v.optional(v.string()),
  isVersionOverrideApplied: v.optional(v.boolean()),
  isEntitled: v.optional(v.boolean()),
  breakingChanges: v.optional(ActorDefinitionVersionBreakingChangesSchema),
  supportState: v.optional(SupportStateSchema),
  status: v.optional(ActorStatusSchema),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isDraft: v.optional(v.boolean()),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  numConnections: v.optional(v.pipe(v.number(), v.integer())),
  lastSync: v.optional(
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
  connectionJobStatuses: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('Map of job status to count of connections whose latest job has that status'),
    ),
  ),
})

export type DestinationReadSchema = v.InferOutput<typeof DestinationReadSchema>

export const DestinationDefinitionReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  protocolVersion: v.optional(
    v.pipe(v.string(), v.description('The Airbyte Protocol version supported by the connector')),
  ),
  custom: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is custom or not'),
  ),
  enterprise: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the connector is an enterprise connector'),
  ),
  supportLevel: v.optional(SupportLevelSchema),
  releaseStage: v.optional(ReleaseStageSchema),
  releaseDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when this connector was first released, in yyyy-mm-dd format.'),
    ),
  ),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  lastPublished: v.optional(
    v.pipe(
      ISO8601DateTimeSchema,
      v.description('The time the connector was modified in the codebase.'),
    ),
  ),
  cdkVersion: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      ),
    ),
  ),
  metrics: v.optional(v.pipe(v.object({}), v.description('Public metrics for the connector'))),
  language: v.optional(
    v.pipe(v.string(), v.description('The language the connector is written in')),
  ),
  supportsDataActivation: v.optional(
    v.pipe(v.boolean(), v.description('Whether the connector supports data activation')),
  ),
})

export type DestinationDefinitionReadSchema = v.InferOutput<typeof DestinationDefinitionReadSchema>

export const TimeframeUsageSchema = v.object({
  timeframeStart: v.string(),
  timeframeEnd: v.string(),
  quantity: v.number(),
})

export type TimeframeUsageSchema = v.InferOutput<typeof TimeframeUsageSchema>

export const UsageBucketSchema = v.object({
  free: v.array(TimeframeUsageSchema),
  regular: v.array(TimeframeUsageSchema),
  internal: v.array(TimeframeUsageSchema),
})

export type UsageBucketSchema = v.InferOutput<typeof UsageBucketSchema>

export const ConnectionUsageReadSchema = v.object({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
})

export type ConnectionUsageReadSchema = v.InferOutput<typeof ConnectionUsageReadSchema>

export const WorkspaceUsageReadSchema = v.object({ data: v.array(ConnectionUsageReadSchema) })

export type WorkspaceUsageReadSchema = v.InferOutput<typeof WorkspaceUsageReadSchema>

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceDataWorkerAvailabilityRequestBodySchema = v.InferOutput<
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema
>

export const WorkspaceDataWorkerAvailabilityReadSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: v.pipe(
    v.boolean(),
    v.description('Whether the Data Worker capacity available to this workspace is exhausted.'),
  ),
  enforcementEnabled: v.pipe(
    v.boolean(),
    v.description(
      "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
    ),
  ),
  currentDataWorkers: v.pipe(
    v.number(),
    v.description('Data Worker usage counted against the committed capacity below.'),
  ),
  committedDataWorkers: v.pipe(
    v.number(),
    v.description('Committed Data Worker capacity available to this workspace.'),
  ),
})

export type WorkspaceDataWorkerAvailabilityReadSchema = v.InferOutput<
  typeof WorkspaceDataWorkerAvailabilityReadSchema
>

export const WorkspaceGiveFeedbackSchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedbackSchema = v.InferOutput<typeof WorkspaceGiveFeedbackSchema>

export const WebBackendWorkspaceStateSchema = v.object({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceStateSchema = v.InferOutput<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = v.object({
  hasConnections: v.boolean(),
  hasSources: v.boolean(),
  hasDestinations: v.boolean(),
})

export type WebBackendWorkspaceStateResultSchema = v.InferOutput<
  typeof WebBackendWorkspaceStateResultSchema
>

export const WebBackendConnectionStatusCountsSchema = v.object({
  running: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections currently running/syncing'),
  ),
  queued: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections currently queued and waiting to start'),
  ),
  healthy: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections with last sync succeeded'),
  ),
  failed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections with last sync failed/cancelled/incomplete'),
  ),
  paused: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections that are inactive'),
  ),
  notSynced: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of connections that have not yet synced'),
  ),
})

export type WebBackendConnectionStatusCountsSchema = v.InferOutput<
  typeof WebBackendConnectionStatusCountsSchema
>

export const SlugRequestBodySchema = v.object({ slug: v.string() })

export type SlugRequestBodySchema = v.InferOutput<typeof SlugRequestBodySchema>

export const ConnectorBuilderProjectIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectorBuilderProjectIdSchema = v.InferOutput<typeof ConnectorBuilderProjectIdSchema>

export const DeclarativeManifestSchema = v.pipe(
  v.object({}),
  v.description('Low code CDK manifest JSON object'),
)

export type DeclarativeManifestSchema = v.InferOutput<typeof DeclarativeManifestSchema>

export const DeclarativeManifestBaseImageReadSchema = v.pipe(
  v.partial(v.object({ baseImage: v.string() })),
  v.description('Base image associated with a declarative manifest'),
)

export type DeclarativeManifestBaseImageReadSchema = v.InferOutput<
  typeof DeclarativeManifestBaseImageReadSchema
>

export const ManifestVersionSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type ManifestVersionSchema = v.InferOutput<typeof ManifestVersionSchema>

export const DeclarativeManifestReadSchema = v.partial(
  v.object({
    manifest: DeclarativeManifestSchema,
    isDraft: v.boolean(),
    version: ManifestVersionSchema,
    description: v.string(),
  }),
)

export type DeclarativeManifestReadSchema = v.InferOutput<typeof DeclarativeManifestReadSchema>

export const DeclarativeManifestRequestBodySchema = v.object({
  manifest: DeclarativeManifestSchema,
})

export type DeclarativeManifestRequestBodySchema = v.InferOutput<
  typeof DeclarativeManifestRequestBodySchema
>

export const NullableActorDefinitionVersionIdSchema = v.nullable(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)

export type NullableActorDefinitionVersionIdSchema = v.InferOutput<
  typeof NullableActorDefinitionVersionIdSchema
>

export const ConnectorBuilderProjectDetailsSchema = v.object({
  name: v.string(),
  draftManifest: v.optional(DeclarativeManifestSchema),
  yamlManifest: v.optional(v.string()),
  componentsFileContent: v.optional(v.string()),
  baseActorDefinitionVersionId: v.optional(NullableActorDefinitionVersionIdSchema),
  contributionPullRequestUrl: v.optional(v.nullable(v.string())),
  contributionActorDefinitionId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type ConnectorBuilderProjectDetailsSchema = v.InferOutput<
  typeof ConnectorBuilderProjectDetailsSchema
>

export const ActorDefinitionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('A unique identifier for an actor definition.'),
)

export type ActorDefinitionIdSchema = v.InferOutput<typeof ActorDefinitionIdSchema>

export const BaseActorDefinitionVersionInfoSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  actorDefinitionId: ActorDefinitionIdSchema,
  icon: v.optional(v.string()),
  documentationUrl: v.optional(v.string()),
})

export type BaseActorDefinitionVersionInfoSchema = v.InferOutput<
  typeof BaseActorDefinitionVersionInfoSchema
>

export const ContributionInfoSchema = v.object({
  pullRequestUrl: v.string(),
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type ContributionInfoSchema = v.InferOutput<typeof ContributionInfoSchema>

export const ConnectorBuilderProjectDetailsReadSchema = v.object({
  name: v.string(),
  builderProjectId: ConnectorBuilderProjectIdSchema,
  sourceDefinitionId: v.optional(SourceDefinitionIdSchema),
  activeDeclarativeManifestVersion: v.optional(ManifestVersionSchema),
  hasDraft: v.boolean(),
  updatedAt: v.optional(
    v.pipe(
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
      v.description('Absent when reading a specific manifest version of the project.'),
    ),
  ),
  baseActorDefinitionVersionInfo: v.optional(BaseActorDefinitionVersionInfoSchema),
  contributionInfo: v.optional(ContributionInfoSchema),
  componentsFileContent: v.optional(v.string()),
})

export type ConnectorBuilderProjectDetailsReadSchema = v.InferOutput<
  typeof ConnectorBuilderProjectDetailsReadSchema
>

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  version: v.optional(ManifestVersionSchema),
})

export type ConnectorBuilderProjectIdWithWorkspaceIdSchema = v.InferOutput<
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectForkRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
})

export type ConnectorBuilderProjectForkRequestBodySchema = v.InferOutput<
  typeof ConnectorBuilderProjectForkRequestBodySchema
>

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ExistingConnectorBuilderProjectWithWorkspaceIdSchema = v.InferOutput<
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectWithWorkspaceIdSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ConnectorBuilderProjectWithWorkspaceIdSchema = v.InferOutput<
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema
>

export const BuilderProjectForDefinitionRequestBodySchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type BuilderProjectForDefinitionRequestBodySchema = v.InferOutput<
  typeof BuilderProjectForDefinitionRequestBodySchema
>

export const BuilderProjectForDefinitionResponseSchema = v.partial(
  v.object({
    builderProjectId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    workspaceId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
)

export type BuilderProjectForDefinitionResponseSchema = v.InferOutput<
  typeof BuilderProjectForDefinitionResponseSchema
>

export const ConnectorBuilderProjectTestingValuesSchema = v.pipe(
  v.object({}),
  v.description('The config blob containing the user inputs for testing'),
)

export type ConnectorBuilderProjectTestingValuesSchema = v.InferOutput<
  typeof ConnectorBuilderProjectTestingValuesSchema
>

export const ConnectorBuilderProjectReadSchema = v.object({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  declarativeManifest: v.optional(DeclarativeManifestReadSchema),
  testingValues: v.optional(ConnectorBuilderProjectTestingValuesSchema),
})

export type ConnectorBuilderProjectReadSchema = v.InferOutput<
  typeof ConnectorBuilderProjectReadSchema
>

export const ConnectorBuilderProjectReadListSchema = v.object({
  projects: v.array(ConnectorBuilderProjectDetailsReadSchema),
})

export type ConnectorBuilderProjectReadListSchema = v.InferOutput<
  typeof ConnectorBuilderProjectReadListSchema
>

export const SourceDefinitionSpecificationSchema = v.pipe(
  v.object({}),
  v.description(
    'The specification for what values are required to configure the sourceDefinition.',
  ),
  v.metadata({ examples: [{ user: { type: 'string' } }] }),
)

export type SourceDefinitionSpecificationSchema = v.InferOutput<
  typeof SourceDefinitionSpecificationSchema
>

export const DeclarativeSourceManifestSchema = v.object({
  description: v.string(),
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceManifestSchema = v.InferOutput<typeof DeclarativeSourceManifestSchema>

export const ConnectorBuilderPublishRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: v.string(),
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: v.optional(v.string()),
})

export type ConnectorBuilderPublishRequestBodySchema = v.InferOutput<
  typeof ConnectorBuilderPublishRequestBodySchema
>

export const ConnectorBuilderProjectTestingValuesUpdateSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
})

export type ConnectorBuilderProjectTestingValuesUpdateSchema = v.InferOutput<
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema
>

export const ConnectorBuilderProjectStreamReadRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: v.pipe(v.string(), v.description('Name of the stream to read')),
  customComponentsCode: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom components python code to use during source execution'),
    ),
  ),
  formGeneratedManifest: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
    ),
  ),
  recordLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
    v.description(
      'Maximum number of records that will be returned to the client from connector builder test reads',
    ),
  ),
  pageLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 5),
    v.description(
      'Maximum number of pages that will be returned to the client from connector builder test reads',
    ),
  ),
  sliceLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 5),
    v.description(
      'Maximum number of slices that will be returned to the client from connector builder test reads',
    ),
  ),
  state: v.optional(
    v.array(
      v.pipe(
        v.object({}),
        v.description('The AirbyteStateMessage object to use as the starting state for this read'),
      ),
    ),
  ),
})

export type ConnectorBuilderProjectStreamReadRequestBodySchema = v.InferOutput<
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema
>

export const ConnectorBuilderHttpRequestSchema = v.object({
  url: v.pipe(v.string(), v.description('URL that the request was sent to')),
  parameters: v.optional(
    v.pipe(
      v.object({}),
      v.description('The request parameters that were set on the HTTP request, if any'),
    ),
  ),
  body: v.optional(v.pipe(v.string(), v.description('The body of the HTTP request, if present'))),
  headers: v.optional(
    v.pipe(v.object({}), v.description('The headers of the HTTP request, if any')),
  ),
  http_method: v.pipe(
    v.picklist(['GET', 'POST', 'PUT', 'PATCH']),
    v.description('The http method of the request ("GET", "POST", "PUT", or "PATCH")'),
  ),
})

export type ConnectorBuilderHttpRequestSchema = v.InferOutput<
  typeof ConnectorBuilderHttpRequestSchema
>

export const ConnectorBuilderHttpResponseSchema = v.object({
  status: v.pipe(v.pipe(v.number(), v.integer()), v.description('The status of the response')),
  body: v.optional(v.pipe(v.string(), v.description('The body of the HTTP response, if present'))),
  headers: v.optional(
    v.pipe(v.object({}), v.description('The headers of the HTTP response, if any')),
  ),
})

export type ConnectorBuilderHttpResponseSchema = v.InferOutput<
  typeof ConnectorBuilderHttpResponseSchema
>

export const ConnectorBuilderAuxiliaryRequestSchema = v.object({
  description: v.string(),
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: v.string(),
  type: v.picklist([
    'HTTP',
    'AUTH',
    'PARENT_STREAM',
    'ASYNC_CREATE',
    'ASYNC_POLL',
    'ASYNC_ABORT',
    'ASYNC_DELETE',
  ]),
})

export type ConnectorBuilderAuxiliaryRequestSchema = v.InferOutput<
  typeof ConnectorBuilderAuxiliaryRequestSchema
>

export const ConnectorBuilderProjectStreamReadSchema = v.object({
  logs: v.pipe(
    v.array(
      v.object({
        message: v.string(),
        level: v.picklist(['INFO', 'WARN', 'ERROR', 'FATAL']),
        internal_message: v.optional(v.string()),
        stacktrace: v.optional(v.string()),
      }),
    ),
    v.description('The LOG AirbyteMessages that were emitted during the read of this slice'),
  ),
  slices: v.pipe(
    v.array(
      v.object({
        pages: v.pipe(
          v.array(
            v.object({
              records: v.pipe(
                v.array(v.object({})),
                v.description(
                  'The RECORD AirbyteMessages coming from the read operation for this page',
                ),
              ),
              request: v.optional(ConnectorBuilderHttpRequestSchema),
              response: v.optional(ConnectorBuilderHttpResponseSchema),
            }),
          ),
          v.description(
            'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
          ),
        ),
        slice_descriptor: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
            ),
          ),
        ),
        state: v.optional(
          v.array(
            v.pipe(
              v.object({}),
              v.description(
                'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
              ),
            ),
          ),
        ),
        auxiliary_requests: v.optional(
          v.pipe(
            v.array(ConnectorBuilderAuxiliaryRequestSchema),
            v.description(
              'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
            ),
          ),
        ),
      }),
    ),
    v.description(
      'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
    ),
  ),
  test_read_limit_reached: v.pipe(
    v.boolean(),
    v.description(
      'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
    ),
  ),
  auxiliary_requests: v.optional(v.array(ConnectorBuilderAuxiliaryRequestSchema)),
  inferred_schema: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
      ),
    ),
  ),
  inferred_datetime_formats: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
      ),
    ),
  ),
  latest_config_update: v.optional(
    v.pipe(
      ConnectorBuilderProjectTestingValuesSchema,
      v.description(
        'The latest configuration emitted by the platform. The connector builder uses this to update its state when a new configuration is generated, to ensure that the user always work with the latest configuration.',
      ),
    ),
  ),
})

export type ConnectorBuilderProjectStreamReadSchema = v.InferOutput<
  typeof ConnectorBuilderProjectStreamReadSchema
>

export const ConnectorBuilderProjectFullResolveRequestBodySchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  builderProjectId: v.optional(ConnectorBuilderProjectIdSchema),
  streamLimit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
    v.description(
      'Maximum number of generated streams that will be returned to the client from connector builder test reads',
    ),
  ),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectFullResolveRequestBodySchema = v.InferOutput<
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema
>

export const ConnectorBuilderResolvedManifestSchema = v.object({
  manifest: v.pipe(
    v.object({}),
    v.description(
      'The config-based connector manifest contents with $refs and $parameters resolved',
    ),
  ),
})

export type ConnectorBuilderResolvedManifestSchema = v.InferOutput<
  typeof ConnectorBuilderResolvedManifestSchema
>

export const ConnectorBuilderProjectResolveRequestBodySchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  builderProjectId: v.optional(ConnectorBuilderProjectIdSchema),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectResolveRequestBodySchema = v.InferOutput<
  typeof ConnectorBuilderProjectResolveRequestBodySchema
>

export const ConnectorBuilderCapabilitiesSchema = v.object({
  customCodeExecution: v.pipe(
    v.boolean(),
    v.description('Whether custom code execution is supported'),
  ),
})

export type ConnectorBuilderCapabilitiesSchema = v.InferOutput<
  typeof ConnectorBuilderCapabilitiesSchema
>

export const CheckContributionRequestBodySchema = v.object({
  connector_image_name: v.pipe(
    v.string(),
    v.description('The id of the connector being submitted for contribution'),
  ),
})

export type CheckContributionRequestBodySchema = v.InferOutput<
  typeof CheckContributionRequestBodySchema
>

export const CheckContributionReadSchema = v.object({
  connector_name: v.optional(
    v.pipe(v.string(), v.description('The name of the connector in Github, if it exists')),
  ),
  connector_description: v.optional(
    v.pipe(
      v.string(),
      v.description('The text description of the connector in Github, if it exists'),
    ),
  ),
  github_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The Github URL of the connector in the airbyte repository, if it exists'),
    ),
  ),
  connector_exists: v.pipe(
    v.boolean(),
    v.description('Indicates whether a connector already exists with the provided image name'),
  ),
})

export type CheckContributionReadSchema = v.InferOutput<typeof CheckContributionReadSchema>

export const GenerateContributionRequestBodySchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name of the connector being contributed, e.g. Google Sheets'),
  ),
  connector_image_name: v.pipe(
    v.string(),
    v.description('The name of the connector module, e.g. source-google-sheets'),
  ),
  connector_description: v.pipe(
    v.string(),
    v.description('Brief description of the connector and the API it integrates'),
  ),
  github_token: v.pipe(
    v.string(),
    v.description('Github Personal Access Token that should be used to create the PR'),
  ),
  manifest_yaml: v.pipe(v.string(), v.description('The connector manifest in YAML form')),
  custom_components: v.optional(
    v.pipe(
      v.string(),
      v.description('(Optional) The file contents for any custom python CDK components'),
    ),
  ),
  base_image: v.pipe(v.string(), v.description('The base image to use for the connector')),
  contribution_description: v.pipe(
    v.string(),
    v.description(
      'Message describing the content of the contribution, including any changes to the connector',
    ),
  ),
})

export type GenerateContributionRequestBodySchema = v.InferOutput<
  typeof GenerateContributionRequestBodySchema
>

export const GenerateContributionResponseSchema = v.object({
  pull_request_url: v.pipe(v.string(), v.description('URL of the PR that was created or updated')),
  actor_definition_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The definition ID of the connector that was contributed to'),
  ),
})

export type GenerateContributionResponseSchema = v.InferOutput<
  typeof GenerateContributionResponseSchema
>

export const AssistV1ProcessRequestBodySchema = v.any()

export type AssistV1ProcessRequestBodySchema = v.InferOutput<
  typeof AssistV1ProcessRequestBodySchema
>

export const AssistV1ProcessSchema = v.any()

export type AssistV1ProcessSchema = v.InferOutput<typeof AssistV1ProcessSchema>

export const SourceDefinitionIdBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdBodySchema = v.InferOutput<typeof SourceDefinitionIdBodySchema>

export const ConnectorDocumentationRequestBodySchema = v.object({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  actorId: v.optional(ActorIdSchema),
})

export type ConnectorDocumentationRequestBodySchema = v.InferOutput<
  typeof ConnectorDocumentationRequestBodySchema
>

export const ConnectorDocumentationReadSchema = v.object({ doc: v.string() })

export type ConnectorDocumentationReadSchema = v.InferOutput<
  typeof ConnectorDocumentationReadSchema
>

export const SourceDefinitionIdRequestBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBodySchema = v.InferOutput<
  typeof SourceDefinitionIdRequestBodySchema
>

export const SourceDefinitionCreateSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  connectorSpecification: v.optional(
    v.pipe(
      SourceDefinitionSpecificationSchema,
      v.description(
        'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
      ),
    ),
  ),
})

export type SourceDefinitionCreateSchema = v.InferOutput<typeof SourceDefinitionCreateSchema>

export const SourceDefinitionUpdateSchema = v.pipe(
  v.object({
    name: v.optional(v.string()),
    sourceDefinitionId: SourceDefinitionIdSchema,
    dockerImageTag: v.string(),
    resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
    workspaceId: WorkspaceIdSchema,
  }),
  v.description(
    'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  ),
)

export type SourceDefinitionUpdateSchema = v.InferOutput<typeof SourceDefinitionUpdateSchema>

export const SourceDefinitionReadListSchema = v.object({
  sourceDefinitions: v.array(SourceDefinitionReadSchema),
})

export type SourceDefinitionReadListSchema = v.InferOutput<typeof SourceDefinitionReadListSchema>

export const EnterpriseConnectorStubSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description(
      'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
    ),
  ),
  definitionId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The id of the source definition associated with the enterprise connector, if one exists',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the enterprise connector')),
  url: v.pipe(
    v.string(),
    v.description(
      'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
    ),
  ),
  icon: v.pipe(v.string(), v.description("The url of the connector's icon")),
  label: v.optional(v.pipe(v.string(), v.description('The connector\'s label (ie, "enterprise")'))),
  type: v.optional(
    v.pipe(v.string(), v.description('The connector\'s type (ie, "enterprise_source")')),
  ),
})

export type EnterpriseConnectorStubSchema = v.InferOutput<typeof EnterpriseConnectorStubSchema>

export const EnterpriseConnectorStubsReadListSchema = v.object({
  enterpriseConnectorStubs: v.pipe(
    v.array(EnterpriseConnectorStubSchema),
    v.description('A list of source stubs fetched from a JSON file.'),
  ),
})

export type EnterpriseConnectorStubsReadListSchema = v.InferOutput<
  typeof EnterpriseConnectorStubsReadListSchema
>

export const ScopeIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ScopeIdSchema = v.InferOutput<typeof ScopeIdSchema>

export const ScopeTypeSchema = v.picklist(['workspace', 'organization'])

export type ScopeTypeSchema = v.InferOutput<typeof ScopeTypeSchema>

export const CustomSourceDefinitionCreateSchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  scopeId: v.optional(ScopeIdSchema),
  scopeType: v.optional(ScopeTypeSchema),
  sourceDefinition: SourceDefinitionCreateSchema,
})

export type CustomSourceDefinitionCreateSchema = v.InferOutput<
  typeof CustomSourceDefinitionCreateSchema
>

export const SourceDefinitionIdWithWorkspaceIdSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceIdSchema = v.InferOutput<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const ActorDefinitionIdWithScopeSchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
})

export type ActorDefinitionIdWithScopeSchema = v.InferOutput<
  typeof ActorDefinitionIdWithScopeSchema
>

export const ActorDefinitionSpecSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
})

export type ActorDefinitionSpecSchema = v.InferOutput<typeof ActorDefinitionSpecSchema>

export const ActorUpdateRequestSchema = v.object({
  actorType: ActorTypeSchema,
  actorDefinitionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The actor definition ID (null for create operations, required for updates)'),
    ),
  ),
  imageName: v.pipe(v.string(), v.description('The Docker image name/repository')),
  imageTag: v.pipe(v.string(), v.description('The Docker image tag')),
})

export type ActorUpdateRequestSchema = v.InferOutput<typeof ActorUpdateRequestSchema>

export const ActorDefinitionMetadataSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the actor definition')),
    icon: v.pipe(v.string(), v.description('URL or path to the icon')),
    documentationUrl: v.pipe(v.string(), v.description('URL to the connector documentation')),
    resourceRequirements: ScopedResourceRequirementsSchema,
  }),
)

export type ActorDefinitionMetadataSchema = v.InferOutput<typeof ActorDefinitionMetadataSchema>

export const ActorDefinitionFinishRequestSchema = v.object({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  commandId: v.optional(
    v.pipe(v.string(), v.description('The command ID from the spec command that was executed')),
  ),
  workspaceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The workspace ID'),
  ),
})

export type ActorDefinitionFinishRequestSchema = v.InferOutput<
  typeof ActorDefinitionFinishRequestSchema
>

export const ResolveActorDefinitionVersionRequestBodySchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: v.string(),
})

export type ResolveActorDefinitionVersionRequestBodySchema = v.InferOutput<
  typeof ResolveActorDefinitionVersionRequestBodySchema
>

export const GetActorDefinitionVersionDefaultRequestBodySchema = v.object({
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type GetActorDefinitionVersionDefaultRequestBodySchema = v.InferOutput<
  typeof GetActorDefinitionVersionDefaultRequestBodySchema
>

export const ListDeclarativeManifestsRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type ListDeclarativeManifestsRequestBodySchema = v.InferOutput<
  typeof ListDeclarativeManifestsRequestBodySchema
>

export const DeclarativeManifestVersionReadSchema = v.object({
  version: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  isActive: v.boolean(),
  description: v.string(),
})

export type DeclarativeManifestVersionReadSchema = v.InferOutput<
  typeof DeclarativeManifestVersionReadSchema
>

export const DeclarativeManifestsReadListSchema = v.object({
  manifestVersions: v.array(DeclarativeManifestVersionReadSchema),
})

export type DeclarativeManifestsReadListSchema = v.InferOutput<
  typeof DeclarativeManifestsReadListSchema
>

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: v.boolean(),
  declarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: v.optional(v.string()),
})

export type DeclarativeSourceDefinitionCreateManifestRequestBodySchema = v.InferOutput<
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema
>

export const UpdateActiveManifestRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
})

export type UpdateActiveManifestRequestBodySchema = v.InferOutput<
  typeof UpdateActiveManifestRequestBodySchema
>

export const PrivateSourceDefinitionReadSchema = v.object({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: v.boolean(),
})

export type PrivateSourceDefinitionReadSchema = v.InferOutput<
  typeof PrivateSourceDefinitionReadSchema
>

export const PrivateSourceDefinitionReadListSchema = v.object({
  sourceDefinitions: v.array(PrivateSourceDefinitionReadSchema),
})

export type PrivateSourceDefinitionReadListSchema = v.InferOutput<
  typeof PrivateSourceDefinitionReadListSchema
>

export const OAuthConfigurationSchema = v.pipe(
  v.any(),
  v.description(
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  ),
)

export type OAuthConfigurationSchema = v.InferOutput<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = v.partial(
  v.object({
    oauthUserInputFromConnectorConfigSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
      ),
    ),
    completeOAuthOutputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
      ),
    ),
    completeOAuthServerInputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
      ),
    ),
    completeOAuthServerOutputSpecification: v.pipe(
      OAuthConfigurationSchema,
      v.description(
        "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
      ),
    ),
  }),
)

export type OAuthConfigSpecificationSchema = v.InferOutput<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = v.partial(
  v.object({
    authFlowType: v.picklist(['oauth2.0', 'oauth1.0']),
    predicateKey: v.pipe(
      v.array(v.string()),
      v.description(
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
      ),
    ),
    predicateValue: v.pipe(
      v.string(),
      v.description('Value of the predicate_key fields for the advanced auth to be applicable.'),
    ),
    oauthConfigSpecification: OAuthConfigSpecificationSchema,
  }),
)

export type AdvancedAuthSchema = v.InferOutput<typeof AdvancedAuthSchema>

export const JobConfigTypeSchema = v.picklist([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
  'refresh',
  'clear',
])

export type JobConfigTypeSchema = v.InferOutput<typeof JobConfigTypeSchema>

export const LogFormatTypeSchema = v.picklist(['formatted', 'structured'])

export type LogFormatTypeSchema = v.InferOutput<typeof LogFormatTypeSchema>

export const LogLevelSchema = v.picklist(['debug', 'error', 'info', 'trace', 'warn'])

export type LogLevelSchema = v.InferOutput<typeof LogLevelSchema>

export const LogSourceSchema = v.picklist([
  'destination',
  'source',
  'platform',
  'replication-orchestrator',
])

export type LogSourceSchema = v.InferOutput<typeof LogSourceSchema>

export const LogCallerSchema = v.partial(
  v.object({
    className: v.string(),
    methodName: v.string(),
    lineNumber: v.pipe(v.number(), v.integer()),
    threadName: v.string(),
  }),
)

export type LogCallerSchema = v.InferOutput<typeof LogCallerSchema>

export const LogEventSchema = v.object({
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  message: v.string(),
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  caller: v.optional(LogCallerSchema),
  stackTrace: v.optional(v.string()),
})

export type LogEventSchema = v.InferOutput<typeof LogEventSchema>

export const LogEventsSchema = v.object({
  events: v.array(LogEventSchema),
  version: v.optional(v.string()),
})

export type LogEventsSchema = v.InferOutput<typeof LogEventsSchema>

export const LogReadSchema = v.object({ logLines: v.array(v.string()) })

export type LogReadSchema = v.InferOutput<typeof LogReadSchema>

export const FailureOriginSchema = v.pipe(
  v.picklist([
    'source',
    'destination',
    'replication',
    'persistence',
    'airbyte_platform',
    'normalization',
    'dbt',
    'unknown',
  ]),
  v.description(
    'Indicates where the error originated. If not set, the origin of error is not well known.',
  ),
)

export type FailureOriginSchema = v.InferOutput<typeof FailureOriginSchema>

export const FailureTypeSchema = v.pipe(
  v.picklist([
    'config_error',
    'system_error',
    'manual_cancellation',
    'refresh_schema',
    'heartbeat_timeout',
    'destination_timeout',
    'transient_error',
  ]),
  v.description(
    'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  ),
)

export type FailureTypeSchema = v.InferOutput<typeof FailureTypeSchema>

export const StreamDescriptorSchema = v.object({
  name: v.string(),
  namespace: v.optional(v.string()),
})

export type StreamDescriptorSchema = v.InferOutput<typeof StreamDescriptorSchema>

export const FailureReasonSchema = v.object({
  failureOrigin: v.optional(FailureOriginSchema),
  failureType: v.optional(FailureTypeSchema),
  externalMessage: v.optional(v.string()),
  internalMessage: v.optional(v.string()),
  stacktrace: v.optional(v.string()),
  retryable: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
      ),
    ),
  ),
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  fromTraceMessage: v.optional(v.boolean()),
  streamDescriptor: v.optional(StreamDescriptorSchema),
})

export type FailureReasonSchema = v.InferOutput<typeof FailureReasonSchema>

export const SynchronousJobReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configType: JobConfigTypeSchema,
  configId: v.optional(
    v.pipe(v.string(), v.description('only present if a config id was provided.')),
  ),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  endedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  succeeded: v.boolean(),
  connectorConfigurationUpdated: v.optional(v.boolean(), false),
  logType: v.optional(LogFormatTypeSchema),
  logs: v.optional(v.union([LogEventsSchema, LogReadSchema])),
  failureReason: v.optional(FailureReasonSchema),
})

export type SynchronousJobReadSchema = v.InferOutput<typeof SynchronousJobReadSchema>

export const SourceDefinitionSpecificationReadSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  documentationUrl: v.optional(v.string()),
  connectionSpecification: v.optional(SourceDefinitionSpecificationSchema),
  advancedAuth: v.optional(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: v.optional(v.boolean()),
  jobInfo: SynchronousJobReadSchema,
})

export type SourceDefinitionSpecificationReadSchema = v.InferOutput<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceIdRequestBodySchema = v.object({ sourceId: SourceIdSchema })

export type SourceIdRequestBodySchema = v.InferOutput<typeof SourceIdRequestBodySchema>

export const SourceIdWithSecretCoordinatesRequestBodySchema = v.object({
  sourceId: SourceIdSchema,
  includeSecretCoordinates: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
    ),
  ),
})

export type SourceIdWithSecretCoordinatesRequestBodySchema = v.InferOutput<
  typeof SourceIdWithSecretCoordinatesRequestBodySchema
>

export const SourceCloneConfigurationSchema = v.partial(
  v.object({ connectionConfiguration: SourceConfigurationSchema, name: v.string() }),
)

export type SourceCloneConfigurationSchema = v.InferOutput<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = v.pipe(
  v.object({
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: v.optional(SourceCloneConfigurationSchema),
  }),
  v.description(
    'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  ),
)

export type SourceCloneRequestBodySchema = v.InferOutput<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = v.object({
  sourceId: v.optional(SourceIdSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfigSchema = v.InferOutput<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  createAsDraft: v.optional(v.boolean(), false),
})

export type SourceCreateSchema = v.InferOutput<typeof SourceCreateSchema>

export const WorkloadPrioritySchema = v.picklist(['high', 'default'])

export type WorkloadPrioritySchema = v.InferOutput<typeof WorkloadPrioritySchema>

export const SourceDiscoverSchemaRequestBodySchema = v.object({
  sourceId: SourceIdSchema,
  connectionId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  disable_cache: v.optional(v.boolean()),
  priority: v.optional(WorkloadPrioritySchema),
})

export type SourceDiscoverSchemaRequestBodySchema = v.InferOutput<
  typeof SourceDiscoverSchemaRequestBodySchema
>

export const DestinationDiscoverSchemaRequestBodySchema = v.object({
  destinationId: DestinationIdSchema,
  disableCache: v.optional(v.boolean()),
})

export type DestinationDiscoverSchemaRequestBodySchema = v.InferOutput<
  typeof DestinationDiscoverSchemaRequestBodySchema
>

export const PostprocessDiscoveredCatalogRequestBodySchema = v.object({
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PostprocessDiscoveredCatalogRequestBodySchema = v.InferOutput<
  typeof PostprocessDiscoveredCatalogRequestBodySchema
>

export const FieldNameSchema = v.pipe(
  v.array(v.string()),
  v.description('A field name is a list of strings that form the path to the field.'),
)

export type FieldNameSchema = v.InferOutput<typeof FieldNameSchema>

export const FieldSchemaSchema = v.pipe(
  v.object({}),
  v.description('JSONSchema representation of the field'),
)

export type FieldSchemaSchema = v.InferOutput<typeof FieldSchemaSchema>

export const FieldAddSchema = v.partial(v.object({ schema: FieldSchemaSchema }))

export type FieldAddSchema = v.InferOutput<typeof FieldAddSchema>

export const FieldRemoveSchema = v.partial(v.object({ schema: FieldSchemaSchema }))

export type FieldRemoveSchema = v.InferOutput<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = v.object({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdateSchema = v.InferOutput<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = v.pipe(
  v.object({
    transformType: v.picklist(['add_field', 'remove_field', 'update_field_schema']),
    fieldName: FieldNameSchema,
    breaking: v.boolean(),
    addField: v.optional(FieldAddSchema),
    removeField: v.optional(FieldRemoveSchema),
    updateFieldSchema: v.optional(FieldSchemaUpdateSchema),
  }),
  v.description('Describes the difference in a field between two Streams.'),
)

export type FieldTransformSchema = v.InferOutput<typeof FieldTransformSchema>

export const StreamAttributePrimaryKeyUpdateSchema = v.partial(
  v.object({ oldPrimaryKey: v.array(FieldNameSchema), newPrimaryKey: v.array(FieldNameSchema) }),
)

export type StreamAttributePrimaryKeyUpdateSchema = v.InferOutput<
  typeof StreamAttributePrimaryKeyUpdateSchema
>

export const StreamAttributeTransformSchema = v.pipe(
  v.object({
    transformType: v.literal('update_primary_key'),
    breaking: v.boolean(),
    updatePrimaryKey: v.optional(StreamAttributePrimaryKeyUpdateSchema),
  }),
  v.description('Describes the difference in an attribute between two Streams.'),
)

export type StreamAttributeTransformSchema = v.InferOutput<typeof StreamAttributeTransformSchema>

export const StreamTransformSchema = v.object({
  transformType: v.picklist(['add_stream', 'remove_stream', 'update_stream']),
  streamDescriptor: StreamDescriptorSchema,
  updateStream: v.optional(
    v.object({
      fieldTransforms: v.pipe(
        v.array(FieldTransformSchema),
        v.description('list of field transformations. order does not matter.'),
      ),
      streamAttributeTransforms: v.pipe(
        v.array(StreamAttributeTransformSchema),
        v.description('list of stream attribute transformations. order does not matter.'),
      ),
    }),
  ),
})

export type StreamTransformSchema = v.InferOutput<typeof StreamTransformSchema>

export const CatalogDiffSchema = v.pipe(
  v.object({
    transforms: v.pipe(
      v.array(StreamTransformSchema),
      v.description('list of stream transformations. order does not matter.'),
    ),
  }),
  v.description('Describes the difference between two Airbyte catalogs.'),
)

export type CatalogDiffSchema = v.InferOutput<typeof CatalogDiffSchema>

export const PostprocessDiscoveredCatalogResultSchema = v.partial(
  v.object({ appliedDiff: CatalogDiffSchema }),
)

export type PostprocessDiscoveredCatalogResultSchema = v.InferOutput<
  typeof PostprocessDiscoveredCatalogResultSchema
>

export const PartialSourceUpdateSchema = v.object({
  sourceId: SourceIdSchema,
  connectionConfiguration: v.optional(SourceConfigurationSchema),
  name: v.optional(v.string()),
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type PartialSourceUpdateSchema = v.InferOutput<typeof PartialSourceUpdateSchema>

export const SourceUpdateSchema = v.object({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: v.string(),
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type SourceUpdateSchema = v.InferOutput<typeof SourceUpdateSchema>

export const SourceMetadataSchema = v.object({ workspaceName: v.string() })

export type SourceMetadataSchema = v.InferOutput<typeof SourceMetadataSchema>

export const SourceReadWithMetadataSchema = v.intersect([
  SourceReadSchema,
  v.object({ metadata: SourceMetadataSchema }),
])

export type SourceReadWithMetadataSchema = v.InferOutput<typeof SourceReadWithMetadataSchema>

export const ActorListSortKeySchema = v.pipe(
  v.picklist([
    'actorName_asc',
    'actorName_desc',
    'actorDefinitionName_asc',
    'actorDefinitionName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ]),
  v.description('Available sort keys for actor list pagination'),
)

export type ActorListSortKeySchema = v.InferOutput<typeof ActorListSortKeySchema>

export const ActorListFiltersSchema = v.partial(
  v.object({
    states: v.pipe(
      v.array(ActorStatusSchema),
      v.description('Filter connections by their active/inactive state'),
    ),
    searchTerm: v.pipe(
      v.string(),
      v.description(
        'Search term to filter connections by name, source name, destination name, etc.',
      ),
    ),
  }),
)

export type ActorListFiltersSchema = v.InferOutput<typeof ActorListFiltersSchema>

export const ActorListCursorPaginatedRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  cursor: v.optional(ConnectionIdSchema),
  sortKey: v.optional(
    v.pipe(ActorListSortKeySchema, v.description('Sort key that determines the order of results')),
  ),
  filters: v.optional(
    v.pipe(ActorListFiltersSchema, v.description('Filters for list of of results')),
  ),
  pageSize: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of actors to return in the list'),
    ),
  ),
})

export type ActorListCursorPaginatedRequestBodySchema = v.InferOutput<
  typeof ActorListCursorPaginatedRequestBodySchema
>

export const SourceSnippetReadSchema = v.object({
  sourceId: SourceIdSchema,
  name: v.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: v.string(),
  icon: v.optional(v.string()),
})

export type SourceSnippetReadSchema = v.InferOutput<typeof SourceSnippetReadSchema>

export const SourceReadListSchema = v.object({
  sources: v.array(SourceReadSchema),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  num_connections: v.optional(v.pipe(v.number(), v.integer())),
})

export type SourceReadListSchema = v.InferOutput<typeof SourceReadListSchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    sourceId: v.optional(SourceIdSchema),
    connectorVersion: v.optional(v.string()),
    configurationHash: v.optional(v.string()),
  }),
  v.description('to write this requested object to database.'),
)

export type SourceDiscoverSchemaWriteRequestBodySchema = v.InferOutput<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const DestinationOperationSchema = v.object({
  objectName: v.string(),
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  matchingKeys: v.optional(v.array(FieldNameSchema)),
})

export type DestinationOperationSchema = v.InferOutput<typeof DestinationOperationSchema>

export const DestinationCatalogSchema = v.object({
  operations: v.array(DestinationOperationSchema),
})

export type DestinationCatalogSchema = v.InferOutput<typeof DestinationCatalogSchema>

export const DestinationDiscoverSchemaWriteRequestBodySchema = v.pipe(
  v.object({
    catalog: DestinationCatalogSchema,
    destinationId: v.optional(DestinationIdSchema),
    connectorVersion: v.optional(v.string()),
    configurationHash: v.optional(v.string()),
  }),
  v.description('write this requested object to the database'),
)

export type DestinationDiscoverSchemaWriteRequestBodySchema = v.InferOutput<
  typeof DestinationDiscoverSchemaWriteRequestBodySchema
>

export const SourceDiscoverSchemaReadSchema = v.pipe(
  v.partial(
    v.object({
      catalog: AirbyteCatalogSchema,
      jobInfo: SynchronousJobReadSchema,
      catalogId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      catalogDiff: CatalogDiffSchema,
      breakingChange: v.boolean(),
      connectionStatus: ConnectionStatusSchema,
    }),
  ),
  v.description(
    'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  ),
)

export type SourceDiscoverSchemaReadSchema = v.InferOutput<typeof SourceDiscoverSchemaReadSchema>

export const DestinationDiscoverReadSchema = v.object({
  catalog: DestinationCatalogSchema,
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DestinationDiscoverReadSchema = v.InferOutput<typeof DestinationDiscoverReadSchema>

export const SourceAutoPropagateChangeSchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    catalogId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  ),
)

export type SourceAutoPropagateChangeSchema = v.InferOutput<typeof SourceAutoPropagateChangeSchema>

export const SourceSearchSchema = v.partial(
  v.object({
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    workspaceId: WorkspaceIdSchema,
    connectionConfiguration: SourceConfigurationSchema,
    name: v.string(),
    sourceName: v.string(),
  }),
)

export type SourceSearchSchema = v.InferOutput<typeof SourceSearchSchema>

export const DestinationDefinitionIdRequestBodySchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBodySchema = v.InferOutput<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionSpecificationSchema = v.pipe(
  v.object({}),
  v.description(
    'The specification for what values are required to configure the destinationDefinition.',
  ),
  v.metadata({ examples: [{ user: { type: 'string' } }] }),
)

export type DestinationDefinitionSpecificationSchema = v.InferOutput<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionCreateSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.pipe(v.string(), v.url()),
  icon: v.optional(v.string()),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  connectorSpecification: v.optional(
    v.pipe(
      DestinationDefinitionSpecificationSchema,
      v.description(
        'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
      ),
    ),
  ),
})

export type DestinationDefinitionCreateSchema = v.InferOutput<
  typeof DestinationDefinitionCreateSchema
>

export const DestinationDefinitionUpdateSchema = v.object({
  name: v.optional(v.string()),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: v.string(),
  resourceRequirements: v.optional(ScopedResourceRequirementsSchema),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionUpdateSchema = v.InferOutput<
  typeof DestinationDefinitionUpdateSchema
>

export const DestinationDefinitionReadListSchema = v.object({
  destinationDefinitions: v.array(DestinationDefinitionReadSchema),
})

export type DestinationDefinitionReadListSchema = v.InferOutput<
  typeof DestinationDefinitionReadListSchema
>

export const CustomDestinationDefinitionCreateSchema = v.object({
  workspaceId: v.optional(WorkspaceIdSchema),
  destinationDefinition: DestinationDefinitionCreateSchema,
  scopeId: v.optional(ScopeIdSchema),
  scopeType: v.optional(ScopeTypeSchema),
})

export type CustomDestinationDefinitionCreateSchema = v.InferOutput<
  typeof CustomDestinationDefinitionCreateSchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceIdSchema = v.InferOutput<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const PrivateDestinationDefinitionReadSchema = v.object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: v.boolean(),
})

export type PrivateDestinationDefinitionReadSchema = v.InferOutput<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = v.object({
  destinationDefinitions: v.array(PrivateDestinationDefinitionReadSchema),
})

export type PrivateDestinationDefinitionReadListSchema = v.InferOutput<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationReadSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: v.optional(v.string()),
  connectionSpecification: v.optional(DestinationDefinitionSpecificationSchema),
  advancedAuth: v.optional(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: v.optional(v.boolean()),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: v.optional(v.array(DestinationSyncModeSchema)),
})

export type DestinationDefinitionSpecificationReadSchema = v.InferOutput<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationIdRequestBodySchema = v.object({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBodySchema = v.InferOutput<typeof DestinationIdRequestBodySchema>

export const DestinationCoreConfigSchema = v.object({
  destinationId: v.optional(DestinationIdSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfigSchema = v.InferOutput<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  createAsDraft: v.optional(v.boolean(), false),
})

export type DestinationCreateSchema = v.InferOutput<typeof DestinationCreateSchema>

export const DestinationUpdateSchema = v.object({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: v.string(),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type DestinationUpdateSchema = v.InferOutput<typeof DestinationUpdateSchema>

export const PartialDestinationUpdateSchema = v.partial(
  v.object({
    destinationId: DestinationIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    name: v.string(),
    resourceAllocation: ScopedResourceRequirementsSchema,
  }),
)

export type PartialDestinationUpdateSchema = v.InferOutput<typeof PartialDestinationUpdateSchema>

export const DestinationCloneConfigurationSchema = v.partial(
  v.object({ connectionConfiguration: DestinationConfigurationSchema, name: v.string() }),
)

export type DestinationCloneConfigurationSchema = v.InferOutput<
  typeof DestinationCloneConfigurationSchema
>

export const DestinationCloneRequestBodySchema = v.pipe(
  v.object({
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: v.optional(DestinationCloneConfigurationSchema),
  }),
  v.description(
    'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  ),
)

export type DestinationCloneRequestBodySchema = v.InferOutput<
  typeof DestinationCloneRequestBodySchema
>

export const DestinationSnippetReadSchema = v.object({
  destinationId: DestinationIdSchema,
  name: v.string(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: v.string(),
  icon: v.optional(v.string()),
})

export type DestinationSnippetReadSchema = v.InferOutput<typeof DestinationSnippetReadSchema>

export const DestinationReadListSchema = v.object({
  destinations: v.array(DestinationReadSchema),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  num_connections: v.optional(v.pipe(v.number(), v.integer())),
})

export type DestinationReadListSchema = v.InferOutput<typeof DestinationReadListSchema>

export const DestinationSearchSchema = v.partial(
  v.object({
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    workspaceId: WorkspaceIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    name: v.string(),
    destinationName: v.string(),
  }),
)

export type DestinationSearchSchema = v.InferOutput<typeof DestinationSearchSchema>

export const ActorDefinitionVersionIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ActorDefinitionVersionIdSchema = v.InferOutput<typeof ActorDefinitionVersionIdSchema>

export const ConnectorIPCOptionsSchema = v.pipe(
  v.object({}),
  v.description('Connector IPC Options.'),
)

export type ConnectorIPCOptionsSchema = v.InferOutput<typeof ConnectorIPCOptionsSchema>

export const ActorDefinitionVersionReadSchema = v.object({
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  supportsRefreshes: v.boolean(),
  isVersionOverrideApplied: v.boolean(),
  supportLevel: v.optional(SupportLevelSchema),
  supportState: SupportStateSchema,
  breakingChanges: v.optional(ActorDefinitionVersionBreakingChangesSchema),
  lastPublished: v.optional(
    v.pipe(
      ISO8601DateTimeSchema,
      v.description('The time the connector was modified in the codebase.'),
    ),
  ),
  cdkVersion: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      ),
    ),
  ),
  supportsFileTransfer: v.boolean(),
  supportsDataActivation: v.boolean(),
  connectorIPCOptions: v.optional(ConnectorIPCOptionsSchema),
})

export type ActorDefinitionVersionReadSchema = v.InferOutput<
  typeof ActorDefinitionVersionReadSchema
>

export const ResolveActorDefinitionVersionResponseSchema = v.object({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  supportRefreshes: v.boolean(),
  supportFileTransfer: v.boolean(),
  supportDataActivation: v.boolean(),
  connectorIPCOptions: v.optional(ConnectorIPCOptionsSchema),
})

export type ResolveActorDefinitionVersionResponseSchema = v.InferOutput<
  typeof ResolveActorDefinitionVersionResponseSchema
>

export const ConnectionIdRequestBodySchema = v.object({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBodySchema = v.InferOutput<typeof ConnectionIdRequestBodySchema>

export const JobIdSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type JobIdSchema = v.InferOutput<typeof JobIdSchema>

export const ConnectionAndJobIdRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionAndJobIdRequestBodySchema = v.InferOutput<
  typeof ConnectionAndJobIdRequestBodySchema
>

export const ConnectionUptimeHistoryRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: v.optional(v.pipe(v.number(), v.integer())),
})

export type ConnectionUptimeHistoryRequestBodySchema = v.InferOutput<
  typeof ConnectionUptimeHistoryRequestBodySchema
>

export const ConnectionDataHistoryRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: v.pipe(v.number(), v.integer()),
})

export type ConnectionDataHistoryRequestBodySchema = v.InferOutput<
  typeof ConnectionDataHistoryRequestBodySchema
>

export const ConnectionStreamHistoryRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  timezone: v.string(),
})

export type ConnectionStreamHistoryRequestBodySchema = v.InferOutput<
  typeof ConnectionStreamHistoryRequestBodySchema
>

export const ConnectionLastJobPerStreamRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
})

export type ConnectionLastJobPerStreamRequestBodySchema = v.InferOutput<
  typeof ConnectionLastJobPerStreamRequestBodySchema
>

export const ConnectionStreamSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
})

export type ConnectionStreamSchema = v.InferOutput<typeof ConnectionStreamSchema>

export const ConnectionStreamRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  streams: v.array(ConnectionStreamSchema),
})

export type ConnectionStreamRequestBodySchema = v.InferOutput<
  typeof ConnectionStreamRequestBodySchema
>

export const RefreshModeSchema = v.picklist(['Truncate', 'Merge'])

export type RefreshModeSchema = v.InferOutput<typeof RefreshModeSchema>

export const ConnectionStreamRefreshRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  streams: v.optional(v.array(ConnectionStreamSchema)),
})

export type ConnectionStreamRefreshRequestBodySchema = v.InferOutput<
  typeof ConnectionStreamRefreshRequestBodySchema
>

export const DbMigrationRequestBodySchema = v.object({ database: v.string() })

export type DbMigrationRequestBodySchema = v.InferOutput<typeof DbMigrationRequestBodySchema>

export const WebBackendConnectionRequestBodySchema = v.object({
  withRefreshedCatalog: v.optional(v.boolean()),
  connectionId: ConnectionIdSchema,
})

export type WebBackendConnectionRequestBodySchema = v.InferOutput<
  typeof WebBackendConnectionRequestBodySchema
>

export const ConnectionCreateSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: v.optional(v.array(OperationIdSchema)),
  syncCatalog: v.optional(AirbyteCatalogSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  notifySchemaChanges: v.optional(v.boolean()),
  notifySchemaChangesByEmail: v.optional(v.boolean()),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  tags: v.optional(v.array(TagSchema)),
  onDemandEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    ),
  ),
  enableIndexing: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
    ),
  ),
})

export type ConnectionCreateSchema = v.InferOutput<typeof ConnectionCreateSchema>

export const OperatorTypeSchema = v.picklist(['normalization', 'dbt', 'webhook'])

export type OperatorTypeSchema = v.InferOutput<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = v.partial(
  v.object({
    webhookConfigId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the webhook configs to use from the workspace.'),
    ),
    webhookType: v.literal('dbtCloud'),
    dbtCloud: v.object({
      accountId: v.pipe(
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
        v.description('The account id associated with the job'),
      ),
      jobId: v.pipe(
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
        v.description('The job id associated with the job'),
      ),
    }),
    executionUrl: v.pipe(
      v.string(),
      v.description('DEPRECATED. Populate dbtCloud instead.'),
      v.metadata({ deprecated: true }),
    ),
    executionBody: v.pipe(
      v.string(),
      v.description('DEPRECATED. Populate dbtCloud instead.'),
      v.metadata({ deprecated: true }),
    ),
  }),
)

export type OperatorWebhookSchema = v.InferOutput<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = v.object({
  operatorType: OperatorTypeSchema,
  webhook: v.optional(OperatorWebhookSchema),
})

export type OperatorConfigurationSchema = v.InferOutput<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationCreateSchema = v.InferOutput<typeof OperationCreateSchema>

export const WebBackendConnectionCreateSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: v.optional(v.array(OperationIdSchema)),
  syncCatalog: v.optional(AirbyteCatalogSchema),
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  operations: v.optional(v.array(OperationCreateSchema)),
  sourceCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  notifySchemaChanges: v.optional(v.boolean()),
  nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  tags: v.optional(v.array(TagSchema)),
  onDemandEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    ),
  ),
})

export type WebBackendConnectionCreateSchema = v.InferOutput<
  typeof WebBackendConnectionCreateSchema
>

export const ConnectionStateTypeSchema = v.picklist(['global', 'stream', 'legacy', 'not_set'])

export type ConnectionStateTypeSchema = v.InferOutput<typeof ConnectionStateTypeSchema>

export const StateBlobSchema = v.object({})

export type StateBlobSchema = v.InferOutput<typeof StateBlobSchema>

export const StreamStateSchema = v.object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: v.optional(StateBlobSchema),
})

export type StreamStateSchema = v.InferOutput<typeof StreamStateSchema>

export const GlobalStateSchema = v.object({
  shared_state: v.optional(StateBlobSchema),
  streamStates: v.array(StreamStateSchema),
})

export type GlobalStateSchema = v.InferOutput<typeof GlobalStateSchema>

export const ConnectionStateSchema = v.pipe(
  v.object({
    stateType: ConnectionStateTypeSchema,
    connectionId: ConnectionIdSchema,
    state: v.optional(StateBlobSchema),
    streamState: v.optional(v.array(StreamStateSchema)),
    globalState: v.optional(GlobalStateSchema),
  }),
  v.description(
    'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  ),
)

export type ConnectionStateSchema = v.InferOutput<typeof ConnectionStateSchema>

export const ConnectionStateCreateOrUpdateSchema = v.object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdateSchema = v.InferOutput<
  typeof ConnectionStateCreateOrUpdateSchema
>

export const ConnectionUpdateSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name that will be set to this connection'))),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
        ),
      ),
    ),
    operationIds: v.optional(v.nullable(v.array(OperationIdSchema))),
    syncCatalog: v.optional(AirbyteCatalogSchema),
    schedule: v.optional(ConnectionScheduleSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    status: v.optional(ConnectionStatusSchema),
    resourceRequirements: v.optional(ResourceRequirementsSchema),
    sourceCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    destinationCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    dataplaneGroupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    notifySchemaChanges: v.optional(v.boolean()),
    notifySchemaChangesByEmail: v.optional(v.boolean()),
    nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
    breakingChange: v.optional(v.boolean()),
    tags: v.optional(v.nullable(v.array(TagSchema))),
    onDemandEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
        ),
      ),
    ),
    enableIndexing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
        ),
      ),
    ),
  }),
  v.description(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  ),
)

export type ConnectionUpdateSchema = v.InferOutput<typeof ConnectionUpdateSchema>

export const ConnectionUpdateWithReasonSchema = v.object({
  connectionUpdate: ConnectionUpdateSchema,
  updateReason: v.optional(v.string()),
  autoUpdate: v.optional(v.boolean(), false),
})

export type ConnectionUpdateWithReasonSchema = v.InferOutput<
  typeof ConnectionUpdateWithReasonSchema
>

export const WebBackendOperationCreateOrUpdateSchema = v.object({
  operationId: v.optional(OperationIdSchema),
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type WebBackendOperationCreateOrUpdateSchema = v.InferOutput<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('Name that will be set to the connection'))),
    connectionId: ConnectionIdSchema,
    namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        ),
        v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
      ),
    ),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
        ),
      ),
    ),
    syncCatalog: v.optional(AirbyteCatalogSchema),
    schedule: v.optional(ConnectionScheduleSchema),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    status: v.optional(ConnectionStatusSchema),
    resourceRequirements: v.optional(ResourceRequirementsSchema),
    skipReset: v.optional(v.boolean()),
    operations: v.optional(v.nullable(v.array(WebBackendOperationCreateOrUpdateSchema))),
    sourceCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    destinationCatalogId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    dataplaneGroupId: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    notifySchemaChanges: v.optional(v.boolean()),
    notifySchemaChangesByEmail: v.optional(v.boolean()),
    nonBreakingChangesPreference: v.optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
    tags: v.optional(v.nullable(v.array(TagSchema))),
    onDemandEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
        ),
      ),
    ),
  }),
  v.description(
    'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  ),
)

export type WebBackendConnectionUpdateSchema = v.InferOutput<
  typeof WebBackendConnectionUpdateSchema
>

export const ConnectionStatusesRequestBodySchema = v.object({
  connectionIds: v.array(ConnectionIdSchema),
})

export type ConnectionStatusesRequestBodySchema = v.InferOutput<
  typeof ConnectionStatusesRequestBodySchema
>

export const ConnectionSyncStatusSchema = v.pipe(
  v.picklist(['running', 'queued', 'failed', 'paused', 'pending', 'incomplete', 'synced']),
  v.description(
    "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
  ),
)

export type ConnectionSyncStatusSchema = v.InferOutput<typeof ConnectionSyncStatusSchema>

export const JobStatusSchema = v.picklist([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatusSchema = v.InferOutput<typeof JobStatusSchema>

export const ResetConfigSchema = v.pipe(
  v.partial(v.object({ streamsToReset: v.array(StreamDescriptorSchema) })),
  v.description(
    'contains information about how a reset was configured. only populated if the job was a reset.',
  ),
)

export type ResetConfigSchema = v.InferOutput<typeof ResetConfigSchema>

export const JobRefreshConfigSchema = v.pipe(
  v.partial(v.object({ streamsToRefresh: v.array(StreamDescriptorSchema) })),
  v.description(
    'contains information about how a refresh was configured. only populated if the job was a refresh.',
  ),
)

export type JobRefreshConfigSchema = v.InferOutput<typeof JobRefreshConfigSchema>

export const JobAggregatedStatsSchema = v.object({
  recordsEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsRejected: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type JobAggregatedStatsSchema = v.InferOutput<typeof JobAggregatedStatsSchema>

export const StreamStatsSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  recordsEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsRejected: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  wasBackfilled: v.optional(v.boolean()),
  wasResumed: v.optional(v.boolean()),
})

export type StreamStatsSchema = v.InferOutput<typeof StreamStatsSchema>

export const StreamAggregatedStatsSchema = v.array(StreamStatsSchema)

export type StreamAggregatedStatsSchema = v.InferOutput<typeof StreamAggregatedStatsSchema>

export const JobReadSchema = v.object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: v.string(),
  enabledStreams: v.optional(v.array(StreamDescriptorSchema)),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  startedAt: v.optional(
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
  status: JobStatusSchema,
  resetConfig: v.optional(ResetConfigSchema),
  refreshConfig: v.optional(JobRefreshConfigSchema),
  aggregatedStats: v.optional(JobAggregatedStatsSchema),
  streamAggregatedStats: v.optional(StreamAggregatedStatsSchema),
})

export type JobReadSchema = v.InferOutput<typeof JobReadSchema>

export const AttemptNumberSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)

export type AttemptNumberSchema = v.InferOutput<typeof AttemptNumberSchema>

export const ConnectionStatusReadSchema = v.object({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  lastSuccessfulSync: v.optional(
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
  activeJob: v.optional(JobReadSchema),
  lastSyncJobId: v.optional(JobIdSchema),
  lastSyncAttemptNumber: v.optional(AttemptNumberSchema),
  lastSyncJobCreatedAt: v.optional(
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
  failureReason: v.optional(FailureReasonSchema),
})

export type ConnectionStatusReadSchema = v.InferOutput<typeof ConnectionStatusReadSchema>

export const ConnectionStatusesReadSchema = v.array(ConnectionStatusReadSchema)

export type ConnectionStatusesReadSchema = v.InferOutput<typeof ConnectionStatusesReadSchema>

export const StreamSyncProgressReadItemSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  recordsEmitted: v.optional(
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
  bytesEmitted: v.optional(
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
  recordsCommitted: v.optional(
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
  bytesCommitted: v.optional(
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
  recordsRejected: v.optional(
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
  configType: JobConfigTypeSchema,
})

export type StreamSyncProgressReadItemSchema = v.InferOutput<
  typeof StreamSyncProgressReadItemSchema
>

export const ConnectionSyncProgressReadSchema = v.object({
  connectionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  jobId: v.optional(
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
  streams: v.array(StreamSyncProgressReadItemSchema),
  recordsEmitted: v.optional(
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
  recordsCommitted: v.optional(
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
  recordsRejected: v.optional(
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
  bytesEmitted: v.optional(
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
  bytesCommitted: v.optional(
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
  syncStartedAt: v.optional(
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
  configType: v.optional(JobConfigTypeSchema),
})

export type ConnectionSyncProgressReadSchema = v.InferOutput<
  typeof ConnectionSyncProgressReadSchema
>

export const ConnectionContextReadSchema = v.pipe(
  v.partial(
    v.object({
      connectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant connection.'),
      ),
      sourceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant source.'),
      ),
      destinationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant destination.'),
      ),
      sourceDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant source definition.'),
      ),
      destinationDefinitionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the relevant destination definition.'),
      ),
      workspaceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the workspace related to this workflow'),
      ),
      organizationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the organization related to this workflow'),
      ),
    }),
  ),
  v.description('Ids of related contextual domain models for a connection given connection.'),
)

export type ConnectionContextReadSchema = v.InferOutput<typeof ConnectionContextReadSchema>

export const ConnectionSyncResultReadSchema = v.object({
  status: JobStatusSchema,
  streamName: v.string(),
  streamNamespace: v.optional(
    v.pipe(v.string(), v.description('Absent for streams without a namespace.')),
  ),
})

export type ConnectionSyncResultReadSchema = v.InferOutput<typeof ConnectionSyncResultReadSchema>

export const JobSyncResultReadSchema = v.object({
  jobId: JobIdSchema,
  jobCreatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  jobUpdatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  streamStatuses: v.array(ConnectionSyncResultReadSchema),
  configType: JobConfigTypeSchema,
  recordsEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesEmitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bytesCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsRejected: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type JobSyncResultReadSchema = v.InferOutput<typeof JobSyncResultReadSchema>

export const ConnectionUptimeHistoryReadSchema = v.array(JobSyncResultReadSchema)

export type ConnectionUptimeHistoryReadSchema = v.InferOutput<
  typeof ConnectionUptimeHistoryReadSchema
>

export const ConnectionDataHistoryReadItemSchema = v.object({
  timestamp: v.pipe(v.number(), v.integer()),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  recordsEmitted: v.optional(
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
  jobId: v.optional(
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

export type ConnectionDataHistoryReadItemSchema = v.InferOutput<
  typeof ConnectionDataHistoryReadItemSchema
>

export const ConnectionDataHistoryReadSchema = v.array(ConnectionDataHistoryReadItemSchema)

export type ConnectionDataHistoryReadSchema = v.InferOutput<typeof ConnectionDataHistoryReadSchema>

export const ConnectionStreamHistoryReadItemSchema = v.object({
  timestamp: v.pipe(v.number(), v.integer()),
  streamName: v.string(),
  streamNamespace: v.string(),
  recordsCommitted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ConnectionStreamHistoryReadItemSchema = v.InferOutput<
  typeof ConnectionStreamHistoryReadItemSchema
>

export const ConnectionStreamHistoryReadSchema = v.array(ConnectionStreamHistoryReadItemSchema)

export type ConnectionStreamHistoryReadSchema = v.InferOutput<
  typeof ConnectionStreamHistoryReadSchema
>

export const ConnectionEventIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ConnectionEventIdSchema = v.InferOutput<typeof ConnectionEventIdSchema>

export const ConnectionEventIdRequestBodySchema = v.object({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
})

export type ConnectionEventIdRequestBodySchema = v.InferOutput<
  typeof ConnectionEventIdRequestBodySchema
>

export const ConnectionEventTypeSchema = v.picklist([
  'SYNC_STARTED',
  'SYNC_SUCCEEDED',
  'SYNC_INCOMPLETE',
  'SYNC_FAILED',
  'SYNC_CANCELLED',
  'REFRESH_STARTED',
  'REFRESH_SUCCEEDED',
  'REFRESH_INCOMPLETE',
  'REFRESH_FAILED',
  'REFRESH_CANCELLED',
  'CLEAR_STARTED',
  'CLEAR_SUCCEEDED',
  'CLEAR_INCOMPLETE',
  'CLEAR_FAILED',
  'CLEAR_CANCELLED',
  'CONNECTION_SETTINGS_UPDATE',
  'CONNECTION_ENABLED',
  'CONNECTION_DISABLED',
  'SCHEMA_UPDATE',
  'SCHEMA_CONFIG_UPDATE',
  'CONNECTOR_UPDATE',
  'UNKNOWN',
])

export type ConnectionEventTypeSchema = v.InferOutput<typeof ConnectionEventTypeSchema>

export const UserReadInConnectionEventSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.email())),
  name: v.optional(v.string()),
  isDeleted: v.optional(v.boolean(), false),
})

export type UserReadInConnectionEventSchema = v.InferOutput<typeof UserReadInConnectionEventSchema>

export const ConnectionEventSchema = v.pipe(
  v.looseObject({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: v.pipe(v.object({}), v.description('JSON object without event details')),
    createdAt: v.optional(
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
    user: v.optional(UserReadInConnectionEventSchema),
  }),
  v.check((input) => ['created_at'].every((key) => key in input)),
)

export type ConnectionEventSchema = v.InferOutput<typeof ConnectionEventSchema>

export const ConnectionEventMinimalSchema = v.object({
  eventId: ConnectionEventIdSchema,
  connectionName: v.string(),
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
})

export type ConnectionEventMinimalSchema = v.InferOutput<typeof ConnectionEventMinimalSchema>

export const ConnectionEventWithDetailsSchema = v.pipe(
  v.looseObject({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: v.pipe(v.object({}), v.description('JSON object without event details')),
    details: v.optional(
      v.pipe(v.object({}), v.description('JSON object with event details. Not populated yet.')),
    ),
    createdAt: v.optional(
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
    user: v.optional(UserReadInConnectionEventSchema),
  }),
  v.check((input) => ['created_at'].every((key) => key in input)),
)

export type ConnectionEventWithDetailsSchema = v.InferOutput<
  typeof ConnectionEventWithDetailsSchema
>

export const ConnectionEventListSchema = v.object({ events: v.array(ConnectionEventSchema) })

export type ConnectionEventListSchema = v.InferOutput<typeof ConnectionEventListSchema>

export const ConnectionEventListMinimalSchema = v.object({
  events: v.array(ConnectionEventMinimalSchema),
})

export type ConnectionEventListMinimalSchema = v.InferOutput<
  typeof ConnectionEventListMinimalSchema
>

export const ConnectionEventsRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  eventTypes: v.optional(
    v.pipe(
      v.array(ConnectionEventTypeSchema),
      v.description('filter events by event types (optional)'),
    ),
  ),
  pagination: v.optional(PaginationSchema),
  createdAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime of a time range to filter by'),
    ),
  ),
  createdAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime of a time range to filter by'),
    ),
  ),
})

export type ConnectionEventsRequestBodySchema = v.InferOutput<
  typeof ConnectionEventsRequestBodySchema
>

export const ConnectionEventsListMinimalRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  eventTypes: v.pipe(
    v.array(ConnectionEventTypeSchema),
    v.description('filter events by event types'),
  ),
  createdAtStart: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start datetime of a time range to filter by'),
  ),
  createdAtEnd: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end datetime of a time range to filter by'),
  ),
})

export type ConnectionEventsListMinimalRequestBodySchema = v.InferOutput<
  typeof ConnectionEventsListMinimalRequestBodySchema
>

export const ConnectionEventsBackfillRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  createdAtStart: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start datetime of a time range to backfill events'),
  ),
  createdAtEnd: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end datetime of a time range to backfill events'),
  ),
})

export type ConnectionEventsBackfillRequestBodySchema = v.InferOutput<
  typeof ConnectionEventsBackfillRequestBodySchema
>

export const ConnectionLastJobPerStreamReadItemSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(
    v.pipe(v.string(), v.description('Absent for streams without a namespace.')),
  ),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  recordsCommitted: v.optional(
    v.pipe(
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
      v.description('Absent when the job has no stats for the stream.'),
    ),
  ),
  bytesCommitted: v.optional(
    v.pipe(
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
      v.description('Absent when the job has no stats for the stream.'),
    ),
  ),
  startedAt: v.optional(
    v.pipe(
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
      v.description('Absent when the job has no recorded start time.'),
    ),
  ),
  endedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ConnectionLastJobPerStreamReadItemSchema = v.InferOutput<
  typeof ConnectionLastJobPerStreamReadItemSchema
>

export const ConnectionLastJobPerStreamReadSchema = v.array(
  ConnectionLastJobPerStreamReadItemSchema,
)

export type ConnectionLastJobPerStreamReadSchema = v.InferOutput<
  typeof ConnectionLastJobPerStreamReadSchema
>

export const SchemaChangeSchema = v.picklist(['no_change', 'non_breaking', 'breaking'])

export type SchemaChangeSchema = v.InferOutput<typeof SchemaChangeSchema>

export const ConnectionSearchSchema = v.partial(
  v.object({
    connectionId: ConnectionIdSchema,
    name: v.string(),
    namespaceDefinition: NamespaceDefinitionTypeSchema,
    namespaceFormat: v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
    sourceId: SourceIdSchema,
    destinationId: DestinationIdSchema,
    schedule: ConnectionScheduleSchema,
    scheduleType: ConnectionScheduleTypeSchema,
    scheduleData: ConnectionScheduleDataSchema,
    status: ConnectionStatusSchema,
    source: SourceSearchSchema,
    destination: DestinationSearchSchema,
  }),
)

export type ConnectionSearchSchema = v.InferOutput<typeof ConnectionSearchSchema>

export const ConnectionReadListSchema = v.object({ connections: v.array(ConnectionReadSchema) })

export type ConnectionReadListSchema = v.InferOutput<typeof ConnectionReadListSchema>

export const ConnectionAutoPropagateSchemaChangeSchema = v.pipe(
  v.object({
    catalog: AirbyteCatalogSchema,
    catalogId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description(
    'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  ),
)

export type ConnectionAutoPropagateSchemaChangeSchema = v.InferOutput<
  typeof ConnectionAutoPropagateSchemaChangeSchema
>

export const ConnectionAutoPropagateResultSchema = v.pipe(
  v.partial(v.object({ propagatedDiff: CatalogDiffSchema })),
  v.description(
    'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  ),
)

export type ConnectionAutoPropagateResultSchema = v.InferOutput<
  typeof ConnectionAutoPropagateResultSchema
>

export const OperationIdRequestBodySchema = v.object({ operationId: OperationIdSchema })

export type OperationIdRequestBodySchema = v.InferOutput<typeof OperationIdRequestBodySchema>

export const OperationUpdateSchema = v.object({
  operationId: OperationIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdateSchema = v.InferOutput<typeof OperationUpdateSchema>

export const OperationReadSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: v.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationReadSchema = v.InferOutput<typeof OperationReadSchema>

export const OperationReadListSchema = v.object({ operations: v.array(OperationReadSchema) })

export type OperationReadListSchema = v.InferOutput<typeof OperationReadListSchema>

export const CheckOperationReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  message: v.optional(v.string()),
})

export type CheckOperationReadSchema = v.InferOutput<typeof CheckOperationReadSchema>

export const BillingBackfillUsageRequestSchema = v.object({
  jobIds: v.array(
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
  backfillId: v.string(),
})

export type BillingBackfillUsageRequestSchema = v.InferOutput<
  typeof BillingBackfillUsageRequestSchema
>

export const CustomerPortalRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  returnUrl: v.string(),
  flow: v.optional(v.picklist(['portal', 'payment_method', 'setup']), 'portal'),
  plan: v.pipe(
    v.optional(
      v.picklist([
        'standard',
        'plus',
        'plus_40',
        'plus_100',
        'plus_250',
        'plus_500',
        'plus_1000',
        'plus_2000',
      ]),
      'standard',
    ),
    v.description(
      'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
    ),
  ),
})

export type CustomerPortalRequestBodySchema = v.InferOutput<typeof CustomerPortalRequestBodySchema>

export const CustomerPortalReadSchema = v.object({ url: v.string() })

export type CustomerPortalReadSchema = v.InferOutput<typeof CustomerPortalReadSchema>

export const BillingEventSchema = v.pipe(
  v.any(),
  v.description('Generic event for billing, mapped to a JsonNode'),
)

export type BillingEventSchema = v.InferOutput<typeof BillingEventSchema>

export const InvoiceReadSchema = v.object({
  id: v.string(),
  number: v.optional(v.string()),
  total: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  currency: v.string(),
  invoiceDate: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: v.picklist(['draft', 'open', 'paid', 'void', 'uncollectible']),
  pdfUrl: v.string(),
  invoiceUrl: v.string(),
})

export type InvoiceReadSchema = v.InferOutput<typeof InvoiceReadSchema>

export const ListInvoicesReadSchema = v.object({
  invoices: v.array(InvoiceReadSchema),
  hasMore: v.boolean(),
})

export type ListInvoicesReadSchema = v.InferOutput<typeof ListInvoicesReadSchema>

export const AddressReadSchema = v.partial(
  v.object({
    country: v.string(),
    state: v.string(),
    city: v.string(),
    postalCode: v.string(),
    line1: v.string(),
    line2: v.string(),
  }),
)

export type AddressReadSchema = v.InferOutput<typeof AddressReadSchema>

export const PaymentMethodReadSchema = v.object({
  type: v.string(),
  cardBrand: v.optional(v.string()),
  cardLastDigits: v.optional(v.string()),
  cardExpireMonth: v.optional(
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
  cardExpireYear: v.optional(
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

export type PaymentMethodReadSchema = v.InferOutput<typeof PaymentMethodReadSchema>

export const PaymentInformationReadSchema = v.partial(
  v.object({
    customer: v.partial(
      v.object({
        email: v.string(),
        customerAddress: AddressReadSchema,
        shippingAddress: AddressReadSchema,
        defaultPaymentMethod: PaymentMethodReadSchema,
      }),
    ),
  }),
)

export type PaymentInformationReadSchema = v.InferOutput<typeof PaymentInformationReadSchema>

export const LocalDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)

export type LocalDateSchema = v.InferOutput<typeof LocalDateSchema>

export const CreditBlockReadSchema = v.object({
  amount: v.number(),
  expiryDate: v.optional(ISO8601DateTimeSchema),
})

export type CreditBlockReadSchema = v.InferOutput<typeof CreditBlockReadSchema>

export const EntitlementPlanResponseSchema = v.object({
  planEnum: v.string(),
  planId: v.string(),
  planName: v.string(),
})

export type EntitlementPlanResponseSchema = v.InferOutput<typeof EntitlementPlanResponseSchema>

export const OrganizationSubscriptionInfoReadSchema = v.object({
  name: v.string(),
  selfServeSubscription: v.boolean(),
  cancellationDate: v.optional(ISO8601DateTimeSchema),
  balanceHidden: v.pipe(
    v.boolean(),
    v.description(
      'Whether the organization balance is hidden and should not be shown to the user.',
    ),
  ),
  upcomingInvoice: v.optional(
    v.pipe(
      v.object({
        currency: v.string(),
        amount: v.pipe(
          v.string(),
          v.description(
            'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
          ),
        ),
        invoiceDate: v.pipe(
          LocalDateSchema,
          v.description('The calendar date of the next scheduled invoice.'),
        ),
      }),
      v.description(
        'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
      ),
    ),
  ),
  credits: v.optional(v.object({ balance: v.number(), blocks: v.array(CreditBlockReadSchema) })),
  entitlementPlan: v.optional(EntitlementPlanResponseSchema),
  selfServePlan: v.optional(
    v.pipe(
      v.picklist([
        'standard',
        'plus_40',
        'plus_100',
        'plus_250',
        'plus_500',
        'plus_1000',
        'plus_2000',
      ]),
      v.description(
        "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
      ),
    ),
  ),
  pendingPlanChange: v.optional(
    v.pipe(
      v.object({
        effectiveDate: ISO8601DateTimeSchema,
        planName: v.string(),
        selfServePlan: v.optional(
          v.pipe(
            v.picklist([
              'standard',
              'plus_40',
              'plus_100',
              'plus_250',
              'plus_500',
              'plus_1000',
              'plus_2000',
            ]),
            v.description(
              'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
            ),
          ),
        ),
      }),
      v.description(
        "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
      ),
    ),
  ),
})

export type OrganizationSubscriptionInfoReadSchema = v.InferOutput<
  typeof OrganizationSubscriptionInfoReadSchema
>

export const OrganizationTrialStatusReadSchema = v.object({
  trialStatus: v.pipe(
    v.picklist(['pre_trial', 'in_trial', 'post_trial']),
    v.description('Indicates the status of the trial for an organization'),
  ),
  trialEndsAt: v.optional(ISO8601DateTimeSchema),
})

export type OrganizationTrialStatusReadSchema = v.InferOutput<
  typeof OrganizationTrialStatusReadSchema
>

export const CancelSubscriptionReadSchema = v.object({ subscriptionEndsAt: ISO8601DateTimeSchema })

export type CancelSubscriptionReadSchema = v.InferOutput<typeof CancelSubscriptionReadSchema>

export const OrganizationPaymentConfigReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  paymentStatus: v.picklist([
    'uninitialized',
    'okay',
    'grace_period',
    'disabled',
    'locked',
    'manual',
  ]),
  subscriptionStatus: v.picklist(['pre_subscription', 'subscribed', 'unsubscribed']),
  paymentProviderId: v.optional(v.string()),
  gracePeriodEndAt: v.optional(ISO8601DateTimeSchema),
  usageCategoryOverwrite: v.optional(v.picklist(['free', 'internal'])),
})

export type OrganizationPaymentConfigReadSchema = v.InferOutput<
  typeof OrganizationPaymentConfigReadSchema
>

export const OrganizationPaymentConfigUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  paymentStatus: v.picklist([
    'uninitialized',
    'okay',
    'grace_period',
    'disabled',
    'locked',
    'manual',
  ]),
  paymentProviderId: v.optional(v.string()),
  usageCategoryOverwrite: v.optional(v.picklist(['free', 'internal'])),
  gracePeriodEndAt: v.optional(ISO8601DateTimeSchema),
  newGracePeriodReason: v.optional(v.string()),
})

export type OrganizationPaymentConfigUpdateRequestBodySchema = v.InferOutput<
  typeof OrganizationPaymentConfigUpdateRequestBodySchema
>

export const BillingNotificationSettingsReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configured: v.pipe(
    v.boolean(),
    v.description(
      'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
    ),
  ),
  recipientEmail: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.email())),
      v.description(
        'Address that receives billing alerts. Null means the payment provider email is used.',
      ),
    ),
  ),
  syncCreditThreshold: v.pipe(
    v.number(),
    v.description('Estimated credits consumed by a single sync. 0 disables the alert.'),
  ),
  invoiceAmountThreshold: v.pipe(
    v.number(),
    v.description('Billing period amount in USD. 0 disables the alert.'),
  ),
})

export type BillingNotificationSettingsReadSchema = v.InferOutput<
  typeof BillingNotificationSettingsReadSchema
>

export const BillingNotificationSettingsUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  recipientEmail: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.email(), v.maxCodePoints(256))),
      v.description(
        'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
      ),
    ),
  ),
  syncCreditThreshold: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('Estimated credits consumed by a single sync. 0 disables the alert.'),
  ),
  invoiceAmountThreshold: v.pipe(
    v.pipe(v.number(), v.minValue(0)),
    v.description('Billing period amount in USD. 0 disables the alert.'),
  ),
})

export type BillingNotificationSettingsUpdateRequestBodySchema = v.InferOutput<
  typeof BillingNotificationSettingsUpdateRequestBodySchema
>

export const AuditLogListRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  startTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Inclusive start of the time range. Defaults to 30 days before endTime.'),
      v.metadata({ examples: ['2026-08-01T00:00:00Z'] }),
    ),
  ),
  endTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
      ),
      v.metadata({ examples: ['2026-08-14T00:00:00Z'] }),
    ),
  ),
  workspaceId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
      ),
    ),
  ),
  actorId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Case-insensitive substring match over the actor id and the actor email of an entry.',
      ),
    ),
  ),
  operation: v.optional(
    v.pipe(
      v.string(),
      v.description('Case-insensitive substring match over the operation of an entry.'),
    ),
  ),
  success: v.optional(v.boolean()),
  searchText: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Case-insensitive substring match over the operation, actor, and error message of an entry.',
      ),
    ),
  ),
  pageSize: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(200),
    ),
    50,
  ),
  pageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
      ),
    ),
  ),
})

export type AuditLogListRequestBodySchema = v.InferOutput<typeof AuditLogListRequestBodySchema>

export const AuditLogActorSchema = v.object({
  actorId: v.string(),
  email: v.optional(v.string()),
  ipAddress: v.optional(v.string()),
  userAgent: v.optional(v.string()),
})

export type AuditLogActorSchema = v.InferOutput<typeof AuditLogActorSchema>

export const AuditLogDetailsSchema = v.pipe(
  v.object({}),
  v.description(
    "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  ),
)

export type AuditLogDetailsSchema = v.InferOutput<typeof AuditLogDetailsSchema>

export const AuditLogReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  timestamp: v.pipe(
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
    v.description('Epoch milliseconds at which the audited action occurred.'),
  ),
  actor: v.optional(AuditLogActorSchema),
  operation: v.string(),
  request: v.optional(AuditLogDetailsSchema),
  response: v.optional(AuditLogDetailsSchema),
  success: v.boolean(),
  errorMessage: v.optional(v.string()),
  organizationId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  workspaceId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type AuditLogReadSchema = v.InferOutput<typeof AuditLogReadSchema>

export const AuditLogReadListSchema = v.object({
  auditLogs: v.array(AuditLogReadSchema),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Present when more entries are available; pass as pageToken in a follow-up request.',
      ),
    ),
  ),
})

export type AuditLogReadListSchema = v.InferOutput<typeof AuditLogReadListSchema>

export const OrganizationIdRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type OrganizationIdRequestBodySchema = v.InferOutput<typeof OrganizationIdRequestBodySchema>

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  semanticSearchEnabled: v.boolean(),
})

export type OrganizationSemanticSearchEnablementUpdateRequestBodySchema = v.InferOutput<
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema
>

export const OrganizationSemanticSearchEnablementReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  semanticSearchEnabled: v.boolean(),
})

export type OrganizationSemanticSearchEnablementReadSchema = v.InferOutput<
  typeof OrganizationSemanticSearchEnablementReadSchema
>

export const OrganizationOnboardingStatusSchema = v.pipe(
  v.picklist([
    'survey',
    'choose_method',
    'create_source',
    'create_destination',
    'create_connection',
    'run_first_sync',
    'completed',
    'skipped',
  ]),
  v.description(
    'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
  ),
)

export type OrganizationOnboardingStatusSchema = v.InferOutput<
  typeof OrganizationOnboardingStatusSchema
>

export const OrganizationOnboardingStatusReadSchema = v.object({
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusReadSchema = v.InferOutput<
  typeof OrganizationOnboardingStatusReadSchema
>

export const OrganizationOnboardingStatusUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusUpdateRequestBodySchema = v.InferOutput<
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema
>

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workspaceId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The workspace that the email link opens.'),
  ),
})

export type OrganizationOnboardingMobileHandoffEmailRequestBodySchema = v.InferOutput<
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema
>

export const OrganizationUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.optional(v.string()),
  email: v.optional(v.string()),
})

export type OrganizationUpdateRequestBodySchema = v.InferOutput<
  typeof OrganizationUpdateRequestBodySchema
>

export const OrganizationAgenticStatusUpdateRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  isAgentic: v.boolean(),
})

export type OrganizationAgenticStatusUpdateRequestBodySchema = v.InferOutput<
  typeof OrganizationAgenticStatusUpdateRequestBodySchema
>

export const OrganizationCreateRequestBodySchema = v.object({
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.string(),
  email: v.string(),
  isAgentic: v.optional(v.boolean(), false),
})

export type OrganizationCreateRequestBodySchema = v.InferOutput<
  typeof OrganizationCreateRequestBodySchema
>

export const OrganizationLimitsSchema = v.partial(
  v.object({ users: LimitSchema, workspaces: LimitSchema }),
)

export type OrganizationLimitsSchema = v.InferOutput<typeof OrganizationLimitsSchema>

export const OrganizationReadSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.string(),
  email: v.string(),
  ssoRealm: v.optional(v.string()),
  isAgentic: v.optional(v.boolean()),
  organizationLimits: v.optional(OrganizationLimitsSchema),
})

export type OrganizationReadSchema = v.InferOutput<typeof OrganizationReadSchema>

export const OrganizationInfoReadSchema = v.pipe(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    organizationName: v.string(),
    sso: v.boolean(),
    scim: v.pipe(
      v.boolean(),
      v.description('True when SCIM provisioning is currently enabled for the organization.'),
    ),
    billing: v.optional(
      v.object({
        subscriptionStatus: v.optional(
          v.picklist(['pre_subscription', 'unsubscribed', 'subscribed']),
        ),
        paymentStatus: v.picklist([
          'uninitialized',
          'okay',
          'grace_period',
          'disabled',
          'locked',
          'manual',
        ]),
        accountType: v.optional(v.picklist(['free', 'internal'])),
        gracePeriodEndsAt: v.optional(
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
    ),
    organizationPlanId: v.optional(v.string()),
    onboardingStatus: v.optional(OrganizationOnboardingStatusSchema),
  }),
  v.description(
    'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  ),
)

export type OrganizationInfoReadSchema = v.InferOutput<typeof OrganizationInfoReadSchema>

export const OrganizationReadListSchema = v.object({
  organizations: v.array(OrganizationReadSchema),
})

export type OrganizationReadListSchema = v.InferOutput<typeof OrganizationReadListSchema>

export const ListOrganizationsByUserRequestBodySchema = v.object({
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  nameContains: v.optional(v.string()),
})

export type ListOrganizationsByUserRequestBodySchema = v.InferOutput<
  typeof ListOrganizationsByUserRequestBodySchema
>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Internal Airbyte user ID'),
)

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const PermissionTypeSchema = v.pipe(
  v.picklist([
    'instance_admin',
    'organization_admin',
    'organization_editor',
    'organization_runner',
    'organization_reader',
    'organization_member',
    'workspace_owner',
    'workspace_admin',
    'workspace_runner',
    'workspace_editor',
    'workspace_source_editor',
    'workspace_destination_editor',
    'workspace_reader',
  ]),
  v.description('Describes what actions/endpoints the permission entitles to'),
)

export type PermissionTypeSchema = v.InferOutput<typeof PermissionTypeSchema>

export const OrganizationUserReadSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  email: v.pipe(v.string(), v.email()),
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
})

export type OrganizationUserReadSchema = v.InferOutput<typeof OrganizationUserReadSchema>

export const OrganizationUserReadListSchema = v.object({
  users: v.array(OrganizationUserReadSchema),
})

export type OrganizationUserReadListSchema = v.InferOutput<typeof OrganizationUserReadListSchema>

export const OrganizationUsageRequestBodySchema = v.object({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type OrganizationUsageRequestBodySchema = v.InferOutput<
  typeof OrganizationUsageRequestBodySchema
>

export const IndividualWorkspaceUsageReadSchema = v.object({
  workspace: v.object({ id: WorkspaceIdSchema, name: v.string(), tombstoned: v.boolean() }),
  usage: UsageBucketSchema,
})

export type IndividualWorkspaceUsageReadSchema = v.InferOutput<
  typeof IndividualWorkspaceUsageReadSchema
>

export const OrganizationUsageReadSchema = v.object({
  data: v.array(IndividualWorkspaceUsageReadSchema),
})

export type OrganizationUsageReadSchema = v.InferOutput<typeof OrganizationUsageReadSchema>

export const OrganizationDataWorkerUsageRequestBodySchema = v.object({
  organizationId: OrganizationIdSchema,
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
})

export type OrganizationDataWorkerUsageRequestBodySchema = v.InferOutput<
  typeof OrganizationDataWorkerUsageRequestBodySchema
>

export const DataWorkerUsageSchema = v.object({
  date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  used: v.number(),
})

export type DataWorkerUsageSchema = v.InferOutput<typeof DataWorkerUsageSchema>

export const WorkspaceDataWorkerUsageSchema = v.object({
  id: WorkspaceIdSchema,
  name: v.string(),
  dataWorkers: v.array(DataWorkerUsageSchema),
})

export type WorkspaceDataWorkerUsageSchema = v.InferOutput<typeof WorkspaceDataWorkerUsageSchema>

export const RegionDataWorkerUsageSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  workspaces: v.array(WorkspaceDataWorkerUsageSchema),
})

export type RegionDataWorkerUsageSchema = v.InferOutput<typeof RegionDataWorkerUsageSchema>

export const OrganizationDataWorkerUsageReadSchema = v.object({
  organizationId: OrganizationIdSchema,
  committedDataWorkers: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
      ),
    ),
  ),
  regions: v.array(RegionDataWorkerUsageSchema),
})

export type OrganizationDataWorkerUsageReadSchema = v.InferOutput<
  typeof OrganizationDataWorkerUsageReadSchema
>

export const ListOrganizationSummariesRequestBodySchema = v.object({
  userId: UserIdSchema,
  nameContains: v.string(),
  pagination: PaginationSchema,
})

export type ListOrganizationSummariesRequestBodySchema = v.InferOutput<
  typeof ListOrganizationSummariesRequestBodySchema
>

export const OrganizationSummarySchema = v.object({
  organization: OrganizationReadSchema,
  workspaces: v.array(WorkspaceReadSchema),
  memberCount: v.pipe(v.number(), v.integer()),
})

export type OrganizationSummarySchema = v.InferOutput<typeof OrganizationSummarySchema>

export const ListOrganizationSummariesResponseSchema = v.partial(
  v.object({ organizationSummaries: v.array(OrganizationSummarySchema) }),
)

export type ListOrganizationSummariesResponseSchema = v.InferOutput<
  typeof ListOrganizationSummariesResponseSchema
>

export const DomainVerificationIdRequestBodySchema = v.object({
  domainVerificationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DomainVerificationIdRequestBodySchema = v.InferOutput<
  typeof DomainVerificationIdRequestBodySchema
>

export const PermissionIdRequestBodySchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PermissionIdRequestBodySchema = v.InferOutput<typeof PermissionIdRequestBodySchema>

export const PermissionCreateSchema = v.object({
  permissionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'This is a temporary and optional field just for dual write purpose during the data migration.',
      ),
    ),
  ),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
})

export type PermissionCreateSchema = v.InferOutput<typeof PermissionCreateSchema>

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = v.object({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type PermissionDeleteUserFromWorkspaceRequestBodySchema = v.InferOutput<
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema
>

export const PermissionReadSchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  userId: v.optional(
    v.pipe(
      UserIdSchema,
      v.description('Absent for permissions that belong to a service account rather than a user.'),
    ),
  ),
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
  groupId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
      ),
    ),
  ),
})

export type PermissionReadSchema = v.InferOutput<typeof PermissionReadSchema>

export const PermissionReadListSchema = v.object({ permissions: v.array(PermissionReadSchema) })

export type PermissionReadListSchema = v.InferOutput<typeof PermissionReadListSchema>

export const PermissionUpdateSchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: v.optional(PermissionTypeSchema),
})

export type PermissionUpdateSchema = v.InferOutput<typeof PermissionUpdateSchema>

export const SSOConfigDefaultRoleSchema = v.pipe(
  v.picklist(['organization_admin', 'organization_editor', 'organization_member']),
  v.description(
    'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
  ),
)

export type SSOConfigDefaultRoleSchema = v.InferOutput<typeof SSOConfigDefaultRoleSchema>

export const PublicPermissionTypeSchema = v.pipe(
  v.picklist([
    'organization_admin',
    'organization_editor',
    'organization_runner',
    'organization_reader',
    'organization_member',
    'workspace_admin',
    'workspace_editor',
    'workspace_source_editor',
    'workspace_destination_editor',
    'workspace_runner',
    'workspace_reader',
  ]),
  v.description(
    'Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.',
  ),
)

export type PublicPermissionTypeSchema = v.InferOutput<typeof PublicPermissionTypeSchema>

export const PermissionCheckRequestSchema = v.object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
})

export type PermissionCheckRequestSchema = v.InferOutput<typeof PermissionCheckRequestSchema>

export const PermissionsCheckMultipleWorkspacesRequestSchema = v.object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceIds: v.optional(v.array(WorkspaceIdSchema)),
})

export type PermissionsCheckMultipleWorkspacesRequestSchema = v.InferOutput<
  typeof PermissionsCheckMultipleWorkspacesRequestSchema
>

export const PermissionCheckReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  message: v.optional(v.string()),
})

export type PermissionCheckReadSchema = v.InferOutput<typeof PermissionCheckReadSchema>

export const UserIdRequestBodySchema = v.object({ userId: UserIdSchema })

export type UserIdRequestBodySchema = v.InferOutput<typeof UserIdRequestBodySchema>

export const AuthProviderSchema = v.pipe(
  v.optional(v.picklist(['airbyte', 'google_identity_platform', 'keycloak']), 'airbyte'),
  v.description('Auth Provider'),
)

export type AuthProviderSchema = v.InferOutput<typeof AuthProviderSchema>

export const UserStatusSchema = v.pipe(
  v.picklist(['invited', 'registered', 'disabled']),
  v.description('user status'),
)

export type UserStatusSchema = v.InferOutput<typeof UserStatusSchema>

export const UserReadSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  defaultWorkspaceId: v.optional(WorkspaceIdSchema),
  status: v.optional(UserStatusSchema),
  companyName: v.optional(v.string()),
  email: v.pipe(v.string(), v.email()),
  news: v.optional(v.boolean()),
  metadata: v.pipe(v.object({}), v.description('UI metadata required by frontend')),
  agenticEnabledAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
      ),
    ),
  ),
})

export type UserReadSchema = v.InferOutput<typeof UserReadSchema>

export const UserUpdateSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  defaultWorkspaceId: v.optional(WorkspaceIdSchema),
  status: v.optional(UserStatusSchema),
  companyName: v.optional(v.string()),
  news: v.optional(v.boolean()),
  metadata: v.optional(v.pipe(v.object({}), v.description('UI metadata used in frontend'))),
})

export type UserUpdateSchema = v.InferOutput<typeof UserUpdateSchema>

export const UserAuthIdRequestBodySchema = v.object({
  authUserId: v.string(),
  isAgenticUser: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
      ),
    ),
  ),
})

export type UserAuthIdRequestBodySchema = v.InferOutput<typeof UserAuthIdRequestBodySchema>

export const UserEmailRequestBodySchema = v.object({ email: v.string() })

export type UserEmailRequestBodySchema = v.InferOutput<typeof UserEmailRequestBodySchema>

export const UserGetOrCreateByAuthIdResponseSchema = v.object({
  userRead: UserReadSchema,
  authUserId: v.pipe(v.string(), v.description('The userId from the Auth provider')),
  authProvider: AuthProviderSchema,
  newUserCreated: v.optional(v.boolean(), false),
})

export type UserGetOrCreateByAuthIdResponseSchema = v.InferOutput<
  typeof UserGetOrCreateByAuthIdResponseSchema
>

export const LogTypeSchema = v.pipe(
  v.picklist(['server', 'scheduler']),
  v.description('type/source of logs produced'),
)

export type LogTypeSchema = v.InferOutput<typeof LogTypeSchema>

export const LogsRequestBodySchema = v.object({ logType: LogTypeSchema })

export type LogsRequestBodySchema = v.InferOutput<typeof LogsRequestBodySchema>

export const ActorCatalogWithUpdatedAtSchema = v.pipe(
  v.partial(
    v.object({
      updatedAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      catalog: v.object({}),
    }),
  ),
  v.description('A source actor catalog with the timestamp it was mostly recently updated'),
)

export type ActorCatalogWithUpdatedAtSchema = v.InferOutput<typeof ActorCatalogWithUpdatedAtSchema>

export const DataTypeSchema = v.picklist(['string', 'number', 'boolean', 'object', 'array'])

export type DataTypeSchema = v.InferOutput<typeof DataTypeSchema>

export const JobCreateSchema = v.object({
  connectionId: ConnectionIdSchema,
  isScheduled: v.boolean(),
})

export type JobCreateSchema = v.InferOutput<typeof JobCreateSchema>

export const JobListRequestBodySchema = v.object({
  configTypes: v.array(JobConfigTypeSchema),
  configId: v.optional(v.string()),
  includingJobId: v.optional(
    v.pipe(
      JobIdSchema,
      v.description(
        'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
      ),
    ),
  ),
  pagination: v.optional(PaginationSchema),
  statuses: v.optional(
    v.pipe(v.array(JobStatusSchema), v.description('The Job statuses you want to filter by')),
  ),
  createdAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  createdAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  updatedAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  updatedAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  orderByField: v.optional(
    v.pipe(v.picklist(['createdAt', 'updatedAt']), v.description('The field to order by')),
  ),
  orderByMethod: v.optional(
    v.pipe(v.picklist(['ASC', 'DESC']), v.description('The order by method')),
  ),
})

export type JobListRequestBodySchema = v.InferOutput<typeof JobListRequestBodySchema>

export const JobListForWorkspacesRequestBodySchema = v.object({
  configTypes: v.array(JobConfigTypeSchema),
  configId: v.optional(v.string()),
  workspaceIds: v.optional(v.array(WorkspaceIdSchema)),
  pagination: v.optional(PaginationSchema),
  statuses: v.optional(
    v.pipe(v.array(JobStatusSchema), v.description('The Job statuses you want to filter by')),
  ),
  createdAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  createdAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  updatedAtStart: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start datetime to filter by'),
    ),
  ),
  updatedAtEnd: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end datetime to filter by'),
    ),
  ),
  orderByField: v.optional(
    v.pipe(v.picklist(['createdAt', 'updatedAt']), v.description('The field to order by')),
  ),
  orderByMethod: v.optional(
    v.pipe(v.picklist(['ASC', 'DESC']), v.description('The order by method')),
  ),
})

export type JobListForWorkspacesRequestBodySchema = v.InferOutput<
  typeof JobListForWorkspacesRequestBodySchema
>

export const JobIdRequestBodySchema = v.object({ id: JobIdSchema })

export type JobIdRequestBodySchema = v.InferOutput<typeof JobIdRequestBodySchema>

export const JobReadResponseSchema = v.partial(v.object({ job: JobReadSchema }))

export type JobReadResponseSchema = v.InferOutput<typeof JobReadResponseSchema>

export const SyncInputSchema = v.object({ jobId: JobIdSchema, attemptNumber: AttemptNumberSchema })

export type SyncInputSchema = v.InferOutput<typeof SyncInputSchema>

export const SyncJobInputReadSchema = v.pipe(
  v.any(),
  v.description(
    'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
  ),
)

export type SyncJobInputReadSchema = v.InferOutput<typeof SyncJobInputReadSchema>

export const JobDebugReadSchema = v.object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: v.string(),
  status: JobStatusSchema,
  airbyteVersion: v.string(),
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
})

export type JobDebugReadSchema = v.InferOutput<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = v.object({ running: v.boolean() })

export type WorkflowStateReadSchema = v.InferOutput<typeof WorkflowStateReadSchema>

export const AttemptStatusSchema = v.picklist(['running', 'failed', 'succeeded'])

export type AttemptStatusSchema = v.InferOutput<typeof AttemptStatusSchema>

export const AttemptStatsSchema = v.partial(
  v.object({
    recordsEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bytesEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    stateMessagesEmitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bytesCommitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordsCommitted: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recordsRejected: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    estimatedRecords: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    estimatedBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    additionalStats: v.record(v.string(), v.number()),
  }),
)

export type AttemptStatsSchema = v.InferOutput<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  stats: AttemptStatsSchema,
})

export type AttemptStreamStatsSchema = v.InferOutput<typeof AttemptStreamStatsSchema>

export const AttemptFailureSummarySchema = v.object({
  failures: v.array(FailureReasonSchema),
  partialSuccess: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
      ),
    ),
  ),
})

export type AttemptFailureSummarySchema = v.InferOutput<typeof AttemptFailureSummarySchema>

export const AttemptReadSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: AttemptStatusSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  endedAt: v.optional(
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
  bytesSynced: v.optional(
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
  recordsSynced: v.optional(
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
  totalStats: v.optional(AttemptStatsSchema),
  streamStats: v.optional(v.array(AttemptStreamStatsSchema)),
  failureSummary: v.optional(AttemptFailureSummarySchema),
})

export type AttemptReadSchema = v.InferOutput<typeof AttemptReadSchema>

export const JobWithAttemptsReadSchema = v.partial(
  v.object({ job: JobReadSchema, attempts: v.array(AttemptReadSchema) }),
)

export type JobWithAttemptsReadSchema = v.InferOutput<typeof JobWithAttemptsReadSchema>

export const JobCreatedAtSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description('epoch time of the latest sync job. null if no sync job has taken place.'),
)

export type JobCreatedAtSchema = v.InferOutput<typeof JobCreatedAtSchema>

export const JobReadListSchema = v.object({
  jobs: v.array(JobWithAttemptsReadSchema),
  totalJobCount: v.pipe(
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
    v.description('the total count of jobs for the specified connection'),
  ),
})

export type JobReadListSchema = v.InferOutput<typeof JobReadListSchema>

export const AttemptInfoReadSchema = v.object({
  attempt: AttemptReadSchema,
  logType: v.optional(LogFormatTypeSchema),
  logs: v.optional(v.union([LogEventsSchema, LogReadSchema])),
})

export type AttemptInfoReadSchema = v.InferOutput<typeof AttemptInfoReadSchema>

export const JobInfoReadSchema = v.object({
  job: JobReadSchema,
  attempts: v.array(AttemptInfoReadSchema),
})

export type JobInfoReadSchema = v.InferOutput<typeof JobInfoReadSchema>

export const JobInfoLightReadSchema = v.object({ job: JobReadSchema })

export type JobInfoLightReadSchema = v.InferOutput<typeof JobInfoLightReadSchema>

export const CheckDataWorkerCapacityReadSchema = v.object({
  capacityAvailable: v.boolean(),
  useOnDemandCapacity: v.boolean(),
})

export type CheckDataWorkerCapacityReadSchema = v.InferOutput<
  typeof CheckDataWorkerCapacityReadSchema
>

export const JobOptionalReadSchema = v.partial(v.object({ job: JobReadSchema }))

export type JobOptionalReadSchema = v.InferOutput<typeof JobOptionalReadSchema>

export const JobDebugInfoReadSchema = v.object({
  job: JobDebugReadSchema,
  attempts: v.array(AttemptInfoReadSchema),
  workflowState: v.optional(WorkflowStateReadSchema),
})

export type JobDebugInfoReadSchema = v.InferOutput<typeof JobDebugInfoReadSchema>

export const JobExplainReadSchema = v.object({ jobId: JobIdSchema, explanation: v.string() })

export type JobExplainReadSchema = v.InferOutput<typeof JobExplainReadSchema>

export const JobLogsSchema = v.object({
  logType: LogFormatTypeSchema,
  logEvents: v.optional(LogEventsSchema),
  logLines: v.optional(v.array(v.string())),
})

export type JobLogsSchema = v.InferOutput<typeof JobLogsSchema>

export const HealthCheckReadSchema = v.object({ available: v.boolean() })

export type HealthCheckReadSchema = v.InferOutput<typeof HealthCheckReadSchema>

export const CheckConnectionReadSchema = v.object({
  status: v.optional(v.picklist(['succeeded', 'failed'])),
  message: v.optional(v.string()),
  jobInfo: SynchronousJobReadSchema,
})

export type CheckConnectionReadSchema = v.InferOutput<typeof CheckConnectionReadSchema>

export const StreamFieldStatusChangedSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      status: v.picklist(['enabled', 'disabled']),
      fields: v.array(v.string()),
    }),
  ),
  v.description('Describes the fields newly enabled or disabled in a stream.'),
)

export type StreamFieldStatusChangedSchema = v.InferOutput<typeof StreamFieldStatusChangedSchema>

export const StreamPrimaryKeyDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      prev: v.array(FieldNameSchema),
      current: v.array(FieldNameSchema),
    }),
  ),
  v.description('Primary key changed'),
)

export type StreamPrimaryKeyDiffSchema = v.InferOutput<typeof StreamPrimaryKeyDiffSchema>

export const StreamCursorFieldDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      prev: v.array(v.string()),
      current: v.array(v.string()),
    }),
  ),
  v.description('Cursor field changed'),
)

export type StreamCursorFieldDiffSchema = v.InferOutput<typeof StreamCursorFieldDiffSchema>

export const StreamSyncModeDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      prevSourceSyncMode: SyncModeSchema,
      prevDestinationSyncMode: DestinationSyncModeSchema,
      currentSourceSyncMode: SyncModeSchema,
      currentDestinationSyncMode: DestinationSyncModeSchema,
    }),
  ),
  v.description('Sync mode changed'),
)

export type StreamSyncModeDiffSchema = v.InferOutput<typeof StreamSyncModeDiffSchema>

export const CatalogConfigDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamsEnabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of new streams enabled. Order does not matter.'),
      ),
      streamsDisabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of streams disabled. Order does not matter.'),
      ),
      fieldsEnabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of new fields enabled. Order does not matter.'),
      ),
      fieldsDisabled: v.pipe(
        v.array(StreamFieldStatusChangedSchema),
        v.description('list of fields disabled. Order does not matter.'),
      ),
      primaryKeysChanged: v.pipe(
        v.array(StreamPrimaryKeyDiffSchema),
        v.description('list of changes for primary keys. Order does not matter.'),
      ),
      cursorFieldsChanged: v.pipe(
        v.array(StreamCursorFieldDiffSchema),
        v.description('list of changes for cursor fields. Order does not matter.'),
      ),
      syncModesChanged: v.pipe(
        v.array(StreamSyncModeDiffSchema),
        v.description('list of changes for sync mode. Order does not matter.'),
      ),
    }),
  ),
  v.description('Describes the difference between two configured catalogs.'),
)

export type CatalogConfigDiffSchema = v.InferOutput<typeof CatalogConfigDiffSchema>

export const AirbyteCatalogDiffSchema = v.pipe(
  v.partial(
    v.object({ catalogDiff: CatalogDiffSchema, catalogConfigDiff: CatalogConfigDiffSchema }),
  ),
  v.description(
    'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  ),
)

export type AirbyteCatalogDiffSchema = v.InferOutput<typeof AirbyteCatalogDiffSchema>

export const FieldDataTypeDiffSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      streamNamespace: v.string(),
      fieldName: v.string(),
      prev: v.string(),
      current: v.string(),
    }),
  ),
  v.description('Field data type changed'),
)

export type FieldDataTypeDiffSchema = v.InferOutput<typeof FieldDataTypeDiffSchema>

export const ActorDefinitionRequestBodySchema = v.strictObject({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
})

export type ActorDefinitionRequestBodySchema = v.InferOutput<
  typeof ActorDefinitionRequestBodySchema
>

export const DbMigrationStateSchema = v.picklist([
  'pending',
  'above_target',
  'below_baseline',
  'baseline',
  'ignored',
  'missing_success',
  'missing_failed',
  'success',
  'undone',
  'available',
  'failed',
  'out_of_order',
  'future_success',
  'future_failed',
  'outdated',
  'superseded',
  'deleted',
])

export type DbMigrationStateSchema = v.InferOutput<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = v.object({
  migrationType: v.string(),
  migrationVersion: v.string(),
  migrationDescription: v.string(),
  migrationState: v.optional(DbMigrationStateSchema),
  migratedBy: v.optional(v.string()),
  migratedAt: v.optional(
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
  migrationScript: v.optional(v.string()),
})

export type DbMigrationReadSchema = v.InferOutput<typeof DbMigrationReadSchema>

export const DbMigrationReadListSchema = v.partial(
  v.object({ migrations: v.array(DbMigrationReadSchema) }),
)

export type DbMigrationReadListSchema = v.InferOutput<typeof DbMigrationReadListSchema>

export const DbMigrationExecutionReadSchema = v.partial(
  v.object({
    initialVersion: v.string(),
    targetVersion: v.string(),
    executedMigrations: v.array(DbMigrationReadSchema),
  }),
)

export type DbMigrationExecutionReadSchema = v.InferOutput<typeof DbMigrationExecutionReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfigurationSchema = v.InferOutput<typeof OAuthInputConfigurationSchema>

export const EmbeddedSourceOauthConsentRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  sourceId: v.optional(SourceIdSchema),
})

export type EmbeddedSourceOauthConsentRequestSchema = v.InferOutput<
  typeof EmbeddedSourceOauthConsentRequestSchema
>

export const SourceOauthConsentRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  sourceId: v.optional(SourceIdSchema),
  requestedScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      ),
    ),
  ),
  requestedOptionalScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      ),
    ),
  ),
})

export type SourceOauthConsentRequestSchema = v.InferOutput<typeof SourceOauthConsentRequestSchema>

export const BuilderProjectOauthConsentRequestSchema = v.object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
})

export type BuilderProjectOauthConsentRequestSchema = v.InferOutput<
  typeof BuilderProjectOauthConsentRequestSchema
>

export const DestinationOauthConsentRequestSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.pipe(
    v.string(),
    v.description('The url to redirect to after getting the user consent'),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  destinationId: v.optional(DestinationIdSchema),
})

export type DestinationOauthConsentRequestSchema = v.InferOutput<
  typeof DestinationOauthConsentRequestSchema
>

export const OAuthConsentReadSchema = v.object({ consentUrl: v.string() })

export type OAuthConsentReadSchema = v.InferOutput<typeof OAuthConsentReadSchema>

export const CompleteConnectorBuilderProjectOauthRequestSchema = v.object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
})

export type CompleteConnectorBuilderProjectOauthRequestSchema = v.InferOutput<
  typeof CompleteConnectorBuilderProjectOauthRequestSchema
>

export const CompleteSourceOauthRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  returnSecretCoordinate: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
    ),
  ),
  sourceId: v.optional(SourceIdSchema),
  requestedScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      ),
    ),
  ),
  requestedOptionalScopes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      ),
    ),
  ),
})

export type CompleteSourceOauthRequestSchema = v.InferOutput<
  typeof CompleteSourceOauthRequestSchema
>

export const RevokeSourceOauthTokensRequestSchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type RevokeSourceOauthTokensRequestSchema = v.InferOutput<
  typeof RevokeSourceOauthTokensRequestSchema
>

export const SourceOAuthScopesRequestSchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceOAuthScopesRequestSchema = v.InferOutput<typeof SourceOAuthScopesRequestSchema>

export const OAuthScopeItemSchema = v.object({ scope: v.string() })

export type OAuthScopeItemSchema = v.InferOutput<typeof OAuthScopeItemSchema>

export const SourceOAuthScopesReadSchema = v.object({
  scopes: v.array(OAuthScopeItemSchema),
  optionalScopes: v.array(OAuthScopeItemSchema),
  scopeJoinStrategy: v.optional(v.picklist(['space', 'comma', 'plus']), 'space'),
})

export type SourceOAuthScopesReadSchema = v.InferOutput<typeof SourceOAuthScopesReadSchema>

export const CompleteDestinationOAuthRequestSchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      ),
    ),
  ),
  queryParams: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      ),
    ),
  ),
  oAuthInputConfiguration: v.optional(OAuthInputConfigurationSchema),
  destinationId: v.optional(DestinationIdSchema),
})

export type CompleteDestinationOAuthRequestSchema = v.InferOutput<
  typeof CompleteDestinationOAuthRequestSchema
>

export const CompleteOAuthResponseSchema = v.object({
  request_succeeded: v.boolean(),
  request_error: v.optional(v.string()),
  auth_payload: v.any(),
})

export type CompleteOAuthResponseSchema = v.InferOutput<typeof CompleteOAuthResponseSchema>

export const SetInstancewideSourceOauthParamsRequestBodySchema = v.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: v.any(),
})

export type SetInstancewideSourceOauthParamsRequestBodySchema = v.InferOutput<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = v.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: v.any(),
})

export type SetInstancewideDestinationOauthParamsRequestBodySchema = v.InferOutput<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const WorkspaceOverrideOauthParamsRequestBodySchema = v.object({
  definitionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  params: v.any(),
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
})

export type WorkspaceOverrideOauthParamsRequestBodySchema = v.InferOutput<
  typeof WorkspaceOverrideOauthParamsRequestBodySchema
>

export const WebBackendCheckUpdatesReadSchema = v.pipe(
  v.object({
    destinationDefinitions: v.pipe(v.number(), v.integer()),
    sourceDefinitions: v.pipe(v.number(), v.integer()),
  }),
  v.description('Summary of source and destination definitions that could be updated'),
)

export type WebBackendCheckUpdatesReadSchema = v.InferOutput<
  typeof WebBackendCheckUpdatesReadSchema
>

export const WebBackendValidateMappersRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: v.pipe(
    v.array(ConfiguredStreamMapperSchema),
    v.description(
      'Mappers that should be applied to the stream before writing to the destination.',
    ),
  ),
})

export type WebBackendValidateMappersRequestBodySchema = v.InferOutput<
  typeof WebBackendValidateMappersRequestBodySchema
>

export const FieldSpecSchema = v.object({
  name: v.string(),
  isSelectedPrimaryKey: v.boolean(),
  isSelectedCursor: v.boolean(),
  type: v.picklist([
    'STRING',
    'BOOLEAN',
    'DATE',
    'TIMESTAMP_WITHOUT_TIMEZONE',
    'TIMESTAMP_WITH_TIMEZONE',
    'TIME_WITHOUT_TIMEZONE',
    'TIME_WITH_TIMEZONE',
    'INTEGER',
    'NUMBER',
    'ARRAY',
    'OBJECT',
    'MULTI',
    'UNKNOWN',
  ]),
})

export type FieldSpecSchema = v.InferOutput<typeof FieldSpecSchema>

export const MapperValidationErrorTypeSchema = v.picklist([
  'MISSING_MAPPER',
  'INVALID_MAPPER_CONFIG',
  'FIELD_NOT_FOUND',
  'FIELD_ALREADY_EXISTS',
])

export type MapperValidationErrorTypeSchema = v.InferOutput<typeof MapperValidationErrorTypeSchema>

export const MapperValidationErrorSchema = v.object({
  type: MapperValidationErrorTypeSchema,
  message: v.string(),
})

export type MapperValidationErrorSchema = v.InferOutput<typeof MapperValidationErrorSchema>

export const MapperValidationResultSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  outputFields: v.array(FieldSpecSchema),
  inputFields: v.array(FieldSpecSchema),
  validationError: v.optional(MapperValidationErrorSchema),
})

export type MapperValidationResultSchema = v.InferOutput<typeof MapperValidationResultSchema>

export const WebBackendValidateMappersResponseSchema = v.object({
  initialFields: v.array(FieldSpecSchema),
  outputFields: v.array(FieldSpecSchema),
  mappers: v.array(MapperValidationResultSchema),
})

export type WebBackendValidateMappersResponseSchema = v.InferOutput<
  typeof WebBackendValidateMappersResponseSchema
>

export const WebBackendConnectionListSortKeySchema = v.pipe(
  v.picklist([
    'connectionName_asc',
    'connectionName_desc',
    'sourceName_asc',
    'sourceName_desc',
    'destinationName_asc',
    'destinationName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ]),
  v.description('Available sort keys for connection list pagination'),
)

export type WebBackendConnectionListSortKeySchema = v.InferOutput<
  typeof WebBackendConnectionListSortKeySchema
>

export const WebBackendConnectionListFiltersSchema = v.partial(
  v.object({
    sourceDefinitionIds: v.pipe(
      v.array(SourceDefinitionIdSchema),
      v.description('Filter connections by source connector definition types'),
    ),
    destinationDefinitionIds: v.pipe(
      v.array(DestinationDefinitionIdSchema),
      v.description('Filter connections by destination connector definition types'),
    ),
    statuses: v.pipe(
      v.array(v.picklist(['healthy', 'failed', 'running', 'paused'])),
      v.description('Filter connections by their current sync status'),
    ),
    states: v.pipe(
      v.array(ActorStatusSchema),
      v.description('Filter connections by their active/inactive state'),
    ),
    tagIds: v.pipe(v.array(TagIdSchema), v.description('Filter connections by tags')),
    searchTerm: v.pipe(
      v.string(),
      v.description(
        'Search term to filter connections by name, source name, destination name, etc.',
      ),
    ),
    onDemandEnabled: v.pipe(
      v.boolean(),
      v.description('Filter connections by whether on-demand capacity fallback is enabled'),
    ),
  }),
)

export type WebBackendConnectionListFiltersSchema = v.InferOutput<
  typeof WebBackendConnectionListFiltersSchema
>

export const WebBackendConnectionListRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  sourceId: v.optional(v.array(SourceIdSchema)),
  destinationId: v.optional(v.array(DestinationIdSchema)),
  cursor: v.optional(ConnectionIdSchema),
  sortKey: v.optional(
    v.pipe(
      WebBackendConnectionListSortKeySchema,
      v.description('Sort key that determines the order of results'),
    ),
  ),
  filters: v.optional(
    v.pipe(WebBackendConnectionListFiltersSchema, v.description('Filters for list of of results')),
  ),
  pageSize: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of connections to return in the list'),
    ),
  ),
})

export type WebBackendConnectionListRequestBodySchema = v.InferOutput<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionListItemSchema = v.pipe(
  v.object({
    connectionId: ConnectionIdSchema,
    name: v.string(),
    scheduleType: v.optional(ConnectionScheduleTypeSchema),
    scheduleData: v.optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    source: SourceSnippetReadSchema,
    destination: DestinationSnippetReadSchema,
    latestSyncJobCreatedAt: v.optional(JobCreatedAtSchema),
    latestSyncJobStatus: v.optional(JobStatusSchema),
    isSyncing: v.boolean(),
    schemaChange: SchemaChangeSchema,
    sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    tags: v.array(TagSchema),
    onDemandEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether this connection will use on-demand capacity if committed capacity is exhausted',
      ),
    ),
  }),
  v.description('Information about a connection that shows up in the connection list view.'),
)

export type WebBackendConnectionListItemSchema = v.InferOutput<
  typeof WebBackendConnectionListItemSchema
>

export const WebBackendConnectionReadSchema = v.object({
  connectionId: ConnectionIdSchema,
  name: v.string(),
  namespaceDefinition: v.optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      ),
    ),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  schedule: v.optional(ConnectionScheduleSchema),
  scheduleType: v.optional(ConnectionScheduleTypeSchema),
  scheduleData: v.optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional reason explaining the current state of the connection'),
    ),
  ),
  operationIds: v.optional(v.array(OperationIdSchema)),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  operations: v.optional(v.array(OperationReadSchema)),
  latestSyncJobCreatedAt: v.optional(JobCreatedAtSchema),
  latestSyncJobStatus: v.optional(JobStatusSchema),
  isSyncing: v.boolean(),
  resourceRequirements: v.optional(ResourceRequirementsSchema),
  catalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  destinationCatalogId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  catalogDiff: v.optional(CatalogDiffSchema),
  dataplaneGroupId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: v.boolean(),
  notifySchemaChangesByEmail: v.boolean(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  createdAt: v.optional(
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
  backfillPreference: v.optional(SchemaChangeBackfillPreferenceSchema),
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: v.array(TagSchema),
  onDemandEnabled: v.pipe(
    v.boolean(),
    v.description(
      'Whether this connection will use on-demand capacity if committed capacity is exhausted',
    ),
  ),
})

export type WebBackendConnectionReadSchema = v.InferOutput<typeof WebBackendConnectionReadSchema>

export const WebBackendDescribeCronExpressionRequestBodySchema = v.object({
  cronExpression: v.string(),
})

export type WebBackendDescribeCronExpressionRequestBodySchema = v.InferOutput<
  typeof WebBackendDescribeCronExpressionRequestBodySchema
>

export const WebBackendCronExpressionDescriptionSchema = v.object({
  cronExpression: v.string(),
  description: v.string(),
  nextExecutions: v.pipe(
    v.array(
      v.pipe(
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
        v.description('Unix timestamp of a scheduled execution'),
      ),
    ),
    v.description('Array of Unix timestamps for the next execution times'),
  ),
})

export type WebBackendCronExpressionDescriptionSchema = v.InferOutput<
  typeof WebBackendCronExpressionDescriptionSchema
>

export const WebBackendConnectionReadListSchema = v.object({
  connections: v.array(WebBackendConnectionListItemSchema),
  page_size: v.optional(v.pipe(v.number(), v.integer())),
  num_connections: v.optional(v.pipe(v.number(), v.integer())),
})

export type WebBackendConnectionReadListSchema = v.InferOutput<
  typeof WebBackendConnectionReadListSchema
>

export const AirbyteArchiveSchema = v.pipe(
  v.file(),
  v.description('Tarball Archive (.tar.gz) of Airbyte Configuration and Database'),
)

export type AirbyteArchiveSchema = v.InferOutput<typeof AirbyteArchiveSchema>

export const ImportReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  reason: v.optional(v.string()),
})

export type ImportReadSchema = v.InferOutput<typeof ImportReadSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ResourceIdSchema = v.InferOutput<typeof ResourceIdSchema>

export const UploadReadSchema = v.object({
  status: v.picklist(['succeeded', 'failed']),
  resourceId: v.optional(ResourceIdSchema),
})

export type UploadReadSchema = v.InferOutput<typeof UploadReadSchema>

export const ImportRequestBodySchema = v.object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBodySchema = v.InferOutput<typeof ImportRequestBodySchema>

export const WorkflowIdSchema = v.string()

export type WorkflowIdSchema = v.InferOutput<typeof WorkflowIdSchema>

export const SaveStatsRequestBodySchema = v.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  streamStats: v.optional(v.array(AttemptStreamStatsSchema)),
  connectionId: v.optional(ConnectionIdSchema),
})

export type SaveStatsRequestBodySchema = v.InferOutput<typeof SaveStatsRequestBodySchema>

export const StreamAttemptMetadataSchema = v.object({
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  wasBackfilled: v.boolean(),
  wasResumed: v.boolean(),
})

export type StreamAttemptMetadataSchema = v.InferOutput<typeof StreamAttemptMetadataSchema>

export const SaveStreamAttemptMetadataRequestBodySchema = v.pipe(
  v.looseObject({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    streamMetadata: v.optional(v.array(StreamAttemptMetadataSchema)),
  }),
  v.check((input) => ['stats'].every((key) => key in input)),
)

export type SaveStreamAttemptMetadataRequestBodySchema = v.InferOutput<
  typeof SaveStreamAttemptMetadataRequestBodySchema
>

export const AttemptSyncConfigSchema = v.object({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  state: v.optional(ConnectionStateSchema),
})

export type AttemptSyncConfigSchema = v.InferOutput<typeof AttemptSyncConfigSchema>

export const SaveAttemptSyncConfigRequestBodySchema = v.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBodySchema = v.InferOutput<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const GetAttemptStatsRequestBodySchema = v.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
})

export type GetAttemptStatsRequestBodySchema = v.InferOutput<
  typeof GetAttemptStatsRequestBodySchema
>

export const InternalOperationResultSchema = v.object({ succeeded: v.boolean() })

export type InternalOperationResultSchema = v.InferOutput<typeof InternalOperationResultSchema>

export const DiscoverCatalogResultSchema = v.object({
  catalogId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DiscoverCatalogResultSchema = v.InferOutput<typeof DiscoverCatalogResultSchema>

export const StreamStatusIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type StreamStatusIdSchema = v.InferOutput<typeof StreamStatusIdSchema>

export const StreamStatusRunStateSchema = v.pipe(
  v.picklist(['PENDING', 'RUNNING', 'COMPLETE', 'INCOMPLETE', 'RATE_LIMITED']),
  v.description(
    'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
  ),
)

export type StreamStatusRunStateSchema = v.InferOutput<typeof StreamStatusRunStateSchema>

export const StreamStatusIncompleteRunCauseSchema = v.pipe(
  v.picklist(['FAILED', 'CANCELED']),
  v.description(
    'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  ),
)

export type StreamStatusIncompleteRunCauseSchema = v.InferOutput<
  typeof StreamStatusIncompleteRunCauseSchema
>

export const StreamStatusJobTypeSchema = v.picklist(['SYNC', 'RESET'])

export type StreamStatusJobTypeSchema = v.InferOutput<typeof StreamStatusJobTypeSchema>

export const StreamStatusRateLimitedMetadataSchema = v.partial(
  v.object({
    quotaReset: v.pipe(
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
)

export type StreamStatusRateLimitedMetadataSchema = v.InferOutput<
  typeof StreamStatusRateLimitedMetadataSchema
>

export const StreamStatusListRequestBodySchema = v.object({
  attemptNumber: v.optional(AttemptNumberSchema),
  connectionId: v.optional(ConnectionIdSchema),
  jobId: v.optional(JobIdSchema),
  jobType: v.optional(StreamStatusJobTypeSchema),
  pagination: PaginationSchema,
  streamName: v.optional(v.string()),
  streamNamespace: v.optional(v.string()),
  workspaceId: WorkspaceIdSchema,
})

export type StreamStatusListRequestBodySchema = v.InferOutput<
  typeof StreamStatusListRequestBodySchema
>

export const StreamStatusCreateRequestBodySchema = v.object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: v.optional(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  transitionedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  workspaceId: WorkspaceIdSchema,
  metadata: v.optional(StreamStatusRateLimitedMetadataSchema),
})

export type StreamStatusCreateRequestBodySchema = v.InferOutput<
  typeof StreamStatusCreateRequestBodySchema
>

export const StreamStatusUpdateRequestBodySchema = v.intersect([
  StreamStatusCreateRequestBodySchema,
  v.object({ id: StreamStatusIdSchema }),
])

export type StreamStatusUpdateRequestBodySchema = v.InferOutput<
  typeof StreamStatusUpdateRequestBodySchema
>

export const AuthConfigurationSchema = v.object({
  mode: v.picklist(['none', 'simple', 'oidc']),
  clientId: v.optional(v.string(), 'airbyte-webapp'),
  defaultRealm: v.optional(v.string(), 'airbyte'),
  authorizationServerUrl: v.optional(v.string()),
  audience: v.optional(v.string()),
  extraScopes: v.optional(v.string()),
})

export type AuthConfigurationSchema = v.InferOutput<typeof AuthConfigurationSchema>

export const InstanceConfigurationResponseSchema = v.object({
  edition: v.picklist(['community', 'pro', 'trial']),
  version: v.pipe(v.string(), v.description('release version for the corresponding edition')),
  auth: AuthConfigurationSchema,
  airbyteUrl: v.string(),
  initialSetupComplete: v.boolean(),
  defaultUserId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  defaultOrganizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  defaultOrganizationEmail: v.pipe(v.string(), v.email()),
  defaultWorkspaceId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  trackingStrategy: v.picklist(['logging', 'segment']),
})

export type InstanceConfigurationResponseSchema = v.InferOutput<
  typeof InstanceConfigurationResponseSchema
>

export const InstanceConfigurationSetupRequestBodySchema = v.object({
  email: v.string(),
  anonymousDataCollection: v.boolean(),
  initialSetupComplete: v.boolean(),
  displaySetupWizard: v.boolean(),
  userName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional name of the user to create. Defaults to 'Default User' if not specified.",
      ),
    ),
  ),
  organizationName: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
      ),
    ),
  ),
})

export type InstanceConfigurationSetupRequestBodySchema = v.InferOutput<
  typeof InstanceConfigurationSetupRequestBodySchema
>

export const StreamStatusReadSchema = v.object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: v.optional(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: v.string(),
  streamNamespace: v.optional(v.string()),
  transitionedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  workspaceId: WorkspaceIdSchema,
  metadata: v.optional(StreamStatusRateLimitedMetadataSchema),
})

export type StreamStatusReadSchema = v.InferOutput<typeof StreamStatusReadSchema>

export const WebappConfigResponseSchema = v.object({
  version: v.string(),
  edition: v.string(),
  datadogApplicationId: v.optional(v.string()),
  datadogClientToken: v.optional(v.string()),
  datadogSite: v.optional(v.string()),
  datadogService: v.optional(v.string()),
  datadogEnv: v.optional(v.string()),
  hockeystackApiKey: v.optional(v.string()),
  keycloakBaseUrl: v.optional(v.string()),
  launchdarklyKey: v.optional(v.string()),
  osanoKey: v.optional(v.string()),
  segmentToken: v.optional(v.string()),
  sonarApiUrl: v.optional(v.string()),
  coralAgentsApiUrl: v.optional(v.string()),
  zendeskKey: v.optional(v.string()),
  fullstoryGuidesOrgId: v.optional(v.string()),
})

export type WebappConfigResponseSchema = v.InferOutput<typeof WebappConfigResponseSchema>

export const StreamStatusReadListSchema = v.partial(
  v.object({ streamStatuses: v.array(StreamStatusReadSchema) }),
)

export type StreamStatusReadListSchema = v.InferOutput<typeof StreamStatusReadListSchema>

export const NotificationWebhookConfigValidationRequestBodySchema = v.pipe(
  v.looseObject({
    slackConfiguration: SlackNotificationConfigurationSchema,
    notificationTrigger: v.optional(NotificationTriggerSchema),
  }),
  v.check((input) => ['NotificationTrigger'].every((key) => key in input)),
)

export type NotificationWebhookConfigValidationRequestBodySchema = v.InferOutput<
  typeof NotificationWebhookConfigValidationRequestBodySchema
>

export const RetryStateReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: v.pipe(v.number(), v.integer()),
  totalCompleteFailures: v.pipe(v.number(), v.integer()),
  successivePartialFailures: v.pipe(v.number(), v.integer()),
  totalPartialFailures: v.pipe(v.number(), v.integer()),
})

export type RetryStateReadSchema = v.InferOutput<typeof RetryStateReadSchema>

export const JobRetryStateRequestBodySchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: v.pipe(v.number(), v.integer()),
  totalCompleteFailures: v.pipe(v.number(), v.integer()),
  successivePartialFailures: v.pipe(v.number(), v.integer()),
  totalPartialFailures: v.pipe(v.number(), v.integer()),
})

export type JobRetryStateRequestBodySchema = v.InferOutput<typeof JobRetryStateRequestBodySchema>

export const ListWorkspacesInOrganizationRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  nameContains: v.optional(v.string()),
})

export type ListWorkspacesInOrganizationRequestBodySchema = v.InferOutput<
  typeof ListWorkspacesInOrganizationRequestBodySchema
>

export const ListWorkspacesByUserRequestBodySchema = v.object({
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pagination: v.optional(PaginationSchema),
  nameContains: v.optional(v.string()),
})

export type ListWorkspacesByUserRequestBodySchema = v.InferOutput<
  typeof ListWorkspacesByUserRequestBodySchema
>

export const WorkspaceUserReadSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Caption name for the user'))),
  userId: UserIdSchema,
  isDefaultWorkspace: v.optional(v.boolean()),
  email: v.pipe(v.string(), v.email()),
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUserReadSchema = v.InferOutput<typeof WorkspaceUserReadSchema>

export const WorkspaceUserReadListSchema = v.object({ users: v.array(WorkspaceUserReadSchema) })

export type WorkspaceUserReadListSchema = v.InferOutput<typeof WorkspaceUserReadListSchema>

export const UserWithPermissionInfoReadSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Caption name for the user')),
    userId: UserIdSchema,
    email: v.pipe(v.string(), v.email()),
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type UserWithPermissionInfoReadSchema = v.InferOutput<
  typeof UserWithPermissionInfoReadSchema
>

export const UserWithPermissionInfoReadListSchema = v.object({
  users: v.array(UserWithPermissionInfoReadSchema),
})

export type UserWithPermissionInfoReadListSchema = v.InferOutput<
  typeof UserWithPermissionInfoReadListSchema
>

export const WorkspaceUserAccessInfoReadSchema = v.pipe(
  v.object({
    userId: UserIdSchema,
    userEmail: v.pipe(v.string(), v.email()),
    userName: v.string(),
    workspaceId: WorkspaceIdSchema,
    workspacePermission: v.optional(PermissionReadSchema),
    organizationPermission: v.optional(PermissionReadSchema),
  }),
  v.description(
    "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  ),
)

export type WorkspaceUserAccessInfoReadSchema = v.InferOutput<
  typeof WorkspaceUserAccessInfoReadSchema
>

export const WorkspaceUserAccessInfoReadListSchema = v.object({
  usersWithAccess: v.array(WorkspaceUserAccessInfoReadSchema),
})

export type WorkspaceUserAccessInfoReadListSchema = v.InferOutput<
  typeof WorkspaceUserAccessInfoReadListSchema
>

export const InvalidInputPropertySchema = v.object({
  propertyPath: v.string(),
  invalidValue: v.optional(v.string()),
  message: v.optional(v.string()),
})

export type InvalidInputPropertySchema = v.InferOutput<typeof InvalidInputPropertySchema>

export const DeploymentMetadataReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  mode: v.string(),
  version: v.string(),
})

export type DeploymentMetadataReadSchema = v.InferOutput<typeof DeploymentMetadataReadSchema>

export const TagListRequestBodySchema = v.object({ workspaceId: WorkspaceIdSchema })

export type TagListRequestBodySchema = v.InferOutput<typeof TagListRequestBodySchema>

export const TagUpdateRequestBodySchema = v.object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  color: v.string(),
})

export type TagUpdateRequestBodySchema = v.InferOutput<typeof TagUpdateRequestBodySchema>

export const TagDeleteRequestBodySchema = v.object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type TagDeleteRequestBodySchema = v.InferOutput<typeof TagDeleteRequestBodySchema>

export const TagCreateRequestBodySchema = v.object({
  workspaceId: WorkspaceIdSchema,
  name: v.string(),
  color: v.string(),
})

export type TagCreateRequestBodySchema = v.InferOutput<typeof TagCreateRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = v.partial(
  v.object({
    id: v.string(),
    message: v.string(),
    exceptionClassName: v.string(),
    exceptionStack: v.array(v.string()),
    rootCauseExceptionClassName: v.string(),
    rootCauseExceptionStack: v.array(v.string()),
    errorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type NotFoundKnownExceptionInfoSchema = v.InferOutput<
  typeof NotFoundKnownExceptionInfoSchema
>

export const KnownExceptionInfoSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Absent when the underlying exception has no message.'),
    ),
    exceptionClassName: v.string(),
    exceptionStack: v.array(v.string()),
    rootCauseExceptionClassName: v.string(),
    rootCauseExceptionStack: v.array(v.string()),
    details: v.object({}),
    errorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type KnownExceptionInfoSchema = v.InferOutput<typeof KnownExceptionInfoSchema>

export const InvalidInputExceptionInfoSchema = v.object({
  message: v.string(),
  exceptionClassName: v.optional(v.string()),
  exceptionStack: v.optional(v.array(v.string())),
  validationErrors: v.array(InvalidInputPropertySchema),
})

export type InvalidInputExceptionInfoSchema = v.InferOutput<typeof InvalidInputExceptionInfoSchema>

export const ConnectionJobRequestBodySchema = v.object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionJobRequestBodySchema = v.InferOutput<typeof ConnectionJobRequestBodySchema>

export const PersistCancelJobRequestBodySchema = v.object({
  attemptFailureSummary: v.pipe(
    v.object({}),
    v.description('Attempt failure summary serialized as a raw object'),
  ),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type PersistCancelJobRequestBodySchema = v.InferOutput<
  typeof PersistCancelJobRequestBodySchema
>

export const BooleanReadSchema = v.object({ value: v.boolean() })

export type BooleanReadSchema = v.InferOutput<typeof BooleanReadSchema>

export const SecretStorageTypeSchema = v.picklist([
  'local_testing',
  'google_secret_manager',
  'vault',
  'aws_secrets_manager',
  'azure_key_vault',
])

export type SecretStorageTypeSchema = v.InferOutput<typeof SecretStorageTypeSchema>

export const SecretPersistenceConfigurationJsonSchema = v.object({})

export type SecretPersistenceConfigurationJsonSchema = v.InferOutput<
  typeof SecretPersistenceConfigurationJsonSchema
>

export const SecretStorageCreateRequestBodySchema = v.pipe(
  v.object({
    descriptor: v.string(),
    secretStorageType: SecretStorageTypeSchema,
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: v.optional(SecretPersistenceConfigurationJsonSchema),
    isConfiguredFromEnvironment: v.optional(v.boolean()),
  }),
  v.description('Object representing a secret storage create request'),
)

export type SecretStorageCreateRequestBodySchema = v.InferOutput<
  typeof SecretStorageCreateRequestBodySchema
>

export const SecretStorageListRequestBodySchema = v.pipe(
  v.object({ scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema }),
  v.description('Request body for listing secret storage'),
)

export type SecretStorageListRequestBodySchema = v.InferOutput<
  typeof SecretStorageListRequestBodySchema
>

export const SecretPersistenceTypeSchema = v.picklist([
  'testing',
  'google',
  'vault',
  'aws',
  'azure',
])

export type SecretPersistenceTypeSchema = v.InferOutput<typeof SecretPersistenceTypeSchema>

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = v.pipe(
  v.object({
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: v.object({}),
    scope: ScopeTypeSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Object representing a secret persistence configuration create/update request'),
)

export type CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = v.InferOutput<
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema
>

export const SecretPersistenceConfigSchema = v.pipe(
  v.object({
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: SecretPersistenceConfigurationJsonSchema,
    scopeType: ScopeTypeSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Object representing a secret persistence configuration'),
)

export type SecretPersistenceConfigSchema = v.InferOutput<typeof SecretPersistenceConfigSchema>

export const SecretPersistenceConfigGetRequestBodySchema = v.pipe(
  v.object({ scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema }),
  v.description('Request body for getting secret persistence config'),
)

export type SecretPersistenceConfigGetRequestBodySchema = v.InferOutput<
  typeof SecretPersistenceConfigGetRequestBodySchema
>

export const SecretStorageIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type SecretStorageIdSchema = v.InferOutput<typeof SecretStorageIdSchema>

export const SecretStorageIdRequestBodySchema = v.pipe(
  v.object({ secretStorageId: SecretStorageIdSchema }),
  v.description('Request body containing a secret storage ID'),
)

export type SecretStorageIdRequestBodySchema = v.InferOutput<
  typeof SecretStorageIdRequestBodySchema
>

export const MigrateSecretStorageRequestBodySchema = v.pipe(
  v.object({
    fromSecretStorageId: SecretStorageIdSchema,
    toSecretStorageId: SecretStorageIdSchema,
    scopeType: ScopeTypeSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Request body for migrating secret storage'),
)

export type MigrateSecretStorageRequestBodySchema = v.InferOutput<
  typeof MigrateSecretStorageRequestBodySchema
>

export const SecretStorageReadSchema = v.pipe(
  v.object({
    id: SecretStorageIdSchema,
    descriptor: v.optional(v.string()),
    secretStorageType: SecretStorageTypeSchema,
    isConfiguredFromEnvironment: v.boolean(),
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: v.optional(SecretPersistenceConfigurationJsonSchema),
  }),
  v.description('Object representing a secret storage'),
)

export type SecretStorageReadSchema = v.InferOutput<typeof SecretStorageReadSchema>

export const SecretStorageReadListSchema = v.pipe(
  v.object({ secretStorages: v.array(SecretStorageReadSchema) }),
  v.description('Object representing a list of secret storages'),
)

export type SecretStorageReadListSchema = v.InferOutput<typeof SecretStorageReadListSchema>

export const ApplicationCreateSchema = v.object({ name: v.string() })

export type ApplicationCreateSchema = v.InferOutput<typeof ApplicationCreateSchema>

export const ApplicationIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export type ApplicationIdSchema = v.InferOutput<typeof ApplicationIdSchema>

export const ApplicationIdRequestBodySchema = v.object({
  applicationId: ApplicationIdSchema,
  includeTombstone: v.optional(v.boolean()),
})

export type ApplicationIdRequestBodySchema = v.InferOutput<typeof ApplicationIdRequestBodySchema>

export const ApplicationReadSchema = v.object({
  id: v.string(),
  name: v.string(),
  clientId: v.string(),
  clientSecret: v.string(),
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type ApplicationReadSchema = v.InferOutput<typeof ApplicationReadSchema>

export const ApplicationReadListSchema = v.object({ applications: v.array(ApplicationReadSchema) })

export type ApplicationReadListSchema = v.InferOutput<typeof ApplicationReadListSchema>

export const ApplicationTokenRequestSchema = v.object({
  client_id: v.string(),
  client_secret: v.string(),
})

export type ApplicationTokenRequestSchema = v.InferOutput<typeof ApplicationTokenRequestSchema>

export const ApplicationTokenRequestWithGrantSchema = v.pipe(
  v.looseObject({
    client_id: v.string(),
    client_secret: v.string(),
    'grant-type': v.optional(v.literal('client_credentials')),
  }),
  v.check((input) => ['grant_type'].every((key) => key in input)),
)

export type ApplicationTokenRequestWithGrantSchema = v.InferOutput<
  typeof ApplicationTokenRequestWithGrantSchema
>

export const AccessTokenSchema = v.object({ access_token: v.string() })

export type AccessTokenSchema = v.InferOutput<typeof AccessTokenSchema>

export const PublicAccessTokenResponseSchema = v.object({
  access_token: v.string(),
  token_type: v.literal('Bearer'),
  expires_in: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type PublicAccessTokenResponseSchema = v.InferOutput<typeof PublicAccessTokenResponseSchema>

export const UserInvitationCreateRequestBodySchema = v.object({
  invitedEmail: v.pipe(v.string(), v.email()),
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type UserInvitationCreateRequestBodySchema = v.InferOutput<
  typeof UserInvitationCreateRequestBodySchema
>

export const UserInvitationCreateResponseSchema = v.partial(
  v.object({
    directlyAdded: v.pipe(
      v.boolean(),
      v.description(
        'True if the request resulted in the user being directly added, without a created invitation.',
      ),
    ),
  }),
)

export type UserInvitationCreateResponseSchema = v.InferOutput<
  typeof UserInvitationCreateResponseSchema
>

export const UserInvitationStatusSchema = v.picklist([
  'pending',
  'accepted',
  'cancelled',
  'declined',
])

export type UserInvitationStatusSchema = v.InferOutput<typeof UserInvitationStatusSchema>

export const UserInvitationAdminReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  inviterUserId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  invitedEmail: v.pipe(v.string(), v.email()),
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type UserInvitationAdminReadSchema = v.InferOutput<typeof UserInvitationAdminReadSchema>

export const UserInvitationListRequestBodySchema = v.object({
  scopeType: ScopeTypeSchema,
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type UserInvitationListRequestBodySchema = v.InferOutput<
  typeof UserInvitationListRequestBodySchema
>

export const UserInvitationReadSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  inviteCode: v.string(),
  inviterUserId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  invitedEmail: v.pipe(v.string(), v.email()),
  scopeId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updatedAt: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type UserInvitationReadSchema = v.InferOutput<typeof UserInvitationReadSchema>

export const InviteCodeRequestBodySchema = v.object({ inviteCode: v.string() })

export type InviteCodeRequestBodySchema = v.InferOutput<typeof InviteCodeRequestBodySchema>

export const UserInvitationCancelRequestBodySchema = v.pipe(
  v.partial(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      inviteCode: v.string(),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type UserInvitationCancelRequestBodySchema = v.InferOutput<
  typeof UserInvitationCancelRequestBodySchema
>

export const RedirectUrlResponseSchema = v.pipe(
  v.partial(v.object({ redirectUrl: v.pipe(v.string(), v.url()) })),
  v.description(''),
  v.metadata({ examples: [{ redirectUrl: 'https://example.com' }] }),
)

export type RedirectUrlResponseSchema = v.InferOutput<typeof RedirectUrlResponseSchema>

export const JobStatusEnumSchema = v.picklist([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatusEnumSchema = v.InferOutput<typeof JobStatusEnumSchema>

export const JobTypeEnumSchema = v.pipe(
  v.picklist(['sync', 'reset', 'refresh', 'clear']),
  v.description(
    'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  ),
)

export type JobTypeEnumSchema = v.InferOutput<typeof JobTypeEnumSchema>

export const JobResponseSchema = v.pipe(
  v.object({
    jobId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: JobStatusEnumSchema,
    jobType: JobTypeEnumSchema,
    startTime: v.string(),
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    lastUpdatedAt: v.optional(v.string()),
    duration: v.optional(
      v.pipe(v.string(), v.description('Duration of a sync in ISO_8601 format')),
    ),
    bytesSynced: v.optional(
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
    rowsSynced: v.optional(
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
  v.description('Provides details of a single job.'),
  v.metadata({
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        status: 'running',
        jobType: 'sync',
        startTime: '2023-03-25T01:30:50Z',
        duration: 'PT8H6M12S',
      },
    ],
  }),
)

export type JobResponseSchema = v.InferOutput<typeof JobResponseSchema>

export const JobsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(JobResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        next: 'https://api.airbyte.com/v1/jobs?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/jobs?limit=5&offset=0',
        data: [
          {
            id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
            status: 'running',
            jobType: 'sync',
            startTime: '2023-03-25T01:30:50Z',
          },
        ],
      },
    ],
  }),
)

export type JobsResponseSchema = v.InferOutput<typeof JobsResponseSchema>

export const ConnectionSyncModeEnumSchema = v.picklist([
  'full_refresh_overwrite',
  'full_refresh_overwrite_deduped',
  'full_refresh_append',
  'full_refresh_update',
  'full_refresh_soft_delete',
  'incremental_append',
  'incremental_deduped_history',
  'incremental_update',
  'incremental_soft_delete',
])

export type ConnectionSyncModeEnumSchema = v.InferOutput<typeof ConnectionSyncModeEnumSchema>

export const StreamConfigurationSchema = v.pipe(
  v.object({
    name: v.string(),
    namespace: v.optional(v.pipe(v.string(), v.description('Namespace of the stream.'))),
    syncMode: v.optional(ConnectionSyncModeEnumSchema),
    cursorField: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
        ),
      ),
    ),
    primaryKey: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
        ),
      ),
    ),
    includeFiles: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether to move raw files from the source to the destination during the sync.',
        ),
      ),
    ),
    destinationObjectName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the destination object that this stream will be written to, used for data activation destinations.',
        ),
      ),
    ),
    selectedFields: v.optional(
      v.pipe(
        SelectedFieldsSchema,
        v.description(
          'By default (if not provided in the request) all fields will be synced. Otherwise, only the fields in this list will be synced.',
        ),
      ),
    ),
    mappers: v.optional(
      v.pipe(
        v.array(ConfiguredStreamMapperSchema),
        v.description(
          'Mappers that should be applied to the stream before writing to the destination.',
        ),
      ),
    ),
  }),
  v.description('Configurations for a single stream.'),
)

export type StreamConfigurationSchema = v.InferOutput<typeof StreamConfigurationSchema>

export const StreamConfigurationsSchema = v.pipe(
  v.partial(v.object({ streams: v.array(StreamConfigurationSchema) })),
  v.description('A list of configured stream options for a connection.'),
)

export type StreamConfigurationsSchema = v.InferOutput<typeof StreamConfigurationsSchema>

export const ScheduleTypeEnumSchema = v.picklist(['manual', 'cron'])

export type ScheduleTypeEnumSchema = v.InferOutput<typeof ScheduleTypeEnumSchema>

export const AirbyteApiConnectionScheduleSchema = v.pipe(
  v.object({
    scheduleType: ScheduleTypeEnumSchema,
    cronExpression: v.optional(v.string()),
    cronTimeZone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
        ),
      ),
    ),
  }),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type AirbyteApiConnectionScheduleSchema = v.InferOutput<
  typeof AirbyteApiConnectionScheduleSchema
>

export const NamespaceDefinitionEnumSchema = v.pipe(
  v.optional(v.picklist(['source', 'destination', 'custom_format']), 'destination'),
  v.description('Define the location where the data will be stored in the destination'),
)

export type NamespaceDefinitionEnumSchema = v.InferOutput<typeof NamespaceDefinitionEnumSchema>

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = v.pipe(
  v.optional(
    v.picklist(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully']),
    'ignore',
  ),
  v.description(
    'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  ),
)

export type NonBreakingSchemaUpdatesBehaviorEnumSchema = v.InferOutput<
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema
>

export const ConnectionStatusEnumSchema = v.picklist(['active', 'inactive', 'deprecated', 'locked'])

export type ConnectionStatusEnumSchema = v.InferOutput<typeof ConnectionStatusEnumSchema>

export const ConnectionCreateRequestSchema = v.object({
  name: v.optional(v.pipe(v.string(), v.description('Optional name of the connection'))),
  sourceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destinationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configurations: v.optional(StreamConfigurationsSchema),
  schedule: v.optional(AirbyteApiConnectionScheduleSchema),
  dataResidency: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
  namespaceDefinition: v.optional(NamespaceDefinitionEnumSchema),
  namespaceFormat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
  ),
  prefix: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
    ),
  ),
  nonBreakingSchemaUpdatesBehavior: v.optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
  notifySchemaChanges: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
      ),
    ),
  ),
  status: v.optional(ConnectionStatusEnumSchema),
  tags: v.optional(v.array(TagSchema)),
})

export type ConnectionCreateRequestSchema = v.InferOutput<typeof ConnectionCreateRequestSchema>

export const NamespaceDefinitionEnumNoDefaultSchema = v.pipe(
  v.picklist(['source', 'destination', 'custom_format']),
  v.description('Define the location where the data will be stored in the destination'),
)

export type NamespaceDefinitionEnumNoDefaultSchema = v.InferOutput<
  typeof NamespaceDefinitionEnumNoDefaultSchema
>

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = v.pipe(
  v.picklist(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully']),
  v.description(
    'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  ),
)

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = v.InferOutput<
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema
>

export const ConnectionPatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Optional name of the connection')),
    configurations: StreamConfigurationsSchema,
    schedule: AirbyteApiConnectionScheduleSchema,
    dataResidency: v.pipe(v.string(), v.metadata({ deprecated: true })),
    namespaceDefinition: NamespaceDefinitionEnumNoDefaultSchema,
    namespaceFormat: v.pipe(
      v.string(),
      v.description(
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      v.metadata({ examples: ['${SOURCE_NAMESPACE}'] }),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
      ),
    ),
    nonBreakingSchemaUpdatesBehavior: NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
    notifySchemaChanges: v.pipe(
      v.boolean(),
      v.description(
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      ),
    ),
    status: ConnectionStatusEnumSchema,
    tags: v.array(TagSchema),
  }),
)

export type ConnectionPatchRequestSchema = v.InferOutput<typeof ConnectionPatchRequestSchema>

export const JobCreateRequestSchema = v.pipe(
  v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    jobType: JobTypeEnumSchema,
  }),
  v.description('Creates a new Job from the configuration provided in the request body.'),
  v.metadata({
    examples: [{ connectionId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826', jobType: 'sync' }],
  }),
)

export type JobCreateRequestSchema = v.InferOutput<typeof JobCreateRequestSchema>

export const FusionSearchStreamSelectorSchema = v.strictObject({
  source_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Required for destination search; must match the route for source search.'),
    ),
  ),
  namespace: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
      ),
    ),
  ),
  stream_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)))),
      v.description(
        'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
      ),
    ),
  ),
})

export type FusionSearchStreamSelectorSchema = v.InferOutput<
  typeof FusionSearchStreamSelectorSchema
>

export const FusionSearchRequestSchema = v.strictObject({
  type: v.picklist(['keyword', 'semantic', 'hybrid']),
  prompt: v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1), v.maxCodePoints(2048)),
  limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
  max_context_chars: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32768))),
  ),
  min_similarity: v.optional(v.nullable(v.pipe(v.number(), v.minValue(-1), v.maxValue(1))), 0.25),
  max_similarity_diff: v.optional(
    v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))),
    0.15,
  ),
  lookback_s: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(316224000))),
  ),
  streams: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.array(FusionSearchStreamSelectorSchema), v.maxLength(64))),
      v.description('Null or omission searches all eligible streams; empty searches none.'),
    ),
  ),
  destination_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type FusionSearchRequestSchema = v.InferOutput<typeof FusionSearchRequestSchema>

export const FusionSearchHitSchema = v.object({
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  stream_name: v.string(),
  entity_id: v.string(),
  entity_data: v.any(),
  score: v.number(),
  context: v.nullable(v.string()),
})

export type FusionSearchHitSchema = v.InferOutput<typeof FusionSearchHitSchema>

export const FusionSearchSegmentVersionSchema = v.object({
  segment_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  serving_version: v.pipe(
    v.nullable(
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
    v.description('Published version of this active segment, or null before publication.'),
  ),
})

export type FusionSearchSegmentVersionSchema = v.InferOutput<
  typeof FusionSearchSegmentVersionSchema
>

export const FusionSearchIndexMetadataSchema = v.object({
  index_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  segment_versions: v.optional(v.array(FusionSearchSegmentVersionSchema)),
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destination_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  namespace: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
      ),
    ),
  ),
  stream_name: v.string(),
  index_name: v.string(),
  error: v.nullable(v.string()),
  search_time_ms: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type FusionSearchIndexMetadataSchema = v.InferOutput<typeof FusionSearchIndexMetadataSchema>

export const FusionSearchResponseSchema = v.object({
  hits: v.array(FusionSearchHitSchema),
  metadata: v.array(FusionSearchIndexMetadataSchema),
  response_time_ms: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type FusionSearchResponseSchema = v.InferOutput<typeof FusionSearchResponseSchema>

export const FusionSearchStatusBackfillSchema = v.object({
  backfill_start_time: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expected_total_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  collected_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  indexed_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  started_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  failed_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cancelled_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  status: v.picklist(['starting', 'running', 'finalizing', 'complete', 'failed', 'cancelled']),
  error_code: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
      ),
    ),
  ),
  error: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
      ),
    ),
  ),
})

export type FusionSearchStatusBackfillSchema = v.InferOutput<
  typeof FusionSearchStatusBackfillSchema
>

export const FusionSearchStatusGapsSchema = v.object({
  count: v.pipe(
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
    v.description(
      'Minibatches of synced input whose records have not reached the searchable index version.',
    ),
  ),
  stuck: v.pipe(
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
    v.description(
      'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    ),
  ),
  oldest_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description("When the oldest gap's input first arrived for indexing; null without gaps."),
  ),
})

export type FusionSearchStatusGapsSchema = v.InferOutput<typeof FusionSearchStatusGapsSchema>

export const FusionSearchStatusPublicationHoldSchema = v.object({
  since: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'When search started serving an older version while a newer one waits for optimization.',
    ),
  ),
  reason: v.pipe(
    v.nullable(v.string()),
    v.description('Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.'),
  ),
})

export type FusionSearchStatusPublicationHoldSchema = v.InferOutput<
  typeof FusionSearchStatusPublicationHoldSchema
>

export const FusionSearchStatusIndexSchema = v.object({
  index_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  segment_versions: v.optional(v.array(FusionSearchSegmentVersionSchema)),
  type: v.picklist(['keyword', 'semantic']),
  name: v.nullable(v.string()),
  indexed_records: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  physical_rows: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  optimized_physical_rows: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  updated_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: v.picklist(['backfilling', 'updating', 'optimizing', 'truncating', 'idle']),
  storage_size_mb: v.number(),
  stats_error: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
      ),
    ),
  ),
  gaps: v.optional(FusionSearchStatusGapsSchema),
  publication_held: v.optional(
    v.pipe(
      v.nullable(FusionSearchStatusPublicationHoldSchema),
      v.description(
        'Set while newly synced records are indexed but not yet searchable, until optimization finishes or a time cap passes. With several segments, the earliest of their holds.',
      ),
    ),
  ),
  held_records: v.optional(
    v.pipe(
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
      v.description(
        'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
      ),
    ),
  ),
  segments: v.optional(
    v.pipe(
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
      v.description("The index's active hash segments; each is a dataset the totals above add up."),
    ),
  ),
})

export type FusionSearchStatusIndexSchema = v.InferOutput<typeof FusionSearchStatusIndexSchema>

export const FusionSearchStatusStreamSchema = v.object({
  namespace: v.optional(v.nullable(v.string())),
  name: v.string(),
  needs_backfill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
      ),
    ),
  ),
  backfill: v.pipe(
    v.nullable(FusionSearchStatusBackfillSchema),
    v.description('Null when backfill is disabled.'),
  ),
  indexes: v.array(FusionSearchStatusIndexSchema),
  gaps: v.optional(
    v.pipe(FusionSearchStatusGapsSchema, v.description('The gaps of every index of the stream.')),
  ),
})

export type FusionSearchStatusStreamSchema = v.InferOutput<typeof FusionSearchStatusStreamSchema>

export const FusionSearchStatusSourceSchema = v.object({
  source_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  destination_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  connection_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  needs_backfill: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
      ),
    ),
  ),
  streams: v.array(FusionSearchStatusStreamSchema),
  gaps: v.optional(
    v.pipe(
      FusionSearchStatusGapsSchema,
      v.description("The gaps of every index of the connection's streams."),
    ),
  ),
})

export type FusionSearchStatusSourceSchema = v.InferOutput<typeof FusionSearchStatusSourceSchema>

export const FusionSearchStatusDestinationSchema = v.object({
  destination_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  needs_backfill: v.pipe(
    v.boolean(),
    v.description(
      'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
    ),
  ),
})

export type FusionSearchStatusDestinationSchema = v.InferOutput<
  typeof FusionSearchStatusDestinationSchema
>

export const FusionSearchStatusResponseSchema = v.object({
  sources: v.array(FusionSearchStatusSourceSchema),
  destinations: v.optional(
    v.pipe(
      v.array(FusionSearchStatusDestinationSchema),
      v.description(
        "The destinations of the listed connections and of the status's actor's enabled connections.",
      ),
    ),
  ),
})

export type FusionSearchStatusResponseSchema = v.InferOutput<
  typeof FusionSearchStatusResponseSchema
>

export const FusionConnectionBackfillRequestSchema = v.partial(
  v.strictObject({
    streams: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
      v.description(
        "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
      ),
    ),
    start_time: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
      ),
    ),
  }),
)

export type FusionConnectionBackfillRequestSchema = v.InferOutput<
  typeof FusionConnectionBackfillRequestSchema
>

export const FusionConnectionBackfillRunSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    stream_name: v.string(),
    connection_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    source_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    destination_id: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    workspace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    requested_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    started_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    failed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    cancel_requested_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    cancelled_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    expected_total_rows: v.optional(
      v.nullable(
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
    ),
    error: v.optional(v.nullable(v.string())),
  }),
  v.description(
    'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  ),
)

export type FusionConnectionBackfillRunSchema = v.InferOutput<
  typeof FusionConnectionBackfillRunSchema
>

export const FusionConnectionBackfillStreamOutcomeSchema = v.object({
  stream_name: v.string(),
  outcome: v.picklist(['requested', 'running', 'failed']),
  run_id: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  backfill: FusionConnectionBackfillRunSchema,
})

export type FusionConnectionBackfillStreamOutcomeSchema = v.InferOutput<
  typeof FusionConnectionBackfillStreamOutcomeSchema
>

export const FusionConnectionBackfillResponseSchema = v.object({
  streams: v.pipe(
    v.array(FusionConnectionBackfillStreamOutcomeSchema),
    v.description('Per-stream outcome.'),
  ),
})

export type FusionConnectionBackfillResponseSchema = v.InferOutput<
  typeof FusionConnectionBackfillResponseSchema
>

export const SourceExecuteParamsSchema = v.pipe(
  v.object({}),
  v.description(
    'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  ),
)

export type SourceExecuteParamsSchema = v.InferOutput<typeof SourceExecuteParamsSchema>

export const SourceExecuteRequestSchema = v.strictObject({
  entity: v.pipe(v.string(), v.minCodePoints(1)),
  action: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Direct read action, such as get, list or api_search, when supported by the connector.',
    ),
  ),
  params: v.optional(SourceExecuteParamsSchema),
  select_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path field allowlist. Takes precedence over exclude_fields.'),
    ),
  ),
  exclude_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path fields to omit when select_fields is not provided.'),
    ),
  ),
  skip_truncation: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Disable truncation of long text fields in list and api_search responses.'),
  ),
  intent: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
      v.description('Caller-provided purpose recorded with execution auditing.'),
    ),
  ),
})

export type SourceExecuteRequestSchema = v.InferOutput<typeof SourceExecuteRequestSchema>

export const SourceExecuteDataSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  ),
)

export type SourceExecuteDataSchema = v.InferOutput<typeof SourceExecuteDataSchema>

export const SourceExecuteMetaSchema = v.pipe(
  v.object({}),
  v.description(
    'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  ),
)

export type SourceExecuteMetaSchema = v.InferOutput<typeof SourceExecuteMetaSchema>

export const SourceExecuteResponseSchema = v.object({
  data: SourceExecuteDataSchema,
  meta: v.optional(SourceExecuteMetaSchema),
})

export type SourceExecuteResponseSchema = v.InferOutput<typeof SourceExecuteResponseSchema>

export const DestinationExecuteParamsSchema = v.pipe(
  v.object({}),
  v.description(
    'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  ),
)

export type DestinationExecuteParamsSchema = v.InferOutput<typeof DestinationExecuteParamsSchema>

export const DestinationExecuteRequestSchema = v.strictObject({
  entity: v.pipe(v.string(), v.minCodePoints(1)),
  action: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Read-only destination action, such as sql_select.'),
  ),
  params: v.optional(DestinationExecuteParamsSchema),
  select_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path field allowlist. Takes precedence over exclude_fields.'),
    ),
  ),
  exclude_fields: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Dot-path fields to omit when select_fields is not provided.'),
    ),
  ),
  skip_truncation: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Disable truncation of long text fields in query results.'),
  ),
  intent: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(512))),
      v.description('Caller-provided purpose recorded with execution auditing.'),
    ),
  ),
})

export type DestinationExecuteRequestSchema = v.InferOutput<typeof DestinationExecuteRequestSchema>

export const DestinationExecuteDataSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  ),
)

export type DestinationExecuteDataSchema = v.InferOutput<typeof DestinationExecuteDataSchema>

export const DestinationExecuteMetaSchema = v.pipe(
  v.object({}),
  v.description(
    'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  ),
)

export type DestinationExecuteMetaSchema = v.InferOutput<typeof DestinationExecuteMetaSchema>

export const DestinationExecuteResponseSchema = v.object({
  data: DestinationExecuteDataSchema,
  meta: v.optional(DestinationExecuteMetaSchema),
})

export type DestinationExecuteResponseSchema = v.InferOutput<
  typeof DestinationExecuteResponseSchema
>

export const SkillDocsResponseSchema = v.any()

export type SkillDocsResponseSchema = v.InferOutput<typeof SkillDocsResponseSchema>

export const SourceExecuteProblemSchema = v.object({
  status: v.pipe(v.number(), v.integer()),
  type: v.string(),
  title: v.string(),
  detail: v.string(),
  documentationUrl: v.optional(v.nullable(v.string())),
  data: v.optional(v.nullable(v.any())),
})

export type SourceExecuteProblemSchema = v.InferOutput<typeof SourceExecuteProblemSchema>

export const SourceCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the source e.g. dev-mysql-instance.')),
  definitionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
      ),
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configuration: SourceConfigurationSchema,
  secretId: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional secretID obtained through the  OAuth redirect flow.'),
    ),
  ),
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type SourceCreateRequestSchema = v.InferOutput<typeof SourceCreateRequestSchema>

export const SourcePutRequestSchema = v.object({
  name: v.string(),
  configuration: SourceConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type SourcePutRequestSchema = v.InferOutput<typeof SourcePutRequestSchema>

export const SourcePatchRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.metadata({ examples: ['My source'] })),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configuration: SourceConfigurationSchema,
    secretId: v.pipe(
      v.string(),
      v.description('Optional secretID obtained through the  OAuth redirect flow.'),
    ),
    resourceAllocation: ScopedResourceRequirementsSchema,
  }),
)

export type SourcePatchRequestSchema = v.InferOutput<typeof SourcePatchRequestSchema>

export const TagCreateRequestSchema = v.object({
  name: v.string(),
  color: v.string(),
  workspaceId: WorkspaceIdSchema,
})

export type TagCreateRequestSchema = v.InferOutput<typeof TagCreateRequestSchema>

export const TagPatchRequestSchema = v.object({ name: v.string(), color: v.string() })

export type TagPatchRequestSchema = v.InferOutput<typeof TagPatchRequestSchema>

export const InitiateOauthRequestSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the source to authenticate to. Deprecated - use sourceType instead.',
        ),
      ),
    ),
    sourceType: v.optional(
      v.pipe(v.string(), v.description('The name of the source to authenticate to')),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description(
        'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
      ),
    ),
    clientType: v.optional(
      v.pipe(
        v.picklist(['api', 'webapp']),
        v.description(
          'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
        ),
      ),
    ),
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The workspace to create the secret and eventually the full source.'),
    ),
    oAuthInputConfiguration: v.optional(
      v.pipe(
        OAuthInputConfigurationSchema,
        v.description('Input configuration for OAuth required by some sources.'),
      ),
    ),
    requestedScopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
        ),
      ),
    ),
    requestedOptionalScopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        redirectUrl: 'https://cloud.airbyte.io/v1/api/oauth/callback',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        destinationId: '3d93b16c-ff5f-421c-8908-5a3c82088f14',
      },
    ],
  }),
)

export type InitiateOauthRequestSchema = v.InferOutput<typeof InitiateOauthRequestSchema>

export const ActorTypeEnumSchema = v.pipe(
  v.picklist(['source', 'destination']),
  v.description("Whether you're setting this override for a source or destination"),
)

export type ActorTypeEnumSchema = v.InferOutput<typeof ActorTypeEnumSchema>

export const OAuthCredentialsConfigurationSchema = v.pipe(
  v.object({}),
  v.description(
    'The configuration for this source/destination based on the OAuth section of the relevant specification.',
  ),
  v.metadata({
    examples: [
      {
        credentials: {
          client_id: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
          client_secret: 'shhhhhh',
        },
      },
    ],
  }),
)

export type OAuthCredentialsConfigurationSchema = v.InferOutput<
  typeof OAuthCredentialsConfigurationSchema
>

export const WorkspaceOAuthCredentialsRequestSchema = v.pipe(
  v.object({
    actorType: ActorTypeEnumSchema,
    name: v.pipe(v.string(), v.description('The name of the source i.e. google-ads')),
    configuration: OAuthCredentialsConfigurationSchema,
  }),
  v.description('POST body for creating/updating workspace level OAuth credentials'),
)

export type WorkspaceOAuthCredentialsRequestSchema = v.InferOutput<
  typeof WorkspaceOAuthCredentialsRequestSchema
>

export const OrganizationOAuthCredentialsRequestSchema = v.pipe(
  v.object({
    actorType: ActorTypeEnumSchema,
    name: v.pipe(v.string(), v.description('The name of the source i.e. google-ads')),
    configuration: OAuthCredentialsConfigurationSchema,
  }),
  v.description('POST body for creating/updating organization level OAuth credentials'),
)

export type OrganizationOAuthCredentialsRequestSchema = v.InferOutput<
  typeof OrganizationOAuthCredentialsRequestSchema
>

export const ScheduleTypeWithBasicEnumSchema = v.picklist(['manual', 'cron', 'basic'])

export type ScheduleTypeWithBasicEnumSchema = v.InferOutput<typeof ScheduleTypeWithBasicEnumSchema>

export const ConnectionScheduleResponseSchema = v.pipe(
  v.object({
    scheduleType: ScheduleTypeWithBasicEnumSchema,
    cronExpression: v.optional(v.string()),
    basicTiming: v.optional(v.string()),
  }),
  v.description('schedule for when the the connection should run, per the schedule type'),
)

export type ConnectionScheduleResponseSchema = v.InferOutput<
  typeof ConnectionScheduleResponseSchema
>

export const ConnectionResponseSchema = v.pipe(
  v.object({
    connectionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: ConnectionStatusEnumSchema,
    schedule: ConnectionScheduleResponseSchema,
    nonBreakingSchemaUpdatesBehavior: v.optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
    notifySchemaChanges: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
        ),
      ),
    ),
    namespaceDefinition: v.optional(NamespaceDefinitionEnumSchema),
    namespaceFormat: v.optional(v.string()),
    prefix: v.optional(v.string()),
    configurations: StreamConfigurationsSchema,
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tags: v.array(TagSchema),
    statusReason: v.optional(v.string()),
  }),
  v.description('Provides details of a single connection.'),
)

export type ConnectionResponseSchema = v.InferOutput<typeof ConnectionResponseSchema>

export const DestinationResponseSchema = v.pipe(
  v.object({
    destinationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    destinationType: v.string(),
    definitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configuration: DestinationConfigurationSchema,
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  }),
  v.description('Provides details of a single destination.'),
  v.metadata({
    examples: [
      {
        destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        destinationType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  }),
)

export type DestinationResponseSchema = v.InferOutput<typeof DestinationResponseSchema>

export const SourceResponseSchema = v.pipe(
  v.object({
    sourceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    sourceType: v.string(),
    definitionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    configuration: SourceConfigurationSchema,
    createdAt: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
  }),
  v.description('Provides details of a single source.'),
  v.metadata({
    examples: [
      {
        sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        sourceType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  }),
)

export type SourceResponseSchema = v.InferOutput<typeof SourceResponseSchema>

export const ConnectorTypeSchema = v.picklist(['source', 'destination'])

export type ConnectorTypeSchema = v.InferOutput<typeof ConnectorTypeSchema>

export const ConnectorDefinitionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    connectorDefinitionType: ConnectorTypeSchema,
    version: v.string(),
  }),
  v.description('Provides details of a single connector definition.'),
  v.metadata({
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Postgres',
        connectorDefinnitionType: 'source',
        version: '0.2.0',
      },
    ],
  }),
)

export type ConnectorDefinitionResponseSchema = v.InferOutput<
  typeof ConnectorDefinitionResponseSchema
>

export const TagResponseSchema = v.pipe(
  v.object({
    tagId: TagIdSchema,
    name: v.string(),
    color: v.pipe(v.string(), v.description('A hexadecimal color value')),
    workspaceId: WorkspaceIdSchema,
  }),
  v.description('Provides details of a single tag.'),
  v.metadata({
    examples: [
      {
        tagId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team',
        color: 'FF5733',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    ],
  }),
)

export type TagResponseSchema = v.InferOutput<typeof TagResponseSchema>

export const DestinationCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the destination e.g. dev-mysql-instance.')),
  definitionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
      ),
    ),
  ),
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type DestinationCreateRequestSchema = v.InferOutput<typeof DestinationCreateRequestSchema>

export const DestinationPatchRequestSchema = v.partial(
  v.object({
    name: v.string(),
    configuration: DestinationConfigurationSchema,
    resourceAllocation: ScopedResourceRequirementsSchema,
  }),
)

export type DestinationPatchRequestSchema = v.InferOutput<typeof DestinationPatchRequestSchema>

export const DestinationPutRequestSchema = v.object({
  name: v.string(),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: v.optional(ScopedResourceRequirementsSchema),
})

export type DestinationPutRequestSchema = v.InferOutput<typeof DestinationPutRequestSchema>

export const WorkspaceCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the workspace')),
  organizationId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of organization to add workspace to.'),
    ),
  ),
  notifications: v.optional(NotificationsConfigSchema),
  regionId: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type WorkspaceCreateRequestSchema = v.InferOutput<typeof WorkspaceCreateRequestSchema>

export const WorkspaceUpdateRequestSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the workspace')),
    notifications: NotificationsConfigSchema,
    regionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type WorkspaceUpdateRequestSchema = v.InferOutput<typeof WorkspaceUpdateRequestSchema>

export const WorkspaceResponseSchema = v.pipe(
  v.object({
    workspaceId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    dataResidency: v.string(),
    notifications: NotificationsConfigSchema,
  }),
  v.description('Provides details of a single workspace.'),
)

export type WorkspaceResponseSchema = v.InferOutput<typeof WorkspaceResponseSchema>

export const UserResponseSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the user')),
    id: UserIdSchema,
    email: v.pipe(v.string(), v.email()),
  }),
  v.description('Provides details of a single user in an organization.'),
)

export type UserResponseSchema = v.InferOutput<typeof UserResponseSchema>

export const UsersResponseSchema = v.pipe(
  v.object({ data: v.array(UserResponseSchema) }),
  v.description('List/Array of multiple users in an organization'),
)

export type UsersResponseSchema = v.InferOutput<typeof UsersResponseSchema>

export const PermissionCreateRequestSchema = v.object({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: v.optional(WorkspaceIdSchema),
  organizationId: v.optional(OrganizationIdSchema),
})

export type PermissionCreateRequestSchema = v.InferOutput<typeof PermissionCreateRequestSchema>

export const PermissionUpdateRequestSchema = v.object({ permissionType: PermissionTypeSchema })

export type PermissionUpdateRequestSchema = v.InferOutput<typeof PermissionUpdateRequestSchema>

export const PermissionResponseSchema = v.pipe(
  v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: v.optional(WorkspaceIdSchema),
    organizationId: v.optional(OrganizationIdSchema),
  }),
  v.description('Provides details of a single permission.'),
)

export type PermissionResponseSchema = v.InferOutput<typeof PermissionResponseSchema>

export const PermissionScopeSchema = v.pipe(
  v.picklist(['workspace', 'organization', 'none']),
  v.description('Scope of a single permission, e.g. workspace, organization'),
)

export type PermissionScopeSchema = v.InferOutput<typeof PermissionScopeSchema>

export const PermissionResponseReadSchema = v.pipe(
  v.object({
    permissionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    scopeId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    scope: PermissionScopeSchema,
  }),
  v.description('Reformat PermissionResponse with permission scope'),
)

export type PermissionResponseReadSchema = v.InferOutput<typeof PermissionResponseReadSchema>

export const PermissionsResponseSchema = v.pipe(
  v.object({ data: v.array(PermissionResponseReadSchema) }),
  v.description('List/Array of multiple permissions'),
)

export type PermissionsResponseSchema = v.InferOutput<typeof PermissionsResponseSchema>

export const GroupReadSchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  memberCount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type GroupReadSchema = v.InferOutput<typeof GroupReadSchema>

export const GroupReadListSchema = v.object({ groups: v.array(GroupReadSchema) })

export type GroupReadListSchema = v.InferOutput<typeof GroupReadListSchema>

export const GroupCreateSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  description: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
})

export type GroupCreateSchema = v.InferOutput<typeof GroupCreateSchema>

export const GroupUpdateSchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024)))),
})

export type GroupUpdateSchema = v.InferOutput<typeof GroupUpdateSchema>

export const GroupIdRequestBodySchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GroupIdRequestBodySchema = v.InferOutput<typeof GroupIdRequestBodySchema>

export const GroupMemberReadSchema = v.object({
  memberId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  userEmail: v.pipe(v.string(), v.email()),
  userName: v.string(),
})

export type GroupMemberReadSchema = v.InferOutput<typeof GroupMemberReadSchema>

export const GroupMemberReadListSchema = v.object({ members: v.array(GroupMemberReadSchema) })

export type GroupMemberReadListSchema = v.InferOutput<typeof GroupMemberReadListSchema>

export const GroupMemberRequestBodySchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  userId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GroupMemberRequestBodySchema = v.InferOutput<typeof GroupMemberRequestBodySchema>

export const GroupResponseSchema = v.pipe(
  v.object({
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group'),
    ),
    name: v.pipe(v.string(), v.description('The name of the group')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional description of the group')),
    ),
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the organization the group belongs to'),
    ),
    memberCount: v.pipe(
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
      v.description('The number of members in the group'),
    ),
  }),
  v.description('Provides details of a single group'),
)

export type GroupResponseSchema = v.InferOutput<typeof GroupResponseSchema>

export const GroupsResponseSchema = v.pipe(
  v.object({
    data: v.array(GroupResponseSchema),
    next: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the next page of results')),
    ),
    previous: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the previous page of results')),
    ),
  }),
  v.description('List/Array of multiple groups'),
)

export type GroupsResponseSchema = v.InferOutput<typeof GroupsResponseSchema>

export const GroupCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the group')),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional description of the group')),
    ),
    organizationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the organization the group belongs to'),
    ),
  }),
  v.description('Request body for creating a group'),
)

export type GroupCreateRequestSchema = v.InferOutput<typeof GroupCreateRequestSchema>

export const GroupUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The updated name of the group')),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The updated description of the group'),
      ),
    }),
  ),
  v.description('Request body for updating a group'),
)

export type GroupUpdateRequestSchema = v.InferOutput<typeof GroupUpdateRequestSchema>

export const GroupMemberResponseSchema = v.pipe(
  v.object({
    memberId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group membership'),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group'),
    ),
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user'),
    ),
    userEmail: v.pipe(v.pipe(v.string(), v.email()), v.description('The email of the user')),
    userName: v.pipe(v.string(), v.description('The name of the user')),
  }),
  v.description('Provides details of a single group member'),
)

export type GroupMemberResponseSchema = v.InferOutput<typeof GroupMemberResponseSchema>

export const GroupMembersResponseSchema = v.pipe(
  v.object({
    data: v.array(GroupMemberResponseSchema),
    next: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the next page of results')),
    ),
    previous: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Link to the previous page of results')),
    ),
  }),
  v.description('List/Array of group members'),
)

export type GroupMembersResponseSchema = v.InferOutput<typeof GroupMembersResponseSchema>

export const GroupMemberAddRequestSchema = v.pipe(
  v.object({
    userId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user to add to the group'),
    ),
  }),
  v.description('Request body for adding a member to a group'),
)

export type GroupMemberAddRequestSchema = v.InferOutput<typeof GroupMemberAddRequestSchema>

export const GroupPermissionResponseSchema = v.pipe(
  v.object({
    permissionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the permission'),
    ),
    groupId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the group'),
    ),
    permissionType: PermissionTypeSchema,
    workspaceId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The workspace ID for workspace-scoped permissions'),
      ),
    ),
    organizationId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The organization ID for organization-scoped permissions'),
      ),
    ),
  }),
  v.description('Provides details of a single group permission'),
)

export type GroupPermissionResponseSchema = v.InferOutput<typeof GroupPermissionResponseSchema>

export const GroupPermissionsResponseSchema = v.pipe(
  v.object({ data: v.array(GroupPermissionResponseSchema) }),
  v.description('List/Array of group permissions'),
)

export type GroupPermissionsResponseSchema = v.InferOutput<typeof GroupPermissionsResponseSchema>

export const GroupPermissionCreateRequestSchema = v.pipe(
  v.object({
    permissionType: PermissionTypeSchema,
    workspaceId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Required for workspace-scoped permissions'),
      ),
    ),
    organizationId: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Required for organization-scoped permissions'),
      ),
    ),
  }),
  v.description(
    'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  ),
)

export type GroupPermissionCreateRequestSchema = v.InferOutput<
  typeof GroupPermissionCreateRequestSchema
>

export const GroupPermissionReadSchema = v.object({
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionType: PermissionTypeSchema,
  workspaceId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  organizationId: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
})

export type GroupPermissionReadSchema = v.InferOutput<typeof GroupPermissionReadSchema>

export const GroupPermissionReadListSchema = v.object({
  permissions: v.array(GroupPermissionReadSchema),
})

export type GroupPermissionReadListSchema = v.InferOutput<typeof GroupPermissionReadListSchema>

export const GroupPermissionCreateSchema = v.pipe(
  v.object({
    groupId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    permissionType: PublicPermissionTypeSchema,
    workspaceId: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    organizationId: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  }),
  v.description(
    'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  ),
)

export type GroupPermissionCreateSchema = v.InferOutput<typeof GroupPermissionCreateSchema>

export const GroupPermissionIdRequestBodySchema = v.object({
  groupId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  permissionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GroupPermissionIdRequestBodySchema = v.InferOutput<
  typeof GroupPermissionIdRequestBodySchema
>

export const OrganizationResponseSchema = v.pipe(
  v.object({
    organizationId: OrganizationIdSchema,
    organizationName: v.string(),
    email: v.pipe(v.string(), v.email()),
  }),
  v.description('Provides details of a single organization for a user.'),
)

export type OrganizationResponseSchema = v.InferOutput<typeof OrganizationResponseSchema>

export const OrganizationsResponseSchema = v.pipe(
  v.object({ data: v.array(OrganizationResponseSchema) }),
  v.description('List/Array of multiple organizations.'),
)

export type OrganizationsResponseSchema = v.InferOutput<typeof OrganizationsResponseSchema>

export const ConnectionsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.optional(v.array(ConnectionResponseSchema), []),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        next: 'https://api.airbyte.com/v1/connections?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/connections?limit=5&offset=0',
        data: [
          { name: 'test-connection' },
          { connection_id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826' },
          { sourceId: '49237019-645d-47d4-b45b-5eddf97775ce' },
          { destinationId: 'al312fs-0ab1-4f72-9ed7-0b8fc27c5826' },
          { schedule: { scheduleType: 'manual' } },
          { status: 'active' },
        ],
      },
    ],
  }),
)

export type ConnectionsResponseSchema = v.InferOutput<typeof ConnectionsResponseSchema>

export const SourcesResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(SourceResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        next: 'https://api.airbyte.com/v1/sources?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/sources?limit=5&offset=0',
        data: {
          sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Analytics Team Postgres',
          sourceType: 'postgres',
          workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        },
      },
    ],
  }),
)

export type SourcesResponseSchema = v.InferOutput<typeof SourcesResponseSchema>

export const DestinationsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(DestinationResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        next: 'https://api.airbyte.com/v1/destinations?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/destinations?limit=5&offset=0',
        data: {
          destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Analytics Team Postgres',
          destinationType: 'postgres',
          workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        },
      },
    ],
  }),
)

export type DestinationsResponseSchema = v.InferOutput<typeof DestinationsResponseSchema>

export const ConnectorDefinitionsResponseSchema = v.pipe(
  v.object({ data: v.array(ConnectorDefinitionResponseSchema) }),
  v.description(''),
)

export type ConnectorDefinitionsResponseSchema = v.InferOutput<
  typeof ConnectorDefinitionsResponseSchema
>

export const CreateDeclarativeSourceDefinitionRequestSchema = v.pipe(
  v.looseObject({ name: v.string(), manifest: DeclarativeManifestSchema }),
  v.check((input) => ['workspaceId'].every((key) => key in input)),
)

export type CreateDeclarativeSourceDefinitionRequestSchema = v.InferOutput<
  typeof CreateDeclarativeSourceDefinitionRequestSchema
>

export const UpdateDeclarativeSourceDefinitionRequestSchema = v.object({
  manifest: DeclarativeManifestSchema,
})

export type UpdateDeclarativeSourceDefinitionRequestSchema = v.InferOutput<
  typeof UpdateDeclarativeSourceDefinitionRequestSchema
>

export const DeclarativeSourceDefinitionResponseSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceDefinitionResponseSchema = v.InferOutput<
  typeof DeclarativeSourceDefinitionResponseSchema
>

export const DeclarativeSourceDefinitionsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(DeclarativeSourceDefinitionResponseSchema),
  }),
  v.description(''),
)

export type DeclarativeSourceDefinitionsResponseSchema = v.InferOutput<
  typeof DeclarativeSourceDefinitionsResponseSchema
>

export const CreateDefinitionRequestSchema = v.object({
  name: v.string(),
  dockerRepository: v.string(),
  dockerImageTag: v.string(),
  documentationUrl: v.optional(v.pipe(v.string(), v.url())),
})

export type CreateDefinitionRequestSchema = v.InferOutput<typeof CreateDefinitionRequestSchema>

export const UpdateDefinitionRequestSchema = v.object({
  name: v.string(),
  dockerImageTag: v.string(),
})

export type UpdateDefinitionRequestSchema = v.InferOutput<typeof UpdateDefinitionRequestSchema>

export const DefinitionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    dockerRepository: v.string(),
    dockerImageTag: v.string(),
    documentationUrl: v.optional(v.string()),
  }),
  v.description('Provides details of a single connector definition.'),
)

export type DefinitionResponseSchema = v.InferOutput<typeof DefinitionResponseSchema>

export const DefinitionsResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(DefinitionResponseSchema),
  }),
  v.description(''),
)

export type DefinitionsResponseSchema = v.InferOutput<typeof DefinitionsResponseSchema>

export const WorkspacesResponseSchema = v.pipe(
  v.object({
    previous: v.optional(v.string()),
    next: v.optional(v.string()),
    data: v.array(WorkspaceResponseSchema),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        next: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=0',
        data: {
          workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Acme Company',
          dataResidency: 'auto',
        },
      },
    ],
  }),
)

export type WorkspacesResponseSchema = v.InferOutput<typeof WorkspacesResponseSchema>

export const TagsResponseSchema = v.pipe(
  v.object({ data: v.array(TagResponseSchema) }),
  v.description(''),
)

export type TagsResponseSchema = v.InferOutput<typeof TagsResponseSchema>

export const StreamPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      streamName: v.string(),
      syncModes: v.array(ConnectionSyncModeEnumSchema),
      streamnamespace: v.string(),
      defaultCursorField: v.array(v.string()),
      sourceDefinedCursorField: v.boolean(),
      sourceDefinedPrimaryKey: v.array(v.array(v.string())),
      propertyFields: v.array(v.array(v.string())),
    }),
  ),
  v.description('The stream properties associated with a connection.'),
)

export type StreamPropertiesSchema = v.InferOutput<typeof StreamPropertiesSchema>

export const StreamPropertiesResponseSchema = v.pipe(
  v.array(StreamPropertiesSchema),
  v.description('A list of stream properties.'),
)

export type StreamPropertiesResponseSchema = v.InferOutput<typeof StreamPropertiesResponseSchema>

export const DiagnosticReportRequestBodySchema = v.object({ organizationId: OrganizationIdSchema })

export type DiagnosticReportRequestBodySchema = v.InferOutput<
  typeof DiagnosticReportRequestBodySchema
>

export const SignalInputSchema = v.object({ workflowType: v.string(), workflowId: v.string() })

export type SignalInputSchema = v.InferOutput<typeof SignalInputSchema>

export const DataplaneGroupCreateRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  enabled: v.boolean(),
})

export type DataplaneGroupCreateRequestBodySchema = v.InferOutput<
  typeof DataplaneGroupCreateRequestBodySchema
>

export const DataplaneGroupUpdateRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.optional(v.string()),
  enabled: v.optional(v.boolean()),
})

export type DataplaneGroupUpdateRequestBodySchema = v.InferOutput<
  typeof DataplaneGroupUpdateRequestBodySchema
>

export const DataplaneGroupDeleteRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneGroupDeleteRequestBodySchema = v.InferOutput<
  typeof DataplaneGroupDeleteRequestBodySchema
>

export const DataplaneGroupListRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneGroupListRequestBodySchema = v.InferOutput<
  typeof DataplaneGroupListRequestBodySchema
>

export const DataplaneReadSchema = v.object({
  name: v.string(),
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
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

export type DataplaneReadSchema = v.InferOutput<typeof DataplaneReadSchema>

export const DataplaneGroupReadSchema = v.object({
  name: v.string(),
  dataplane_group_id: v.pipe(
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
  enabled: v.boolean(),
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
  dataplanes: v.array(DataplaneReadSchema),
})

export type DataplaneGroupReadSchema = v.InferOutput<typeof DataplaneGroupReadSchema>

export const DataplaneGroupListResponseSchema = v.partial(
  v.object({ dataplaneGroups: v.array(DataplaneGroupReadSchema) }),
)

export type DataplaneGroupListResponseSchema = v.InferOutput<
  typeof DataplaneGroupListResponseSchema
>

export const DataWorkerAllocationListRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataWorkerAllocationListRequestBodySchema = v.InferOutput<
  typeof DataWorkerAllocationListRequestBodySchema
>

export const DataWorkerAllocationGetRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataWorkerAllocationGetRequestBodySchema = v.InferOutput<
  typeof DataWorkerAllocationGetRequestBodySchema
>

export const DataWorkerReallocateRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  from_dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  to_dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  amount: v.pipe(
    v.number(),
    v.description(
      "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
    ),
  ),
})

export type DataWorkerReallocateRequestBodySchema = v.InferOutput<
  typeof DataWorkerReallocateRequestBodySchema
>

export const DataWorkerAddCapacityRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
      ),
    ),
  ),
  amount: v.pipe(
    v.number(),
    v.description(
      "Capacity to add to the region, raising the organization's total. Must be positive.",
    ),
  ),
})

export type DataWorkerAddCapacityRequestBodySchema = v.InferOutput<
  typeof DataWorkerAddCapacityRequestBodySchema
>

export const DataWorkerRemoveCapacityRequestBodySchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_group_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
    ),
  ),
  amount: v.pipe(
    v.number(),
    v.description(
      "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
    ),
  ),
})

export type DataWorkerRemoveCapacityRequestBodySchema = v.InferOutput<
  typeof DataWorkerRemoveCapacityRequestBodySchema
>

export const DataWorkerAllocationReadSchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  allocated_capacity: v.pipe(
    v.number(),
    v.description(
      'Capacity recorded against this region. Zero when the organization holds no capacity here.',
    ),
  ),
})

export type DataWorkerAllocationReadSchema = v.InferOutput<typeof DataWorkerAllocationReadSchema>

export const DataWorkerAllocationListResponseSchema = v.object({
  organization_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  total_allocated_capacity: v.pipe(
    v.number(),
    v.description(
      'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
    ),
  ),
  allocations: v.array(DataWorkerAllocationReadSchema),
})

export type DataWorkerAllocationListResponseSchema = v.InferOutput<
  typeof DataWorkerAllocationListResponseSchema
>

export const DataplaneCreateRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  enabled: v.boolean(),
  instanceScope: v.optional(v.boolean(), false),
})

export type DataplaneCreateRequestBodySchema = v.InferOutput<
  typeof DataplaneCreateRequestBodySchema
>

export const DataplaneCreateResponseSchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  region_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  client_id: v.string(),
  client_secret: v.string(),
})

export type DataplaneCreateResponseSchema = v.InferOutput<typeof DataplaneCreateResponseSchema>

export const DataplaneUpdateRequestBodySchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.optional(v.string()),
  enabled: v.optional(v.boolean()),
})

export type DataplaneUpdateRequestBodySchema = v.InferOutput<
  typeof DataplaneUpdateRequestBodySchema
>

export const DataplaneDeleteRequestBodySchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneDeleteRequestBodySchema = v.InferOutput<
  typeof DataplaneDeleteRequestBodySchema
>

export const DataplaneListRequestBodySchema = v.object({
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DataplaneListRequestBodySchema = v.InferOutput<typeof DataplaneListRequestBodySchema>

export const DataplaneListResponseSchema = v.partial(
  v.object({ dataplanes: v.array(DataplaneReadSchema) }),
)

export type DataplaneListResponseSchema = v.InferOutput<typeof DataplaneListResponseSchema>

export const DataplaneTokenRequestBodySchema = v.object({
  client_id: v.string(),
  client_secret: v.string(),
})

export type DataplaneTokenRequestBodySchema = v.InferOutput<typeof DataplaneTokenRequestBodySchema>

export const DataplaneSecretStoragesRequestBodySchema = v.object({ client_id: v.string() })

export type DataplaneSecretStoragesRequestBodySchema = v.InferOutput<
  typeof DataplaneSecretStoragesRequestBodySchema
>

export const DataplaneSecretStorageSchema = v.pipe(
  v.object({
    secret_storage_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    scope_type: ScopeTypeSchema,
    scope_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('A secret storage, and the workspace or organization it is configured for.'),
)

export type DataplaneSecretStorageSchema = v.InferOutput<typeof DataplaneSecretStorageSchema>

export const DataplaneSecretStoragesResponseSchema = v.object({
  secret_storages: v.array(DataplaneSecretStorageSchema),
})

export type DataplaneSecretStoragesResponseSchema = v.InferOutput<
  typeof DataplaneSecretStoragesResponseSchema
>

export const DataplaneDiagnosticStatusSchema = v.pipe(
  v.picklist(['PASSED', 'FAILED', 'UNABLE_TO_COMPLETE', 'NOT_CONFIGURED']),
  v.description(
    'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
  ),
)

export type DataplaneDiagnosticStatusSchema = v.InferOutput<typeof DataplaneDiagnosticStatusSchema>

export const DataplaneDiagnosticResultSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
      ),
    ),
    target_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
      ),
    ),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: v.pipe(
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
      v.description('When the check finished, in epoch milliseconds.'),
    ),
    error_code: v.optional(
      v.pipe(v.string(), v.description('Short failure code. Required unless status is PASSED.')),
    ),
    error_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
        ),
      ),
    ),
    observation: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
        ),
      ),
    ),
  }),
  v.description('One completed check, as reported by the data plane.'),
)

export type DataplaneDiagnosticResultSchema = v.InferOutput<typeof DataplaneDiagnosticResultSchema>

export const DataplaneHeartbeatRequestBodySchema = v.object({
  client_id: v.string(),
  diagnostics: v.optional(
    v.pipe(
      v.array(DataplaneDiagnosticResultSchema),
      v.description(
        'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
      ),
    ),
  ),
})

export type DataplaneHeartbeatRequestBodySchema = v.InferOutput<
  typeof DataplaneHeartbeatRequestBodySchema
>

export const DataplaneHeartbeatResponseSchema = v.object({
  dataplane_name: v.string(),
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_enabled: v.boolean(),
  dataplane_group_name: v.string(),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type DataplaneHeartbeatResponseSchema = v.InferOutput<
  typeof DataplaneHeartbeatResponseSchema
>

export const HeartbeatRecordSchema = v.object({
  timestamp: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type HeartbeatRecordSchema = v.InferOutput<typeof HeartbeatRecordSchema>

export const DataplaneVersionSupportSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['SUPPORTED', 'SUPPORT_ENDED', 'UNKNOWN']),
      v.description(
        'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
      ),
    ),
    published_at: v.optional(
      v.pipe(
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
        v.description(
          'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
        ),
      ),
    ),
    supported_until: v.optional(
      v.pipe(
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
        v.description(
          'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
        ),
      ),
    ),
  }),
  v.description(
    'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  ),
)

export type DataplaneVersionSupportSchema = v.InferOutput<typeof DataplaneVersionSupportSchema>

export const DataplaneHealthHistoryBucketSchema = v.object({
  bucket_start: v.pipe(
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
    v.description('Start of the period in epoch milliseconds.'),
  ),
  status: v.pipe(
    v.picklist(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']),
    v.description(
      'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
    ),
  ),
})

export type DataplaneHealthHistoryBucketSchema = v.InferOutput<
  typeof DataplaneHealthHistoryBucketSchema
>

export const DataplaneDiagnosticKindSchema = v.pipe(
  v.picklist(['SECRET_STORAGE', 'STORAGE_REACHABILITY', 'WORKLOAD_SCHEDULING', 'AUTHENTICATION']),
  v.description('Which diagnostic check produced the result.'),
)

export type DataplaneDiagnosticKindSchema = v.InferOutput<typeof DataplaneDiagnosticKindSchema>

export const DataplaneDiagnosticReadSchema = v.pipe(
  v.object({
    kind: DataplaneDiagnosticKindSchema,
    target_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    target_name: v.optional(
      v.pipe(
        v.string(),
        v.description("Name of the target when Airbyte knows it, such as a secret store's name."),
      ),
    ),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: v.pipe(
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
      v.description('When the check finished, in epoch milliseconds.'),
    ),
    updated_at: v.pipe(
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
      v.description('When Airbyte last received this result, in epoch milliseconds.'),
    ),
    error_code: v.optional(v.string()),
    error_message: v.optional(v.string()),
    observation: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
        ),
      ),
    ),
  }),
  v.description('The saved result of one check.'),
)

export type DataplaneDiagnosticReadSchema = v.InferOutput<typeof DataplaneDiagnosticReadSchema>

export const DataplaneHealthReadSchema = v.object({
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_name: v.string(),
  dataplane_group_id: v.pipe(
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
  status: v.picklist(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']),
  last_heartbeat_timestamp: v.optional(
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
  recent_heartbeats: v.optional(v.array(HeartbeatRecordSchema)),
  control_plane_version: v.optional(v.string()),
  dataplane_version: v.optional(v.string()),
  dataplane_version_support: v.optional(DataplaneVersionSupportSchema),
  enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True when both the dataplane and its dataplane group are enabled.'),
    ),
  ),
  health_history: v.optional(
    v.pipe(
      v.array(DataplaneHealthHistoryBucketSchema),
      v.description(
        '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
      ),
    ),
  ),
  diagnostics: v.optional(
    v.pipe(
      v.array(DataplaneDiagnosticReadSchema),
      v.description('Saved result of each diagnostic check the data plane has reported.'),
    ),
  ),
  unsupported_diagnostic_kinds: v.optional(
    v.pipe(
      v.array(DataplaneDiagnosticKindSchema),
      v.description(
        "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
      ),
    ),
  ),
})

export type DataplaneHealthReadSchema = v.InferOutput<typeof DataplaneHealthReadSchema>

export const DataplaneHealthListResponseSchema = v.object({
  dataplanes: v.array(DataplaneHealthReadSchema),
})

export type DataplaneHealthListResponseSchema = v.InferOutput<
  typeof DataplaneHealthListResponseSchema
>

export const DataplaneInitRequestBodySchema = v.object({ client_id: v.string() })

export type DataplaneInitRequestBodySchema = v.InferOutput<typeof DataplaneInitRequestBodySchema>

export const DataplaneInitResponseSchema = v.object({
  dataplane_name: v.string(),
  dataplane_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataplane_enabled: v.boolean(),
  dataplane_group_name: v.string(),
  dataplane_group_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type DataplaneInitResponseSchema = v.InferOutput<typeof DataplaneInitResponseSchema>

export const RegionCreateRequestSchema = v.object({
  name: v.string(),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.optional(v.boolean()),
})

export type RegionCreateRequestSchema = v.InferOutput<typeof RegionCreateRequestSchema>

export const RegionPatchRequestSchema = v.partial(
  v.object({ name: v.string(), enabled: v.boolean() }),
)

export type RegionPatchRequestSchema = v.InferOutput<typeof RegionPatchRequestSchema>

export const RegionResponseSchema = v.object({
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
  createdAt: v.string(),
  updatedAt: v.string(),
})

export type RegionResponseSchema = v.InferOutput<typeof RegionResponseSchema>

export const RegionsResponseSchema = v.object({ data: v.array(RegionResponseSchema) })

export type RegionsResponseSchema = v.InferOutput<typeof RegionsResponseSchema>

export const DataplaneCreateRequestSchema = v.object({
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  enabled: v.optional(v.boolean()),
})

export type DataplaneCreateRequestSchema = v.InferOutput<typeof DataplaneCreateRequestSchema>

export const DataplaneCreateResponseBodySchema = v.object({
  dataplaneId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  clientId: v.string(),
  clientSecret: v.string(),
})

export type DataplaneCreateResponseBodySchema = v.InferOutput<
  typeof DataplaneCreateResponseBodySchema
>

export const DataplanePatchRequestSchema = v.partial(
  v.object({ name: v.string(), enabled: v.boolean() }),
)

export type DataplanePatchRequestSchema = v.InferOutput<typeof DataplanePatchRequestSchema>

export const DataplaneResponseSchema = v.object({
  dataplaneId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  regionId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  enabled: v.boolean(),
  createdAt: v.string(),
  updatedAt: v.string(),
})

export type DataplaneResponseSchema = v.InferOutput<typeof DataplaneResponseSchema>

export const DataplanesResponseSchema = v.object({ data: v.array(DataplaneResponseSchema) })

export type DataplanesResponseSchema = v.InferOutput<typeof DataplanesResponseSchema>

export const EmbeddedWidgetRequestSchema = v.object({
  allowedOrigin: v.string(),
  externalUserId: v.string(),
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type EmbeddedWidgetRequestSchema = v.InferOutput<typeof EmbeddedWidgetRequestSchema>

export const EmbeddedWidgetResponseSchema = v.object({ token: v.string() })

export type EmbeddedWidgetResponseSchema = v.InferOutput<typeof EmbeddedWidgetResponseSchema>

export const EmbeddedScopedTokenRequestSchema = v.object({
  workspaceId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type EmbeddedScopedTokenRequestSchema = v.InferOutput<
  typeof EmbeddedScopedTokenRequestSchema
>

export const EmbeddedScopedTokenResponseSchema = v.object({ token: v.string() })

export type EmbeddedScopedTokenResponseSchema = v.InferOutput<
  typeof EmbeddedScopedTokenResponseSchema
>

export const ServiceAccountTokenRequestBodySchema = v.object({
  service_account_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  secret: v.string(),
})

export type ServiceAccountTokenRequestBodySchema = v.InferOutput<
  typeof ServiceAccountTokenRequestBodySchema
>

export const EmbeddedOrganizationListItemSchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  organizationName: v.string(),
  permission: PermissionTypeSchema,
})

export type EmbeddedOrganizationListItemSchema = v.InferOutput<
  typeof EmbeddedOrganizationListItemSchema
>

export const EmbeddedOrganizationsListSchema = v.object({
  organizations: v.array(EmbeddedOrganizationListItemSchema),
})

export type EmbeddedOrganizationsListSchema = v.InferOutput<typeof EmbeddedOrganizationsListSchema>

export const GetSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type GetSSOConfigRequestBodySchema = v.InferOutput<typeof GetSSOConfigRequestBodySchema>

export const SSOConfigStatusSchema = v.picklist(['draft', 'active'])

export type SSOConfigStatusSchema = v.InferOutput<typeof SSOConfigStatusSchema>

export const SSOConfigReadSchema = v.partial(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    companyIdentifier: v.string(),
    clientId: v.string(),
    clientSecret: v.string(),
    emailDomains: v.array(v.string()),
    status: SSOConfigStatusSchema,
    defaultRole: SSOConfigDefaultRoleSchema,
  }),
)

export type SSOConfigReadSchema = v.InferOutput<typeof SSOConfigReadSchema>

export const CreateSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  companyIdentifier: v.pipe(v.string(), v.description('Used to name the keycloak realm')),
  clientId: v.string(),
  clientSecret: v.string(),
  discoveryUrl: v.pipe(v.string(), v.url()),
  emailDomain: v.optional(v.string()),
  status: SSOConfigStatusSchema,
  defaultRole: v.optional(SSOConfigDefaultRoleSchema),
})

export type CreateSSOConfigRequestBodySchema = v.InferOutput<
  typeof CreateSSOConfigRequestBodySchema
>

export const DeleteSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  companyIdentifier: v.pipe(v.string(), v.description('Matches the keycloak realm to be removed')),
})

export type DeleteSSOConfigRequestBodySchema = v.InferOutput<
  typeof DeleteSSOConfigRequestBodySchema
>

export const UpdateSSOCredentialsRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  clientId: v.string(),
  clientSecret: v.string(),
})

export type UpdateSSOCredentialsRequestBodySchema = v.InferOutput<
  typeof UpdateSSOCredentialsRequestBodySchema
>

export const ValidateSSOTokenRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  accessToken: v.string(),
})

export type ValidateSSOTokenRequestBodySchema = v.InferOutput<
  typeof ValidateSSOTokenRequestBodySchema
>

export const ActivateSSOConfigRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  emailDomain: v.optional(v.string()),
})

export type ActivateSSOConfigRequestBodySchema = v.InferOutput<
  typeof ActivateSSOConfigRequestBodySchema
>

export const ScimIdpProviderSchema = v.picklist(['okta', 'microsoft_entra_id'])

export type ScimIdpProviderSchema = v.InferOutput<typeof ScimIdpProviderSchema>

export const ScimConfigStatusSchema = v.picklist(['not_configured', 'enabled', 'disabled'])

export type ScimConfigStatusSchema = v.InferOutput<typeof ScimConfigStatusSchema>

export const EnableScimRequestBodySchema = v.object({
  organizationId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  idpProvider: ScimIdpProviderSchema,
})

export type EnableScimRequestBodySchema = v.InferOutput<typeof EnableScimRequestBodySchema>

export const ScimConfigResponseSchema = v.object({
  status: ScimConfigStatusSchema,
  idpProvider: v.optional(ScimIdpProviderSchema),
  scimBaseUrl: v.pipe(
    v.string(),
    v.description('Absolute Airbyte SCIM endpoint configured in the identity provider.'),
  ),
  available: v.pipe(
    v.boolean(),
    v.description(
      'Whether SCIM is available to this organization (entitlements and rollout gating).',
    ),
  ),
  createdAt: v.optional(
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
  updatedAt: v.optional(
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
  token: v.optional(
    v.pipe(
      v.string(),
      v.description('One-time bearer token returned only after initial enable or rotation.'),
    ),
  ),
})

export type ScimConfigResponseSchema = v.InferOutput<typeof ScimConfigResponseSchema>

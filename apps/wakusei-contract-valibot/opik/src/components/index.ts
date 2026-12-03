import * as v from 'valibot'

export const ConsentResponseSchema = v.partial(v.object({ redirect_to: v.string() }))

export type ConsentResponseSchema = v.InferOutput<typeof ConsentResponseSchema>

export const ConsentRequestSchema = v.object({
  client_id: v.pipe(v.string(), v.minCodePoints(1)),
  redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
  code_challenge: v.pipe(v.string(), v.minCodePoints(1)),
  code_challenge_method: v.pipe(v.string(), v.regex(/S256/), v.minCodePoints(1)),
  resource: v.pipe(v.string(), v.minCodePoints(1)),
  state: v.optional(v.string()),
  workspace_id: v.optional(v.string()),
  workspace_name: v.optional(v.string()),
  csrf: v.optional(v.string()),
})

export type ConsentRequestSchema = v.InferOutput<typeof ConsentRequestSchema>

export const WorkspaceInfoSchema = v.partial(
  v.object({ id: v.string(), name: v.string(), is_default: v.boolean() }),
)

export type WorkspaceInfoSchema = v.InferOutput<typeof WorkspaceInfoSchema>

export const AuthorizeContextSchema = v.partial(
  v.object({
    client_name: v.string(),
    client_logo_uri: v.string(),
    workspaces: v.array(WorkspaceInfoSchema),
    csrf_token: v.string(),
  }),
)

export type AuthorizeContextSchema = v.InferOutput<typeof AuthorizeContextSchema>

export const AuthorizationServerMetadataSchema = v.partial(
  v.object({
    issuer: v.string(),
    authorization_endpoint: v.string(),
    token_endpoint: v.string(),
    revocation_endpoint: v.string(),
    registration_endpoint: v.string(),
    response_types_supported: v.array(v.string()),
    grant_types_supported: v.array(v.string()),
    code_challenge_methods_supported: v.array(v.string()),
    token_endpoint_auth_methods_supported: v.array(v.string()),
  }),
)

export type AuthorizationServerMetadataSchema = v.InferOutput<
  typeof AuthorizationServerMetadataSchema
>

export const ClientRegistrationResponseSchema = v.partial(
  v.object({
    client_id: v.string(),
    client_id_issued_at: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    client_name: v.string(),
    logo_uri: v.string(),
    software_id: v.string(),
    software_version: v.string(),
    client_uri: v.string(),
    redirect_uris: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    token_endpoint_auth_method: v.string(),
    grant_types: v.array(v.string()),
    response_types: v.array(v.string()),
  }),
)

export type ClientRegistrationResponseSchema = v.InferOutput<
  typeof ClientRegistrationResponseSchema
>

export const ClientRegistrationRequestSchema = v.object({
  client_name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  redirect_uris: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))),
    v.minLength(0),
    v.maxLength(10),
    v.check((input) => new Set(input).size === input.length),
  ),
  logo_uri: v.optional(v.string()),
  software_id: v.optional(v.string()),
  software_version: v.optional(v.string()),
  client_uri: v.optional(v.string()),
})

export type ClientRegistrationRequestSchema = v.InferOutput<typeof ClientRegistrationRequestSchema>

export const TokenResponseSchema = v.partial(
  v.object({
    access_token: v.string(),
    refresh_token: v.string(),
    token_type: v.string(),
    expires_in: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workspace_id: v.string(),
    workspace_name: v.string(),
  }),
)

export type TokenResponseSchema = v.InferOutput<typeof TokenResponseSchema>

export const OAuthErrorSchema = v.partial(
  v.object({ error: v.string(), error_description: v.string() }),
)

export type OAuthErrorSchema = v.InferOutput<typeof OAuthErrorSchema>

export const ValidatedTokenSchema = v.partial(
  v.object({
    user_name: v.string(),
    workspace_id: v.string(),
    workspace_name: v.string(),
    resource: v.string(),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ValidatedTokenSchema = v.InferOutput<typeof ValidatedTokenSchema>

export const ResponseSchema = v.partial(
  v.object({
    enrolled: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cleared: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    unknown_project_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Ids that match no project'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Ids that match no project'),
    ),
    already_run_project_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Ids whose automatic run already happened, so enrolling has no effect'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Ids whose automatic run already happened, so enrolling has no effect'),
    ),
    reset_project_ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
            ),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Ids whose automatic run never finished, so clearing forgot it and enrolling them again gives it one more free run',
      ),
    ),
  }),
)

export type ResponseSchema = v.InferOutput<typeof ResponseSchema>

export const RequestSchema = v.object({
  enrolled: v.pipe(
    v.boolean(),
    v.description('True enrols the given projects, false clears their enrolment'),
  ),
  project_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(0),
    v.maxLength(500),
  ),
})

export type RequestSchema = v.InferOutput<typeof RequestSchema>

export const JsonNodeSchema = v.object({})

export type JsonNodeSchema = v.InferOutput<typeof JsonNodeSchema>

export const AnalyticsQueryResponseSchema = v.partial(
  v.object({ results: v.array(JsonNodeSchema) }),
)

export type AnalyticsQueryResponseSchema = v.InferOutput<typeof AnalyticsQueryResponseSchema>

export const ErrorMessageSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
    details: v.string(),
  }),
)

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const AnalyticsQueryRequestSchema = v.object({
  query: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
    ),
  ),
})

export type AnalyticsQueryRequestSchema = v.InferOutput<typeof AnalyticsQueryRequestSchema>

export const ScopedAnalyticsQueryRequestSchema = v.object({
  query: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
    v.description(
      'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Restrict query to this project. Omit to query the whole workspace.'),
    ),
  ),
})

export type ScopedAnalyticsQueryRequestSchema = v.InferOutput<
  typeof ScopedAnalyticsQueryRequestSchema
>

export const DashboardSavedQuerySchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project the query is bounded to. Omit for every project in the workspace.'),
    ),
  ),
  sql: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type DashboardSavedQuerySchema = v.InferOutput<typeof DashboardSavedQuerySchema>

export const WorkspaceProjectNameSchema = v.partial(
  v.object({
    workspace_id: v.string(),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
  }),
)

export type WorkspaceProjectNameSchema = v.InferOutput<typeof WorkspaceProjectNameSchema>

export const UsageProjectsResponseSchema = v.partial(
  v.object({ projects: v.array(WorkspaceProjectNameSchema) }),
)

export type UsageProjectsResponseSchema = v.InferOutput<typeof UsageProjectsResponseSchema>

export const UsageProjectsRequestSchema = v.object({
  workspace_ids: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1))),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
  project_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.minLength(0),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
  limit: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
  ),
})

export type UsageProjectsRequestSchema = v.InferOutput<typeof UsageProjectsRequestSchema>

export const BiInformationSchema = v.partial(
  v.object({
    workspace_id: v.string(),
    user: v.string(),
    count: v.pipe(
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

export type BiInformationSchema = v.InferOutput<typeof BiInformationSchema>

export const BiInformationResponseSchema = v.partial(
  v.object({ bi_information: v.array(BiInformationSchema) }),
)

export type BiInformationResponseSchema = v.InferOutput<typeof BiInformationResponseSchema>

export const WorkspaceProjectUserCountSchema = v.partial(
  v.object({
    workspace_id: v.string(),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    project_name: v.string(),
    user: v.string(),
    count: v.pipe(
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

export type WorkspaceProjectUserCountSchema = v.InferOutput<typeof WorkspaceProjectUserCountSchema>

export const UsageByWorkspaceProjectUserResponseSchema = v.partial(
  v.object({ breakdown: v.array(WorkspaceProjectUserCountSchema) }),
)

export type UsageByWorkspaceProjectUserResponseSchema = v.InferOutput<
  typeof UsageByWorkspaceProjectUserResponseSchema
>

export const WorkspaceSpansCountSchema = v.partial(
  v.object({
    workspace: v.string(),
    span_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WorkspaceSpansCountSchema = v.InferOutput<typeof WorkspaceSpansCountSchema>

export const SpansCountResponseSchema = v.partial(
  v.object({ workspaces_spans_count: v.array(WorkspaceSpansCountSchema) }),
)

export type SpansCountResponseSchema = v.InferOutput<typeof SpansCountResponseSchema>

export const WorkspaceTraceCountSchema = v.partial(
  v.object({
    workspace: v.string(),
    trace_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WorkspaceTraceCountSchema = v.InferOutput<typeof WorkspaceTraceCountSchema>

export const TraceCountResponseSchema = v.partial(
  v.object({ workspaces_traces_count: v.array(WorkspaceTraceCountSchema) }),
)

export type TraceCountResponseSchema = v.InferOutput<typeof TraceCountResponseSchema>

export const ErrorMessageWriteSchema = v.partial(v.object({ errors: v.array(v.string()) }))

export type ErrorMessageWriteSchema = v.InferOutput<typeof ErrorMessageWriteSchema>

export const AgentConfigValueWriteSchema = v.object({
  key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  value: v.optional(v.string()),
  type: v.picklist(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
  description: v.optional(v.string()),
})

export type AgentConfigValueWriteSchema = v.InferOutput<typeof AgentConfigValueWriteSchema>

export const AgentBlueprintWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  type: v.picklist(['blueprint', 'mask']),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  values: v.pipe(v.array(AgentConfigValueWriteSchema), v.minLength(1), v.maxLength(250)),
})

export type AgentBlueprintWriteSchema = v.InferOutput<typeof AgentBlueprintWriteSchema>

export const AgentConfigCreateWriteSchema = v.object({
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Either project_id or project_name must be provided'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('Project name. Either project_id or project_name must be provided'),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Agent config ID. Generated automatically if not provided'),
    ),
  ),
  blueprint: AgentBlueprintWriteSchema,
})

export type AgentConfigCreateWriteSchema = v.InferOutput<typeof AgentConfigCreateWriteSchema>

export const AgentConfigEnvSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  env_name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
  blueprint_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ended_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type AgentConfigEnvSchema = v.InferOutput<typeof AgentConfigEnvSchema>

export const AgentConfigEnvUpdateSchema = v.object({
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  envs: v.pipe(v.array(AgentConfigEnvSchema), v.minLength(1), v.maxLength(100)),
})

export type AgentConfigEnvUpdateSchema = v.InferOutput<typeof AgentConfigEnvUpdateSchema>

export const AgentConfigValuePublicSchema = v.object({
  key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  value: v.optional(v.string()),
  type: v.picklist(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
  description: v.optional(v.string()),
})

export type AgentConfigValuePublicSchema = v.InferOutput<typeof AgentConfigValuePublicSchema>

export const AgentBlueprintPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist(['blueprint', 'mask']),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  envs: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  values: v.pipe(v.array(AgentConfigValuePublicSchema), v.minLength(1), v.maxLength(250)),
})

export type AgentBlueprintPublicSchema = v.InferOutput<typeof AgentBlueprintPublicSchema>

export const ErrorMessagePublicSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
    details: v.string(),
  }),
)

export type ErrorMessagePublicSchema = v.InferOutput<typeof ErrorMessagePublicSchema>

export const AgentConfigValueHistorySchema = v.object({
  key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  value: v.optional(v.string()),
  type: v.picklist(['string', 'integer', 'float', 'boolean', 'prompt', 'prompt_commit']),
  description: v.optional(v.string()),
})

export type AgentConfigValueHistorySchema = v.InferOutput<typeof AgentConfigValueHistorySchema>

export const AgentBlueprintHistorySchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist(['blueprint', 'mask']),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  envs: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  values: v.pipe(v.array(AgentConfigValueHistorySchema), v.minLength(1), v.maxLength(250)),
})

export type AgentBlueprintHistorySchema = v.InferOutput<typeof AgentBlueprintHistorySchema>

export const BlueprintPageHistorySchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(AgentBlueprintHistorySchema),
  }),
)

export type BlueprintPageHistorySchema = v.InferOutput<typeof BlueprintPageHistorySchema>

export const ErrorMessageHistorySchema = v.partial(v.object({ errors: v.array(v.string()) }))

export type ErrorMessageHistorySchema = v.InferOutput<typeof ErrorMessageHistorySchema>

export const AgentConfigRemoveValuesSchema = v.object({
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Either project_id or project_name must be provided'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('Project name. Either project_id or project_name must be provided'),
    ),
  ),
  keys: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1))),
    v.minLength(0),
    v.maxLength(250),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type AgentConfigRemoveValuesSchema = v.InferOutput<typeof AgentConfigRemoveValuesSchema>

export const AgentConfigEnvSetByNameSchema = v.object({ blueprint_name: v.string() })

export type AgentConfigEnvSetByNameSchema = v.InferOutput<typeof AgentConfigEnvSetByNameSchema>

export const AgentInsightsJobSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  status: v.optional(v.pipe(v.picklist(['enabled', 'disabled']), v.metadata({ readOnly: true }))),
  auto_first_run_enrolled: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  auto_first_run_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_scan_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_failure_reason: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_failure_detail: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_failed_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  guidance: v.optional(
    v.pipe(
      v.string(),
      v.description('Project guidance sent to every run; null when none'),
      v.metadata({ readOnly: true }),
    ),
  ),
  guidance_updated_by: v.optional(
    v.pipe(
      v.string(),
      v.description('Who last saved the guidance'),
      v.metadata({ readOnly: true }),
    ),
  ),
  guidance_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the guidance was last saved'),
      v.metadata({ readOnly: true }),
    ),
  ),
  guidance_version: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Bumped each time the guidance text changes; 0 = never saved'),
      v.metadata({ readOnly: true }),
    ),
  ),
  results_guidance_version: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Guidance version the current results were produced with; null = no run since guidance existed',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type AgentInsightsJobSchema = v.InferOutput<typeof AgentInsightsJobSchema>

export const AgentInsightsJobUpdateSchema = v.object({
  status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('New status for the job')),
})

export type AgentInsightsJobUpdateSchema = v.InferOutput<typeof AgentInsightsJobUpdateSchema>

export const AgentInsightsGuidanceUpdateSchema = v.object({
  guidance: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(5000)),
    v.description('Project guidance for Agent Insights runs. Empty or whitespace-only clears it'),
  ),
})

export type AgentInsightsGuidanceUpdateSchema = v.InferOutput<
  typeof AgentInsightsGuidanceUpdateSchema
>

export const AgentInsightsIssueSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    description: v.string(),
    cause: v.string(),
    suggested_fix: v.string(),
    status: v.picklist(['open', 'resolved', 'closed']),
    severity: v.picklist(['critical', 'high', 'medium', 'low']),
    traces_query: v.string(),
    total_occurrences: v.pipe(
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
      v.description('SUM(count) over the requested window'),
    ),
    latest_count: v.pipe(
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
        "Occurrences on the latest report day in the window only. The issue's description/cause narrate that most recent run, so this is the count consistent with them; totalOccurrences instead sums every day in the window.",
      ),
    ),
    total: v.pipe(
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
      v.description('SUM(total_count) over the requested window'),
    ),
    users_impacted: v.pipe(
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
      v.description('SUM(users_impacted) over the requested window'),
    ),
    total_users: v.pipe(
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
      v.description('SUM(total_users) over the requested window'),
    ),
    first_seen: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('MIN(report_day) in the requested window'),
    ),
    last_seen: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('MAX(report_day) in the requested window'),
    ),
    days_reported: v.pipe(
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
      v.description('COUNT(DISTINCT report_day) in the requested window'),
    ),
    close_note: v.pipe(
      v.string(),
      v.description(
        "The team's reason for closing the issue as not useful; set only while status is closed",
      ),
    ),
    status_changed_by: v.pipe(v.string(), v.description('Who last changed the status')),
    status_changed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the status was last changed'),
    ),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_updated_by: v.string(),
    last_updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AgentInsightsIssueSchema = v.InferOutput<typeof AgentInsightsIssueSchema>

export const AgentInsightsIssuePageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(AgentInsightsIssueSchema),
  }),
)

export type AgentInsightsIssuePageSchema = v.InferOutput<typeof AgentInsightsIssuePageSchema>

export const AgentInsightsIssueDetailSchema = v.pipe(
  v.partial(
    v.object({
      report_day: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      users_impacted: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      total_users: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      metadata: JsonNodeSchema,
    }),
  ),
  v.description('Per-day breakdown within the requested window, ordered by report_day ascending'),
)

export type AgentInsightsIssueDetailSchema = v.InferOutput<typeof AgentInsightsIssueDetailSchema>

export const AgentInsightsIssueWithDetailsSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    description: v.string(),
    cause: v.string(),
    suggested_fix: v.string(),
    status: v.picklist(['open', 'resolved', 'closed']),
    severity: v.picklist(['critical', 'high', 'medium', 'low']),
    traces_query: v.string(),
    close_note: v.pipe(
      v.string(),
      v.description(
        "The team's reason for closing the issue as not useful; set only while status is closed",
      ),
    ),
    status_changed_by: v.pipe(v.string(), v.description('Who last changed the status')),
    status_changed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the status was last changed'),
    ),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_updated_by: v.string(),
    last_updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    details: v.pipe(
      v.array(AgentInsightsIssueDetailSchema),
      v.description(
        'Per-day breakdown within the requested window, ordered by report_day ascending',
      ),
    ),
  }),
)

export type AgentInsightsIssueWithDetailsSchema = v.InferOutput<
  typeof AgentInsightsIssueWithDetailsSchema
>

export const ReportedIssueSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  description: v.optional(v.string()),
  cause: v.optional(v.string()),
  suggested_fix: v.optional(v.string()),
  traces_query: v.optional(v.string()),
  severity: v.picklist(['critical', 'high', 'medium', 'low']),
  count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  total_count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  users_impacted: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  total_users: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  metadata: v.optional(JsonNodeSchema),
})

export type ReportedIssueSchema = v.InferOutput<typeof ReportedIssueSchema>

export const AgentInsightsReportSchema = v.object({
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  report_day: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  issues: v.array(ReportedIssueSchema),
})

export type AgentInsightsReportSchema = v.InferOutput<typeof AgentInsightsReportSchema>

export const AgentInsightsIssueUpdateSchema = v.object({
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  status: v.picklist(['open', 'resolved', 'closed']),
  close_note: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
      v.description(
        'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
      ),
    ),
  ),
})

export type AgentInsightsIssueUpdateSchema = v.InferOutput<typeof AgentInsightsIssueUpdateSchema>

export const WebhookSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  url: v.pipe(v.string(), v.minCodePoints(1)),
  secret_token: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  headers: v.optional(v.record(v.string(), v.string())),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const AlertTriggerConfigSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  alert_trigger_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.picklist([
    'scope:project',
    'threshold:feedback_score',
    'threshold:cost',
    'threshold:latency',
    'threshold:errors',
    'filter:guardrail_type',
  ]),
  config_value: v.optional(v.record(v.string(), v.string())),
  group_index: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type AlertTriggerConfigSchema = v.InferOutput<typeof AlertTriggerConfigSchema>

export const AlertTriggerSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  alert_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  event_type: v.picklist([
    'trace:errors',
    'trace:feedback_score',
    'trace_thread:feedback_score',
    'prompt:created',
    'prompt:committed',
    'trace:guardrails_triggered',
    'prompt:deleted',
    'experiment:finished',
    'trace:cost',
    'trace:latency',
  ]),
  trigger_configs: v.optional(v.array(AlertTriggerConfigSchema)),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type AlertTriggerSchema = v.InferOutput<typeof AlertTriggerSchema>

export const AlertSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  enabled: v.optional(v.boolean()),
  alert_type: v.optional(v.picklist(['general', 'slack', 'pagerduty'])),
  metadata: v.optional(v.record(v.string(), v.string())),
  custom_fields: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          ),
        ),
      ),
      v.description(
        "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      ),
    ),
  ),
  webhook: WebhookSchema,
  triggers: v.optional(v.array(AlertTriggerSchema)),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      ),
    ),
  ),
})

export type AlertSchema = v.InferOutput<typeof AlertSchema>

export const AlertTriggerConfigWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  type: v.picklist([
    'scope:project',
    'threshold:feedback_score',
    'threshold:cost',
    'threshold:latency',
    'threshold:errors',
    'filter:guardrail_type',
  ]),
  config_value: v.optional(v.record(v.string(), v.string())),
  group_index: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      ),
    ),
  ),
})

export type AlertTriggerConfigWriteSchema = v.InferOutput<typeof AlertTriggerConfigWriteSchema>

export const AlertTriggerWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  event_type: v.picklist([
    'trace:errors',
    'trace:feedback_score',
    'trace_thread:feedback_score',
    'prompt:created',
    'prompt:committed',
    'trace:guardrails_triggered',
    'prompt:deleted',
    'experiment:finished',
    'trace:cost',
    'trace:latency',
  ]),
  trigger_configs: v.optional(v.array(AlertTriggerConfigWriteSchema)),
})

export type AlertTriggerWriteSchema = v.InferOutput<typeof AlertTriggerWriteSchema>

export const WebhookWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  url: v.pipe(v.string(), v.minCodePoints(1)),
  secret_token: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  headers: v.optional(v.record(v.string(), v.string())),
})

export type WebhookWriteSchema = v.InferOutput<typeof WebhookWriteSchema>

export const AlertWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  enabled: v.optional(v.boolean()),
  alert_type: v.optional(v.picklist(['general', 'slack', 'pagerduty'])),
  metadata: v.optional(v.record(v.string(), v.string())),
  custom_fields: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          ),
        ),
      ),
      v.description(
        "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      ),
    ),
  ),
  webhook: WebhookWriteSchema,
  triggers: v.optional(v.array(AlertTriggerWriteSchema)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      ),
    ),
  ),
})

export type AlertWriteSchema = v.InferOutput<typeof AlertWriteSchema>

export const BatchDeleteSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type BatchDeleteSchema = v.InferOutput<typeof BatchDeleteSchema>

export const WebhookPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  url: v.pipe(v.string(), v.minCodePoints(1)),
  secret_token: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
  headers: v.optional(v.record(v.string(), v.string())),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type WebhookPublicSchema = v.InferOutput<typeof WebhookPublicSchema>

export const AlertTriggerConfigPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  alert_trigger_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.picklist([
    'scope:project',
    'threshold:feedback_score',
    'threshold:cost',
    'threshold:latency',
    'threshold:errors',
    'filter:guardrail_type',
  ]),
  config_value: v.optional(v.record(v.string(), v.string())),
  group_index: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Groups configs within a trigger: same group_index means AND between configs, different group_index means OR between groups. Null means a legacy/singleton group of one config. Always null for scope:project configs.',
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type AlertTriggerConfigPublicSchema = v.InferOutput<typeof AlertTriggerConfigPublicSchema>

export const AlertTriggerPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  alert_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  event_type: v.picklist([
    'trace:errors',
    'trace:feedback_score',
    'trace_thread:feedback_score',
    'prompt:created',
    'prompt:committed',
    'trace:guardrails_triggered',
    'prompt:deleted',
    'experiment:finished',
    'trace:cost',
    'trace:latency',
  ]),
  trigger_configs: v.optional(v.array(AlertTriggerConfigPublicSchema)),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type AlertTriggerPublicSchema = v.InferOutput<typeof AlertTriggerPublicSchema>

export const AlertPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  enabled: v.optional(v.boolean()),
  alert_type: v.optional(v.picklist(['general', 'slack', 'pagerduty'])),
  metadata: v.optional(v.record(v.string(), v.string())),
  custom_fields: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          ),
        ),
      ),
      v.description(
        "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
      ),
    ),
  ),
  webhook: WebhookPublicSchema,
  triggers: v.optional(v.array(AlertTriggerPublicSchema)),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
      ),
    ),
  ),
})

export type AlertPublicSchema = v.InferOutput<typeof AlertPublicSchema>

export const AlertPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(AlertPublicSchema),
    sortable_by: v.array(v.string()),
  }),
)

export type AlertPagePublicSchema = v.InferOutput<typeof AlertPagePublicSchema>

export const WebhookExamplesSchema = v.partial(
  v.object({ response_examples: v.record(v.string(), v.object({})) }),
)

export type WebhookExamplesSchema = v.InferOutput<typeof WebhookExamplesSchema>

export const WebhookTestResultSchema = v.partial(
  v.object({
    status: v.picklist(['success', 'failure']),
    status_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    request_body: v.string(),
    error_message: v.string(),
  }),
)

export type WebhookTestResultSchema = v.InferOutput<typeof WebhookTestResultSchema>

export const AnnotationQueueItemIdsSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type AnnotationQueueItemIdsSchema = v.InferOutput<typeof AnnotationQueueItemIdsSchema>

export const AutomationFilterSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
      ),
    ),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.optional(v.string()),
    value: v.optional(v.string()),
  }),
  v.description(
    'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  ),
)

export type AutomationFilterSchema = v.InferOutput<typeof AutomationFilterSchema>

export const AnnotationQueueAutomationSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    filter_groups: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.array(AutomationFilterSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
            ),
          ),
        ),
        v.minLength(0),
        v.maxLength(5),
      ),
      v.description(
        'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      ),
    ),
    max_items_in_queue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clear_max_items_in_queue: v.pipe(
      v.boolean(),
      v.description('When true, removes the item ceiling so automation adds without bound'),
    ),
  }),
)

export type AnnotationQueueAutomationSchema = v.InferOutput<typeof AnnotationQueueAutomationSchema>

export const AnnotationQueueAnnotatorViewSchema = v.partial(
  v.object({
    html: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200000)),
      v.description(
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      ),
    ),
    kit_version: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1),
      ),
      v.description('Version of the view kit the html was written for'),
    ),
    summary: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      v.description('What annotators see in the view, in one or two sentences'),
    ),
  }),
)

export type AnnotationQueueAnnotatorViewSchema = v.InferOutput<
  typeof AnnotationQueueAnnotatorViewSchema
>

export const AnnotationQueueReviewerSchema = v.pipe(
  v.partial(
    v.object({
      username: v.string(),
      status: v.pipe(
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
  ),
  v.metadata({ readOnly: true }),
)

export type AnnotationQueueReviewerSchema = v.InferOutput<typeof AnnotationQueueReviewerSchema>

export const FeedbackScoreAverageSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.number(),
})

export type FeedbackScoreAverageSchema = v.InferOutput<typeof FeedbackScoreAverageSchema>

export const AnnotationQueueSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    project_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    description: v.optional(v.string()),
    instructions: v.optional(v.string()),
    scope: v.picklist(['trace', 'thread']),
    comments_enabled: v.optional(v.boolean()),
    feedback_definition_names: v.optional(v.array(v.string())),
    annotators_per_item: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    lock_timeout_seconds: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(3600),
      ),
    ),
    automation: v.optional(AnnotationQueueAutomationSchema),
    annotator_view: v.optional(AnnotationQueueAnnotatorViewSchema),
    reviewers: v.optional(
      v.pipe(v.array(AnnotationQueueReviewerSchema), v.metadata({ readOnly: true })),
    ),
    feedback_scores: v.optional(
      v.pipe(v.array(FeedbackScoreAverageSchema), v.metadata({ readOnly: true })),
    ),
    items_count: v.optional(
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
        v.metadata({ readOnly: true }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    last_updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.description('List of annotation queues to create'),
)

export type AnnotationQueueSchema = v.InferOutput<typeof AnnotationQueueSchema>

export const AnnotationQueueAnnotatorViewWriteSchema = v.partial(
  v.object({
    html: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200000)),
      v.description(
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      ),
    ),
    kit_version: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1),
      ),
      v.description('Version of the view kit the html was written for'),
    ),
    summary: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      v.description('What annotators see in the view, in one or two sentences'),
    ),
  }),
)

export type AnnotationQueueAnnotatorViewWriteSchema = v.InferOutput<
  typeof AnnotationQueueAnnotatorViewWriteSchema
>

export const AutomationFilterWriteSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
      ),
    ),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.optional(v.string()),
    value: v.optional(v.string()),
  }),
  v.description(
    'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  ),
)

export type AutomationFilterWriteSchema = v.InferOutput<typeof AutomationFilterWriteSchema>

export const AnnotationQueueAutomationWriteSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    filter_groups: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.array(AutomationFilterWriteSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
            ),
          ),
        ),
        v.minLength(0),
        v.maxLength(5),
      ),
      v.description(
        'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      ),
    ),
    max_items_in_queue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clear_max_items_in_queue: v.pipe(
      v.boolean(),
      v.description('When true, removes the item ceiling so automation adds without bound'),
    ),
  }),
)

export type AnnotationQueueAutomationWriteSchema = v.InferOutput<
  typeof AnnotationQueueAutomationWriteSchema
>

export const AnnotationQueueWriteSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    description: v.optional(v.string()),
    instructions: v.optional(v.string()),
    scope: v.picklist(['trace', 'thread']),
    comments_enabled: v.optional(v.boolean()),
    feedback_definition_names: v.optional(v.array(v.string())),
    annotators_per_item: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    lock_timeout_seconds: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(3600),
      ),
    ),
    automation: v.optional(AnnotationQueueAutomationWriteSchema),
    annotator_view: v.optional(AnnotationQueueAnnotatorViewWriteSchema),
  }),
  v.description('List of annotation queues to create'),
)

export type AnnotationQueueWriteSchema = v.InferOutput<typeof AnnotationQueueWriteSchema>

export const AnnotationQueueBatchSchema = v.pipe(
  v.object({
    annotation_queues: v.pipe(
      v.pipe(
        v.array(AnnotationQueueSchema),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of annotation queues to create'),
    ),
  }),
  v.description('Batch of annotation queues to create'),
)

export type AnnotationQueueBatchSchema = v.InferOutput<typeof AnnotationQueueBatchSchema>

export const AnnotationQueueBatchWriteSchema = v.pipe(
  v.object({
    annotation_queues: v.pipe(
      v.pipe(
        v.array(AnnotationQueueWriteSchema),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of annotation queues to create'),
    ),
  }),
  v.description('Batch of annotation queues to create'),
)

export type AnnotationQueueBatchWriteSchema = v.InferOutput<typeof AnnotationQueueBatchWriteSchema>

export const AnnotationQueueAnnotatorViewPublicSchema = v.partial(
  v.object({
    html: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200000)),
      v.description(
        'A custom HTML view rendered in a sandboxed iframe instead of the default trace blocks or conversation',
      ),
    ),
    kit_version: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1),
      ),
      v.description('Version of the view kit the html was written for'),
    ),
    summary: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      v.description('What annotators see in the view, in one or two sentences'),
    ),
  }),
)

export type AnnotationQueueAnnotatorViewPublicSchema = v.InferOutput<
  typeof AnnotationQueueAnnotatorViewPublicSchema
>

export const AutomationFilterPublicSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'A trace field for trace queues, a thread field for thread queues, as accepted by the traces and threads filters',
      ),
    ),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.optional(v.string()),
    value: v.optional(v.string()),
  }),
  v.description(
    'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
  ),
)

export type AutomationFilterPublicSchema = v.InferOutput<typeof AutomationFilterPublicSchema>

export const AnnotationQueueAutomationPublicSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    filter_groups: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.array(AutomationFilterPublicSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
            ),
          ),
        ),
        v.minLength(0),
        v.maxLength(5),
      ),
      v.description(
        'Items matching every filter of any one group are added. Filters are those of the traces and threads endpoints',
      ),
    ),
    max_items_in_queue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type AnnotationQueueAutomationPublicSchema = v.InferOutput<
  typeof AnnotationQueueAutomationPublicSchema
>

export const AnnotationQueueReviewerPublicSchema = v.pipe(
  v.partial(
    v.object({
      username: v.string(),
      status: v.pipe(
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
  ),
  v.metadata({ readOnly: true }),
)

export type AnnotationQueueReviewerPublicSchema = v.InferOutput<
  typeof AnnotationQueueReviewerPublicSchema
>

export const FeedbackScoreAveragePublicSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.minCodePoints(1)), value: v.number() }),
  v.metadata({ readOnly: true }),
)

export type FeedbackScoreAveragePublicSchema = v.InferOutput<
  typeof FeedbackScoreAveragePublicSchema
>

export const AnnotationQueuePublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(v.string()),
  instructions: v.optional(v.string()),
  scope: v.picklist(['trace', 'thread']),
  comments_enabled: v.optional(v.boolean()),
  feedback_definition_names: v.optional(v.array(v.string())),
  annotators_per_item: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
  ),
  lock_timeout_seconds: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(3600),
    ),
  ),
  automation: v.optional(AnnotationQueueAutomationPublicSchema),
  annotator_view: v.optional(AnnotationQueueAnnotatorViewPublicSchema),
  reviewers: v.optional(
    v.pipe(v.array(AnnotationQueueReviewerPublicSchema), v.metadata({ readOnly: true })),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAveragePublicSchema), v.metadata({ readOnly: true })),
  ),
  items_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type AnnotationQueuePublicSchema = v.InferOutput<typeof AnnotationQueuePublicSchema>

export const AnnotationQueuePagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(AnnotationQueuePublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type AnnotationQueuePagePublicSchema = v.InferOutput<typeof AnnotationQueuePagePublicSchema>

export const ItemLockInfoSchema = v.partial(
  v.object({
    active_locks: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    locked_by: v.array(v.string()),
  }),
)

export type ItemLockInfoSchema = v.InferOutput<typeof ItemLockInfoSchema>

export const LocksResponseSchema = v.partial(
  v.object({ locks: v.record(v.string(), ItemLockInfoSchema) }),
)

export type LocksResponseSchema = v.InferOutput<typeof LocksResponseSchema>

export const LockResponseSchema = v.partial(
  v.object({
    acquired: v.boolean(),
    item_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    locked_by: v.string(),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type LockResponseSchema = v.InferOutput<typeof LockResponseSchema>

export const AnnotationQueueItemPublicSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    source: v.picklist(['manual', 'automated']),
  }),
)

export type AnnotationQueueItemPublicSchema = v.InferOutput<typeof AnnotationQueueItemPublicSchema>

export const AnnotationQueueItemsPublicSchema = v.partial(
  v.object({ content: v.array(AnnotationQueueItemPublicSchema) }),
)

export type AnnotationQueueItemsPublicSchema = v.InferOutput<
  typeof AnnotationQueueItemsPublicSchema
>

export const AnnotationQueueItemIdsPublicSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type AnnotationQueueItemIdsPublicSchema = v.InferOutput<
  typeof AnnotationQueueItemIdsPublicSchema
>

export const AnnotationQueueUpdateSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
    description: v.string(),
    instructions: v.string(),
    comments_enabled: v.boolean(),
    feedback_definition_names: v.array(v.pipe(v.string(), v.minCodePoints(1))),
    annotators_per_item: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(1000),
    ),
    lock_timeout_seconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(3600),
    ),
    automation: AnnotationQueueAutomationSchema,
    annotator_view: AnnotationQueueAnnotatorViewSchema,
  }),
)

export type AnnotationQueueUpdateSchema = v.InferOutput<typeof AnnotationQueueUpdateSchema>

export const AssertionResultBatchItemSchema = v.object({
  entity_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  status: v.picklist(['passed', 'failed']),
  reason: v.optional(v.string()),
  source: v.picklist(['ui', 'sdk', 'online_scoring']),
})

export type AssertionResultBatchItemSchema = v.InferOutput<typeof AssertionResultBatchItemSchema>

export const AssertionResultBatchSchema = v.object({
  entity_type: v.picklist(['TRACE', 'SPAN', 'THREAD']),
  assertion_results: v.pipe(
    v.array(AssertionResultBatchItemSchema),
    v.minLength(1),
    v.maxLength(1000),
  ),
})

export type AssertionResultBatchSchema = v.InferOutput<typeof AssertionResultBatchSchema>

export const AttachmentSchema = v.object({
  link: v.optional(v.string()),
  file_name: v.string(),
  file_size: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  mime_type: v.string(),
})

export type AttachmentSchema = v.InferOutput<typeof AttachmentSchema>

export const AttachmentPageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(AttachmentSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type AttachmentPageSchema = v.InferOutput<typeof AttachmentPageSchema>

export const MultipartUploadPartSchema = v.object({
  e_tag: v.pipe(v.string(), v.minCodePoints(1)),
  part_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type MultipartUploadPartSchema = v.InferOutput<typeof MultipartUploadPartSchema>

export const CompleteMultipartUploadRequestSchema = v.object({
  file_name: v.pipe(v.string(), v.minCodePoints(1)),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  entity_type: v.picklist(['trace', 'span']),
  entity_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  container_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  file_size: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  mime_type: v.optional(v.string()),
  upload_id: v.pipe(v.string(), v.minCodePoints(1)),
  uploaded_file_parts: v.pipe(v.array(MultipartUploadPartSchema), v.minLength(1)),
})

export type CompleteMultipartUploadRequestSchema = v.InferOutput<
  typeof CompleteMultipartUploadRequestSchema
>

export const DeleteAttachmentsRequestSchema = v.object({
  file_names: v.pipe(
    v.array(v.string()),
    v.check((input) => new Set(input).size === input.length),
  ),
  entity_type: v.picklist(['trace', 'span']),
  entity_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  container_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type DeleteAttachmentsRequestSchema = v.InferOutput<typeof DeleteAttachmentsRequestSchema>

export const StartMultipartUploadResponseSchema = v.object({
  upload_id: v.pipe(v.string(), v.minCodePoints(1)),
  pre_sign_urls: v.array(v.string()),
})

export type StartMultipartUploadResponseSchema = v.InferOutput<
  typeof StartMultipartUploadResponseSchema
>

export const StartMultipartUploadRequestSchema = v.object({
  file_name: v.pipe(v.string(), v.minCodePoints(1)),
  num_of_file_parts: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  mime_type: v.optional(v.string()),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  entity_type: v.picklist(['trace', 'span']),
  entity_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  container_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  path: v.pipe(v.string(), v.minCodePoints(1)),
})

export type StartMultipartUploadRequestSchema = v.InferOutput<
  typeof StartMultipartUploadRequestSchema
>

export const AuthDetailsHolderSchema = v.object({})

export type AuthDetailsHolderSchema = v.InferOutput<typeof AuthDetailsHolderSchema>

export const WorkspaceNameHolderSchema = v.partial(v.object({ workspace_name: v.string() }))

export type WorkspaceNameHolderSchema = v.InferOutput<typeof WorkspaceNameHolderSchema>

export const AudioUrlSchema = v.object({ url: v.string() })

export type AudioUrlSchema = v.InferOutput<typeof AudioUrlSchema>

export const ProjectReferenceSchema = v.pipe(
  v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID'),
    ),
    project_name: v.pipe(v.string(), v.description('Project name')),
  }),
  v.description('Project reference with ID and name'),
  v.metadata({ readOnly: true }),
)

export type ProjectReferenceSchema = v.InferOutput<typeof ProjectReferenceSchema>

export const AutomationRuleEvaluatorSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Primary project ID (legacy field for backwards compatibility)'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Primary project name (legacy field for backwards compatibility)'),
      v.metadata({ readOnly: true }),
    ),
  ),
  projects: v.optional(
    v.pipe(
      v.pipe(
        v.array(ProjectReferenceSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Projects assigned to this rule (unique, sorted alphabetically by name)'),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_ids: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Project IDs for write operations (used when creating/updating rules)'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Project IDs for write operations (used when creating/updating rules)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  sampling_rate: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description(
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      ),
    ),
  ),
  enabled: v.optional(v.boolean()),
  trigger_scope: v.optional(
    v.pipe(
      v.picklist(['production', 'experiment', 'both']),
      v.description(
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: v.picklist(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorSchema = v.InferOutput<typeof AutomationRuleEvaluatorSchema>

export const TraceFilterSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type TraceFilterSchema = v.InferOutput<typeof TraceFilterSchema>

export const LlmAsJudgeModelParametersSchema = v.object({
  name: v.string(),
  temperature: v.optional(v.number()),
  seed: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  custom_parameters: v.optional(JsonNodeSchema),
  api: v.optional(v.literal('decisions')),
})

export type LlmAsJudgeModelParametersSchema = v.InferOutput<typeof LlmAsJudgeModelParametersSchema>

export const ImageUrlSchema = v.object({ url: v.string(), detail: v.optional(v.string()) })

export type ImageUrlSchema = v.InferOutput<typeof ImageUrlSchema>

export const VideoUrlSchema = v.object({ url: v.string() })

export type VideoUrlSchema = v.InferOutput<typeof VideoUrlSchema>

export const LlmAsJudgeMessageContentSchema = v.object({
  type: v.string(),
  text: v.optional(v.string()),
  image_url: v.optional(ImageUrlSchema),
  video_url: v.optional(VideoUrlSchema),
  audio_url: v.optional(AudioUrlSchema),
})

export type LlmAsJudgeMessageContentSchema = v.InferOutput<typeof LlmAsJudgeMessageContentSchema>

export const LlmAsJudgeMessageSchema = v.object({
  role: v.picklist(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
  content: v.optional(v.string()),
  content_array: v.optional(v.array(LlmAsJudgeMessageContentSchema)),
  string_content: v.optional(v.boolean()),
  structured_content: v.optional(v.boolean()),
})

export type LlmAsJudgeMessageSchema = v.InferOutput<typeof LlmAsJudgeMessageSchema>

export const LlmAsJudgeOutputSchemaSchema = v.object({
  name: v.string(),
  type: v.picklist(['BOOLEAN', 'INTEGER', 'DOUBLE']),
  description: v.string(),
})

export type LlmAsJudgeOutputSchemaSchema = v.InferOutput<typeof LlmAsJudgeOutputSchemaSchema>

export const LlmAsJudgeCodeSchema = v.object({
  model: LlmAsJudgeModelParametersSchema,
  messages: v.array(LlmAsJudgeMessageSchema),
  variables: v.record(v.string(), v.string()),
  schema: v.array(LlmAsJudgeOutputSchemaSchema),
  max_cost_usd: v.optional(v.number()),
})

export type LlmAsJudgeCodeSchema = v.InferOutput<typeof LlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorLlmAsJudgeSchema = v.intersect([
  AutomationRuleEvaluatorSchema,
  v.partial(v.object({ filters: v.array(TraceFilterSchema), code: LlmAsJudgeCodeSchema })),
])

export type AutomationRuleEvaluatorLlmAsJudgeSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorLlmAsJudgeSchema
>

export const SpanFilterSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type SpanFilterSchema = v.InferOutput<typeof SpanFilterSchema>

export const SpanLlmAsJudgeCodeSchema = v.object({
  model: LlmAsJudgeModelParametersSchema,
  messages: v.array(LlmAsJudgeMessageSchema),
  variables: v.record(v.string(), v.string()),
  schema: v.array(LlmAsJudgeOutputSchemaSchema),
})

export type SpanLlmAsJudgeCodeSchema = v.InferOutput<typeof SpanLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeSchema = v.intersect([
  AutomationRuleEvaluatorSchema,
  v.partial(v.object({ filters: v.array(SpanFilterSchema), code: SpanLlmAsJudgeCodeSchema })),
])

export type AutomationRuleEvaluatorSpanLlmAsJudgeSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeSchema
>

export const SpanUserDefinedMetricPythonCodeSchema = v.object({
  metric: v.string(),
  arguments: v.record(v.string(), v.string()),
})

export type SpanUserDefinedMetricPythonCodeSchema = v.InferOutput<
  typeof SpanUserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = v.intersect([
  AutomationRuleEvaluatorSchema,
  v.partial(
    v.object({ filters: v.array(SpanFilterSchema), code: SpanUserDefinedMetricPythonCodeSchema }),
  ),
])

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonSchema
>

export const TraceThreadFilterSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type TraceThreadFilterSchema = v.InferOutput<typeof TraceThreadFilterSchema>

export const TraceThreadLlmAsJudgeCodeSchema = v.object({
  model: LlmAsJudgeModelParametersSchema,
  messages: v.array(LlmAsJudgeMessageSchema),
  schema: v.array(LlmAsJudgeOutputSchemaSchema),
  max_cost_usd: v.optional(v.number()),
})

export type TraceThreadLlmAsJudgeCodeSchema = v.InferOutput<typeof TraceThreadLlmAsJudgeCodeSchema>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = v.intersect([
  AutomationRuleEvaluatorSchema,
  v.partial(
    v.object({ filters: v.array(TraceThreadFilterSchema), code: TraceThreadLlmAsJudgeCodeSchema }),
  ),
])

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeSchema
>

export const TraceThreadUserDefinedMetricPythonCodeSchema = v.object({ metric: v.string() })

export type TraceThreadUserDefinedMetricPythonCodeSchema = v.InferOutput<
  typeof TraceThreadUserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = v.intersect([
  AutomationRuleEvaluatorSchema,
  v.partial(
    v.object({
      filters: v.array(TraceThreadFilterSchema),
      code: TraceThreadUserDefinedMetricPythonCodeSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonSchema
>

export const UserDefinedMetricPythonCodeSchema = v.object({
  metric: v.string(),
  arguments: v.record(v.string(), v.string()),
})

export type UserDefinedMetricPythonCodeSchema = v.InferOutput<
  typeof UserDefinedMetricPythonCodeSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonSchema = v.intersect([
  AutomationRuleEvaluatorSchema,
  v.partial(
    v.object({ filters: v.array(TraceFilterSchema), code: UserDefinedMetricPythonCodeSchema }),
  ),
])

export type AutomationRuleEvaluatorUserDefinedMetricPythonSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonSchema
>

export const AudioUrlWriteSchema = v.object({ url: v.string() })

export type AudioUrlWriteSchema = v.InferOutput<typeof AudioUrlWriteSchema>

export const AutomationRuleEvaluatorWriteSchema = v.object({
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Primary project ID (legacy field for backwards compatibility)'),
    ),
  ),
  project_ids: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Project IDs for write operations (used when creating/updating rules)'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Project IDs for write operations (used when creating/updating rules)'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  sampling_rate: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description(
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      ),
    ),
  ),
  enabled: v.optional(v.boolean()),
  trigger_scope: v.optional(
    v.pipe(
      v.picklist(['production', 'experiment', 'both']),
      v.description(
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      ),
    ),
  ),
  type: v.picklist([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: v.picklist(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorWriteSchema
>

export const TraceFilterWriteSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type TraceFilterWriteSchema = v.InferOutput<typeof TraceFilterWriteSchema>

export const JsonNodeWriteSchema = v.object({})

export type JsonNodeWriteSchema = v.InferOutput<typeof JsonNodeWriteSchema>

export const LlmAsJudgeModelParametersWriteSchema = v.object({
  name: v.string(),
  temperature: v.optional(v.number()),
  seed: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  custom_parameters: v.optional(JsonNodeWriteSchema),
  api: v.optional(v.literal('decisions')),
})

export type LlmAsJudgeModelParametersWriteSchema = v.InferOutput<
  typeof LlmAsJudgeModelParametersWriteSchema
>

export const ImageUrlWriteSchema = v.object({ url: v.string(), detail: v.optional(v.string()) })

export type ImageUrlWriteSchema = v.InferOutput<typeof ImageUrlWriteSchema>

export const VideoUrlWriteSchema = v.object({ url: v.string() })

export type VideoUrlWriteSchema = v.InferOutput<typeof VideoUrlWriteSchema>

export const LlmAsJudgeMessageContentWriteSchema = v.object({
  type: v.string(),
  text: v.optional(v.string()),
  image_url: v.optional(ImageUrlWriteSchema),
  video_url: v.optional(VideoUrlWriteSchema),
  audio_url: v.optional(AudioUrlWriteSchema),
})

export type LlmAsJudgeMessageContentWriteSchema = v.InferOutput<
  typeof LlmAsJudgeMessageContentWriteSchema
>

export const LlmAsJudgeMessageWriteSchema = v.object({
  role: v.picklist(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
  content: v.optional(v.string()),
  content_array: v.optional(v.array(LlmAsJudgeMessageContentWriteSchema)),
  string_content: v.optional(v.boolean()),
  structured_content: v.optional(v.boolean()),
})

export type LlmAsJudgeMessageWriteSchema = v.InferOutput<typeof LlmAsJudgeMessageWriteSchema>

export const LlmAsJudgeOutputSchemaWriteSchema = v.object({
  name: v.string(),
  type: v.picklist(['BOOLEAN', 'INTEGER', 'DOUBLE']),
  description: v.string(),
})

export type LlmAsJudgeOutputSchemaWriteSchema = v.InferOutput<
  typeof LlmAsJudgeOutputSchemaWriteSchema
>

export const LlmAsJudgeCodeWriteSchema = v.object({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: v.array(LlmAsJudgeMessageWriteSchema),
  variables: v.record(v.string(), v.string()),
  schema: v.array(LlmAsJudgeOutputSchemaWriteSchema),
  max_cost_usd: v.optional(v.number()),
})

export type LlmAsJudgeCodeWriteSchema = v.InferOutput<typeof LlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorLlmAsJudgeWriteSchema = v.intersect([
  AutomationRuleEvaluatorWriteSchema,
  v.partial(
    v.object({ filters: v.array(TraceFilterWriteSchema), code: LlmAsJudgeCodeWriteSchema }),
  ),
])

export type AutomationRuleEvaluatorLlmAsJudgeWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorLlmAsJudgeWriteSchema
>

export const SpanFilterWriteSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type SpanFilterWriteSchema = v.InferOutput<typeof SpanFilterWriteSchema>

export const SpanLlmAsJudgeCodeWriteSchema = v.object({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: v.array(LlmAsJudgeMessageWriteSchema),
  variables: v.record(v.string(), v.string()),
  schema: v.array(LlmAsJudgeOutputSchemaWriteSchema),
})

export type SpanLlmAsJudgeCodeWriteSchema = v.InferOutput<typeof SpanLlmAsJudgeCodeWriteSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = v.intersect([
  AutomationRuleEvaluatorWriteSchema,
  v.partial(
    v.object({ filters: v.array(SpanFilterWriteSchema), code: SpanLlmAsJudgeCodeWriteSchema }),
  ),
])

export type AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgeWriteSchema
>

export const SpanUserDefinedMetricPythonCodeWriteSchema = v.object({
  metric: v.string(),
  arguments: v.record(v.string(), v.string()),
})

export type SpanUserDefinedMetricPythonCodeWriteSchema = v.InferOutput<
  typeof SpanUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = v.intersect([
  AutomationRuleEvaluatorWriteSchema,
  v.partial(
    v.object({
      filters: v.array(SpanFilterWriteSchema),
      code: SpanUserDefinedMetricPythonCodeWriteSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonWriteSchema
>

export const TraceThreadFilterWriteSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type TraceThreadFilterWriteSchema = v.InferOutput<typeof TraceThreadFilterWriteSchema>

export const TraceThreadLlmAsJudgeCodeWriteSchema = v.object({
  model: LlmAsJudgeModelParametersWriteSchema,
  messages: v.array(LlmAsJudgeMessageWriteSchema),
  schema: v.array(LlmAsJudgeOutputSchemaWriteSchema),
  max_cost_usd: v.optional(v.number()),
})

export type TraceThreadLlmAsJudgeCodeWriteSchema = v.InferOutput<
  typeof TraceThreadLlmAsJudgeCodeWriteSchema
>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = v.intersect([
  AutomationRuleEvaluatorWriteSchema,
  v.partial(
    v.object({
      filters: v.array(TraceThreadFilterWriteSchema),
      code: TraceThreadLlmAsJudgeCodeWriteSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgeWriteSchema
>

export const TraceThreadUserDefinedMetricPythonCodeWriteSchema = v.object({ metric: v.string() })

export type TraceThreadUserDefinedMetricPythonCodeWriteSchema = v.InferOutput<
  typeof TraceThreadUserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = v.intersect([
  AutomationRuleEvaluatorWriteSchema,
  v.partial(
    v.object({
      filters: v.array(TraceThreadFilterWriteSchema),
      code: TraceThreadUserDefinedMetricPythonCodeWriteSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonWriteSchema
>

export const UserDefinedMetricPythonCodeWriteSchema = v.object({
  metric: v.string(),
  arguments: v.record(v.string(), v.string()),
})

export type UserDefinedMetricPythonCodeWriteSchema = v.InferOutput<
  typeof UserDefinedMetricPythonCodeWriteSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = v.intersect([
  AutomationRuleEvaluatorWriteSchema,
  v.partial(
    v.object({
      filters: v.array(TraceFilterWriteSchema),
      code: UserDefinedMetricPythonCodeWriteSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonWriteSchema
>

export const AudioUrlPublicSchema = v.object({ url: v.string() })

export type AudioUrlPublicSchema = v.InferOutput<typeof AudioUrlPublicSchema>

export const ProjectReferencePublicSchema = v.pipe(
  v.object({
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID'),
    ),
    project_name: v.pipe(v.string(), v.description('Project name')),
  }),
  v.description('Project reference with ID and name'),
  v.metadata({ readOnly: true }),
)

export type ProjectReferencePublicSchema = v.InferOutput<typeof ProjectReferencePublicSchema>

export const AutomationRuleEvaluatorPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Primary project ID (legacy field for backwards compatibility)'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Primary project name (legacy field for backwards compatibility)'),
      v.metadata({ readOnly: true }),
    ),
  ),
  projects: v.optional(
    v.pipe(
      v.pipe(
        v.array(ProjectReferencePublicSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Projects assigned to this rule (unique, sorted alphabetically by name)'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  sampling_rate: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description(
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      ),
    ),
  ),
  enabled: v.optional(v.boolean()),
  trigger_scope: v.optional(
    v.pipe(
      v.picklist(['production', 'experiment', 'both']),
      v.description(
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: v.picklist(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorPublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorPublicSchema
>

export const TraceFilterPublicSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type TraceFilterPublicSchema = v.InferOutput<typeof TraceFilterPublicSchema>

export const JsonNodePublicSchema = v.object({})

export type JsonNodePublicSchema = v.InferOutput<typeof JsonNodePublicSchema>

export const LlmAsJudgeModelParametersPublicSchema = v.object({
  name: v.string(),
  temperature: v.optional(v.number()),
  seed: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  custom_parameters: v.optional(JsonNodePublicSchema),
  api: v.optional(v.literal('decisions')),
})

export type LlmAsJudgeModelParametersPublicSchema = v.InferOutput<
  typeof LlmAsJudgeModelParametersPublicSchema
>

export const ImageUrlPublicSchema = v.object({ url: v.string(), detail: v.optional(v.string()) })

export type ImageUrlPublicSchema = v.InferOutput<typeof ImageUrlPublicSchema>

export const VideoUrlPublicSchema = v.object({ url: v.string() })

export type VideoUrlPublicSchema = v.InferOutput<typeof VideoUrlPublicSchema>

export const LlmAsJudgeMessageContentPublicSchema = v.object({
  type: v.string(),
  text: v.optional(v.string()),
  image_url: v.optional(ImageUrlPublicSchema),
  video_url: v.optional(VideoUrlPublicSchema),
  audio_url: v.optional(AudioUrlPublicSchema),
})

export type LlmAsJudgeMessageContentPublicSchema = v.InferOutput<
  typeof LlmAsJudgeMessageContentPublicSchema
>

export const LlmAsJudgeMessagePublicSchema = v.object({
  role: v.picklist(['SYSTEM', 'USER', 'AI', 'TOOL_EXECUTION_RESULT', 'CUSTOM']),
  content: v.optional(v.string()),
  content_array: v.optional(v.array(LlmAsJudgeMessageContentPublicSchema)),
  string_content: v.optional(v.boolean()),
  structured_content: v.optional(v.boolean()),
})

export type LlmAsJudgeMessagePublicSchema = v.InferOutput<typeof LlmAsJudgeMessagePublicSchema>

export const LlmAsJudgeOutputSchemaPublicSchema = v.object({
  name: v.string(),
  type: v.picklist(['BOOLEAN', 'INTEGER', 'DOUBLE']),
  description: v.string(),
})

export type LlmAsJudgeOutputSchemaPublicSchema = v.InferOutput<
  typeof LlmAsJudgeOutputSchemaPublicSchema
>

export const LlmAsJudgeCodePublicSchema = v.object({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: v.array(LlmAsJudgeMessagePublicSchema),
  variables: v.record(v.string(), v.string()),
  schema: v.array(LlmAsJudgeOutputSchemaPublicSchema),
  max_cost_usd: v.optional(v.number()),
})

export type LlmAsJudgeCodePublicSchema = v.InferOutput<typeof LlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorLlmAsJudgePublicSchema = v.intersect([
  AutomationRuleEvaluatorPublicSchema,
  v.partial(
    v.object({ filters: v.array(TraceFilterPublicSchema), code: LlmAsJudgeCodePublicSchema }),
  ),
])

export type AutomationRuleEvaluatorLlmAsJudgePublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorLlmAsJudgePublicSchema
>

export const AutomationRuleEvaluatorObjectObjectPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Primary project ID (legacy field for backwards compatibility)'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Primary project name (legacy field for backwards compatibility)'),
      v.metadata({ readOnly: true }),
    ),
  ),
  projects: v.optional(
    v.pipe(
      v.pipe(
        v.array(ProjectReferencePublicSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Projects assigned to this rule (unique, sorted alphabetically by name)'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  sampling_rate: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description(
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      ),
    ),
  ),
  enabled: v.optional(v.boolean()),
  trigger_scope: v.optional(
    v.pipe(
      v.picklist(['production', 'experiment', 'both']),
      v.description(
        "Controls whether the rule fires on production traces, experiment traces, or both. Defaults to 'production' if omitted.",
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist([
    'llm_as_judge',
    'user_defined_metric_python',
    'trace_thread_llm_as_judge',
    'trace_thread_user_defined_metric_python',
    'span_llm_as_judge',
    'span_user_defined_metric_python',
  ]),
  action: v.picklist(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorObjectObjectPublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorObjectObjectPublicSchema
>

export const AutomationRuleEvaluatorPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(AutomationRuleEvaluatorObjectObjectPublicSchema),
    sortable_by: v.array(v.string()),
  }),
)

export type AutomationRuleEvaluatorPagePublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorPagePublicSchema
>

export const SpanFilterPublicSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type SpanFilterPublicSchema = v.InferOutput<typeof SpanFilterPublicSchema>

export const SpanLlmAsJudgeCodePublicSchema = v.object({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: v.array(LlmAsJudgeMessagePublicSchema),
  variables: v.record(v.string(), v.string()),
  schema: v.array(LlmAsJudgeOutputSchemaPublicSchema),
})

export type SpanLlmAsJudgeCodePublicSchema = v.InferOutput<typeof SpanLlmAsJudgeCodePublicSchema>

export const AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = v.intersect([
  AutomationRuleEvaluatorPublicSchema,
  v.partial(
    v.object({ filters: v.array(SpanFilterPublicSchema), code: SpanLlmAsJudgeCodePublicSchema }),
  ),
])

export type AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorSpanLlmAsJudgePublicSchema
>

export const SpanUserDefinedMetricPythonCodePublicSchema = v.object({
  metric: v.string(),
  arguments: v.record(v.string(), v.string()),
})

export type SpanUserDefinedMetricPythonCodePublicSchema = v.InferOutput<
  typeof SpanUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = v.intersect([
  AutomationRuleEvaluatorPublicSchema,
  v.partial(
    v.object({
      filters: v.array(SpanFilterPublicSchema),
      code: SpanUserDefinedMetricPythonCodePublicSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorSpanUserDefinedMetricPythonPublicSchema
>

export const TraceThreadFilterPublicSchema = v.partial(
  v.object({
    field: v.string(),
    operator: v.picklist([
      'contains',
      'not_contains',
      'starts_with',
      'ends_with',
      '=',
      '!=',
      '>',
      '>=',
      '<',
      '<=',
      'is_empty',
      'is_not_empty',
      'in',
      'not_in',
    ]),
    key: v.string(),
    value: v.string(),
  }),
)

export type TraceThreadFilterPublicSchema = v.InferOutput<typeof TraceThreadFilterPublicSchema>

export const TraceThreadLlmAsJudgeCodePublicSchema = v.object({
  model: LlmAsJudgeModelParametersPublicSchema,
  messages: v.array(LlmAsJudgeMessagePublicSchema),
  schema: v.array(LlmAsJudgeOutputSchemaPublicSchema),
  max_cost_usd: v.optional(v.number()),
})

export type TraceThreadLlmAsJudgeCodePublicSchema = v.InferOutput<
  typeof TraceThreadLlmAsJudgeCodePublicSchema
>

export const AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = v.intersect([
  AutomationRuleEvaluatorPublicSchema,
  v.partial(
    v.object({
      filters: v.array(TraceThreadFilterPublicSchema),
      code: TraceThreadLlmAsJudgeCodePublicSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorTraceThreadLlmAsJudgePublicSchema
>

export const TraceThreadUserDefinedMetricPythonCodePublicSchema = v.object({ metric: v.string() })

export type TraceThreadUserDefinedMetricPythonCodePublicSchema = v.InferOutput<
  typeof TraceThreadUserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = v.intersect([
  AutomationRuleEvaluatorPublicSchema,
  v.partial(
    v.object({
      filters: v.array(TraceThreadFilterPublicSchema),
      code: TraceThreadUserDefinedMetricPythonCodePublicSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorTraceThreadUserDefinedMetricPythonPublicSchema
>

export const UserDefinedMetricPythonCodePublicSchema = v.object({
  metric: v.string(),
  arguments: v.record(v.string(), v.string()),
})

export type UserDefinedMetricPythonCodePublicSchema = v.InferOutput<
  typeof UserDefinedMetricPythonCodePublicSchema
>

export const AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = v.intersect([
  AutomationRuleEvaluatorPublicSchema,
  v.partial(
    v.object({
      filters: v.array(TraceFilterPublicSchema),
      code: UserDefinedMetricPythonCodePublicSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUserDefinedMetricPythonPublicSchema
>

export const LogItemSchema = v.partial(
  v.object({
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    rule_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    level: v.pipe(
      v.picklist(['INFO', 'WARN', 'ERROR', 'DEBUG', 'TRACE']),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(v.string(), v.metadata({ readOnly: true })),
    markers: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type LogItemSchema = v.InferOutput<typeof LogItemSchema>

export const LogPageSchema = v.partial(
  v.object({
    content: v.array(LogItemSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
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

export type LogPageSchema = v.InferOutput<typeof LogPageSchema>

export const OnlineScoringStatusSchema = v.partial(
  v.object({
    rule_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    suite_assertion: v.pipe(
      v.boolean(),
      v.description("Set for a test suite's assertion judge, whose rule id is not stable"),
      v.metadata({ readOnly: true }),
    ),
    state: v.pipe(v.picklist(['retrying', 'failed', 'skipped']), v.metadata({ readOnly: true })),
    reason: v.pipe(
      v.picklist([
        'not_configured',
        'authentication',
        'not_found',
        'rejected',
        'refused',
        'rate_limited',
        'timeout',
        'unreachable',
        'server_error',
        'no_score',
        'unresolved_arguments',
        'other',
      ]),
      v.metadata({ readOnly: true }),
    ),
    attempt: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The failed delivery while retrying; 0 otherwise'),
      v.metadata({ readOnly: true }),
    ),
    max_attempts: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Deliveries before giving up while retrying; 0 otherwise'),
      v.metadata({ readOnly: true }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type OnlineScoringStatusSchema = v.InferOutput<typeof OnlineScoringStatusSchema>

export const OnlineScoringStatusListSchema = v.partial(
  v.object({ content: v.array(OnlineScoringStatusSchema) }),
)

export type OnlineScoringStatusListSchema = v.InferOutput<typeof OnlineScoringStatusListSchema>

export const AutomationRuleEvaluatorUpdateSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  sampling_rate: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description(
        'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
      ),
    ),
  ),
  enabled: v.optional(v.boolean()),
  trigger_scope: v.optional(v.picklist(['production', 'experiment', 'both'])),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Primary project ID (legacy field, maintained for backwards compatibility)'),
    ),
  ),
  project_ids: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Multiple project IDs (new field for multi-project support)'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Multiple project IDs (new field for multi-project support)'),
    ),
  ),
  type: v.optional(
    v.picklist([
      'llm_as_judge',
      'user_defined_metric_python',
      'trace_thread_llm_as_judge',
      'trace_thread_user_defined_metric_python',
      'span_llm_as_judge',
      'span_user_defined_metric_python',
    ]),
  ),
  action: v.picklist(['evaluator', 'annotation_queue_router']),
})

export type AutomationRuleEvaluatorUpdateSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateSchema
>

export const AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = v.intersect([
  AutomationRuleEvaluatorUpdateSchema,
  v.partial(v.object({ filters: v.array(TraceFilterSchema), code: LlmAsJudgeCodeSchema })),
])

export type AutomationRuleEvaluatorUpdateLlmAsJudgeSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = v.intersect([
  AutomationRuleEvaluatorUpdateSchema,
  v.partial(v.object({ filters: v.array(SpanFilterSchema), code: SpanLlmAsJudgeCodeSchema })),
])

export type AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateSpanLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = v.intersect([
  AutomationRuleEvaluatorUpdateSchema,
  v.partial(
    v.object({ filters: v.array(SpanFilterSchema), code: SpanUserDefinedMetricPythonCodeSchema }),
  ),
])

export type AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateSpanUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = v.intersect([
  AutomationRuleEvaluatorUpdateSchema,
  v.partial(
    v.object({ filters: v.array(TraceThreadFilterSchema), code: TraceThreadLlmAsJudgeCodeSchema }),
  ),
])

export type AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateTraceThreadLlmAsJudgeSchema
>

export const AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = v.intersect([
  AutomationRuleEvaluatorUpdateSchema,
  v.partial(
    v.object({
      filters: v.array(TraceThreadFilterSchema),
      code: TraceThreadUserDefinedMetricPythonCodeSchema,
    }),
  ),
])

export type AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateTraceThreadUserDefinedMetricPythonSchema
>

export const AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = v.intersect([
  AutomationRuleEvaluatorUpdateSchema,
  v.partial(
    v.object({ filters: v.array(TraceFilterSchema), code: UserDefinedMetricPythonCodeSchema }),
  ),
])

export type AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema = v.InferOutput<
  typeof AutomationRuleEvaluatorUpdateUserDefinedMetricPythonSchema
>

export const FunctionCallSchema = v.partial(v.object({ name: v.string(), arguments: v.string() }))

export type FunctionCallSchema = v.InferOutput<typeof FunctionCallSchema>

export const ToolCallSchema = v.partial(
  v.object({
    id: v.string(),
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.literal('function'),
    function: FunctionCallSchema,
  }),
)

export type ToolCallSchema = v.InferOutput<typeof ToolCallSchema>

export const AssistantMessageSchema = v.partial(
  v.object({
    role: v.picklist(['system', 'user', 'assistant', 'tool', 'function']),
    content: v.string(),
    reasoningContent: v.string(),
    name: v.string(),
    toolCalls: v.array(ToolCallSchema),
    refusal: v.string(),
    functionCall: FunctionCallSchema,
  }),
)

export type AssistantMessageSchema = v.InferOutput<typeof AssistantMessageSchema>

export const DeltaSchema = v.partial(
  v.object({
    role: v.string(),
    content: v.string(),
    reasoningContent: v.string(),
    toolCalls: v.array(ToolCallSchema),
    functionCall: FunctionCallSchema,
  }),
)

export type DeltaSchema = v.InferOutput<typeof DeltaSchema>

export const LogProbSchema = v.partial(
  v.object({
    token: v.string(),
    logprob: v.number(),
    bytes: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type LogProbSchema = v.InferOutput<typeof LogProbSchema>

export const LogProbsSchema = v.partial(v.object({ content: v.array(LogProbSchema) }))

export type LogProbsSchema = v.InferOutput<typeof LogProbsSchema>

export const ChatCompletionChoiceSchema = v.partial(
  v.object({
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: AssistantMessageSchema,
    delta: DeltaSchema,
    finishReason: v.string(),
    logprobs: LogProbsSchema,
  }),
)

export type ChatCompletionChoiceSchema = v.InferOutput<typeof ChatCompletionChoiceSchema>

export const PromptTokensDetailsSchema = v.partial(
  v.object({
    cachedTokens: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cacheWriteTokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type PromptTokensDetailsSchema = v.InferOutput<typeof PromptTokensDetailsSchema>

export const CompletionTokensDetailsSchema = v.partial(
  v.object({
    reasoningTokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type CompletionTokensDetailsSchema = v.InferOutput<typeof CompletionTokensDetailsSchema>

export const UsageSchema = v.partial(
  v.object({
    totalTokens: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    promptTokens: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    promptTokensDetails: PromptTokensDetailsSchema,
    completionTokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    completionTokensDetails: CompletionTokensDetailsSchema,
  }),
)

export type UsageSchema = v.InferOutput<typeof UsageSchema>

export const ChatCompletionResponseSchema = v.partial(
  v.object({
    id: v.string(),
    created: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    model: v.string(),
    choices: v.array(ChatCompletionChoiceSchema),
    usage: UsageSchema,
    systemFingerprint: v.string(),
    serviceTier: v.string(),
  }),
)

export type ChatCompletionResponseSchema = v.InferOutput<typeof ChatCompletionResponseSchema>

export const MessageSchema = v.object({
  role: v.pipe(v.string(), v.minCodePoints(1)),
  content: JsonNodeSchema,
})

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const StreamOptionsSchema = v.partial(v.object({ includeUsage: v.boolean() }))

export type StreamOptionsSchema = v.InferOutput<typeof StreamOptionsSchema>

export const JsonSchemaSchema = v.partial(
  v.object({ name: v.string(), strict: v.boolean(), schema: v.record(v.string(), v.object({})) }),
)

export type JsonSchemaSchema = v.InferOutput<typeof JsonSchemaSchema>

export const ResponseFormatSchema = v.partial(
  v.object({
    type: v.picklist(['text', 'json_object', 'json_schema']),
    jsonSchema: JsonSchemaSchema,
  }),
)

export type ResponseFormatSchema = v.InferOutput<typeof ResponseFormatSchema>

export const FunctionSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    strict: v.boolean(),
    parameters: v.record(v.string(), v.object({})),
  }),
)

export type FunctionSchema = v.InferOutput<typeof FunctionSchema>

export const ToolSchema = v.partial(
  v.object({ type: v.literal('function'), function: FunctionSchema }),
)

export type ToolSchema = v.InferOutput<typeof ToolSchema>

export const PromptCacheOptionsSchema = v.partial(v.object({ mode: v.string(), ttl: v.string() }))

export type PromptCacheOptionsSchema = v.InferOutput<typeof PromptCacheOptionsSchema>

export const ChatCompletionRequestSchema = v.partial(
  v.object({
    model: v.string(),
    messages: v.array(MessageSchema),
    temperature: v.number(),
    topP: v.number(),
    n: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stream: v.boolean(),
    streamOptions: StreamOptionsSchema,
    stop: v.array(v.string()),
    maxTokens: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxCompletionTokens: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    presencePenalty: v.number(),
    frequencyPenalty: v.number(),
    logitBias: v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    user: v.string(),
    responseFormat: ResponseFormatSchema,
    seed: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tools: v.array(ToolSchema),
    toolChoice: v.object({}),
    parallelToolCalls: v.boolean(),
    store: v.boolean(),
    metadata: v.record(v.string(), v.string()),
    reasoningEffort: v.string(),
    serviceTier: v.string(),
    promptCacheKey: v.string(),
    promptCacheOptions: PromptCacheOptionsSchema,
    logprobs: v.boolean(),
    topLogprobs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    functions: v.array(FunctionSchema),
    functionCall: FunctionCallSchema,
  }),
)

export type ChatCompletionRequestSchema = v.InferOutput<typeof ChatCompletionRequestSchema>

export const DashboardPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  workspace_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
  type: v.optional(v.picklist(['multi_project', 'experiments'])),
  scope: v.optional(v.pipe(v.picklist(['workspace', 'insights']), v.metadata({ readOnly: true }))),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  config: JsonNodePublicSchema,
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type DashboardPublicSchema = v.InferOutput<typeof DashboardPublicSchema>

export const DashboardWriteSchema = v.object({
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dashboard is created at workspace level.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)),
  type: v.optional(v.picklist(['multi_project', 'experiments'])),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  config: JsonNodeWriteSchema,
})

export type DashboardWriteSchema = v.InferOutput<typeof DashboardWriteSchema>

export const DashboardPagePublicSchema = v.partial(
  v.object({
    content: v.array(DashboardPublicSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sortable_by: v.array(v.string()),
  }),
)

export type DashboardPagePublicSchema = v.InferOutput<typeof DashboardPagePublicSchema>

export const DashboardWidgetQueryRequestSchema = v.partial(
  v.object({
    interval_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
      ),
    ),
    interval_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
      ),
    ),
  }),
)

export type DashboardWidgetQueryRequestSchema = v.InferOutput<
  typeof DashboardWidgetQueryRequestSchema
>

export const DashboardUpdatePublicSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(1),
      v.maxCodePoints(120),
    ),
    type: v.picklist(['multi_project', 'experiments']),
    description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
    config: JsonNodePublicSchema,
  }),
)

export type DashboardUpdatePublicSchema = v.InferOutput<typeof DashboardUpdatePublicSchema>

export const EvaluatorItemPublicSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    type: v.picklist(['llm_judge', 'code_metric']),
    config: JsonNodePublicSchema,
  }),
  v.description('Default evaluators for items in this version'),
  v.metadata({ readOnly: true }),
)

export type EvaluatorItemPublicSchema = v.InferOutput<typeof EvaluatorItemPublicSchema>

export const ExecutionPolicyPublicSchema = v.pipe(
  v.partial(
    v.object({
      runs_per_item: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      pass_threshold: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  v.description('Default execution policy for items in this version'),
  v.metadata({ readOnly: true }),
)

export type ExecutionPolicyPublicSchema = v.InferOutput<typeof ExecutionPolicyPublicSchema>

export const DatasetVersionPublicSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    dataset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    version_hash: v.pipe(v.string(), v.metadata({ readOnly: true })),
    tags: v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ readOnly: true }),
    ),
    is_latest: v.pipe(
      v.boolean(),
      v.description('Indicates whether this is the latest version of the dataset'),
      v.metadata({ readOnly: true }),
    ),
    version_name: v.pipe(
      v.string(),
      v.description("Sequential version name formatted as 'v1', 'v2', etc."),
      v.metadata({ readOnly: true }),
    ),
    items_total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of items in this version'),
      v.metadata({ readOnly: true }),
    ),
    items_added: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items added since last version'),
      v.metadata({ readOnly: true }),
    ),
    items_modified: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items modified since last version'),
      v.metadata({ readOnly: true }),
    ),
    items_deleted: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items deleted since last version'),
      v.metadata({ readOnly: true }),
    ),
    change_description: v.pipe(v.string(), v.metadata({ readOnly: true })),
    metadata: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
    evaluators: v.pipe(
      v.array(EvaluatorItemPublicSchema),
      v.description('Default evaluators for items in this version'),
      v.metadata({ readOnly: true }),
    ),
    execution_policy: ExecutionPolicyPublicSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type DatasetVersionPublicSchema = v.InferOutput<typeof DatasetVersionPublicSchema>

export const DatasetItemChangesPublicSchema = v.object({})

export type DatasetItemChangesPublicSchema = v.InferOutput<typeof DatasetItemChangesPublicSchema>

export const DatasetItemFilterSchema = v.pipe(
  v.partial(
    v.object({
      field: v.string(),
      operator: v.picklist([
        'contains',
        'not_contains',
        'starts_with',
        'ends_with',
        '=',
        '!=',
        '>',
        '>=',
        '<',
        '<=',
        'is_empty',
        'is_not_empty',
        'in',
        'not_in',
      ]),
      key: v.string(),
      value: v.string(),
    }),
  ),
  v.description(
    "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
  ),
)

export type DatasetItemFilterSchema = v.InferOutput<typeof DatasetItemFilterSchema>

export const EvaluatorItemSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: v.picklist(['llm_judge', 'code_metric']),
  config: JsonNodeSchema,
})

export type EvaluatorItemSchema = v.InferOutput<typeof EvaluatorItemSchema>

export const ExecutionPolicySchema = v.pipe(
  v.partial(
    v.object({
      runs_per_item: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      pass_threshold: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ExecutionPolicySchema = v.InferOutput<typeof ExecutionPolicySchema>

export const DatasetItemUpdateSchema = v.pipe(
  v.partial(
    v.object({
      input: v.pipe(
        v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
        v.description('Dataset item input'),
      ),
      expected_output: v.pipe(
        v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
        v.description('Dataset item expected output'),
      ),
      metadata: JsonNodeSchema,
      data: JsonNodeSchema,
      description: v.pipe(v.string(), v.description('Dataset item description')),
      tags: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
              v.description('Tags'),
            ),
          ),
          v.minLength(0),
          v.maxLength(50),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Tags'),
      ),
      tags_to_add: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
              v.description('Tags to add'),
            ),
          ),
          v.minLength(0),
          v.maxLength(50),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Tags to add'),
      ),
      tags_to_remove: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
              v.description('Tags to remove'),
            ),
          ),
          v.minLength(0),
          v.maxLength(50),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Tags to remove'),
      ),
      evaluators: v.pipe(v.array(EvaluatorItemSchema), v.description('Evaluators')),
      execution_policy: ExecutionPolicySchema,
      clear_execution_policy: v.pipe(
        v.boolean(),
        v.description(
          'When true, clears the item-level execution policy (falls back to dataset-level)',
        ),
      ),
    }),
  ),
  v.description('Dataset item update request'),
)

export type DatasetItemUpdateSchema = v.InferOutput<typeof DatasetItemUpdateSchema>

export const DatasetItemBatchUpdateSchema = v.pipe(
  v.object({
    ids: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          "List of dataset item IDs to update (max 1000). Mutually exclusive with 'filters'.",
        ),
      ),
    ),
    filters: v.optional(v.array(DatasetItemFilterSchema)),
    dataset_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("Dataset ID. Required when using 'filters', optional when using 'ids'."),
      ),
    ),
    update: DatasetItemUpdateSchema,
    merge_tags: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "If true, merge tags with existing tags instead of replacing them. Default: false. When using 'filters', this is automatically set to true.",
        ),
      ),
    ),
  }),
  v.description('Request to batch update multiple dataset items'),
)

export type DatasetItemBatchUpdateSchema = v.InferOutput<typeof DatasetItemBatchUpdateSchema>

export const DatasetVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the version'),
      ),
      version_hash: v.pipe(v.string(), v.description('Hash of the version content')),
      version_name: v.pipe(
        v.string(),
        v.description("Sequential version name formatted as 'v1', 'v2', etc."),
      ),
      change_description: v.pipe(
        v.string(),
        v.description('Description of changes in this version'),
      ),
      tags: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Tags associated with this version'))),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Tags associated with this version'),
      ),
    }),
  ),
  v.description('Summary of the latest dataset version'),
  v.metadata({ readOnly: true }),
)

export type DatasetVersionSummarySchema = v.InferOutput<typeof DatasetVersionSummarySchema>

export const DatasetSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
      ),
    ),
  ),
  type: v.optional(v.picklist(['dataset', 'evaluation_suite'])),
  visibility: v.optional(v.picklist(['private', 'public'])),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  experiment_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  dataset_items_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  optimization_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  most_recent_experiment_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_created_experiment_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  most_recent_optimization_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_created_optimization_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['unknown', 'processing', 'completed', 'failed']),
      v.metadata({ readOnly: true }),
    ),
  ),
  latest_version: v.optional(DatasetVersionSummarySchema),
})

export type DatasetSchema = v.InferOutput<typeof DatasetSchema>

export const DatasetWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the dataset is created in the Default Project.',
      ),
    ),
  ),
  type: v.optional(v.picklist(['dataset', 'evaluation_suite'])),
  visibility: v.optional(v.picklist(['private', 'public'])),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
})

export type DatasetWriteSchema = v.InferOutput<typeof DatasetWriteSchema>

export const AssertionResultSchema = v.pipe(
  v.partial(v.object({ value: v.string(), passed: v.boolean(), reason: v.string() })),
  v.metadata({ readOnly: true }),
)

export type AssertionResultSchema = v.InferOutput<typeof AssertionResultSchema>

export const CommentSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  text: v.pipe(v.string(), v.minCodePoints(1)),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const JsonListStringSchema = v.union([v.object({}), v.array(v.object({})), v.string()])

export type JsonListStringSchema = v.InferOutput<typeof JsonListStringSchema>

export const ValueEntrySchema = v.pipe(
  v.partial(
    v.object({
      value: v.number(),
      reason: v.string(),
      category_name: v.string(),
      source: v.picklist(['ui', 'sdk', 'online_scoring']),
      last_updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      span_type: v.string(),
      span_id: v.string(),
      source_queue_id: v.string(),
      author: v.string(),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ValueEntrySchema = v.InferOutput<typeof ValueEntrySchema>

export const FeedbackScoreSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  category_name: v.optional(v.string()),
  value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
  reason: v.optional(v.string()),
  source: v.picklist(['ui', 'sdk', 'online_scoring']),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  value_by_author: v.optional(
    v.pipe(v.record(v.string(), ValueEntrySchema), v.metadata({ readOnly: true })),
  ),
})

export type FeedbackScoreSchema = v.InferOutput<typeof FeedbackScoreSchema>

export const ExperimentItemSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  experiment_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataset_item_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  trace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(150),
    ),
  ),
  input: v.optional(JsonListStringSchema),
  output: v.optional(JsonListStringSchema),
  trace_metadata: v.optional(JsonListStringSchema),
  feedback_scores: v.optional(v.pipe(v.array(FeedbackScoreSchema), v.metadata({ readOnly: true }))),
  comments: v.optional(v.pipe(v.array(CommentSchema), v.metadata({ readOnly: true }))),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  duration: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  usage: v.optional(
    v.pipe(
      v.record(
        v.string(),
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
          v.metadata({ readOnly: true }),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  trace_visibility_mode: v.optional(
    v.pipe(v.picklist(['default', 'hidden']), v.metadata({ readOnly: true })),
  ),
  description: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  execution_policy: v.optional(ExecutionPolicySchema),
  assertion_results: v.optional(
    v.pipe(v.array(AssertionResultSchema), v.metadata({ readOnly: true })),
  ),
  status: v.optional(v.pipe(v.picklist(['passed', 'failed']), v.metadata({ readOnly: true }))),
  dataset_item_data: v.optional(JsonNodeSchema),
})

export type ExperimentItemSchema = v.InferOutput<typeof ExperimentItemSchema>

export const ExperimentRunSummarySchema = v.pipe(
  v.partial(
    v.object({
      passed_runs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      total_runs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      status: v.picklist(['passed', 'failed']),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ExperimentRunSummarySchema = v.InferOutput<typeof ExperimentRunSummarySchema>

export const DatasetItemSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      ),
    ),
  ),
  dataset_item_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  source: v.picklist(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  evaluators: v.optional(v.array(EvaluatorItemSchema)),
  execution_policy: v.optional(ExecutionPolicySchema),
  experiment_items: v.optional(
    v.pipe(v.array(ExperimentItemSchema), v.metadata({ readOnly: true })),
  ),
  run_summaries_by_experiment: v.optional(
    v.pipe(v.record(v.string(), ExperimentRunSummarySchema), v.metadata({ readOnly: true })),
  ),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type DatasetItemSchema = v.InferOutput<typeof DatasetItemSchema>

export const DatasetItemBatchSchema = v.object({
  dataset_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
      v.description('If null, dataset_id must be provided'),
    ),
  ),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('If null, dataset_name must be provided'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
      ),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
      ),
    ),
  ),
  items: v.pipe(v.array(DatasetItemSchema), v.minLength(1), v.maxLength(1000)),
  batch_group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      ),
    ),
  ),
  copy_from_dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
      ),
    ),
  ),
  copy_from_version_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
      ),
    ),
  ),
})

export type DatasetItemBatchSchema = v.InferOutput<typeof DatasetItemBatchSchema>

export const EvaluatorItemWriteSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: v.picklist(['llm_judge', 'code_metric']),
  config: JsonNodeWriteSchema,
})

export type EvaluatorItemWriteSchema = v.InferOutput<typeof EvaluatorItemWriteSchema>

export const ExecutionPolicyWriteSchema = v.partial(
  v.object({
    runs_per_item: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
    pass_threshold: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(100),
    ),
  }),
)

export type ExecutionPolicyWriteSchema = v.InferOutput<typeof ExecutionPolicyWriteSchema>

export const DatasetItemWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      ),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  source: v.picklist(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  evaluators: v.optional(v.array(EvaluatorItemWriteSchema)),
  execution_policy: v.optional(ExecutionPolicyWriteSchema),
})

export type DatasetItemWriteSchema = v.InferOutput<typeof DatasetItemWriteSchema>

export const DatasetItemBatchWriteSchema = v.object({
  dataset_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
      v.description('If null, dataset_id must be provided'),
    ),
  ),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('If null, dataset_name must be provided'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'Optional. Associates the batch with a project by name. Ignored if project_id is provided.',
      ),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional. Associates the batch with a project by ID. Takes precedence over project_name.',
      ),
    ),
  ),
  items: v.pipe(v.array(DatasetItemWriteSchema), v.minLength(1), v.maxLength(1000)),
  batch_group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional batch group ID to group multiple batches into a single dataset version. If null, mutates the latest version instead of creating a new one.',
      ),
    ),
  ),
  copy_from_dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional. Dataset to read carry-forward rows from when materializing the new version. Required together with copy_from_version_id. When null, carry-forward rows are read from the destination dataset's prior version.",
      ),
    ),
  ),
  copy_from_version_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional. Version within copy_from_dataset_id to read carry-forward rows from. Required together with copy_from_dataset_id.',
      ),
    ),
  ),
})

export type DatasetItemBatchWriteSchema = v.InferOutput<typeof DatasetItemBatchWriteSchema>

export const SpanEnrichmentOptionsSchema = v.pipe(
  v.partial(
    v.object({
      includeTags: v.boolean(),
      includeFeedbackScores: v.boolean(),
      includeComments: v.boolean(),
      includeUsage: v.boolean(),
      includeMetadata: v.boolean(),
    }),
  ),
  v.description('Options for enriching span data'),
)

export type SpanEnrichmentOptionsSchema = v.InferOutput<typeof SpanEnrichmentOptionsSchema>

export const CreateDatasetItemsFromSpansRequestSchema = v.object({
  span_ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Set of span IDs to add to the dataset'),
        ),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Set of span IDs to add to the dataset'),
  ),
  enrichment_options: SpanEnrichmentOptionsSchema,
  evaluators: v.optional(
    v.pipe(
      v.array(EvaluatorItemSchema),
      v.description('Optional evaluators to apply to the created items'),
    ),
  ),
  execution_policy: v.optional(ExecutionPolicySchema),
  field_mappings: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          ),
        ),
      ),
      v.description(
        "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      ),
    ),
  ),
})

export type CreateDatasetItemsFromSpansRequestSchema = v.InferOutput<
  typeof CreateDatasetItemsFromSpansRequestSchema
>

export const TraceEnrichmentOptionsSchema = v.pipe(
  v.partial(
    v.object({
      includeSpans: v.boolean(),
      includeTags: v.boolean(),
      includeFeedbackScores: v.boolean(),
      includeComments: v.boolean(),
      includeUsage: v.boolean(),
      includeMetadata: v.boolean(),
    }),
  ),
  v.description('Options for enriching trace data'),
)

export type TraceEnrichmentOptionsSchema = v.InferOutput<typeof TraceEnrichmentOptionsSchema>

export const CreateDatasetItemsFromTracesRequestSchema = v.object({
  trace_ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Set of trace IDs to add to the dataset'),
        ),
      ),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Set of trace IDs to add to the dataset'),
  ),
  enrichment_options: TraceEnrichmentOptionsSchema,
  evaluators: v.optional(
    v.pipe(
      v.array(EvaluatorItemSchema),
      v.description('Optional evaluators to apply to the created items'),
    ),
  ),
  execution_policy: v.optional(ExecutionPolicySchema),
  field_mappings: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          ),
        ),
      ),
      v.description(
        "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
      ),
    ),
  ),
})

export type CreateDatasetItemsFromTracesRequestSchema = v.InferOutput<
  typeof CreateDatasetItemsFromTracesRequestSchema
>

export const DatasetIdentifierSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  project_name: v.optional(v.string()),
})

export type DatasetIdentifierSchema = v.InferOutput<typeof DatasetIdentifierSchema>

export const DatasetItemsDeleteSchema = v.pipe(
  v.partial(
    v.object({
      item_ids: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          "List of dataset item IDs to delete (max 1000). Use this to delete specific items by their IDs. Mutually exclusive with 'dataset_id' and 'filters'.",
        ),
      ),
      dataset_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Dataset ID to scope the deletion. Required when using 'filters'. Mutually exclusive with 'item_ids'.",
        ),
      ),
      filters: v.pipe(
        v.array(DatasetItemFilterSchema),
        v.description(
          "Filters to select dataset items to delete within the specified dataset. Must be used with 'dataset_id'. Mutually exclusive with 'item_ids'. Empty array means 'delete all items in the dataset'.",
        ),
      ),
      batch_group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Optional batch group ID to group multiple delete operations into a single dataset version. If null, mutates the latest version instead of creating a new one.',
        ),
      ),
    }),
  ),
  v.description('Request to delete multiple dataset items'),
)

export type DatasetItemsDeleteSchema = v.InferOutput<typeof DatasetItemsDeleteSchema>

export const DatasetExpansionResponseSchema = v.partial(
  v.object({
    generated_samples: v.pipe(
      v.array(DatasetItemSchema),
      v.description('List of generated synthetic dataset items'),
    ),
    model: v.pipe(
      v.string(),
      v.description('Model used for generation'),
      v.metadata({ examples: ['gpt-4'] }),
    ),
    total_generated: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of samples generated'),
      v.metadata({ examples: [10] }),
    ),
    generation_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Generation timestamp'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type DatasetExpansionResponseSchema = v.InferOutput<typeof DatasetExpansionResponseSchema>

export const DatasetExpansionSchema = v.object({
  model: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The model to use for synthetic data generation'),
    v.metadata({ examples: ['gpt-4'] }),
  ),
  sample_count: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(200),
      ),
      v.description('Number of synthetic samples to generate'),
      v.metadata({ examples: [10] }),
    ),
  ),
  preserve_fields: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Fields to preserve patterns from original data'),
          v.metadata({ examples: ['["input","expected_output"]'] }),
        ),
      ),
      v.description('Fields to preserve patterns from original data'),
      v.metadata({ examples: [['input', 'expected_output']] }),
    ),
  ),
  variation_instructions: v.optional(
    v.pipe(
      v.string(),
      v.description('Additional instructions for data variation'),
      v.metadata({ examples: ['Create variations that test edge cases'] }),
    ),
  ),
  custom_prompt: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom prompt to use for generation instead of auto-generated one'),
    ),
  ),
  max_completion_tokens: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(100),
      ),
      v.description(
        'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
      ),
    ),
  ),
})

export type DatasetExpansionSchema = v.InferOutput<typeof DatasetExpansionSchema>

export const DatasetExpansionWriteSchema = v.object({
  model: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The model to use for synthetic data generation'),
    v.metadata({ examples: ['gpt-4'] }),
  ),
  sample_count: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(200),
      ),
      v.description('Number of synthetic samples to generate'),
      v.metadata({ examples: [10] }),
    ),
  ),
  preserve_fields: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description('Fields to preserve patterns from original data'),
          v.metadata({ examples: ['["input","expected_output"]'] }),
        ),
      ),
      v.description('Fields to preserve patterns from original data'),
      v.metadata({ examples: [['input', 'expected_output']] }),
    ),
  ),
  variation_instructions: v.optional(
    v.pipe(
      v.string(),
      v.description('Additional instructions for data variation'),
      v.metadata({ examples: ['Create variations that test edge cases'] }),
    ),
  ),
  custom_prompt: v.optional(
    v.pipe(
      v.string(),
      v.description('Custom prompt to use for generation instead of auto-generated one'),
    ),
  ),
  max_completion_tokens: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(100),
      ),
      v.description(
        'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
      ),
    ),
  ),
})

export type DatasetExpansionWriteSchema = v.InferOutput<typeof DatasetExpansionWriteSchema>

export const AssertionResultCompareSchema = v.pipe(
  v.partial(v.object({ value: v.string(), passed: v.boolean(), reason: v.string() })),
  v.metadata({ readOnly: true }),
)

export type AssertionResultCompareSchema = v.InferOutput<typeof AssertionResultCompareSchema>

export const ColumnCompareSchema = v.partial(
  v.object({
    name: v.string(),
    types: v.pipe(
      v.array(v.picklist(['string', 'number', 'object', 'boolean', 'array', 'null'])),
      v.check((input) => new Set(input).size === input.length),
    ),
    filter_field_prefix: v.string(),
    filterField: v.pipe(
      v.string(),
      v.description('The field to use for filtering'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ColumnCompareSchema = v.InferOutput<typeof ColumnCompareSchema>

export const CommentCompareSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    text: v.pipe(v.string(), v.minCodePoints(1)),
    source_queue_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ readOnly: true }),
)

export type CommentCompareSchema = v.InferOutput<typeof CommentCompareSchema>

export const JsonNodeCompareSchema = v.object({})

export type JsonNodeCompareSchema = v.InferOutput<typeof JsonNodeCompareSchema>

export const EvaluatorItemCompareSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: v.picklist(['llm_judge', 'code_metric']),
  config: JsonNodeCompareSchema,
})

export type EvaluatorItemCompareSchema = v.InferOutput<typeof EvaluatorItemCompareSchema>

export const ExecutionPolicyCompareSchema = v.pipe(
  v.partial(
    v.object({
      runs_per_item: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      pass_threshold: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ExecutionPolicyCompareSchema = v.InferOutput<typeof ExecutionPolicyCompareSchema>

export const JsonListStringCompareSchema = v.pipe(
  v.union([v.object({}), v.array(v.object({})), v.string()]),
  v.metadata({ readOnly: true }),
)

export type JsonListStringCompareSchema = v.InferOutput<typeof JsonListStringCompareSchema>

export const ValueEntryCompareSchema = v.pipe(
  v.partial(
    v.object({
      value: v.number(),
      reason: v.string(),
      category_name: v.string(),
      source: v.picklist(['ui', 'sdk', 'online_scoring']),
      last_updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      span_type: v.string(),
      span_id: v.string(),
      source_queue_id: v.string(),
      author: v.string(),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ValueEntryCompareSchema = v.InferOutput<typeof ValueEntryCompareSchema>

export const FeedbackScoreCompareSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    category_name: v.optional(v.string()),
    value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
    reason: v.optional(v.string()),
    source: v.picklist(['ui', 'sdk', 'online_scoring']),
    source_queue_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    value_by_author: v.optional(
      v.pipe(v.record(v.string(), ValueEntryCompareSchema), v.metadata({ readOnly: true })),
    ),
  }),
  v.metadata({ readOnly: true }),
)

export type FeedbackScoreCompareSchema = v.InferOutput<typeof FeedbackScoreCompareSchema>

export const ExperimentItemCompareSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    experiment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    dataset_item_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    trace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    project_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    input: v.optional(JsonListStringCompareSchema),
    output: v.optional(JsonListStringCompareSchema),
    trace_metadata: v.optional(JsonListStringCompareSchema),
    feedback_scores: v.optional(
      v.pipe(v.array(FeedbackScoreCompareSchema), v.metadata({ readOnly: true })),
    ),
    comments: v.optional(v.pipe(v.array(CommentCompareSchema), v.metadata({ readOnly: true }))),
    total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    duration: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
    usage: v.optional(
      v.pipe(
        v.record(
          v.string(),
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
            v.metadata({ readOnly: true }),
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    trace_visibility_mode: v.optional(
      v.pipe(v.picklist(['default', 'hidden']), v.metadata({ readOnly: true })),
    ),
    description: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    execution_policy: v.optional(ExecutionPolicyCompareSchema),
    assertion_results: v.optional(
      v.pipe(v.array(AssertionResultCompareSchema), v.metadata({ readOnly: true })),
    ),
    status: v.optional(v.pipe(v.picklist(['passed', 'failed']), v.metadata({ readOnly: true }))),
    dataset_item_data: v.optional(JsonNodeSchema),
  }),
  v.metadata({ readOnly: true }),
)

export type ExperimentItemCompareSchema = v.InferOutput<typeof ExperimentItemCompareSchema>

export const ExperimentRunSummaryCompareSchema = v.pipe(
  v.partial(
    v.object({
      passed_runs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      total_runs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      status: v.picklist(['passed', 'failed']),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ExperimentRunSummaryCompareSchema = v.InferOutput<
  typeof ExperimentRunSummaryCompareSchema
>

export const DatasetItemCompareSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      ),
    ),
  ),
  dataset_item_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  source: v.picklist(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  evaluators: v.optional(v.array(EvaluatorItemCompareSchema)),
  execution_policy: v.optional(ExecutionPolicyCompareSchema),
  experiment_items: v.optional(
    v.pipe(v.array(ExperimentItemCompareSchema), v.metadata({ readOnly: true })),
  ),
  run_summaries_by_experiment: v.optional(
    v.pipe(v.record(v.string(), ExperimentRunSummaryCompareSchema), v.metadata({ readOnly: true })),
  ),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type DatasetItemCompareSchema = v.InferOutput<typeof DatasetItemCompareSchema>

export const DatasetItemPageCompareSchema = v.partial(
  v.object({
    content: v.array(DatasetItemCompareSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    columns: v.pipe(
      v.array(ColumnCompareSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    sortableBy: v.array(v.string()),
  }),
)

export type DatasetItemPageCompareSchema = v.InferOutput<typeof DatasetItemPageCompareSchema>

export const DatasetVersionSummaryPublicSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the version'),
      ),
      version_hash: v.pipe(v.string(), v.description('Hash of the version content')),
      version_name: v.pipe(
        v.string(),
        v.description("Sequential version name formatted as 'v1', 'v2', etc."),
      ),
      change_description: v.pipe(
        v.string(),
        v.description('Description of changes in this version'),
      ),
      tags: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.description('Tags associated with this version'))),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Tags associated with this version'),
      ),
    }),
  ),
  v.description('Summary of the latest dataset version'),
  v.metadata({ readOnly: true }),
)

export type DatasetVersionSummaryPublicSchema = v.InferOutput<
  typeof DatasetVersionSummaryPublicSchema
>

export const DatasetPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  type: v.optional(v.picklist(['dataset', 'evaluation_suite'])),
  visibility: v.optional(v.picklist(['private', 'public'])),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  experiment_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  dataset_items_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  optimization_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  most_recent_experiment_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_created_experiment_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  most_recent_optimization_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_created_optimization_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['unknown', 'processing', 'completed', 'failed']),
      v.metadata({ readOnly: true }),
    ),
  ),
  latest_version: v.optional(DatasetVersionSummaryPublicSchema),
})

export type DatasetPublicSchema = v.InferOutput<typeof DatasetPublicSchema>

export const DatasetPagePublicSchema = v.partial(
  v.object({
    content: v.array(DatasetPublicSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sortableBy: v.array(v.string()),
  }),
)

export type DatasetPagePublicSchema = v.InferOutput<typeof DatasetPagePublicSchema>

export const DatasetIdentifierPublicSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  project_name: v.optional(v.string()),
})

export type DatasetIdentifierPublicSchema = v.InferOutput<typeof DatasetIdentifierPublicSchema>

export const ProjectStatItemObjectPublicSchema = v.partial(
  v.object({ name: v.string(), type: v.picklist(['COUNT', 'PERCENTAGE', 'AVG']) }),
)

export type ProjectStatItemObjectPublicSchema = v.InferOutput<
  typeof ProjectStatItemObjectPublicSchema
>

export const AvgValueStatPublicSchema = v.intersect([
  ProjectStatItemObjectPublicSchema,
  v.partial(v.object({ value: v.number() })),
])

export type AvgValueStatPublicSchema = v.InferOutput<typeof AvgValueStatPublicSchema>

export const CountValueStatPublicSchema = v.intersect([
  ProjectStatItemObjectPublicSchema,
  v.partial(
    v.object({
      value: v.pipe(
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
  ),
])

export type CountValueStatPublicSchema = v.InferOutput<typeof CountValueStatPublicSchema>

export const PercentageValuesPublicSchema = v.partial(
  v.object({ p50: v.number(), p90: v.number(), p99: v.number() }),
)

export type PercentageValuesPublicSchema = v.InferOutput<typeof PercentageValuesPublicSchema>

export const PercentageValueStatPublicSchema = v.intersect([
  ProjectStatItemObjectPublicSchema,
  v.partial(v.object({ value: PercentageValuesPublicSchema })),
])

export type PercentageValueStatPublicSchema = v.InferOutput<typeof PercentageValueStatPublicSchema>

export const ProjectStatsPublicSchema = v.partial(
  v.object({ stats: v.array(ProjectStatItemObjectPublicSchema) }),
)

export type ProjectStatsPublicSchema = v.InferOutput<typeof ProjectStatsPublicSchema>

export const DatasetExportJobPublicSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    dataset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    dataset_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
    status: v.pipe(
      v.picklist(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']),
      v.metadata({ readOnly: true }),
    ),
    file_path: v.pipe(v.string(), v.metadata({ readOnly: true })),
    error_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    viewed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type DatasetExportJobPublicSchema = v.InferOutput<typeof DatasetExportJobPublicSchema>

export const ExperimentItemPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  experiment_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  dataset_item_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  trace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  trace_visibility_mode: v.optional(
    v.pipe(v.picklist(['default', 'hidden']), v.metadata({ readOnly: true })),
  ),
})

export type ExperimentItemPublicSchema = v.InferOutput<typeof ExperimentItemPublicSchema>

export const ExperimentRunSummaryPublicSchema = v.pipe(
  v.partial(
    v.object({
      passed_runs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      total_runs: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      status: v.picklist(['passed', 'failed']),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ExperimentRunSummaryPublicSchema = v.InferOutput<
  typeof ExperimentRunSummaryPublicSchema
>

export const DatasetItemPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
      ),
    ),
  ),
  dataset_item_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Deprecated.\nAlways equals 'id'.\nRetained for backward compatibility and will be removed in a future version\n",
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  source: v.picklist(['manual', 'trace', 'span', 'sdk']),
  data: JsonNodeSchema,
  description: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  evaluators: v.optional(v.array(EvaluatorItemPublicSchema)),
  execution_policy: v.optional(ExecutionPolicyPublicSchema),
  experiment_items: v.optional(
    v.pipe(v.array(ExperimentItemPublicSchema), v.metadata({ readOnly: true })),
  ),
  run_summaries_by_experiment: v.optional(
    v.pipe(v.record(v.string(), ExperimentRunSummaryPublicSchema), v.metadata({ readOnly: true })),
  ),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type DatasetItemPublicSchema = v.InferOutput<typeof DatasetItemPublicSchema>

export const ColumnPublicSchema = v.partial(
  v.object({
    name: v.string(),
    types: v.pipe(
      v.array(v.picklist(['string', 'number', 'object', 'boolean', 'array', 'null'])),
      v.check((input) => new Set(input).size === input.length),
    ),
    filter_field_prefix: v.string(),
    filterField: v.pipe(
      v.string(),
      v.description('The field to use for filtering'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ColumnPublicSchema = v.InferOutput<typeof ColumnPublicSchema>

export const DatasetItemPagePublicSchema = v.partial(
  v.object({
    content: v.array(DatasetItemPublicSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    columns: v.pipe(
      v.array(ColumnPublicSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
    sortableBy: v.array(v.string()),
  }),
)

export type DatasetItemPagePublicSchema = v.InferOutput<typeof DatasetItemPagePublicSchema>

export const ColumnSchema = v.partial(
  v.object({
    name: v.string(),
    types: v.pipe(
      v.array(v.picklist(['string', 'number', 'object', 'boolean', 'array', 'null'])),
      v.check((input) => new Set(input).size === input.length),
    ),
    filter_field_prefix: v.string(),
    filterField: v.pipe(
      v.string(),
      v.description('The field to use for filtering'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ColumnSchema = v.InferOutput<typeof ColumnSchema>

export const PageColumnsSchema = v.partial(v.object({ columns: v.array(ColumnSchema) }))

export type PageColumnsSchema = v.InferOutput<typeof PageColumnsSchema>

export const ChunkedOutputJsonNodeSchema = v.partial(
  v.object({ type: v.partial(v.object({ typeName: v.string() })), closed: v.boolean() }),
)

export type ChunkedOutputJsonNodeSchema = v.InferOutput<typeof ChunkedOutputJsonNodeSchema>

export const DatasetExperimentItemStreamRequestSchema = v.object({
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Dataset ID. Set this or dataset_name'),
    ),
  ),
  dataset_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
      v.description('Dataset name. Set this or dataset_id'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
      v.description('Project of the dataset, used with dataset_name'),
    ),
  ),
  dataset_versions: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
            ),
          ),
        ),
        v.minLength(1),
        v.maxLength(20),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        "Dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Returns 404 if any version does not exist",
      ),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'JSON array of dataset item filters, evaluated against the newest version of each item that the experiments reference',
      ),
    ),
  ),
  limit: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2000),
      ),
      2000,
    ),
    v.description('Maximum number of experiment items to return'),
  ),
  last_retrieved_experiment_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional hint: experiment_id of the last experiment item received. Used only if that item was deleted, to resume from the start of its experiment instead of from the start of the stream. Requires last_retrieved_id',
      ),
    ),
  ),
  last_retrieved_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('id of the last experiment item received'),
    ),
  ),
  truncate: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Truncate image included in either input, output or metadata'),
  ),
})

export type DatasetExperimentItemStreamRequestSchema = v.InferOutput<
  typeof DatasetExperimentItemStreamRequestSchema
>

export const DatasetItemStreamRequestSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  last_retrieved_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  steam_limit: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2000),
    ),
  ),
  dataset_version: v.optional(v.string()),
  project_name: v.optional(v.string()),
  filters: v.optional(v.string()),
})

export type DatasetItemStreamRequestSchema = v.InferOutput<typeof DatasetItemStreamRequestSchema>

export const DatasetUpdateSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  visibility: v.optional(v.picklist(['private', 'public'])),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
})

export type DatasetUpdateSchema = v.InferOutput<typeof DatasetUpdateSchema>

export const DatasetVersionDiffStatsSchema = v.partial(
  v.object({
    itemsAdded: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    itemsModified: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    itemsDeleted: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    itemsUnchanged: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type DatasetVersionDiffStatsSchema = v.InferOutput<typeof DatasetVersionDiffStatsSchema>

export const DatasetVersionDiffSchema = v.partial(
  v.object({
    from_version: v.string(),
    to_version: v.string(),
    statistics: DatasetVersionDiffStatsSchema,
  }),
)

export type DatasetVersionDiffSchema = v.InferOutput<typeof DatasetVersionDiffSchema>

export const DatasetVersionTagSchema = v.object({
  tag: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
})

export type DatasetVersionTagSchema = v.InferOutput<typeof DatasetVersionTagSchema>

export const DatasetVersionPagePublicSchema = v.partial(
  v.object({
    content: v.array(DatasetVersionPublicSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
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

export type DatasetVersionPagePublicSchema = v.InferOutput<typeof DatasetVersionPagePublicSchema>

export const DatasetVersionRestorePublicSchema = v.object({
  version_ref: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Version hash or tag to restore from'),
  ),
})

export type DatasetVersionRestorePublicSchema = v.InferOutput<
  typeof DatasetVersionRestorePublicSchema
>

export const DatasetVersionRetrieveRequestPublicSchema = v.object({
  version_name: v.pipe(
    v.pipe(v.string(), v.regex(/^v\d+$/), v.minCodePoints(1)),
    v.description("Version name in format 'vN' (e.g., 'v1', 'v373')"),
    v.metadata({ examples: ['v1'] }),
  ),
})

export type DatasetVersionRetrieveRequestPublicSchema = v.InferOutput<
  typeof DatasetVersionRetrieveRequestPublicSchema
>

export const DatasetVersionUpdatePublicSchema = v.partial(
  v.object({
    change_description: v.pipe(
      v.string(),
      v.description('Optional description of changes in this version'),
      v.metadata({ examples: ['Updated baseline version'] }),
    ),
    tags_to_add: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Optional list of tags to add to this version'),
            v.metadata({ examples: ['["production","reviewed"]'] }),
          ),
        ),
        v.minLength(0),
        v.maxLength(100),
      ),
      v.description('Optional list of tags to add to this version'),
      v.metadata({ examples: [['production', 'reviewed']] }),
    ),
  }),
)

export type DatasetVersionUpdatePublicSchema = v.InferOutput<
  typeof DatasetVersionUpdatePublicSchema
>

export const EnvironmentSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
  color: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20))),
  position: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchema>

export const EnvironmentWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
  color: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20))),
  position: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type EnvironmentWriteSchema = v.InferOutput<typeof EnvironmentWriteSchema>

export const EnvironmentPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
  color: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20))),
  position: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type EnvironmentPublicSchema = v.InferOutput<typeof EnvironmentPublicSchema>

export const EnvironmentPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(EnvironmentPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type EnvironmentPagePublicSchema = v.InferOutput<typeof EnvironmentPagePublicSchema>

export const EnvironmentUpdateSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
    description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
    color: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20)),
    position: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EnvironmentUpdateSchema = v.InferOutput<typeof EnvironmentUpdateSchema>

export const ExperimentScoreSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.number(),
})

export type ExperimentScoreSchema = v.InferOutput<typeof ExperimentScoreSchema>

export const ExperimentUpdateSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
    metadata: JsonNodeSchema,
    tags: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags'),
    ),
    tags_to_add: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags to add'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags to add'),
    ),
    tags_to_remove: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags to remove'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags to remove'),
    ),
    type: v.picklist(['regular', 'trial', 'mini-batch', 'mutation']),
    status: v.pipe(
      v.picklist(['running', 'completed', 'cancelled', 'failed']),
      v.description('The status of the experiment'),
    ),
    experiment_scores: v.array(ExperimentScoreSchema),
  }),
)

export type ExperimentUpdateSchema = v.InferOutput<typeof ExperimentUpdateSchema>

export const ExperimentBatchUpdateSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('List of experiment IDs to update (max 1000)'),
          ),
        ),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of experiment IDs to update (max 1000)'),
    ),
    update: ExperimentUpdateSchema,
    merge_tags: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, merge tags with existing tags instead of replacing them. Default: false',
        ),
      ),
    ),
  }),
  v.description('Request to batch update multiple experiments'),
)

export type ExperimentBatchUpdateSchema = v.InferOutput<typeof ExperimentBatchUpdateSchema>

export const IdsHolderSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type IdsHolderSchema = v.InferOutput<typeof IdsHolderSchema>

export const AssertionScoreAverageSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.minCodePoints(1)), value: v.number() }),
  v.description(
    'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
  ),
  v.metadata({ readOnly: true }),
)

export type AssertionScoreAverageSchema = v.InferOutput<typeof AssertionScoreAverageSchema>

export const PercentageValuesSchema = v.partial(
  v.object({ p50: v.number(), p90: v.number(), p99: v.number() }),
)

export type PercentageValuesSchema = v.InferOutput<typeof PercentageValuesSchema>

export const PromptVersionLinkSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  commit: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  version_number: v.optional(
    v.pipe(
      v.string(),
      v.description('sequential version number in the format v<N>; null for masks'),
      v.metadata({ readOnly: true }),
    ),
  ),
  prompt_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  prompt_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type PromptVersionLinkSchema = v.InferOutput<typeof PromptVersionLinkSchema>

export const ExperimentSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataset_name: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      ),
    ),
  ),
  name: v.optional(v.string()),
  metadata: v.optional(JsonListStringSchema),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
      v.minLength(0),
      v.maxLength(50),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  type: v.optional(v.picklist(['regular', 'trial', 'mini-batch', 'mutation'])),
  evaluation_method: v.optional(v.picklist(['dataset', 'evaluation_suite'])),
  optimization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAverageSchema), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.pipe(v.array(CommentSchema), v.metadata({ readOnly: true }))),
  trace_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  dataset_item_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  duration: v.optional(PercentageValuesSchema),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  total_estimated_cost_avg: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  usage: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  status: v.optional(v.picklist(['running', 'completed', 'cancelled', 'failed'])),
  finished_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the run stopped producing items. Unset while it may still produce more, whatever its status',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  experiment_scores: v.optional(v.array(ExperimentScoreSchema)),
  prompt_version: v.optional(PromptVersionLinkSchema),
  prompt_versions: v.optional(v.array(PromptVersionLinkSchema)),
  dataset_version_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      ),
    ),
  ),
  dataset_version_summary: v.optional(DatasetVersionSummarySchema),
  pass_rate: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  passed_count: v.optional(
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
        'Number of items that passed for test suite experiments. Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  total_count: v.optional(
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
        'Total number of items for test suite experiments. Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  assertion_scores: v.optional(
    v.pipe(
      v.array(AssertionScoreAverageSchema),
      v.description(
        'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ExperimentSchema = v.InferOutput<typeof ExperimentSchema>

export const ExperimentScoreWriteSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.number(),
})

export type ExperimentScoreWriteSchema = v.InferOutput<typeof ExperimentScoreWriteSchema>

export const JsonListStringWriteSchema = v.union([v.object({}), v.array(v.object({})), v.string()])

export type JsonListStringWriteSchema = v.InferOutput<typeof JsonListStringWriteSchema>

export const PromptVersionLinkWriteSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type PromptVersionLinkWriteSchema = v.InferOutput<typeof PromptVersionLinkWriteSchema>

export const ExperimentWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataset_name: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      ),
    ),
  ),
  name: v.optional(v.string()),
  metadata: v.optional(JsonListStringWriteSchema),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
      v.minLength(0),
      v.maxLength(50),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  type: v.optional(v.picklist(['regular', 'trial', 'mini-batch', 'mutation'])),
  evaluation_method: v.optional(v.picklist(['dataset', 'evaluation_suite'])),
  optimization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  status: v.optional(v.picklist(['running', 'completed', 'cancelled', 'failed'])),
  experiment_scores: v.optional(v.array(ExperimentScoreWriteSchema)),
  prompt_version: v.optional(PromptVersionLinkWriteSchema),
  prompt_versions: v.optional(v.array(PromptVersionLinkWriteSchema)),
  dataset_version_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      ),
    ),
  ),
})

export type ExperimentWriteSchema = v.InferOutput<typeof ExperimentWriteSchema>

export const ExperimentItemsBatchSchema = v.object({
  experiment_items: v.pipe(
    v.array(ExperimentItemSchema),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type ExperimentItemsBatchSchema = v.InferOutput<typeof ExperimentItemsBatchSchema>

export const ExperimentItemsDeleteSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type ExperimentItemsDeleteSchema = v.InferOutput<typeof ExperimentItemsDeleteSchema>

export const DeleteIdsHolderSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
})

export type DeleteIdsHolderSchema = v.InferOutput<typeof DeleteIdsHolderSchema>

export const ExperimentInfoSchema = v.partial(
  v.object({
    experiment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    prompt_index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total_items: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ExperimentInfoSchema = v.InferOutput<typeof ExperimentInfoSchema>

export const ExperimentExecutionResponseSchema = v.partial(
  v.object({
    experiments: v.array(ExperimentInfoSchema),
    total_items: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ExperimentExecutionResponseSchema = v.InferOutput<
  typeof ExperimentExecutionResponseSchema
>

export const PromptVariantSchema = v.object({
  model: v.pipe(v.string(), v.minCodePoints(1)),
  messages: v.pipe(v.array(MessageSchema), v.minLength(1)),
  configs: v.optional(v.record(v.string(), JsonNodeSchema)),
  prompt_versions: v.optional(v.array(PromptVersionLinkSchema)),
  experiment_name: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
})

export type PromptVariantSchema = v.InferOutput<typeof PromptVariantSchema>

export const ExperimentExecutionRequestSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  dataset_version_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  prompts: v.pipe(v.array(PromptVariantSchema), v.minLength(1)),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(150),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataset_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  version_hash: v.optional(v.string()),
  prompt_versions: v.optional(v.array(PromptVersionLinkSchema)),
  selected_rule_ids: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  ),
  filters: v.optional(v.string()),
})

export type ExperimentExecutionRequestSchema = v.InferOutput<
  typeof ExperimentExecutionRequestSchema
>

export const AnnotationQueueReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Annotation queue ID'),
    ),
    name: v.pipe(v.string(), v.description('Annotation queue name')),
  }),
  v.description('Annotation queue reference with ID and name'),
  v.metadata({ readOnly: true }),
)

export type AnnotationQueueReferenceSchema = v.InferOutput<typeof AnnotationQueueReferenceSchema>

export const CheckSchema = v.partial(
  v.object({
    name: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    result: v.picklist(['passed', 'failed']),
  }),
)

export type CheckSchema = v.InferOutput<typeof CheckSchema>

export const ErrorInfoSchema = v.object({
  exception_type: v.pipe(v.string(), v.minCodePoints(1)),
  message: v.optional(v.string()),
  traceback: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ErrorInfoSchema = v.InferOutput<typeof ErrorInfoSchema>

export const GuardrailsValidationSchema = v.pipe(
  v.partial(
    v.object({
      span_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      checks: v.array(CheckSchema),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type GuardrailsValidationSchema = v.InferOutput<typeof GuardrailsValidationSchema>

export const ExperimentItemReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Experiment ID'),
    ),
    name: v.pipe(v.string(), v.description('Experiment name')),
    dataset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Dataset ID'),
    ),
    dataset_item_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Dataset Item ID'),
    ),
  }),
  v.description('Experiment reference with ID, name, dataset ID, and dataset item ID'),
  v.metadata({ readOnly: true }),
)

export type ExperimentItemReferenceSchema = v.InferOutput<typeof ExperimentItemReferenceSchema>

export const TraceSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.string()),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringSchema),
  output: v.optional(JsonListStringSchema),
  metadata: v.optional(JsonListStringSchema),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  error_info: v.optional(ErrorInfoSchema),
  usage: v.optional(
    v.pipe(
      v.record(
        v.string(),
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
          v.metadata({ readOnly: true }),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feedback_scores: v.optional(v.pipe(v.array(FeedbackScoreSchema), v.metadata({ readOnly: true }))),
  span_feedback_scores: v.optional(
    v.pipe(
      v.array(FeedbackScoreSchema),
      v.description(
        'Aggregated feedback scores from all spans in this trace, averaged by score name',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  comments: v.optional(v.pipe(v.array(CommentSchema), v.metadata({ readOnly: true }))),
  guardrails_validations: v.optional(
    v.pipe(v.array(GuardrailsValidationSchema), v.metadata({ readOnly: true })),
  ),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  span_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  duration: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  thread_id: v.optional(v.string()),
  visibility_mode: v.optional(
    v.pipe(v.picklist(['default', 'hidden']), v.metadata({ readOnly: true })),
  ),
  llm_span_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  has_tool_spans: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  providers: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'List of unique provider names from all spans in this trace, sorted alphabetically',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      v.description(
        'List of unique provider names from all spans in this trace, sorted alphabetically',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  experiment: v.optional(ExperimentItemReferenceSchema),
  annotation_queues: v.optional(
    v.pipe(
      v.array(AnnotationQueueReferenceSchema),
      v.description('Annotation queues this trace is currently an item of'),
      v.metadata({ readOnly: true }),
    ),
  ),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type TraceSchema = v.InferOutput<typeof TraceSchema>

export const SpanSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  parent_span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringSchema),
  output: v.optional(JsonListStringSchema),
  metadata: v.optional(JsonListStringSchema),
  model: v.optional(v.string()),
  provider: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  usage: v.optional(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  ),
  error_info: v.optional(ErrorInfoSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feedback_scores: v.optional(v.pipe(v.array(FeedbackScoreSchema), v.metadata({ readOnly: true }))),
  comments: v.optional(v.pipe(v.array(CommentSchema), v.metadata({ readOnly: true }))),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.minValue(0))),
  total_estimated_cost_version: v.optional(v.string()),
  duration: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type SpanSchema = v.InferOutput<typeof SpanSchema>

export const ExperimentItemBulkRecordSchema = v.object({
  dataset_item_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  evaluate_task_result: v.optional(JsonListStringSchema),
  trace: v.optional(TraceSchema),
  spans: v.optional(v.pipe(v.array(SpanSchema), v.minLength(0), v.maxLength(100))),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreSchema), v.minLength(0), v.maxLength(100)),
  ),
})

export type ExperimentItemBulkRecordSchema = v.InferOutput<typeof ExperimentItemBulkRecordSchema>

export const ExperimentItemBulkUploadSchema = v.object({
  experiment_name: v.pipe(v.string(), v.minCodePoints(1)),
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  experiment_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
      ),
    ),
  ),
  items: v.pipe(v.array(ExperimentItemBulkRecordSchema), v.minLength(1), v.maxLength(1000)),
})

export type ExperimentItemBulkUploadSchema = v.InferOutput<typeof ExperimentItemBulkUploadSchema>

export const ErrorInfoExperimentItemBulkWriteViewSchema = v.object({
  exception_type: v.pipe(v.string(), v.minCodePoints(1)),
  message: v.optional(v.string()),
  traceback: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ErrorInfoExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof ErrorInfoExperimentItemBulkWriteViewSchema
>

export const JsonListStringExperimentItemBulkWriteViewSchema = v.union([
  v.object({}),
  v.array(v.object({})),
  v.string(),
])

export type JsonListStringExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof JsonListStringExperimentItemBulkWriteViewSchema
>

export const TraceExperimentItemBulkWriteViewSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    project_name: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
          v.minCodePoints(0),
          v.maxCodePoints(150),
        ),
        v.description('If null, the default project is used'),
      ),
    ),
    name: v.optional(v.string()),
    start_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    input: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
    output: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
    metadata: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    error_info: v.optional(ErrorInfoExperimentItemBulkWriteViewSchema),
    last_updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
    thread_id: v.optional(v.string()),
    source: v.optional(
      v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
    ),
    environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
  }),
  v.description(
    'Please provide either none, only one of evaluate_task_result or trace, but never both',
  ),
)

export type TraceExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof TraceExperimentItemBulkWriteViewSchema
>

export const SpanExperimentItemBulkWriteViewSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  parent_span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
  output: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
  metadata: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
  model: v.optional(v.string()),
  provider: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  usage: v.optional(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  ),
  error_info: v.optional(ErrorInfoExperimentItemBulkWriteViewSchema),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.minValue(0))),
  total_estimated_cost_version: v.optional(v.string()),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type SpanExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof SpanExperimentItemBulkWriteViewSchema
>

export const ValueEntryExperimentItemBulkWriteViewSchema = v.pipe(
  v.partial(
    v.object({
      value: v.number(),
      reason: v.string(),
      category_name: v.string(),
      source: v.picklist(['ui', 'sdk', 'online_scoring']),
      last_updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      span_type: v.string(),
      span_id: v.string(),
      source_queue_id: v.string(),
      author: v.string(),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ValueEntryExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof ValueEntryExperimentItemBulkWriteViewSchema
>

export const FeedbackScoreExperimentItemBulkWriteViewSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  category_name: v.optional(v.string()),
  value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
  reason: v.optional(v.string()),
  source: v.picklist(['ui', 'sdk', 'online_scoring']),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  value_by_author: v.optional(
    v.pipe(
      v.record(v.string(), ValueEntryExperimentItemBulkWriteViewSchema),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type FeedbackScoreExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof FeedbackScoreExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = v.object({
  dataset_item_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  evaluate_task_result: v.optional(JsonListStringExperimentItemBulkWriteViewSchema),
  trace: v.optional(TraceExperimentItemBulkWriteViewSchema),
  spans: v.optional(
    v.pipe(v.array(SpanExperimentItemBulkWriteViewSchema), v.minLength(0), v.maxLength(100)),
  ),
  feedback_scores: v.optional(
    v.pipe(
      v.array(FeedbackScoreExperimentItemBulkWriteViewSchema),
      v.minLength(0),
      v.maxLength(100),
    ),
  ),
})

export type ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema
>

export const ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = v.object({
  experiment_name: v.pipe(v.string(), v.minCodePoints(1)),
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  experiment_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional experiment ID. If provided, items will be added to the existing experiment and experimentName will be ignored. If not provided or experiment with that ID doesn't exist, a new experiment will be created with the given experimentName",
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'Project for traces auto-created from items that provide evaluate_task_result (i.e. without an explicit trace). If null, the default project is used; relying on this fallback is deprecated, please provide project_name explicitly.',
      ),
    ),
  ),
  items: v.pipe(
    v.array(ExperimentItemBulkRecordExperimentItemBulkWriteViewSchema),
    v.minLength(1),
    v.maxLength(1000),
  ),
})

export type ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema = v.InferOutput<
  typeof ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema
>

export const AssertionScoreAveragePublicSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.minCodePoints(1)), value: v.number() }),
  v.description(
    'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
  ),
  v.metadata({ readOnly: true }),
)

export type AssertionScoreAveragePublicSchema = v.InferOutput<
  typeof AssertionScoreAveragePublicSchema
>

export const CommentPublicSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    text: v.pipe(v.string(), v.minCodePoints(1)),
    source_queue_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ readOnly: true }),
)

export type CommentPublicSchema = v.InferOutput<typeof CommentPublicSchema>

export const JsonListStringPublicSchema = v.union([v.object({}), v.array(v.object({})), v.string()])

export type JsonListStringPublicSchema = v.InferOutput<typeof JsonListStringPublicSchema>

export const ExperimentScorePublicSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.number(),
})

export type ExperimentScorePublicSchema = v.InferOutput<typeof ExperimentScorePublicSchema>

export const PromptVersionLinkPublicSchema = v.partial(
  v.object({
    prompt_version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    commit: v.string(),
    prompt_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    prompt_name: v.string(),
  }),
)

export type PromptVersionLinkPublicSchema = v.InferOutput<typeof PromptVersionLinkPublicSchema>

export const ExperimentPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  dataset_name: v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      ),
    ),
  ),
  name: v.optional(v.string()),
  metadata: v.optional(JsonListStringPublicSchema),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
      v.minLength(0),
      v.maxLength(50),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  type: v.optional(v.picklist(['regular', 'trial', 'mini-batch', 'mutation'])),
  evaluation_method: v.optional(v.picklist(['dataset', 'evaluation_suite'])),
  optimization_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAveragePublicSchema), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.pipe(v.array(CommentPublicSchema), v.metadata({ readOnly: true }))),
  trace_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  dataset_item_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  duration: v.optional(PercentageValuesPublicSchema),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  total_estimated_cost_avg: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  usage: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  status: v.optional(v.picklist(['running', 'completed', 'cancelled', 'failed'])),
  finished_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the run stopped producing items. Unset while it may still produce more, whatever its status',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  experiment_scores: v.optional(v.array(ExperimentScorePublicSchema)),
  prompt_version: v.optional(PromptVersionLinkPublicSchema),
  prompt_versions: v.optional(v.array(PromptVersionLinkPublicSchema)),
  dataset_version_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'ID of the dataset version this experiment is linked to. If not provided at creation, experiment will be automatically linked to the latest version.',
      ),
    ),
  ),
  dataset_version_summary: v.optional(DatasetVersionSummaryPublicSchema),
  pass_rate: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Pass rate for test suite experiments (0.0-1.0). Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  passed_count: v.optional(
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
        'Number of items that passed for test suite experiments. Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  total_count: v.optional(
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
        'Total number of items for test suite experiments. Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  assertion_scores: v.optional(
    v.pipe(
      v.array(AssertionScoreAveragePublicSchema),
      v.description(
        'Per-assertion average pass rates for test suite experiments. Null for regular experiments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ExperimentPublicSchema = v.InferOutput<typeof ExperimentPublicSchema>

export const ExperimentPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(ExperimentPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type ExperimentPagePublicSchema = v.InferOutput<typeof ExperimentPagePublicSchema>

export const ScoreNamePublicSchema = v.partial(v.object({ name: v.string(), type: v.string() }))

export type ScoreNamePublicSchema = v.InferOutput<typeof ScoreNamePublicSchema>

export const FeedbackScoreNamesPublicSchema = v.partial(
  v.object({ scores: v.array(ScoreNamePublicSchema) }),
)

export type FeedbackScoreNamesPublicSchema = v.InferOutput<typeof FeedbackScoreNamesPublicSchema>

export const GroupContentSchema = v.partial(v.object({ label: v.string() }))

export type GroupContentSchema = v.InferOutput<typeof GroupContentSchema>

export const GroupDetailSchema = v.partial(v.object({ group_sorting: v.array(v.string()) }))

export type GroupDetailSchema = v.InferOutput<typeof GroupDetailSchema>

export const GroupDetailsSchema = v.partial(
  v.object({ groups_details: v.array(GroupDetailSchema) }),
)

export type GroupDetailsSchema = v.InferOutput<typeof GroupDetailsSchema>

export const ExperimentGroupResponseSchema = v.partial(
  v.object({ content: v.record(v.string(), GroupContentSchema), details: GroupDetailsSchema }),
)

export type ExperimentGroupResponseSchema = v.InferOutput<typeof ExperimentGroupResponseSchema>

export const AggregationDataSchema = v.partial(
  v.object({
    experiment_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    trace_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_estimated_cost: v.number(),
    total_estimated_cost_avg: v.number(),
    duration: PercentageValuesSchema,
    feedback_scores: v.array(FeedbackScoreAverageSchema),
    experiment_scores: v.array(FeedbackScoreAverageSchema),
    pass_rate_avg: v.number(),
    passed_count_sum: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_count_sum: v.pipe(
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

export type AggregationDataSchema = v.InferOutput<typeof AggregationDataSchema>

export const GroupContentWithAggregationsSchema = v.partial(
  v.object({ label: v.string(), aggregations: AggregationDataSchema }),
)

export type GroupContentWithAggregationsSchema = v.InferOutput<
  typeof GroupContentWithAggregationsSchema
>

export const ExperimentGroupAggregationsResponseSchema = v.partial(
  v.object({ content: v.record(v.string(), GroupContentWithAggregationsSchema) }),
)

export type ExperimentGroupAggregationsResponseSchema = v.InferOutput<
  typeof ExperimentGroupAggregationsResponseSchema
>

export const ExperimentItemStreamRequestSchema = v.object({
  experiment_name: v.pipe(v.string(), v.minCodePoints(1)),
  limit: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2000),
    ),
  ),
  last_retrieved_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  truncate: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Truncate image included in either input, output or metadata'),
  ),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(150),
    ),
  ),
})

export type ExperimentItemStreamRequestSchema = v.InferOutput<
  typeof ExperimentItemStreamRequestSchema
>

export const ChunkedOutputJsonNodePublicSchema = v.partial(
  v.object({ type: v.partial(v.object({ typeName: v.string() })), closed: v.boolean() }),
)

export type ChunkedOutputJsonNodePublicSchema = v.InferOutput<
  typeof ChunkedOutputJsonNodePublicSchema
>

export const ExperimentStreamRequestPublicSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  limit: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2000),
    ),
  ),
  last_retrieved_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(150),
    ),
  ),
})

export type ExperimentStreamRequestPublicSchema = v.InferOutput<
  typeof ExperimentStreamRequestPublicSchema
>

export const FeedbackSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description('Optional description for the feedback definition'),
      v.metadata({ examples: ['This feedback definition is used to rate response quality'] }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  lastUpdatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  lastUpdatedBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist(['numerical', 'categorical', 'boolean']),
})

export type FeedbackSchema = v.InferOutput<typeof FeedbackSchema>

export const BooleanFeedbackDetailSchema = v.object({
  trueLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for true/1 value'),
    v.metadata({ examples: ['Pass'] }),
  ),
  falseLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for false/0 value'),
    v.metadata({ examples: ['Fail'] }),
  ),
})

export type BooleanFeedbackDetailSchema = v.InferOutput<typeof BooleanFeedbackDetailSchema>

export const BooleanFeedbackDefinitionSchema = v.intersect([
  FeedbackSchema,
  v.partial(
    v.object({
      details: BooleanFeedbackDetailSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type BooleanFeedbackDefinitionSchema = v.InferOutput<typeof BooleanFeedbackDefinitionSchema>

export const CategoricalFeedbackDetailSchema = v.object({
  categories: v.record(v.string(), v.number()),
})

export type CategoricalFeedbackDetailSchema = v.InferOutput<typeof CategoricalFeedbackDetailSchema>

export const CategoricalFeedbackDefinitionSchema = v.intersect([
  FeedbackSchema,
  v.partial(
    v.object({
      details: CategoricalFeedbackDetailSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type CategoricalFeedbackDefinitionSchema = v.InferOutput<
  typeof CategoricalFeedbackDefinitionSchema
>

export const NumericalFeedbackDetailSchema = v.object({ max: v.number(), min: v.number() })

export type NumericalFeedbackDetailSchema = v.InferOutput<typeof NumericalFeedbackDetailSchema>

export const NumericalFeedbackDefinitionSchema = v.intersect([
  FeedbackSchema,
  v.partial(
    v.object({
      details: NumericalFeedbackDetailSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type NumericalFeedbackDefinitionSchema = v.InferOutput<
  typeof NumericalFeedbackDefinitionSchema
>

export const FeedbackCreateSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description('Optional description for the feedback definition'),
      v.metadata({ examples: ['This feedback definition is used to rate response quality'] }),
    ),
  ),
  type: v.picklist(['numerical', 'categorical', 'boolean']),
})

export type FeedbackCreateSchema = v.InferOutput<typeof FeedbackCreateSchema>

export const BooleanFeedbackDetailCreateSchema = v.object({
  trueLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for true/1 value'),
    v.metadata({ examples: ['Pass'] }),
  ),
  falseLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for false/0 value'),
    v.metadata({ examples: ['Fail'] }),
  ),
})

export type BooleanFeedbackDetailCreateSchema = v.InferOutput<
  typeof BooleanFeedbackDetailCreateSchema
>

export const BooleanFeedbackDefinitionCreateSchema = v.intersect([
  FeedbackCreateSchema,
  v.partial(v.object({ details: BooleanFeedbackDetailCreateSchema })),
])

export type BooleanFeedbackDefinitionCreateSchema = v.InferOutput<
  typeof BooleanFeedbackDefinitionCreateSchema
>

export const CategoricalFeedbackDetailCreateSchema = v.object({
  categories: v.record(v.string(), v.number()),
})

export type CategoricalFeedbackDetailCreateSchema = v.InferOutput<
  typeof CategoricalFeedbackDetailCreateSchema
>

export const CategoricalFeedbackDefinitionCreateSchema = v.intersect([
  FeedbackCreateSchema,
  v.partial(v.object({ details: CategoricalFeedbackDetailCreateSchema })),
])

export type CategoricalFeedbackDefinitionCreateSchema = v.InferOutput<
  typeof CategoricalFeedbackDefinitionCreateSchema
>

export const NumericalFeedbackDetailCreateSchema = v.object({ max: v.number(), min: v.number() })

export type NumericalFeedbackDetailCreateSchema = v.InferOutput<
  typeof NumericalFeedbackDetailCreateSchema
>

export const NumericalFeedbackDefinitionCreateSchema = v.intersect([
  FeedbackCreateSchema,
  v.partial(v.object({ details: NumericalFeedbackDetailCreateSchema })),
])

export type NumericalFeedbackDefinitionCreateSchema = v.InferOutput<
  typeof NumericalFeedbackDefinitionCreateSchema
>

export const FeedbackPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description('Optional description for the feedback definition'),
      v.metadata({ examples: ['This feedback definition is used to rate response quality'] }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  lastUpdatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  lastUpdatedBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist(['numerical', 'categorical', 'boolean']),
})

export type FeedbackPublicSchema = v.InferOutput<typeof FeedbackPublicSchema>

export const BooleanFeedbackDetailPublicSchema = v.object({
  trueLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for true/1 value'),
    v.metadata({ examples: ['Pass'] }),
  ),
  falseLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for false/0 value'),
    v.metadata({ examples: ['Fail'] }),
  ),
})

export type BooleanFeedbackDetailPublicSchema = v.InferOutput<
  typeof BooleanFeedbackDetailPublicSchema
>

export const BooleanFeedbackDefinitionPublicSchema = v.intersect([
  FeedbackPublicSchema,
  v.partial(
    v.object({
      details: BooleanFeedbackDetailPublicSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type BooleanFeedbackDefinitionPublicSchema = v.InferOutput<
  typeof BooleanFeedbackDefinitionPublicSchema
>

export const CategoricalFeedbackDetailPublicSchema = v.object({
  categories: v.record(v.string(), v.number()),
})

export type CategoricalFeedbackDetailPublicSchema = v.InferOutput<
  typeof CategoricalFeedbackDetailPublicSchema
>

export const CategoricalFeedbackDefinitionPublicSchema = v.intersect([
  FeedbackPublicSchema,
  v.partial(
    v.object({
      details: CategoricalFeedbackDetailPublicSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type CategoricalFeedbackDefinitionPublicSchema = v.InferOutput<
  typeof CategoricalFeedbackDefinitionPublicSchema
>

export const FeedbackObjectPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description('Optional description for the feedback definition'),
      v.metadata({ examples: ['This feedback definition is used to rate response quality'] }),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  lastUpdatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  lastUpdatedBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  type: v.picklist(['numerical', 'categorical', 'boolean']),
})

export type FeedbackObjectPublicSchema = v.InferOutput<typeof FeedbackObjectPublicSchema>

export const FeedbackDefinitionPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(FeedbackObjectPublicSchema),
  }),
)

export type FeedbackDefinitionPagePublicSchema = v.InferOutput<
  typeof FeedbackDefinitionPagePublicSchema
>

export const NumericalFeedbackDetailPublicSchema = v.object({ max: v.number(), min: v.number() })

export type NumericalFeedbackDetailPublicSchema = v.InferOutput<
  typeof NumericalFeedbackDetailPublicSchema
>

export const NumericalFeedbackDefinitionPublicSchema = v.intersect([
  FeedbackPublicSchema,
  v.partial(
    v.object({
      details: NumericalFeedbackDetailPublicSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
      last_updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type NumericalFeedbackDefinitionPublicSchema = v.InferOutput<
  typeof NumericalFeedbackDefinitionPublicSchema
>

export const FeedbackUpdateSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description('Optional description for the feedback definition'),
      v.metadata({ examples: ['This feedback definition is used to rate response quality'] }),
    ),
  ),
  type: v.picklist(['numerical', 'categorical', 'boolean']),
})

export type FeedbackUpdateSchema = v.InferOutput<typeof FeedbackUpdateSchema>

export const BooleanFeedbackDetailUpdateSchema = v.object({
  trueLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for true/1 value'),
    v.metadata({ examples: ['Pass'] }),
  ),
  falseLabel: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Label for false/0 value'),
    v.metadata({ examples: ['Fail'] }),
  ),
})

export type BooleanFeedbackDetailUpdateSchema = v.InferOutput<
  typeof BooleanFeedbackDetailUpdateSchema
>

export const BooleanFeedbackDefinitionUpdateSchema = v.intersect([
  FeedbackUpdateSchema,
  v.partial(v.object({ details: BooleanFeedbackDetailUpdateSchema })),
])

export type BooleanFeedbackDefinitionUpdateSchema = v.InferOutput<
  typeof BooleanFeedbackDefinitionUpdateSchema
>

export const CategoricalFeedbackDetailUpdateSchema = v.object({
  categories: v.record(v.string(), v.number()),
})

export type CategoricalFeedbackDetailUpdateSchema = v.InferOutput<
  typeof CategoricalFeedbackDetailUpdateSchema
>

export const CategoricalFeedbackDefinitionUpdateSchema = v.intersect([
  FeedbackUpdateSchema,
  v.partial(v.object({ details: CategoricalFeedbackDetailUpdateSchema })),
])

export type CategoricalFeedbackDefinitionUpdateSchema = v.InferOutput<
  typeof CategoricalFeedbackDefinitionUpdateSchema
>

export const NumericalFeedbackDetailUpdateSchema = v.object({ max: v.number(), min: v.number() })

export type NumericalFeedbackDetailUpdateSchema = v.InferOutput<
  typeof NumericalFeedbackDetailUpdateSchema
>

export const NumericalFeedbackDefinitionUpdateSchema = v.intersect([
  FeedbackUpdateSchema,
  v.partial(v.object({ details: NumericalFeedbackDetailUpdateSchema })),
])

export type NumericalFeedbackDefinitionUpdateSchema = v.InferOutput<
  typeof NumericalFeedbackDefinitionUpdateSchema
>

export const GuardrailTrainingRunSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  model_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  status: v.pipe(
    v.picklist(['queued', 'running', 'completed', 'failed', 'cancelled']),
    v.metadata({ readOnly: true }),
  ),
  status_message: v.optional(
    v.pipe(
      v.string(),
      v.description('Why the run ended failed or cancelled; null otherwise'),
      v.metadata({ readOnly: true }),
    ),
  ),
  attempt: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Which attempt of one training the run is, 1 for the first'),
    v.metadata({ readOnly: true }),
  ),
  finished_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the run reached completed, failed or cancelled; null while it is in flight',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
})

export type GuardrailTrainingRunSchema = v.InferOutput<typeof GuardrailTrainingRunSchema>

export const GuardrailModelSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(v.string(), v.description('Unique in the workspace, ignoring case; never changes')),
  description: v.pipe(
    v.string(),
    v.description('What the model flags: the question its adapter is trained and served on'),
  ),
  serving_run: v.optional(GuardrailTrainingRunSchema),
  latest_run: v.optional(GuardrailTrainingRunSchema),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  created_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
  last_updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  last_updated_by: v.pipe(v.string(), v.metadata({ readOnly: true })),
})

export type GuardrailModelSchema = v.InferOutput<typeof GuardrailModelSchema>

export const GuardrailModelPageSchema = v.partial(
  v.object({
    content: v.array(GuardrailModelSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sortable_by: v.array(v.string()),
  }),
)

export type GuardrailModelPageSchema = v.InferOutput<typeof GuardrailModelPageSchema>

export const GuardrailTrainingRunPageSchema = v.partial(
  v.object({
    content: v.array(GuardrailTrainingRunSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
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

export type GuardrailTrainingRunPageSchema = v.InferOutput<typeof GuardrailTrainingRunPageSchema>

export const GuardrailModelUpdateSchema = v.object({
  description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
})

export type GuardrailModelUpdateSchema = v.InferOutput<typeof GuardrailModelUpdateSchema>

export const GuardrailPolicyRuleSchema = v.pipe(
  v.object({
    type: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  }),
  v.description('At most one rule per type'),
)

export type GuardrailPolicyRuleSchema = v.InferOutput<typeof GuardrailPolicyRuleSchema>

export const GuardrailPolicySchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      ),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description(
      'The SDK names policies by name, so it is unique in the workspace, ignoring case',
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  execution_scope: v.pipe(
    v.optional(v.picklist(['on_request', 'global']), 'on_request'),
    v.description(
      'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
    ),
  ),
  rules: v.pipe(
    v.pipe(v.array(GuardrailPolicyRuleSchema), v.minLength(1)),
    v.description('At most one rule per type'),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type GuardrailPolicySchema = v.InferOutput<typeof GuardrailPolicySchema>

export const GuardrailPolicyRuleWriteSchema = v.pipe(
  v.object({
    type: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  }),
  v.description('At most one rule per type'),
)

export type GuardrailPolicyRuleWriteSchema = v.InferOutput<typeof GuardrailPolicyRuleWriteSchema>

export const GuardrailPolicyWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      ),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description(
      'The SDK names policies by name, so it is unique in the workspace, ignoring case',
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  execution_scope: v.pipe(
    v.optional(v.picklist(['on_request', 'global']), 'on_request'),
    v.description(
      'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
    ),
  ),
  rules: v.pipe(
    v.pipe(v.array(GuardrailPolicyRuleWriteSchema), v.minLength(1)),
    v.description('At most one rule per type'),
  ),
})

export type GuardrailPolicyWriteSchema = v.InferOutput<typeof GuardrailPolicyWriteSchema>

export const GuardrailPolicyRulePublicSchema = v.pipe(
  v.object({
    type: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  }),
  v.description('At most one rule per type'),
)

export type GuardrailPolicyRulePublicSchema = v.InferOutput<typeof GuardrailPolicyRulePublicSchema>

export const GuardrailPolicyPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Optional on create, generated when missing, as for prompts and datasets. Ignored on update, where the path names the policy',
      ),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    v.description(
      'The SDK names policies by name, so it is unique in the workspace, ignoring case',
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  execution_scope: v.pipe(
    v.optional(v.picklist(['on_request', 'global']), 'on_request'),
    v.description(
      'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
    ),
  ),
  rules: v.pipe(
    v.pipe(v.array(GuardrailPolicyRulePublicSchema), v.minLength(1)),
    v.description('At most one rule per type'),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type GuardrailPolicyPublicSchema = v.InferOutput<typeof GuardrailPolicyPublicSchema>

export const GuardrailPolicyPagePublicSchema = v.partial(
  v.object({
    content: v.array(GuardrailPolicyPublicSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sortable_by: v.array(v.string()),
  }),
)

export type GuardrailPolicyPagePublicSchema = v.InferOutput<typeof GuardrailPolicyPagePublicSchema>

export const GuardrailSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  entity_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  secondary_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  result: v.picklist(['passed', 'failed']),
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export type GuardrailSchema = v.InferOutput<typeof GuardrailSchema>

export const GuardrailBatchSchema = v.object({
  guardrails: v.pipe(v.array(GuardrailSchema), v.minLength(1), v.maxLength(1000)),
})

export type GuardrailBatchSchema = v.InferOutput<typeof GuardrailBatchSchema>

export const GuardrailWriteSchema = v.object({
  entity_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  secondary_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  result: v.picklist(['passed', 'failed']),
  config: JsonNodeSchema,
  details: JsonNodeSchema,
})

export type GuardrailWriteSchema = v.InferOutput<typeof GuardrailWriteSchema>

export const GuardrailBatchWriteSchema = v.object({
  guardrails: v.pipe(v.array(GuardrailWriteSchema), v.minLength(1), v.maxLength(1000)),
})

export type GuardrailBatchWriteSchema = v.InferOutput<typeof GuardrailBatchWriteSchema>

export const ValidationResultSchema = v.object({
  validation_passed: v.optional(v.boolean()),
  type: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
  validation_config: JsonNodeSchema,
  validation_details: JsonNodeSchema,
  error: v.optional(
    v.pipe(v.string(), v.description('Set when the check could not run; the entry then passes')),
  ),
})

export type ValidationResultSchema = v.InferOutput<typeof ValidationResultSchema>

export const GuardrailsValidationResponseSchema = v.object({
  validation_passed: v.optional(v.boolean()),
  validations: v.array(ValidationResultSchema),
})

export type GuardrailsValidationResponseSchema = v.InferOutput<
  typeof GuardrailsValidationResponseSchema
>

export const ValidationDescriptorSchema = v.pipe(
  v.object({
    type: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    config: JsonNodeSchema,
  }),
  v.description(
    'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
  ),
)

export type ValidationDescriptorSchema = v.InferOutput<typeof ValidationDescriptorSchema>

export const GuardrailsValidationRequestSchema = v.object({
  text: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      "The text to check, at most 16384 characters as the decision service counts them: on the text's JSON encoding, so the two quotes count, a quote, backslash or line break counts as 2, and any other control or non-ASCII character as 6 (an emoji as 12). In practice about 16,380 characters of English text fit, about 2,730 of text in Cyrillic, Greek, Hebrew, Arabic, Chinese or Japanese, and about 1,365 emoji. A longer text is rejected rather than cut.",
    ),
  ),
  validations: v.pipe(
    v.pipe(v.array(ValidationDescriptorSchema), v.minLength(1), v.maxLength(32)),
    v.description(
      'The checks to run. Together they must fit in 64 questions to the decision service, asked in up to two calls of 32: each PII class and each topic list is one question, prompt injection is one',
    ),
  ),
})

export type GuardrailsValidationRequestSchema = v.InferOutput<
  typeof GuardrailsValidationRequestSchema
>

export const EffortParamSchema = v.partial(
  v.object({ accepted: v.boolean(), levels: v.array(v.string()), default: v.string() }),
)

export type EffortParamSchema = v.InferOutput<typeof EffortParamSchema>

export const FlagParamSchema = v.partial(v.object({ accepted: v.boolean() }))

export type FlagParamSchema = v.InferOutput<typeof FlagParamSchema>

export const NumberParamSchema = v.partial(
  v.object({ accepted: v.boolean(), min: v.number(), max: v.number(), default: v.number() }),
)

export type NumberParamSchema = v.InferOutput<typeof NumberParamSchema>

export const ToolsParamSchema = v.partial(
  v.object({
    chatCompletions: v.picklist(['effortNoneOnly', 'refused']),
    forcedChoice: FlagParamSchema,
  }),
)

export type ToolsParamSchema = v.InferOutput<typeof ToolsParamSchema>

type ModelParamsType = {
  temperature?: v.InferOutput<typeof NumberParamSchema> | undefined
  topP?: v.InferOutput<typeof NumberParamSchema> | undefined
  topK?: v.InferOutput<typeof NumberParamSchema> | undefined
  frequencyPenalty?: v.InferOutput<typeof NumberParamSchema> | undefined
  presencePenalty?: v.InferOutput<typeof NumberParamSchema> | undefined
  maxOutputTokens?: v.InferOutput<typeof NumberParamSchema> | undefined
  stop?: v.InferOutput<typeof FlagParamSchema> | undefined
  seed?: v.InferOutput<typeof FlagParamSchema> | undefined
  effort?: v.InferOutput<typeof EffortParamSchema> | undefined
  tools?: v.InferOutput<typeof ToolsParamSchema> | undefined
  samplingExclusive?: boolean | undefined
  thinksByDefault?: boolean | undefined
  onlyRoute?: string | undefined
  routes?: { [key: string]: ModelParamsType } | undefined
}

export const ModelParamsSchema: v.GenericSchema<ModelParamsType> = v.partial(
  v.object({
    temperature: NumberParamSchema,
    topP: NumberParamSchema,
    topK: NumberParamSchema,
    frequencyPenalty: NumberParamSchema,
    presencePenalty: NumberParamSchema,
    maxOutputTokens: NumberParamSchema,
    stop: FlagParamSchema,
    seed: FlagParamSchema,
    effort: EffortParamSchema,
    tools: ToolsParamSchema,
    samplingExclusive: v.boolean(),
    thinksByDefault: v.boolean(),
    onlyRoute: v.string(),
    routes: v.record(
      v.string(),
      v.lazy(() => ModelParamsSchema),
    ),
  }),
)

export type ModelParamsSchema = v.InferOutput<typeof ModelParamsSchema>

export const CredentialPublicSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
    value: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000))),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
        ),
      ),
    ),
  }),
  v.description(
    "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  ),
)

export type CredentialPublicSchema = v.InferOutput<typeof CredentialPublicSchema>

export const ProviderAuthConfigPublicSchema = v.pipe(
  v.partial(
    v.object({
      token_url: v.pipe(
        v.string(),
        v.description('Auth service URL the credentials are sent to'),
        v.metadata({ examples: ['https://developer.api.example.com/authentication/v1/token'] }),
      ),
      send_as: v.pipe(
        v.picklist(['form', 'json', 'basic']),
        v.description(
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
        ),
      ),
      credentials: v.pipe(
        v.pipe(v.array(CredentialPublicSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
        ),
      ),
      token_field: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
        v.description(
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        ),
        v.metadata({ examples: ['access_token'] }),
      ),
      expires_field: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
        v.description(
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        ),
        v.metadata({ examples: ['expires_in'] }),
      ),
      fallback_ttl_seconds: v.pipe(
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
          v.maxValue(31536000n),
        ),
        v.description(
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
        ),
      ),
    }),
  ),
  v.description(
    'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  ),
)

export type ProviderAuthConfigPublicSchema = v.InferOutput<typeof ProviderAuthConfigPublicSchema>

export const ProviderApiKeyPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider: v.picklist([
    'openai',
    'anthropic',
    'gemini',
    'openrouter',
    'vertex-ai',
    'bedrock',
    'ollama',
    'custom-llm',
    'opik-free',
  ]),
  api_key: v.optional(v.string()),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
  provider_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description(
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
      ),
      v.metadata({ examples: ['ollama'] }),
    ),
  ),
  headers: v.optional(v.record(v.string(), v.string())),
  configuration: v.optional(v.record(v.string(), v.string())),
  base_url: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  auth_config: v.optional(ProviderAuthConfigPublicSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  read_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, this provider is system-managed and cannot be edited or deleted'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ProviderApiKeyPublicSchema = v.InferOutput<typeof ProviderApiKeyPublicSchema>

export const ProviderApiKeyPagePublicSchema = v.partial(
  v.object({
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(ProviderApiKeyPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type ProviderApiKeyPagePublicSchema = v.InferOutput<typeof ProviderApiKeyPagePublicSchema>

export const UnavailableDecisionModelSchema = v.pipe(
  v.partial(v.object({ model: v.string(), region: v.picklist(['global', 'eu', 'us', 'unknown']) })),
  v.description(
    "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
  ),
)

export type UnavailableDecisionModelSchema = v.InferOutput<typeof UnavailableDecisionModelSchema>

export const OpenRouterRegionResponseSchema = v.partial(
  v.object({
    region: v.pipe(
      v.picklist(['global', 'eu', 'us', 'unknown']),
      v.description(
        "Where the workspace's OpenRouter requests go: the host of its OpenRouter provider's base_url, or of the server's default OpenRouter URL when it has none. unknown for a host other than openrouter.ai, eu.openrouter.ai or us.openrouter.ai",
      ),
    ),
    unavailable_decision_models: v.pipe(
      v.array(UnavailableDecisionModelSchema),
      v.description(
        "Decision models the server refuses for this workspace, each with the region that doesn't serve it: the server's decisions URL region or the workspace's region",
      ),
    ),
  }),
)

export type OpenRouterRegionResponseSchema = v.InferOutput<typeof OpenRouterRegionResponseSchema>

export const CredentialSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
    value: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000))),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
        ),
      ),
    ),
  }),
  v.description(
    "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  ),
)

export type CredentialSchema = v.InferOutput<typeof CredentialSchema>

export const ProviderAuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      token_url: v.pipe(
        v.string(),
        v.description('Auth service URL the credentials are sent to'),
        v.metadata({ examples: ['https://developer.api.example.com/authentication/v1/token'] }),
      ),
      send_as: v.pipe(
        v.picklist(['form', 'json', 'basic']),
        v.description(
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
        ),
      ),
      credentials: v.pipe(
        v.pipe(v.array(CredentialSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
        ),
      ),
      token_field: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
        v.description(
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        ),
        v.metadata({ examples: ['access_token'] }),
      ),
      expires_field: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
        v.description(
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        ),
        v.metadata({ examples: ['expires_in'] }),
      ),
      fallback_ttl_seconds: v.pipe(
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
          v.maxValue(31536000n),
        ),
        v.description(
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
        ),
      ),
    }),
  ),
  v.description(
    "Dynamic token auth recipe. Send the '__SECRET__' sentinel as a credential value to keep the stored secret; send an empty object to clear the auth config.",
  ),
)

export type ProviderAuthConfigSchema = v.InferOutput<typeof ProviderAuthConfigSchema>

export const ProviderApiKeySchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  provider: v.picklist([
    'openai',
    'anthropic',
    'gemini',
    'openrouter',
    'vertex-ai',
    'bedrock',
    'ollama',
    'custom-llm',
    'opik-free',
  ]),
  api_key: v.optional(v.string()),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
  provider_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description(
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
      ),
      v.metadata({ examples: ['ollama'] }),
    ),
  ),
  headers: v.optional(v.record(v.string(), v.string())),
  configuration: v.optional(v.record(v.string(), v.string())),
  base_url: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  auth_config: v.optional(ProviderAuthConfigSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  read_only: v.optional(
    v.pipe(
      v.boolean(),
      v.description('If true, this provider is system-managed and cannot be edited or deleted'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ProviderApiKeySchema = v.InferOutput<typeof ProviderApiKeySchema>

export const CredentialWriteSchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
    value: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2000))),
    secret: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Secret values are encrypted at rest and never read back; once true it cannot be unset',
        ),
      ),
    ),
  }),
  v.description(
    "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
  ),
)

export type CredentialWriteSchema = v.InferOutput<typeof CredentialWriteSchema>

export const ProviderAuthConfigWriteSchema = v.pipe(
  v.partial(
    v.object({
      token_url: v.pipe(
        v.string(),
        v.description('Auth service URL the credentials are sent to'),
        v.metadata({ examples: ['https://developer.api.example.com/authentication/v1/token'] }),
      ),
      send_as: v.pipe(
        v.picklist(['form', 'json', 'basic']),
        v.description(
          'How credentials are sent: form body (default), JSON body, or basic auth (client_id/client_secret, or username/password, in an HTTP Basic header; remaining fields in the form body)',
        ),
      ),
      credentials: v.pipe(
        v.pipe(v.array(CredentialWriteSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          "Fields sent to the token URL. Values flagged as secret are write-only: they read back as the '__SECRET__' sentinel",
        ),
      ),
      token_field: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
        v.description(
          'Field holding the token in the reply; dot-path for nested replies. A reply that is the bare token itself (plain text or a JSON string) is used as-is and needs fallback_ttl_seconds',
        ),
        v.metadata({ examples: ['access_token'] }),
      ),
      expires_field: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
        v.description(
          'Field holding the token lifetime in seconds in the reply; dot-path for nested replies',
        ),
        v.metadata({ examples: ['expires_in'] }),
      ),
      fallback_ttl_seconds: v.pipe(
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
          v.maxValue(31536000n),
        ),
        v.description(
          "Lifetime in seconds assumed when the reply doesn't state one, capped at one year; 0 disables caching for such replies. A reply-stated lifetime always wins",
        ),
      ),
    }),
  ),
  v.description(
    'Dynamic token auth recipe. When set, Opik fetches a short-lived bearer from the configured auth service instead of using a static api_key. Only supported for custom providers. Secret credential values read back masked.',
  ),
)

export type ProviderAuthConfigWriteSchema = v.InferOutput<typeof ProviderAuthConfigWriteSchema>

export const ProviderApiKeyWriteSchema = v.object({
  provider: v.picklist([
    'openai',
    'anthropic',
    'gemini',
    'openrouter',
    'vertex-ai',
    'bedrock',
    'ollama',
    'custom-llm',
    'opik-free',
  ]),
  api_key: v.optional(v.string()),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
  provider_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description(
        "Provider name - required for custom LLM and Bedrock providers to uniquely identify them (e.g., 'ollama', 'vllm', 'Bedrock us-east-1'). Must not be blank for custom and Bedrock providers. Should not be set for standard providers (OpenAI, Anthropic, etc.). This requirement is conditional and validation is enforced programmatically.",
      ),
      v.metadata({ examples: ['ollama'] }),
    ),
  ),
  headers: v.optional(v.record(v.string(), v.string())),
  configuration: v.optional(v.record(v.string(), v.string())),
  base_url: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  auth_config: v.optional(ProviderAuthConfigWriteSchema),
})

export type ProviderApiKeyWriteSchema = v.InferOutput<typeof ProviderApiKeyWriteSchema>

export const ResultSchema = v.partial(
  v.object({ name: v.string(), current: v.number(), previous: v.number() }),
)

export type ResultSchema = v.InferOutput<typeof ResultSchema>

export const ProviderAuthCheckSchema = v.partial(
  v.object({
    provider_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Test the stored auth config of this provider; also the sentinel-resolution target when auth_config is sent',
      ),
    ),
    auth_config: ProviderAuthConfigSchema,
  }),
)

export type ProviderAuthCheckSchema = v.InferOutput<typeof ProviderAuthCheckSchema>

export const ProviderApiKeyUpdateSchema = v.partial(
  v.object({
    api_key: v.string(),
    name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
    provider_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description(
        'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
      ),
      v.metadata({ examples: ['ollama'] }),
    ),
    headers: v.record(v.string(), v.string()),
    configuration: v.record(v.string(), v.string()),
    base_url: v.string(),
    auth_config: ProviderAuthConfigSchema,
  }),
)

export type ProviderApiKeyUpdateSchema = v.InferOutput<typeof ProviderApiKeyUpdateSchema>

export const LocalRunnerLogEntrySchema = v.object({
  stream: v.pipe(v.string(), v.minCodePoints(1)),
  text: v.pipe(v.string(), v.minCodePoints(1)),
})

export type LocalRunnerLogEntrySchema = v.InferOutput<typeof LocalRunnerLogEntrySchema>

export const BridgeCommandSubmitResponseSchema = v.partial(
  v.object({
    command_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type BridgeCommandSubmitResponseSchema = v.InferOutput<
  typeof BridgeCommandSubmitResponseSchema
>

export const BridgeCommandSubmitRequestSchema = v.object({
  type: v.picklist(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
  args: JsonNodeSchema,
  timeout_seconds: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type BridgeCommandSubmitRequestSchema = v.InferOutput<
  typeof BridgeCommandSubmitRequestSchema
>

export const LocalRunnerJobMetadataSchema = v.partial(
  v.object({
    dataset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    dataset_version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    dataset_item_version_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    dataset_item_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type LocalRunnerJobMetadataSchema = v.InferOutput<typeof LocalRunnerJobMetadataSchema>

export const CreateLocalRunnerJobRequestSchema = v.object({
  agent_name: v.pipe(v.string(), v.minCodePoints(1)),
  inputs: v.optional(JsonNodeSchema),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  mask_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Deprecated. Use prompt_masks to pass one or more mask overlays keyed by prompt id.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  prompt_masks: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Mask overlays to apply during agent execution, keyed by prompt id.'),
        ),
      ),
      v.description('Mask overlays to apply during agent execution, keyed by prompt id.'),
    ),
  ),
  blueprint_name: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  metadata: v.optional(LocalRunnerJobMetadataSchema),
})

export type CreateLocalRunnerJobRequestSchema = v.InferOutput<
  typeof CreateLocalRunnerJobRequestSchema
>

export const BridgeCommandSchema = v.partial(
  v.object({
    command_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    runner_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    type: v.picklist(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
    status: v.picklist(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
    args: JsonNodeSchema,
    result: JsonNodeSchema,
    error: JsonNodeSchema,
    timeout_seconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    submitted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    picked_up_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    completed_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    duration_ms: v.pipe(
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

export type BridgeCommandSchema = v.InferOutput<typeof BridgeCommandSchema>

export const LocalRunnerJobSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    runner_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    agent_name: v.string(),
    status: v.picklist(['pending', 'running', 'completed', 'failed', 'cancelled']),
    inputs: JsonNodeSchema,
    result: JsonNodeSchema,
    error: v.string(),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    trace_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    mask_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Deprecated. Use prompt_masks to read one or more mask overlays keyed by prompt id.',
      ),
      v.metadata({ deprecated: true }),
    ),
    prompt_masks: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Mask overlays to apply during agent execution, keyed by prompt id.'),
        ),
      ),
      v.description('Mask overlays to apply during agent execution, keyed by prompt id.'),
    ),
    blueprint_name: v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/)),
    metadata: LocalRunnerJobMetadataSchema,
    timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    started_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    completed_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type LocalRunnerJobSchema = v.InferOutput<typeof LocalRunnerJobSchema>

export const ParamSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: v.pipe(v.string(), v.minCodePoints(1)),
  presence: v.optional(v.picklist(['required', 'optional'])),
})

export type ParamSchema = v.InferOutput<typeof ParamSchema>

export const AgentSchema = v.partial(
  v.object({
    name: v.string(),
    description: v.string(),
    language: v.string(),
    executable: v.string(),
    source_file: v.string(),
    params: v.array(ParamSchema),
    timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AgentSchema = v.InferOutput<typeof AgentSchema>

export const LocalRunnerSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.picklist(['pairing', 'connected', 'disconnected']),
    connected_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    agents: v.array(AgentSchema),
    capabilities: v.array(v.string()),
    checklist: JsonNodeSchema,
    type: v.picklist(['connect', 'endpoint']),
  }),
)

export type LocalRunnerSchema = v.InferOutput<typeof LocalRunnerSchema>

export const LocalRunnerHeartbeatResponseSchema = v.partial(
  v.object({
    cancelled_job_ids: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
)

export type LocalRunnerHeartbeatResponseSchema = v.InferOutput<
  typeof LocalRunnerHeartbeatResponseSchema
>

export const LocalRunnerHeartbeatRequestSchema = v.partial(
  v.object({ capabilities: v.array(v.string()) }),
)

export type LocalRunnerHeartbeatRequestSchema = v.InferOutput<
  typeof LocalRunnerHeartbeatRequestSchema
>

export const LocalRunnerJobPageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(LocalRunnerJobSchema),
  }),
)

export type LocalRunnerJobPageSchema = v.InferOutput<typeof LocalRunnerJobPageSchema>

export const LocalRunnerPageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(LocalRunnerSchema),
  }),
)

export type LocalRunnerPageSchema = v.InferOutput<typeof LocalRunnerPageSchema>

export const BridgeCommandItemSchema = v.partial(
  v.object({
    command_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    type: v.picklist(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
    args: JsonNodeSchema,
    timeout_seconds: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    submitted_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BridgeCommandItemSchema = v.InferOutput<typeof BridgeCommandItemSchema>

export const BridgeCommandBatchResponseSchema = v.partial(
  v.object({ commands: v.array(BridgeCommandItemSchema) }),
)

export type BridgeCommandBatchResponseSchema = v.InferOutput<
  typeof BridgeCommandBatchResponseSchema
>

export const BridgeCommandNextRequestSchema = v.partial(
  v.object({
    max_commands: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type BridgeCommandNextRequestSchema = v.InferOutput<typeof BridgeCommandNextRequestSchema>

export const BridgeCommandResultRequestSchema = v.object({
  status: v.picklist(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
  result: v.optional(JsonNodeSchema),
  error: v.optional(JsonNodeSchema),
  duration_ms: v.optional(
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

export type BridgeCommandResultRequestSchema = v.InferOutput<
  typeof BridgeCommandResultRequestSchema
>

export const LocalRunnerJobResultRequestSchema = v.object({
  status: v.picklist(['pending', 'running', 'completed', 'failed', 'cancelled']),
  result: v.optional(JsonNodeSchema),
  error: v.optional(v.string()),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type LocalRunnerJobResultRequestSchema = v.InferOutput<
  typeof LocalRunnerJobResultRequestSchema
>

export const ManualEvaluationResponseSchema = v.partial(
  v.object({
    entities_queued: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of entities queued for evaluation'),
      v.metadata({ examples: [5] }),
    ),
    rules_applied: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of rules that will be applied'),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type ManualEvaluationResponseSchema = v.InferOutput<typeof ManualEvaluationResponseSchema>

export const ManualEvaluationRequestSchema = v.object({
  project_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Project ID'),
    v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
  ),
  entity_ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('List of entity IDs (trace IDs or thread IDs) to evaluate'),
        ),
      ),
      v.minLength(1),
    ),
    v.description('List of entity IDs (trace IDs or thread IDs) to evaluate'),
    v.metadata({
      examples: [['550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440001']],
    }),
  ),
  rule_ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('List of automation rule IDs to apply'),
        ),
      ),
      v.minLength(1),
    ),
    v.description('List of automation rule IDs to apply'),
    v.metadata({ examples: [['660e8400-e29b-41d4-a716-446655440000']] }),
  ),
  entity_type: v.pipe(
    v.picklist(['trace', 'thread', 'span']),
    v.description('Type of entity to evaluate (trace or thread)'),
    v.metadata({ examples: ['trace'] }),
  ),
})

export type ManualEvaluationRequestSchema = v.InferOutput<typeof ManualEvaluationRequestSchema>

export const OllamaModelSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Model name'),
      v.metadata({ examples: ['llama2'] }),
    ),
    size: v.optional(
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
        v.description('Model size in bytes'),
      ),
    ),
    digest: v.optional(v.pipe(v.string(), v.description('Model digest/hash'))),
    modified_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Model modification date'),
      ),
    ),
  }),
  v.description('Ollama model information'),
)

export type OllamaModelSchema = v.InferOutput<typeof OllamaModelSchema>

export const OllamaInstanceBaseUrlRequestSchema = v.pipe(
  v.object({
    base_url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Base URL of the Ollama instance. May include /v1 suffix which will be automatically removed for connection testing. For inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
      ),
      v.metadata({ examples: ['http://localhost:11434/v1'] }),
    ),
    api_key: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional API key for authenticated Ollama instances. If provided, will be sent as Bearer token in Authorization header.',
        ),
      ),
    ),
  }),
  v.description('Request with Ollama instance base URL for connection testing or model discovery.'),
)

export type OllamaInstanceBaseUrlRequestSchema = v.InferOutput<
  typeof OllamaInstanceBaseUrlRequestSchema
>

export const OllamaConnectionTestResponseSchema = v.pipe(
  v.partial(
    v.object({
      connected: v.pipe(v.boolean(), v.description('Whether the connection was successful')),
      version: v.pipe(
        v.string(),
        v.description(
          'Server version (returned even if connection failed or version is incompatible)',
        ),
      ),
      error_message: v.pipe(v.string(), v.description('Error message if connection failed')),
    }),
  ),
  v.description('Response from Ollama connection test.'),
)

export type OllamaConnectionTestResponseSchema = v.InferOutput<
  typeof OllamaConnectionTestResponseSchema
>

export const ExportTraceServiceRequestSchema = JsonNodeSchema

export type ExportTraceServiceRequestSchema = v.InferOutput<typeof ExportTraceServiceRequestSchema>

export const StudioMessageSchema = v.object({
  role: v.pipe(v.string(), v.minCodePoints(1)),
  content: v.pipe(v.string(), v.minCodePoints(1)),
})

export type StudioMessageSchema = v.InferOutput<typeof StudioMessageSchema>

export const StudioPromptSchema = v.object({
  messages: v.pipe(v.array(StudioMessageSchema), v.minLength(1)),
})

export type StudioPromptSchema = v.InferOutput<typeof StudioPromptSchema>

export const StudioLlmModelSchema = v.object({
  model: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodeSchema),
})

export type StudioLlmModelSchema = v.InferOutput<typeof StudioLlmModelSchema>

export const StudioMetricSchema = v.object({
  type: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodeSchema),
})

export type StudioMetricSchema = v.InferOutput<typeof StudioMetricSchema>

export const StudioEvaluationSchema = v.object({
  metrics: v.pipe(v.array(StudioMetricSchema), v.minLength(1)),
})

export type StudioEvaluationSchema = v.InferOutput<typeof StudioEvaluationSchema>

export const StudioOptimizerSchema = v.object({
  type: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodeSchema),
})

export type StudioOptimizerSchema = v.InferOutput<typeof StudioOptimizerSchema>

export const OptimizationStudioConfigSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  prompt: StudioPromptSchema,
  llm_model: StudioLlmModelSchema,
  evaluation: StudioEvaluationSchema,
  optimizer: StudioOptimizerSchema,
})

export type OptimizationStudioConfigSchema = v.InferOutput<typeof OptimizationStudioConfigSchema>

export const OptimizationSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      ),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  objective_name: v.pipe(v.string(), v.minCodePoints(1)),
  status: v.picklist(['running', 'completed', 'cancelled', 'initialized', 'error']),
  metadata: v.optional(JsonListStringSchema),
  studio_config: v.optional(OptimizationStudioConfigSchema),
  error_info: v.optional(ErrorInfoSchema),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  num_trials: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAverageSchema), v.metadata({ readOnly: true })),
  ),
  experiment_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAverageSchema), v.metadata({ readOnly: true })),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  baseline_objective_score: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  best_objective_score: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  baseline_duration: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  best_duration: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  baseline_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  best_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  total_optimization_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
})

export type OptimizationSchema = v.InferOutput<typeof OptimizationSchema>

export const ErrorInfoWriteSchema = v.object({
  exception_type: v.pipe(v.string(), v.minCodePoints(1)),
  message: v.optional(v.string()),
  traceback: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ErrorInfoWriteSchema = v.InferOutput<typeof ErrorInfoWriteSchema>

export const StudioMessageWriteSchema = v.object({
  role: v.pipe(v.string(), v.minCodePoints(1)),
  content: v.pipe(v.string(), v.minCodePoints(1)),
})

export type StudioMessageWriteSchema = v.InferOutput<typeof StudioMessageWriteSchema>

export const StudioPromptWriteSchema = v.object({
  messages: v.pipe(v.array(StudioMessageWriteSchema), v.minLength(1)),
})

export type StudioPromptWriteSchema = v.InferOutput<typeof StudioPromptWriteSchema>

export const StudioLlmModelWriteSchema = v.object({
  model: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodeWriteSchema),
})

export type StudioLlmModelWriteSchema = v.InferOutput<typeof StudioLlmModelWriteSchema>

export const StudioMetricWriteSchema = v.object({
  type: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodeWriteSchema),
})

export type StudioMetricWriteSchema = v.InferOutput<typeof StudioMetricWriteSchema>

export const StudioEvaluationWriteSchema = v.object({
  metrics: v.pipe(v.array(StudioMetricWriteSchema), v.minLength(1)),
})

export type StudioEvaluationWriteSchema = v.InferOutput<typeof StudioEvaluationWriteSchema>

export const StudioOptimizerWriteSchema = v.object({
  type: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodeWriteSchema),
})

export type StudioOptimizerWriteSchema = v.InferOutput<typeof StudioOptimizerWriteSchema>

export const OptimizationStudioConfigWriteSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  prompt: StudioPromptWriteSchema,
  llm_model: StudioLlmModelWriteSchema,
  evaluation: StudioEvaluationWriteSchema,
  optimizer: StudioOptimizerWriteSchema,
})

export type OptimizationStudioConfigWriteSchema = v.InferOutput<
  typeof OptimizationStudioConfigWriteSchema
>

export const OptimizationWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        "Project name. Creates project if it doesn't exist. Ignored when project_id is provided.",
      ),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  objective_name: v.pipe(v.string(), v.minCodePoints(1)),
  status: v.picklist(['running', 'completed', 'cancelled', 'initialized', 'error']),
  metadata: v.optional(JsonListStringWriteSchema),
  studio_config: v.optional(OptimizationStudioConfigWriteSchema),
  error_info: v.optional(ErrorInfoWriteSchema),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type OptimizationWriteSchema = v.InferOutput<typeof OptimizationWriteSchema>

export const ErrorInfoPublicSchema = v.object({
  exception_type: v.pipe(v.string(), v.minCodePoints(1)),
  message: v.optional(v.string()),
  traceback: v.pipe(v.string(), v.minCodePoints(1)),
})

export type ErrorInfoPublicSchema = v.InferOutput<typeof ErrorInfoPublicSchema>

export const StudioMessagePublicSchema = v.object({
  role: v.pipe(v.string(), v.minCodePoints(1)),
  content: v.pipe(v.string(), v.minCodePoints(1)),
})

export type StudioMessagePublicSchema = v.InferOutput<typeof StudioMessagePublicSchema>

export const StudioPromptPublicSchema = v.object({
  messages: v.pipe(v.array(StudioMessagePublicSchema), v.minLength(1)),
})

export type StudioPromptPublicSchema = v.InferOutput<typeof StudioPromptPublicSchema>

export const StudioLlmModelPublicSchema = v.object({
  model: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodePublicSchema),
})

export type StudioLlmModelPublicSchema = v.InferOutput<typeof StudioLlmModelPublicSchema>

export const StudioMetricPublicSchema = v.object({
  type: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodePublicSchema),
})

export type StudioMetricPublicSchema = v.InferOutput<typeof StudioMetricPublicSchema>

export const StudioEvaluationPublicSchema = v.object({
  metrics: v.pipe(v.array(StudioMetricPublicSchema), v.minLength(1)),
})

export type StudioEvaluationPublicSchema = v.InferOutput<typeof StudioEvaluationPublicSchema>

export const StudioOptimizerPublicSchema = v.object({
  type: v.pipe(v.string(), v.minCodePoints(1)),
  parameters: v.optional(JsonNodePublicSchema),
})

export type StudioOptimizerPublicSchema = v.InferOutput<typeof StudioOptimizerPublicSchema>

export const OptimizationStudioConfigPublicSchema = v.object({
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  prompt: StudioPromptPublicSchema,
  llm_model: StudioLlmModelPublicSchema,
  evaluation: StudioEvaluationPublicSchema,
  optimizer: StudioOptimizerPublicSchema,
})

export type OptimizationStudioConfigPublicSchema = v.InferOutput<
  typeof OptimizationStudioConfigPublicSchema
>

export const OptimizationPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  dataset_name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  objective_name: v.pipe(v.string(), v.minCodePoints(1)),
  status: v.picklist(['running', 'completed', 'cancelled', 'initialized', 'error']),
  metadata: v.optional(JsonListStringPublicSchema),
  studio_config: v.optional(OptimizationStudioConfigPublicSchema),
  error_info: v.optional(ErrorInfoPublicSchema),
  dataset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  num_trials: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAveragePublicSchema), v.metadata({ readOnly: true })),
  ),
  experiment_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAveragePublicSchema), v.metadata({ readOnly: true })),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  baseline_objective_score: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  best_objective_score: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  baseline_duration: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  best_duration: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  baseline_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  best_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  total_optimization_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
})

export type OptimizationPublicSchema = v.InferOutput<typeof OptimizationPublicSchema>

export const OptimizationPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(OptimizationPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type OptimizationPagePublicSchema = v.InferOutput<typeof OptimizationPagePublicSchema>

export const OptimizationStudioLogSchema = v.partial(
  v.object({
    url: v.string(),
    last_modified: v.pipe(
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
  }),
)

export type OptimizationStudioLogSchema = v.InferOutput<typeof OptimizationStudioLogSchema>

export const OptimizationUpdateSchema = v.partial(
  v.object({
    name: v.string(),
    status: v.picklist(['running', 'completed', 'cancelled', 'initialized', 'error']),
    error_info: ErrorInfoSchema,
    metadata: JsonListStringSchema,
  }),
)

export type OptimizationUpdateSchema = v.InferOutput<typeof OptimizationUpdateSchema>

export const ActivateRequestSchema = v.object({
  runner_name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  hmac: v.pipe(v.string(), v.minCodePoints(43), v.maxCodePoints(44)),
})

export type ActivateRequestSchema = v.InferOutput<typeof ActivateRequestSchema>

export const CreateSessionResponseSchema = v.partial(
  v.object({
    session_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    runner_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type CreateSessionResponseSchema = v.InferOutput<typeof CreateSessionResponseSchema>

export const CreateSessionRequestSchema = v.object({
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  activation_key: v.pipe(v.string(), v.minCodePoints(43), v.maxCodePoints(44)),
  ttl_seconds: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(60),
      v.maxValue(600),
    ),
  ),
  type: v.picklist(['connect', 'endpoint']),
})

export type CreateSessionRequestSchema = v.InferOutput<typeof CreateSessionRequestSchema>

export const PromptPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  template_structure: v.pipe(
    v.optional(v.picklist(['text', 'chat']), 'text'),
    v.description("Template structure type: 'text' or 'chat'. Immutable after creation."),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  version_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type PromptPublicSchema = v.InferOutput<typeof PromptPublicSchema>

export const PromptPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(PromptPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type PromptPagePublicSchema = v.InferOutput<typeof PromptPagePublicSchema>

export const ErrorCountWithDeviationSchema = v.partial(
  v.object({
    count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    deviation: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    deviation_percentage: v.pipe(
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

export type ErrorCountWithDeviationSchema = v.InferOutput<typeof ErrorCountWithDeviationSchema>

export const ProjectSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  visibility: v.optional(v.picklist(['private', 'public'])),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_trace_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAverageSchema), v.metadata({ readOnly: true })),
  ),
  duration: v.optional(PercentageValuesSchema),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  total_estimated_cost_sum: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  usage: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  thread_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  guardrails_failed_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  error_count: v.optional(ErrorCountWithDeviationSchema),
})

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const ProjectWriteSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  visibility: v.optional(v.picklist(['private', 'public'])),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
})

export type ProjectWriteSchema = v.InferOutput<typeof ProjectWriteSchema>

export const ProjectPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  visibility: v.optional(v.picklist(['private', 'public'])),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_trace_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ProjectPublicSchema = v.InferOutput<typeof ProjectPublicSchema>

export const ProjectPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(ProjectPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type ProjectPagePublicSchema = v.InferOutput<typeof ProjectPagePublicSchema>

export const ScoreNameSchema = v.partial(v.object({ name: v.string(), type: v.string() }))

export type ScoreNameSchema = v.InferOutput<typeof ScoreNameSchema>

export const FeedbackScoreNamesSchema = v.partial(v.object({ scores: v.array(ScoreNameSchema) }))

export type FeedbackScoreNamesSchema = v.InferOutput<typeof FeedbackScoreNamesSchema>

export const TokenUsageNamesSchema = v.partial(v.object({ names: v.array(v.string()) }))

export type TokenUsageNamesSchema = v.InferOutput<typeof TokenUsageNamesSchema>

export const KpiMetricSchema = v.partial(
  v.object({
    type: v.picklist(['count', 'errors', 'avg_duration', 'total_cost']),
    current_value: v.pipe(
      v.number(),
      v.description(
        'Metric value for the current period. Unit depends on `type`: `count` is an integer count; `errors` is a percentage in [0, 100]; `avg_duration` is milliseconds; `total_cost` is in USD.',
      ),
    ),
    previous_value: v.pipe(
      v.number(),
      v.description(
        'Metric value for the immediately preceding period of equal length. Same unit as `current_value`.',
      ),
    ),
  }),
)

export type KpiMetricSchema = v.InferOutput<typeof KpiMetricSchema>

export const KpiCardResponseSchema = v.partial(v.object({ stats: v.array(KpiMetricSchema) }))

export type KpiCardResponseSchema = v.InferOutput<typeof KpiCardResponseSchema>

export const KpiCardRequestSchema = v.object({
  entity_type: v.picklist(['traces', 'spans', 'threads']),
  filters: v.optional(v.string()),
  interval_start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type KpiCardRequestSchema = v.InferOutput<typeof KpiCardRequestSchema>

export const DataPointNumberPublicSchema = v.object({
  time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: v.optional(v.number()),
})

export type DataPointNumberPublicSchema = v.InferOutput<typeof DataPointNumberPublicSchema>

export const ResultsNumberPublicSchema = v.partial(
  v.object({ name: v.string(), data: v.array(DataPointNumberPublicSchema) }),
)

export type ResultsNumberPublicSchema = v.InferOutput<typeof ResultsNumberPublicSchema>

export const ProjectMetricResponsePublicSchema = v.partial(
  v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    metric_type: v.picklist([
      'FEEDBACK_SCORES',
      'TRACE_COUNT',
      'TOKEN_USAGE',
      'DURATION',
      'COST',
      'GUARDRAILS_FAILED_COUNT',
      'THREAD_COUNT',
      'THREAD_DURATION',
      'THREAD_FEEDBACK_SCORES',
      'SPAN_FEEDBACK_SCORES',
      'SPAN_COUNT',
      'SPAN_DURATION',
      'SPAN_TOKEN_USAGE',
      'TRACE_AVERAGE_DURATION',
      'TRACE_ERROR_RATE',
      'SPAN_AVERAGE_DURATION',
      'SPAN_COST',
      'SPAN_ERROR_RATE',
      'THREAD_AVERAGE_DURATION',
      'THREAD_COST',
    ]),
    interval: v.picklist(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL']),
    results: v.array(ResultsNumberPublicSchema),
  }),
)

export type ProjectMetricResponsePublicSchema = v.InferOutput<
  typeof ProjectMetricResponsePublicSchema
>

export const BreakdownConfigPublicSchema = v.partial(
  v.object({
    field: v.pipe(
      v.picklist([
        'none',
        'tags',
        'metadata',
        'name',
        'error_info',
        'error_type',
        'model',
        'provider',
        'type',
        'guardrail_name',
      ]),
      v.description(
        'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
      ),
    ),
    metadata_key: v.string(),
    sub_metric: v.string(),
  }),
)

export type BreakdownConfigPublicSchema = v.InferOutput<typeof BreakdownConfigPublicSchema>

export const ProjectMetricRequestPublicSchema = v.partial(
  v.object({
    metric_type: v.picklist([
      'FEEDBACK_SCORES',
      'TRACE_COUNT',
      'TOKEN_USAGE',
      'DURATION',
      'COST',
      'GUARDRAILS_FAILED_COUNT',
      'THREAD_COUNT',
      'THREAD_DURATION',
      'THREAD_FEEDBACK_SCORES',
      'SPAN_FEEDBACK_SCORES',
      'SPAN_COUNT',
      'SPAN_DURATION',
      'SPAN_TOKEN_USAGE',
      'TRACE_AVERAGE_DURATION',
      'TRACE_ERROR_RATE',
      'SPAN_AVERAGE_DURATION',
      'SPAN_COST',
      'SPAN_ERROR_RATE',
      'THREAD_AVERAGE_DURATION',
      'THREAD_COST',
    ]),
    interval: v.picklist(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL']),
    interval_start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    interval_end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    span_filters: v.array(SpanFilterPublicSchema),
    trace_filters: v.array(TraceFilterPublicSchema),
    thread_filters: v.array(TraceThreadFilterPublicSchema),
    breakdown: BreakdownConfigPublicSchema,
  }),
)

export type ProjectMetricRequestPublicSchema = v.InferOutput<
  typeof ProjectMetricRequestPublicSchema
>

export const ProjectStatsSummaryItemSchema = v.partial(
  v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    feedback_scores: v.array(FeedbackScoreAverageSchema),
    duration: PercentageValuesSchema,
    total_estimated_cost: v.number(),
    total_estimated_cost_sum: v.number(),
    usage: v.record(v.string(), v.number()),
    trace_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    thread_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    guardrails_failed_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    error_count: ErrorCountWithDeviationSchema,
  }),
)

export type ProjectStatsSummaryItemSchema = v.InferOutput<typeof ProjectStatsSummaryItemSchema>

export const ProjectStatsSummarySchema = v.partial(
  v.object({ content: v.array(ProjectStatsSummaryItemSchema) }),
)

export type ProjectStatsSummarySchema = v.InferOutput<typeof ProjectStatsSummarySchema>

export const ErrorCountWithDeviationDetailedSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      deviation: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      deviation_percentage: v.pipe(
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
  ),
  v.metadata({ readOnly: true }),
)

export type ErrorCountWithDeviationDetailedSchema = v.InferOutput<
  typeof ErrorCountWithDeviationDetailedSchema
>

export const FeedbackScoreAverageDetailedSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.minCodePoints(1)), value: v.number() }),
  v.metadata({ readOnly: true }),
)

export type FeedbackScoreAverageDetailedSchema = v.InferOutput<
  typeof FeedbackScoreAverageDetailedSchema
>

export const PercentageValuesDetailedSchema = v.pipe(
  v.partial(v.object({ p50: v.number(), p90: v.number(), p99: v.number() })),
  v.metadata({ readOnly: true }),
)

export type PercentageValuesDetailedSchema = v.InferOutput<typeof PercentageValuesDetailedSchema>

export const ProjectDetailedSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  visibility: v.optional(v.picklist(['private', 'public'])),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_trace_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScoreAverageDetailedSchema), v.metadata({ readOnly: true })),
  ),
  duration: v.optional(PercentageValuesDetailedSchema),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  total_estimated_cost_sum: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  usage: v.optional(
    v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.metadata({ readOnly: true }))),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  thread_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  guardrails_failed_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  error_count: v.optional(ErrorCountWithDeviationDetailedSchema),
})

export type ProjectDetailedSchema = v.InferOutput<typeof ProjectDetailedSchema>

export const ErrorMessageDetailedSchema = v.partial(v.object({ errors: v.array(v.string()) }))

export type ErrorMessageDetailedSchema = v.InferOutput<typeof ErrorMessageDetailedSchema>

export const ProjectRetrieveDetailedSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  includeStats: v.optional(v.boolean()),
})

export type ProjectRetrieveDetailedSchema = v.InferOutput<typeof ProjectRetrieveDetailedSchema>

export const ProjectUpdateSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(150),
    ),
    description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
    visibility: v.picklist(['private', 'public']),
  }),
)

export type ProjectUpdateSchema = v.InferOutput<typeof ProjectUpdateSchema>

export const PromptVersionSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('version unique identifier, generated if absent'),
      ),
    ),
    prompt_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    commit: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
        v.description(
          'version short unique identifier, generated if absent. it must be 8 characters long',
        ),
      ),
    ),
    version_number: v.optional(
      v.pipe(
        v.string(),
        v.description('sequential version number in the format v<N>; null for masks'),
        v.metadata({ readOnly: true }),
      ),
    ),
    template: v.pipe(v.string(), v.minCodePoints(1)),
    metadata: v.optional(JsonNodeSchema),
    type: v.optional(v.picklist(['mustache', 'jinja2', 'python'])),
    version_type: v.optional(
      v.pipe(
        v.picklist(['prompt_version', 'mask']),
        v.description('version type discriminator; defaults to prompt_version'),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
        v.description("Deprecated: use 'environments' instead"),
        v.metadata({ deprecated: true }),
      ),
    ),
    environments: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
        ),
        v.minLength(0),
        v.maxLength(100),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    change_description: v.optional(v.string()),
    tags: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    variables: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    template_structure: v.optional(
      v.pipe(v.picklist(['text', 'chat']), v.metadata({ readOnly: true })),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ readOnly: true }),
)

export type PromptVersionSchema = v.InferOutput<typeof PromptVersionSchema>

export const PromptSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  template: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  metadata: v.optional(JsonNodeSchema),
  change_description: v.optional(v.string()),
  type: v.optional(v.picklist(['mustache', 'jinja2', 'python'])),
  template_structure: v.pipe(
    v.optional(v.picklist(['text', 'chat']), 'text'),
    v.description("Template structure type: 'text' or 'chat'. Immutable after creation."),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  version_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  latest_version: v.optional(PromptVersionSchema),
  requested_version: v.optional(PromptVersionSchema),
})

export type PromptSchema = v.InferOutput<typeof PromptSchema>

export const PromptWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'For project scope, specify either project_id or project_name. If project_name is provided and the project does not exist, it will be created. Ignored when project_id is provided. If neither is provided, the prompt is created in the Default Project.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  template: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
  metadata: v.optional(JsonNodeWriteSchema),
  change_description: v.optional(v.string()),
  type: v.optional(v.picklist(['mustache', 'jinja2', 'python'])),
  template_structure: v.pipe(
    v.optional(v.picklist(['text', 'chat']), 'text'),
    v.description("Template structure type: 'text' or 'chat'. Immutable after creation."),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
})

export type PromptWriteSchema = v.InferOutput<typeof PromptWriteSchema>

export const JsonNodeDetailSchema = v.object({})

export type JsonNodeDetailSchema = v.InferOutput<typeof JsonNodeDetailSchema>

export const PromptVersionDetailSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('version unique identifier, generated if absent'),
    ),
  ),
  prompt_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  commit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
      v.description(
        'version short unique identifier, generated if absent. it must be 8 characters long',
      ),
    ),
  ),
  version_number: v.optional(
    v.pipe(
      v.string(),
      v.description('sequential version number in the format v<N>; null for masks'),
      v.metadata({ readOnly: true }),
    ),
  ),
  template: v.pipe(v.string(), v.minCodePoints(1)),
  metadata: v.optional(JsonNodeDetailSchema),
  type: v.optional(v.picklist(['mustache', 'jinja2', 'python'])),
  version_type: v.optional(
    v.pipe(
      v.picklist(['prompt_version', 'mask']),
      v.description('version type discriminator; defaults to prompt_version'),
    ),
  ),
  environment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description("Deprecated: use 'environments' instead"),
      v.metadata({ deprecated: true }),
    ),
  ),
  environments: v.optional(
    v.pipe(
      v.array(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
      ),
      v.minLength(0),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  change_description: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  variables: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  template_structure: v.optional(
    v.pipe(v.picklist(['text', 'chat']), v.metadata({ readOnly: true })),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type PromptVersionDetailSchema = v.InferOutput<typeof PromptVersionDetailSchema>

export const ErrorMessageDetailSchema = v.partial(v.object({ errors: v.array(v.string()) }))

export type ErrorMessageDetailSchema = v.InferOutput<typeof ErrorMessageDetailSchema>

export const CreatePromptVersionDetailSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  version: PromptVersionDetailSchema,
  template_structure: v.pipe(
    v.optional(v.picklist(['text', 'chat']), 'text'),
    v.description(
      "Template structure for the prompt: 'text' or 'chat'. Note: This field is only used when creating a new prompt. If a prompt with the given name already exists, this field is ignored and the existing prompt's template structure is used. Template structure is immutable after prompt creation.",
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'If provided, scopes the prompt to the specified project. Ignored when project_id is provided.',
      ),
    ),
  ),
})

export type CreatePromptVersionDetailSchema = v.InferOutput<typeof CreatePromptVersionDetailSchema>

export const PromptDetailSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Project ID. Takes precedence over project_name when both are provided.'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  template_structure: v.pipe(
    v.optional(v.picklist(['text', 'chat']), 'text'),
    v.description("Template structure type: 'text' or 'chat'. Immutable after creation."),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  version_count: v.optional(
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
      v.metadata({ readOnly: true }),
    ),
  ),
  latest_version: v.optional(PromptVersionDetailSchema),
  requested_version: v.optional(PromptVersionDetailSchema),
})

export type PromptDetailSchema = v.InferOutput<typeof PromptDetailSchema>

export const PromptVersionPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('version unique identifier, generated if absent'),
    ),
  ),
  prompt_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  commit: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
      v.description(
        'version short unique identifier, generated if absent. it must be 8 characters long',
      ),
    ),
  ),
  version_number: v.optional(
    v.pipe(
      v.string(),
      v.description('sequential version number in the format v<N>; null for masks'),
      v.metadata({ readOnly: true }),
    ),
  ),
  template: v.pipe(v.string(), v.minCodePoints(1)),
  metadata: v.optional(JsonNodePublicSchema),
  type: v.optional(v.picklist(['mustache', 'jinja2', 'python'])),
  version_type: v.optional(
    v.pipe(
      v.picklist(['prompt_version', 'mask']),
      v.description('version type discriminator; defaults to prompt_version'),
    ),
  ),
  environment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description("Deprecated: use 'environments' instead"),
      v.metadata({ deprecated: true }),
    ),
  ),
  environments: v.optional(
    v.pipe(
      v.array(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
      ),
      v.minLength(0),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  change_description: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  template_structure: v.optional(
    v.pipe(v.picklist(['text', 'chat']), v.metadata({ readOnly: true })),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type PromptVersionPublicSchema = v.InferOutput<typeof PromptVersionPublicSchema>

export const PromptVersionPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(PromptVersionPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type PromptVersionPagePublicSchema = v.InferOutput<typeof PromptVersionPagePublicSchema>

export const PromptVersionCommitsRequestPublicSchema = v.object({
  commits: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1))),
    v.minLength(1),
    v.maxLength(1000),
  ),
})

export type PromptVersionCommitsRequestPublicSchema = v.InferOutput<
  typeof PromptVersionCommitsRequestPublicSchema
>

export const PromptVersionRetrieveDetailSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  commit: v.optional(v.string()),
  environment: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description(
        'If provided, resolves to the version mapped to this environment for the prompt; mutually exclusive with commit and version_number',
      ),
    ),
  ),
  version_number: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/v\d+/), v.minCodePoints(0), v.maxCodePoints(10)),
      v.description(
        'If provided, resolves to the version with this sequential number (e.g. v3); mutually exclusive with commit and environment',
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description(
        'If provided, scopes the search to the specified project; prompts belonging to other projects are never matched, and an unknown project name returns 404. Legacy prompts that are not scoped to any project are still matched as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
      ),
    ),
  ),
})

export type PromptVersionRetrieveDetailSchema = v.InferOutput<
  typeof PromptVersionRetrieveDetailSchema
>

export const PromptVersionIdsRequestDetailSchema = v.object({
  ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.minLength(1),
    v.maxLength(1000),
  ),
})

export type PromptVersionIdsRequestDetailSchema = v.InferOutput<
  typeof PromptVersionIdsRequestDetailSchema
>

export const PromptVersionEnvironmentUpdateSchema = v.pipe(
  v.object({
    environments: v.pipe(
      v.array(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
      ),
      v.minLength(0),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  v.description(
    'Replace the full set of environments assigned to a prompt version.\nThe provided set becomes the new complete set of environments for this version.\n- Non-empty set: assigns each environment to this version; if another version of the same prompt currently owns any of those environments, ownership is moved atomically.\n- Empty set: clears all environments from this version.\nAll environments must already exist in the workspace registry; unknown names return 404.\n',
  ),
)

export type PromptVersionEnvironmentUpdateSchema = v.InferOutput<
  typeof PromptVersionEnvironmentUpdateSchema
>

export const PromptUpdatableSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  description: v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(255),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
})

export type PromptUpdatableSchema = v.InferOutput<typeof PromptUpdatableSchema>

export const PromptVersionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
              v.description(
                'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(50),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Tags to set or merge with existing tags. Follows PATCH semantics:\n- If merge_tags is true, these tags will be added to existing tags.\n- If merge_tags is false, these tags will replace all existing tags.\n- null: preserve existing tags (no change).\n- empty set: clear all tags when merge_tags is false.\n',
        ),
      ),
    }),
  ),
  v.description(
    'Update to apply to prompt versions.\nNote: Prompt versions are immutable by design.\nOnly organizational properties (such as tags etc.) can be updated.\nCore properties like template, metadata etc. cannot be modified after creation.\n',
  ),
)

export type PromptVersionUpdateSchema = v.InferOutput<typeof PromptVersionUpdateSchema>

export const PromptVersionBatchUpdateSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('IDs of prompt versions to update'),
          ),
        ),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('IDs of prompt versions to update'),
    ),
    update: PromptVersionUpdateSchema,
    merge_tags: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Tag merge behavior:\n- true: Add new tags to existing tags (union)\n- false: Replace all existing tags with new tags (default behaviour if not provided)\n',
      ),
    ),
  }),
  v.description(
    'Request to update one or more prompt versions.\nNote: Prompt versions are immutable by design - only organizational properties (such as tags etc.) can be updated.\n',
  ),
)

export type PromptVersionBatchUpdateSchema = v.InferOutput<typeof PromptVersionBatchUpdateSchema>

export const RecentActivityItemPublicSchema = v.partial(
  v.object({
    type: v.picklist([
      'trace_daily',
      'experiment',
      'dataset_version',
      'test_suite_version',
      'alert_event',
      'optimization',
      'prompt_version',
    ]),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    resource_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type RecentActivityItemPublicSchema = v.InferOutput<typeof RecentActivityItemPublicSchema>

export const RecentActivityPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(RecentActivityItemPublicSchema),
  }),
)

export type RecentActivityPagePublicSchema = v.InferOutput<typeof RecentActivityPagePublicSchema>

export const ReportFailureSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.literal('agent_insights'),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  reason: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  detail: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
})

export type ReportFailureSchema = v.InferOutput<typeof ReportFailureSchema>

export const ReportFailurePageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(ReportFailureSchema),
  }),
)

export type ReportFailurePageSchema = v.InferOutput<typeof ReportFailurePageSchema>

export const ReportCompleteRequestSchema = v.object({
  content: v.optional(v.string()),
  status: v.picklist(['pending', 'completed', 'failed']),
  session_id: v.optional(v.string()),
  recommended_actions: v.optional(JsonNodeSchema),
  failure_reason: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description(
        "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
      ),
    ),
  ),
})

export type ReportCompleteRequestSchema = v.InferOutput<typeof ReportCompleteRequestSchema>

export const GenerateReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      reportId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Response for report generation trigger'),
)

export type GenerateReportResponseSchema = v.InferOutput<typeof GenerateReportResponseSchema>

export const ReportPreferenceSchema = v.partial(
  v.object({
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    enabled: v.boolean(),
    schedule_time: v.pipe(v.string(), v.regex(/\d{2}:\d{2}:\d{2}/)),
    custom_prompt: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(5000)),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ReportPreferenceSchema = v.InferOutput<typeof ReportPreferenceSchema>

export const OllieReportSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    session_id: v.string(),
    content: v.string(),
    recommended_actions: JsonNodeSchema,
    status: v.picklist(['pending', 'completed', 'failed']),
    failure_reason: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    last_updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type OllieReportSchema = v.InferOutput<typeof OllieReportSchema>

export const OllieReportPageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(OllieReportSchema),
  }),
)

export type OllieReportPageSchema = v.InferOutput<typeof OllieReportPageSchema>

export const RetentionRulePublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  workspace_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  level: v.optional(
    v.pipe(
      v.picklist(['organization', 'workspace', 'project']),
      v.description('Computed from projectId and organizationLevel'),
      v.metadata({ readOnly: true }),
    ),
  ),
  retention: v.picklist(['short_14d', 'base_60d', 'extended_400d', 'unlimited']),
  apply_to_past: v.optional(v.boolean()),
  enabled: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  catch_up_cursor: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Current position of historical data cleanup'),
      v.metadata({ readOnly: true }),
    ),
  ),
  catch_up_done: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether historical catch-up is complete'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type RetentionRulePublicSchema = v.InferOutput<typeof RetentionRulePublicSchema>

export const RetentionRuleWriteSchema = v.object({
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  organization_level: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Set to true to create an organization-level rule'),
      v.metadata({ writeOnly: true }),
    ),
  ),
  retention: v.picklist(['short_14d', 'base_60d', 'extended_400d', 'unlimited']),
  apply_to_past: v.optional(v.boolean()),
})

export type RetentionRuleWriteSchema = v.InferOutput<typeof RetentionRuleWriteSchema>

export const RetentionRulePagePublicSchema = v.partial(
  v.object({
    content: v.array(RetentionRulePublicSchema),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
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

export type RetentionRulePagePublicSchema = v.InferOutput<typeof RetentionRulePagePublicSchema>

export const ServiceTogglesConfigSchema = v.object({
  pythonEvaluatorEnabled: v.boolean(),
  traceThreadPythonEvaluatorEnabled: v.boolean(),
  spanLlmAsJudgeEnabled: v.boolean(),
  spanUserDefinedMetricPythonEnabled: v.boolean(),
  guardrailsEnabled: v.boolean(),
  guardrailsValidationsEnabled: v.boolean(),
  guardrailsTrainingEnabled: v.boolean(),
  opikAIEnabled: v.boolean(),
  alertsEnabled: v.boolean(),
  welcomeWizardEnabled: v.boolean(),
  exportEnabled: v.boolean(),
  costIntelligenceEnabled: v.boolean(),
  modelPricesEnabled: v.boolean(),
  datasetVersioningEnabled: v.boolean(),
  datasetExportEnabled: v.boolean(),
  demoDataEnabled: v.boolean(),
  openaiProviderEnabled: v.boolean(),
  anthropicProviderEnabled: v.boolean(),
  geminiProviderEnabled: v.boolean(),
  openrouterProviderEnabled: v.boolean(),
  vertexaiProviderEnabled: v.boolean(),
  bedrockProviderEnabled: v.boolean(),
  customllmProviderEnabled: v.boolean(),
  ollamaProviderEnabled: v.boolean(),
  ollieEnabled: v.boolean(),
  agentInsightsEnabled: v.boolean(),
  agentInsightsGuidanceEnabled: v.boolean(),
  projectHomepageEnabled: v.boolean(),
  annotationQueueAutomationEnabled: v.boolean(),
  eventBridgeAlertsEnabled: v.boolean(),
  defaultPageSize: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(5),
      v.maxValue(100),
    ),
  ),
  customChartsEnabledForWorkspace: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  topicsEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
})

export type ServiceTogglesConfigSchema = v.InferOutput<typeof ServiceTogglesConfigSchema>

export const SpanUpdateSchema = v.object({
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null and project_id not specified, Default Project is assumed'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('If null and project_name not specified, Default Project is assumed'),
    ),
  ),
  trace_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  parent_span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringSchema),
  output: v.optional(JsonListStringSchema),
  metadata: v.optional(JsonListStringSchema),
  model: v.optional(v.string()),
  provider: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags'),
    ),
  ),
  tags_to_add: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags to add'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags to add'),
    ),
  ),
  tags_to_remove: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags to remove'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags to remove'),
    ),
  ),
  usage: v.optional(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  ),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.minValue(0))),
  error_info: v.optional(ErrorInfoSchema),
  ttft: v.optional(v.number()),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type SpanUpdateSchema = v.InferOutput<typeof SpanUpdateSchema>

export const SpanBatchUpdateSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('List of span IDs to update (max 1000)'),
          ),
        ),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of span IDs to update (max 1000)'),
    ),
    update: SpanUpdateSchema,
    merge_tags: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, merge tags with existing tags instead of replacing them. Default: false',
        ),
      ),
    ),
  }),
  v.description('Request to batch update multiple spans'),
)

export type SpanBatchUpdateSchema = v.InferOutput<typeof SpanBatchUpdateSchema>

export const SpanWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  parent_span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringWriteSchema),
  output: v.optional(JsonListStringWriteSchema),
  metadata: v.optional(JsonListStringWriteSchema),
  model: v.optional(v.string()),
  provider: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  usage: v.optional(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  ),
  error_info: v.optional(ErrorInfoWriteSchema),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.minValue(0))),
  total_estimated_cost_version: v.optional(v.string()),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type SpanWriteSchema = v.InferOutput<typeof SpanWriteSchema>

export const SpanBatchSchema = v.object({
  spans: v.pipe(v.array(SpanSchema), v.minLength(1), v.maxLength(1000)),
})

export type SpanBatchSchema = v.InferOutput<typeof SpanBatchSchema>

export const SpanBatchWriteSchema = v.object({
  spans: v.pipe(v.array(SpanWriteSchema), v.minLength(1), v.maxLength(1000)),
})

export type SpanBatchWriteSchema = v.InferOutput<typeof SpanBatchWriteSchema>

export const DeleteFeedbackScoreSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
  author: v.optional(v.string()),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type DeleteFeedbackScoreSchema = v.InferOutput<typeof DeleteFeedbackScoreSchema>

export const ValueEntryPublicSchema = v.pipe(
  v.partial(
    v.object({
      value: v.number(),
      reason: v.string(),
      category_name: v.string(),
      source: v.picklist(['ui', 'sdk', 'online_scoring']),
      last_updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      span_type: v.string(),
      span_id: v.string(),
      source_queue_id: v.string(),
      author: v.string(),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type ValueEntryPublicSchema = v.InferOutput<typeof ValueEntryPublicSchema>

export const FeedbackScorePublicSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    category_name: v.optional(v.string()),
    value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
    reason: v.optional(v.string()),
    source: v.picklist(['ui', 'sdk', 'online_scoring']),
    source_queue_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    last_updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
    value_by_author: v.optional(
      v.pipe(v.record(v.string(), ValueEntryPublicSchema), v.metadata({ readOnly: true })),
    ),
  }),
  v.description('Aggregated feedback scores from all spans in this trace, averaged by score name'),
  v.metadata({ readOnly: true }),
)

export type FeedbackScorePublicSchema = v.InferOutput<typeof FeedbackScorePublicSchema>

export const SpanPublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  parent_span_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.optional(v.string()),
  type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringPublicSchema),
  output: v.optional(JsonListStringPublicSchema),
  metadata: v.optional(JsonListStringPublicSchema),
  model: v.optional(v.string()),
  provider: v.optional(v.string()),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  usage: v.optional(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  ),
  error_info: v.optional(ErrorInfoPublicSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScorePublicSchema), v.metadata({ readOnly: true })),
  ),
  comments: v.optional(v.pipe(v.array(CommentPublicSchema), v.metadata({ readOnly: true }))),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.minValue(0))),
  total_estimated_cost_version: v.optional(v.string()),
  duration: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type SpanPublicSchema = v.InferOutput<typeof SpanPublicSchema>

export const SpanPagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(SpanPublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type SpanPagePublicSchema = v.InferOutput<typeof SpanPagePublicSchema>

export const FeedbackScoreBatchItemSchema = v.object({
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  category_name: v.optional(v.string()),
  value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
  reason: v.optional(v.string()),
  source: v.picklist(['ui', 'sdk', 'online_scoring']),
  author: v.optional(v.string()),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type FeedbackScoreBatchItemSchema = v.InferOutput<typeof FeedbackScoreBatchItemSchema>

export const FeedbackScoreBatchSchema = v.object({
  scores: v.pipe(v.array(FeedbackScoreBatchItemSchema), v.minLength(1), v.maxLength(1000)),
})

export type FeedbackScoreBatchSchema = v.InferOutput<typeof FeedbackScoreBatchSchema>

export const SpanSearchStreamRequestPublicSchema = v.object({
  trace_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(v.string()),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
  filters: v.optional(v.array(SpanFilterPublicSchema)),
  limit: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2000),
      ),
      500,
    ),
    v.description('Max number of spans to be streamed'),
  ),
  last_retrieved_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  truncate: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Truncate image included in either input, output or metadata'),
  ),
  exclude: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist([
              'name',
              'type',
              'start_time',
              'end_time',
              'input',
              'output',
              'metadata',
              'model',
              'provider',
              'tags',
              'usage',
              'error_info',
              'created_at',
              'created_by',
              'last_updated_by',
              'feedback_scores',
              'comments',
              'total_estimated_cost',
              'total_estimated_cost_version',
              'duration',
              'ttft',
              'source',
              'environment',
            ]),
            v.description('Fields to exclude from the response'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Fields to exclude from the response'),
    ),
  ),
  from_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter spans created from this time (ISO-8601 format).'),
    ),
  ),
  to_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
    ),
  ),
})

export type SpanSearchStreamRequestPublicSchema = v.InferOutput<
  typeof SpanSearchStreamRequestPublicSchema
>

export const ExistenceResponseSchema = v.partial(
  v.object({
    exists: v.pipe(
      v.boolean(),
      v.description('Whether the project has at least one matching entity for the given scope'),
    ),
  }),
)

export type ExistenceResponseSchema = v.InferOutput<typeof ExistenceResponseSchema>

export const AttemptSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['running', 'failed']),
        v.description(
          'running: the run started and has not ended. failed: it ended without saving',
        ),
      ),
    }),
  ),
  v.description(
    "collecting only: the project's newest run when it is running or failed; omitted when it saved or there is none. The runbook's 'Reading topics' section tells the collecting cases apart",
  ),
)

export type AttemptSchema = v.InferOutput<typeof AttemptSchema>

export const DayCountSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('A UTC date'),
      ),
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
        v.description('Traces created on the day'),
      ),
    }),
  ),
  v.description('One entry per day of the window, oldest first, today last'),
)

export type DayCountSchema = v.InferOutput<typeof DayCountSchema>

export const OtherStatsSchema = v.pipe(
  v.partial(
    v.object({
      series: v.pipe(
        v.array(DayCountSchema),
        v.description('One entry per day of the window, oldest first, today last'),
      ),
    }),
  ),
  v.description(
    "ready only: the traces per day with no topic, or with a topic that is no longer live. Add it to the topics' series for the project's total per day",
  ),
)

export type OtherStatsSchema = v.InferOutput<typeof OtherStatsSchema>

export const TopicStatsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The topic id, the value the traces filter uses'),
      ),
      name: v.pipe(v.string(), v.description("The topic's name")),
      definition: v.pipe(v.string(), v.description("What the topic's traces are about")),
      born: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "The UTC date the topic was made: for a discovery run's topics, the day the run started",
        ),
      ),
      is_new: v.pipe(
        v.boolean(),
        v.description("Born after the project's discovery run, in the last 7 days"),
      ),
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
        v.description('Traces of the topic in the window'),
      ),
      share: v.pipe(v.number(), v.description('count / total_traces, from 0 to 1, not rounded')),
      rank: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('1-based: topics by count, most first, then the earlier born, then the id'),
      ),
      series: v.pipe(
        v.array(DayCountSchema),
        v.description('One entry per day of the window, oldest first, today last'),
      ),
    }),
  ),
  v.description('The live topics in rank order; empty unless ready'),
)

export type TopicStatsSchema = v.InferOutput<typeof TopicStatsSchema>

export const ProjectTopicsSchema = v.partial(
  v.object({
    status: v.pipe(
      v.picklist(['disabled', 'collecting', 'ready', 'too_large']),
      v.description(
        'disabled: the workspace is not opted in to topics. collecting: the project has no topics yet. ready: topics with counts. too_large: the project has too many traces in the window to count; a retry answers the same',
      ),
    ),
    today: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description("The UTC date of the request, the window's last day"),
    ),
    window_from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description("The window's first UTC day, inclusive"),
    ),
    last_run_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "When the project's last saved run (a discovery run or a nightly update) finished; omitted before the first one",
      ),
    ),
    attempt: AttemptSchema,
    vectors_in_window: v.pipe(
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
      v.description('collecting only: traces with a vector in the window'),
    ),
    min_vectors: v.pipe(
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
      v.description('collecting only: traces with a vector the discovery run needs'),
    ),
    total_traces: v.pipe(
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
      v.description('ready only: traces with a topic in the window, Other included'),
    ),
    labelled_from: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'ready only: the first day in the window with a labelled trace; earlier days are 0 because nothing was labelled. Omitted when the window has none',
      ),
    ),
    topics: v.pipe(
      v.array(TopicStatsSchema),
      v.description('The live topics in rank order; empty unless ready'),
    ),
    other: OtherStatsSchema,
  }),
)

export type ProjectTopicsSchema = v.InferOutput<typeof ProjectTopicsSchema>

export const TraceUpdateSchema = v.partial(
  v.object({
    project_name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null and project_id not specified, Default Project is assumed'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('If null and project_name not specified, Default Project is assumed'),
    ),
    name: v.string(),
    end_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    input: JsonListStringSchema,
    output: JsonListStringSchema,
    metadata: JsonListStringSchema,
    tags: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags'),
    ),
    tags_to_add: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags to add'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags to add'),
    ),
    tags_to_remove: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
            v.description('Tags to remove'),
          ),
        ),
        v.minLength(0),
        v.maxLength(50),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Tags to remove'),
    ),
    error_info: ErrorInfoSchema,
    thread_id: v.string(),
    ttft: v.number(),
    source: v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
    environment: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  }),
)

export type TraceUpdateSchema = v.InferOutput<typeof TraceUpdateSchema>

export const TraceBatchUpdateSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('List of trace IDs to update (max 1000)'),
          ),
        ),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of trace IDs to update (max 1000)'),
    ),
    update: TraceUpdateSchema,
    merge_tags: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, merge tags with existing tags instead of replacing them. Default: false',
        ),
      ),
    ),
  }),
  v.description('Request to batch update multiple traces'),
)

export type TraceBatchUpdateSchema = v.InferOutput<typeof TraceBatchUpdateSchema>

export const TraceThreadUpdateSchema = v.partial(
  v.object({
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
      v.minLength(0),
      v.maxLength(50),
      v.check((input) => new Set(input).size === input.length),
    ),
    tags_to_add: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
      v.minLength(0),
      v.maxLength(50),
      v.check((input) => new Set(input).size === input.length),
    ),
    tags_to_remove: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
      v.minLength(0),
      v.maxLength(50),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type TraceThreadUpdateSchema = v.InferOutput<typeof TraceThreadUpdateSchema>

export const TraceThreadBatchUpdateSchema = v.pipe(
  v.object({
    ids: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('List of thread model IDs to update (max 1000)'),
          ),
        ),
        v.minLength(1),
        v.maxLength(1000),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of thread model IDs to update (max 1000)'),
    ),
    update: TraceThreadUpdateSchema,
    merge_tags: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, merge tags with existing tags instead of replacing them. Default: false',
        ),
      ),
    ),
  }),
  v.description('Request to batch update multiple trace threads'),
)

export type TraceThreadBatchUpdateSchema = v.InferOutput<typeof TraceThreadBatchUpdateSchema>

export const TraceThreadBatchIdentifierSchema = v.partial(
  v.object({
    project_name: v.string(),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    thread_id: v.string(),
    thread_ids: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
      v.minLength(1),
      v.maxLength(1000),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type TraceThreadBatchIdentifierSchema = v.InferOutput<
  typeof TraceThreadBatchIdentifierSchema
>

export const TraceWriteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  name: v.optional(v.string()),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringWriteSchema),
  output: v.optional(JsonListStringWriteSchema),
  metadata: v.optional(JsonListStringWriteSchema),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  error_info: v.optional(ErrorInfoWriteSchema),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  thread_id: v.optional(v.string()),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type TraceWriteSchema = v.InferOutput<typeof TraceWriteSchema>

export const TraceBatchSchema = v.object({
  traces: v.pipe(v.array(TraceSchema), v.minLength(1), v.maxLength(1000)),
})

export type TraceBatchSchema = v.InferOutput<typeof TraceBatchSchema>

export const TraceBatchWriteSchema = v.object({
  traces: v.pipe(v.array(TraceWriteSchema), v.minLength(1), v.maxLength(1000)),
})

export type TraceBatchWriteSchema = v.InferOutput<typeof TraceBatchWriteSchema>

export const DeleteThreadFeedbackScoresSchema = v.object({
  project_name: v.pipe(v.string(), v.minCodePoints(1)),
  thread_id: v.pipe(v.string(), v.minCodePoints(1)),
  names: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1))),
    v.minLength(1),
    v.maxLength(1000),
    v.check((input) => new Set(input).size === input.length),
  ),
  author: v.optional(v.string()),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
})

export type DeleteThreadFeedbackScoresSchema = v.InferOutput<
  typeof DeleteThreadFeedbackScoresSchema
>

export const DeleteTraceThreadsSchema = v.object({
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, project_id must be provided'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('If null, project_name must be provided'),
    ),
  ),
  thread_ids: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1))),
    v.minLength(1),
    v.maxLength(1000),
  ),
})

export type DeleteTraceThreadsSchema = v.InferOutput<typeof DeleteTraceThreadsSchema>

export const BatchDeleteByProjectSchema = v.object({
  ids: v.pipe(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Ids of the traces to delete'),
        ),
      ),
      v.minLength(1),
      v.maxLength(1000),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Ids of the traces to delete'),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional. Scopes the deletion to this project. When omitted, each trace's owning project is resolved automatically and the trace is deleted under its full key, so a trace can be deleted without knowing its project.",
      ),
    ),
  ),
})

export type BatchDeleteByProjectSchema = v.InferOutput<typeof BatchDeleteByProjectSchema>

export const AnnotationQueueReferencePublicSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Annotation queue ID'),
    ),
    name: v.pipe(v.string(), v.description('Annotation queue name')),
  }),
  v.description('Annotation queue reference with ID and name'),
  v.metadata({ readOnly: true }),
)

export type AnnotationQueueReferencePublicSchema = v.InferOutput<
  typeof AnnotationQueueReferencePublicSchema
>

export const CheckPublicSchema = v.partial(
  v.object({
    name: v.picklist(['TOPIC', 'PII', 'LLM_JUDGE', 'PROMPT_INJECTION', 'CUSTOM_CLASSIFIER']),
    result: v.picklist(['passed', 'failed']),
  }),
)

export type CheckPublicSchema = v.InferOutput<typeof CheckPublicSchema>

export const ExperimentItemReferencePublicSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Experiment ID'),
    ),
    name: v.pipe(v.string(), v.description('Experiment name')),
    dataset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Dataset ID'),
    ),
    dataset_item_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Dataset Item ID'),
    ),
  }),
  v.description('Experiment reference with ID, name, dataset ID, and dataset item ID'),
  v.metadata({ readOnly: true }),
)

export type ExperimentItemReferencePublicSchema = v.InferOutput<
  typeof ExperimentItemReferencePublicSchema
>

export const GuardrailsValidationPublicSchema = v.pipe(
  v.partial(
    v.object({
      span_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      checks: v.array(CheckPublicSchema),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type GuardrailsValidationPublicSchema = v.InferOutput<
  typeof GuardrailsValidationPublicSchema
>

export const TracePublicSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.optional(v.string()),
  start_time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end_time: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  input: v.optional(JsonListStringPublicSchema),
  output: v.optional(JsonListStringPublicSchema),
  metadata: v.optional(JsonListStringPublicSchema),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  error_info: v.optional(ErrorInfoPublicSchema),
  usage: v.optional(
    v.pipe(
      v.record(
        v.string(),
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
          v.metadata({ readOnly: true }),
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  last_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  feedback_scores: v.optional(
    v.pipe(v.array(FeedbackScorePublicSchema), v.metadata({ readOnly: true })),
  ),
  span_feedback_scores: v.optional(
    v.pipe(
      v.array(FeedbackScorePublicSchema),
      v.description(
        'Aggregated feedback scores from all spans in this trace, averaged by score name',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  comments: v.optional(v.pipe(v.array(CommentPublicSchema), v.metadata({ readOnly: true }))),
  guardrails_validations: v.optional(
    v.pipe(v.array(GuardrailsValidationPublicSchema), v.metadata({ readOnly: true })),
  ),
  total_estimated_cost: v.optional(v.pipe(v.number(), v.metadata({ readOnly: true }))),
  span_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  duration: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Duration in milliseconds as a decimal number to support sub-millisecond precision',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  ttft: v.optional(v.pipe(v.number(), v.description('Time to first token in milliseconds'))),
  thread_id: v.optional(v.string()),
  visibility_mode: v.optional(
    v.pipe(v.picklist(['default', 'hidden']), v.metadata({ readOnly: true })),
  ),
  llm_span_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
  ),
  has_tool_spans: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
  providers: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'List of unique provider names from all spans in this trace, sorted alphabetically',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      v.description(
        'List of unique provider names from all spans in this trace, sorted alphabetically',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  experiment: v.optional(ExperimentItemReferencePublicSchema),
  annotation_queues: v.optional(
    v.pipe(
      v.array(AnnotationQueueReferencePublicSchema),
      v.description('Annotation queues this trace is currently an item of'),
      v.metadata({ readOnly: true }),
    ),
  ),
  source: v.optional(v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])),
  environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
})

export type TracePublicSchema = v.InferOutput<typeof TracePublicSchema>

export const TraceThreadSchema = v.partial(
  v.object({
    id: v.string(),
    project_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    thread_model_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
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
    duration: v.number(),
    first_message: JsonListStringSchema,
    last_message: JsonListStringSchema,
    feedback_scores: v.array(FeedbackScoreSchema),
    status: v.picklist(['active', 'inactive']),
    number_of_messages: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_estimated_cost: v.number(),
    usage: v.record(
      v.string(),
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
    comments: v.array(CommentSchema),
    tags: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    annotation_queues: v.pipe(
      v.array(AnnotationQueueReferenceSchema),
      v.description('Annotation queues this thread is currently an item of'),
      v.metadata({ readOnly: true }),
    ),
    last_updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    last_updated_by: v.string(),
    created_by: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    environment: v.string(),
  }),
)

export type TraceThreadSchema = v.InferOutput<typeof TraceThreadSchema>

export const TraceThreadIdentifierSchema = v.object({
  project_name: v.optional(v.string()),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  thread_id: v.pipe(v.string(), v.minCodePoints(1)),
  truncate: v.optional(v.boolean()),
})

export type TraceThreadIdentifierSchema = v.InferOutput<typeof TraceThreadIdentifierSchema>

export const TraceThreadPageSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(TraceThreadSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type TraceThreadPageSchema = v.InferOutput<typeof TraceThreadPageSchema>

export const TracePagePublicSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    content: v.array(TracePublicSchema),
    sortableBy: v.array(v.string()),
  }),
)

export type TracePagePublicSchema = v.InferOutput<typeof TracePagePublicSchema>

export const FeedbackScoreBatchItemThreadSchema = v.object({
  project_name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
        v.minCodePoints(0),
        v.maxCodePoints(150),
      ),
      v.description('If null, the default project is used'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  category_name: v.optional(v.string()),
  value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
  reason: v.optional(v.string()),
  source: v.picklist(['ui', 'sdk', 'online_scoring']),
  author: v.optional(v.string()),
  source_queue_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  thread_id: v.pipe(v.string(), v.minCodePoints(1)),
})

export type FeedbackScoreBatchItemThreadSchema = v.InferOutput<
  typeof FeedbackScoreBatchItemThreadSchema
>

export const FeedbackScoreBatchThreadSchema = v.object({
  scores: v.pipe(v.array(FeedbackScoreBatchItemThreadSchema), v.minLength(1), v.maxLength(1000)),
})

export type FeedbackScoreBatchThreadSchema = v.InferOutput<typeof FeedbackScoreBatchThreadSchema>

export const TraceThreadSearchStreamRequestSchema = v.object({
  project_name: v.optional(v.string()),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  filters: v.optional(v.array(TraceThreadFilterSchema)),
  last_retrieved_thread_model_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  limit: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2000),
      ),
      500,
    ),
    v.description('Max number of trace thread to be streamed'),
  ),
  truncate: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Truncate input, output and metadata to slim payloads'),
  ),
  strip_attachments: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
    ),
  ),
  from_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter trace threads created from this time (ISO-8601 format).'),
    ),
  ),
  to_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
    ),
  ),
})

export type TraceThreadSearchStreamRequestSchema = v.InferOutput<
  typeof TraceThreadSearchStreamRequestSchema
>

export const TraceSearchStreamRequestPublicSchema = v.object({
  project_name: v.optional(v.string()),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  filters: v.optional(v.array(TraceFilterPublicSchema)),
  last_retrieved_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  limit: v.pipe(
    v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2000),
      ),
      500,
    ),
    v.description('Max number of traces to be streamed'),
  ),
  truncate: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Truncate input, output and metadata to slim payloads'),
  ),
  strip_attachments: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
    ),
  ),
  exclude: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist([
              'name',
              'start_time',
              'end_time',
              'input',
              'output',
              'metadata',
              'tags',
              'error_info',
              'usage',
              'created_at',
              'created_by',
              'last_updated_by',
              'feedback_scores',
              'span_feedback_scores',
              'comments',
              'guardrails_validations',
              'total_estimated_cost',
              'span_count',
              'llm_span_count',
              'has_tool_spans',
              'duration',
              'ttft',
              'thread_id',
              'visibility_mode',
              'providers',
              'experiment',
              'annotation_queues',
              'source',
              'environment',
            ]),
            v.description('Fields to exclude from the response'),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Fields to exclude from the response'),
    ),
  ),
  from_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Filter traces created from this time (ISO-8601 format).'),
    ),
  ),
  to_time: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
      ),
    ),
  ),
})

export type TraceSearchStreamRequestPublicSchema = v.InferOutput<
  typeof TraceSearchStreamRequestPublicSchema
>

export const ViewInputSchema = v.pipe(
  v.object({
    kind: v.pipe(v.literal('query'), v.description('Source type')),
    query_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
      v.description('The saved query to run'),
    ),
    columns: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'The columns the author saw when it ran the query, name to type. Informational',
            ),
          ),
        ),
        v.description(
          'The columns the author saw when it ran the query, name to type. Informational',
        ),
      ),
    ),
  }),
  v.description(
    'A data source of a view; the host resolves it and passes the result under the input name',
  ),
)

export type ViewInputSchema = v.InferOutput<typeof ViewInputSchema>

export const ViewVersionSchema = v.pipe(
  v.partial(
    v.object({
      view_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      author: v.picklist(['user', 'ollie', 'agent']),
      summary: v.string(),
      type: v.literal('html'),
      engine_version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('HTML contract version the view was written against'),
      ),
      inputs: v.record(v.string(), ViewInputSchema),
      libraries: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Libraries the host loads before the view runs; omitted when it uses none',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Libraries the host loads before the view runs; omitted when it uses none'),
      ),
      html: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: v.string(),
    }),
  ),
  v.description('An immutable version of a view'),
)

export type ViewVersionSchema = v.InferOutput<typeof ViewVersionSchema>

export const ViewSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      area: v.literal('widget'),
      name: v.string(),
      description: v.string(),
      current_version: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: v.string(),
      last_updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_updated_by: v.string(),
      version: ViewVersionSchema,
    }),
  ),
  v.description('A generated view and the version that renders'),
)

export type ViewSchema = v.InferOutput<typeof ViewSchema>

export const ViewCreateSchema = v.object({
  area: v.pipe(
    v.literal('widget'),
    v.description('The content area the view is written for; fixed after creation'),
  ),
  name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
  summary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
      v.description('What the first version shows, one line'),
    ),
  ),
  author: v.optional(
    v.pipe(
      v.picklist(['user', 'ollie', 'agent']),
      v.description('Who produced the version: user (default), ollie or agent. Informational only'),
    ),
  ),
  type: v.pipe(v.literal('html'), v.description('View type')),
  engine_version: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
    v.description('HTML contract version the view was written against'),
  ),
  libraries: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z][a-z0-9-]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(50),
            ),
            v.description('Libraries the host loads before the view runs; none when omitted'),
          ),
        ),
        v.minLength(0),
        v.maxLength(10),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Libraries the host loads before the view runs; none when omitted'),
    ),
  ),
  inputs: v.pipe(
    v.record(v.string(), ViewInputSchema),
    v.description(
      'Input name to data source, one or several; the view receives one data object with a key per input',
    ),
  ),
  html: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000000)),
    v.description('The view: HTML, CSS and script rendered in a sandboxed iframe'),
  ),
})

export type ViewCreateSchema = v.InferOutput<typeof ViewCreateSchema>

export const ViewVersionCreateSchema = v.object({
  summary: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
      v.description('What changed, one line'),
    ),
  ),
  author: v.optional(
    v.pipe(
      v.picklist(['user', 'ollie', 'agent']),
      v.description('Who produced the version: user (default), ollie or agent. Informational only'),
    ),
  ),
  type: v.pipe(v.literal('html'), v.description('View type')),
  engine_version: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
    v.description('HTML contract version the view was written against'),
  ),
  libraries: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z][a-z0-9-]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(50),
            ),
            v.description('Libraries the host loads before the view runs; none when omitted'),
          ),
        ),
        v.minLength(0),
        v.maxLength(10),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Libraries the host loads before the view runs; none when omitted'),
    ),
  ),
  inputs: v.pipe(
    v.record(v.string(), ViewInputSchema),
    v.description(
      'Input name to data source, one or several; the view receives one data object with a key per input',
    ),
  ),
  html: v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000000)),
    v.description('The view: HTML, CSS and script rendered in a sandboxed iframe'),
  ),
})

export type ViewVersionCreateSchema = v.InferOutput<typeof ViewVersionCreateSchema>

export const ViewVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      author: v.picklist(['user', 'ollie', 'agent']),
      summary: v.pipe(
        v.string(),
        v.description('Change summary; omitted when the author gave none'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: v.string(),
    }),
  ),
  v.description('A version of a view without its HTML'),
)

export type ViewVersionSummarySchema = v.InferOutput<typeof ViewVersionSummarySchema>

export const ViewVersionPageSchema = v.pipe(
  v.partial(
    v.object({
      content: v.array(ViewVersionSummarySchema),
      page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of versions in this page'),
      ),
      total: v.pipe(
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
  ),
  v.description("A page of a view's versions, newest first"),
)

export type ViewVersionPageSchema = v.InferOutput<typeof ViewVersionPageSchema>

export const ViewCurrentVersionSchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('An existing version number of the view, starting at 1'),
    ),
  }),
  v.description('The version to make current'),
)

export type ViewCurrentVersionSchema = v.InferOutput<typeof ViewCurrentVersionSchema>

export const ViewUpdateSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
      v.minCodePoints(0),
      v.maxCodePoints(150),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      v.description('Omit to keep the description; an empty or blank string clears it'),
    ),
  }),
)

export type ViewUpdateSchema = v.InferOutput<typeof ViewUpdateSchema>

export const WelcomeWizardTrackingSchema = v.partial(
  v.object({
    completed: v.pipe(v.boolean(), v.description('Whether the welcome wizard has been completed')),
  }),
)

export type WelcomeWizardTrackingSchema = v.InferOutput<typeof WelcomeWizardTrackingSchema>

export const WelcomeWizardSubmissionSchema = v.partial(
  v.object({
    role: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
      v.description('Optional user role'),
    ),
    integrations: v.pipe(
      v.array(v.pipe(v.string(), v.description('List of integrations the user selected'))),
      v.description('List of integrations the user selected'),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.minCodePoints(0), v.maxCodePoints(255)),
      v.description('Optional user email'),
    ),
    join_beta_program: v.pipe(
      v.boolean(),
      v.description('Whether user wants to join beta programs'),
    ),
  }),
)

export type WelcomeWizardSubmissionSchema = v.InferOutput<typeof WelcomeWizardSubmissionSchema>

export const PermissionSchema = v.partial(
  v.object({ permissionName: v.string(), permissionValue: v.string() }),
)

export type PermissionSchema = v.InferOutput<typeof PermissionSchema>

export const WorkspaceUserPermissionsSchema = v.partial(
  v.object({
    userName: v.string(),
    workspaceName: v.string(),
    permissions: v.array(PermissionSchema),
  }),
)

export type WorkspaceUserPermissionsSchema = v.InferOutput<typeof WorkspaceUserPermissionsSchema>

export const WorkspaceMetricsSummaryRequestSchema = v.object({
  project_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  interval_start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_before_end: v.optional(v.boolean()),
})

export type WorkspaceMetricsSummaryRequestSchema = v.InferOutput<
  typeof WorkspaceMetricsSummaryRequestSchema
>

export const DataPointDoubleSchema = v.object({
  time: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  value: v.optional(v.number()),
})

export type DataPointDoubleSchema = v.InferOutput<typeof DataPointDoubleSchema>

export const WorkspaceMetricResponseSchema = v.partial(v.object({ results: v.array(ResultSchema) }))

export type WorkspaceMetricResponseSchema = v.InferOutput<typeof WorkspaceMetricResponseSchema>

export const WorkspaceMetricRequestSchema = v.object({
  project_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  name: v.optional(v.string()),
  interval_start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  start_before_end: v.optional(v.boolean()),
})

export type WorkspaceMetricRequestSchema = v.InferOutput<typeof WorkspaceMetricRequestSchema>

export const WorkspaceConfigurationSchema = v.partial(
  v.object({
    timeout_to_mark_thread_as_inactive: v.pipe(
      v.string(),
      v.description(
        'Duration in ISO-8601 format (e.g., PT30M for 30 minutes, PT2H for 2 hours, P1D for 1 day). Minimum precision supported is seconds, please use a duration with seconds precision or higher. Also, the max duration allowed is 7 days.',
      ),
    ),
    truncation_on_tables: v.pipe(
      v.boolean(),
      v.description(
        'Enable or disable data truncation in table views. When disabled, the frontend will limit pagination to prevent performance issues. Default: true (truncation enabled).',
      ),
      v.metadata({ examples: [true] }),
    ),
    color_map: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description(
            'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
          ),
        ),
      ),
      v.description(
        'Workspace-level color map. Maps label names to hex color values (e.g. #FF0000). Max 10000 entries.',
      ),
    ),
  }),
)

export type WorkspaceConfigurationSchema = v.InferOutput<typeof WorkspaceConfigurationSchema>

export const BreakdownConfigSchema = v.partial(
  v.object({
    field: v.pipe(
      v.picklist([
        'none',
        'tags',
        'metadata',
        'name',
        'error_info',
        'error_type',
        'model',
        'provider',
        'type',
        'guardrail_name',
      ]),
      v.description(
        'Field to group by. Tags are overlapping groups: each tag receives the full metric value. For cost, adding tag groups can exceed actual spend; use provider or model for additive span cost totals.',
      ),
    ),
    metadata_key: v.string(),
    sub_metric: v.string(),
  }),
)

export type BreakdownConfigSchema = v.InferOutput<typeof BreakdownConfigSchema>

export const WorkspaceSpanMetricRequestSchema = v.object({
  project_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  ),
  metric_type: v.optional(
    v.picklist([
      'FEEDBACK_SCORES',
      'TRACE_COUNT',
      'TOKEN_USAGE',
      'DURATION',
      'COST',
      'GUARDRAILS_FAILED_COUNT',
      'THREAD_COUNT',
      'THREAD_DURATION',
      'THREAD_FEEDBACK_SCORES',
      'SPAN_FEEDBACK_SCORES',
      'SPAN_COUNT',
      'SPAN_DURATION',
      'SPAN_TOKEN_USAGE',
      'TRACE_AVERAGE_DURATION',
      'TRACE_ERROR_RATE',
      'SPAN_AVERAGE_DURATION',
      'SPAN_COST',
      'SPAN_ERROR_RATE',
      'THREAD_AVERAGE_DURATION',
      'THREAD_COST',
    ]),
  ),
  interval: v.optional(v.picklist(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'])),
  breakdown: v.optional(BreakdownConfigSchema),
  filters: v.optional(v.array(SpanFilterSchema)),
  interval_start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  interval_end: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  start_before_end: v.optional(v.boolean()),
})

export type WorkspaceSpanMetricRequestSchema = v.InferOutput<
  typeof WorkspaceSpanMetricRequestSchema
>

export const WorkspaceTokenUsageNamesRequestSchema = v.partial(
  v.object({
    project_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type WorkspaceTokenUsageNamesRequestSchema = v.InferOutput<
  typeof WorkspaceTokenUsageNamesRequestSchema
>

export const WorkspaceMetricsSummaryResponseSchema = v.partial(
  v.object({ results: v.array(ResultSchema) }),
)

export type WorkspaceMetricsSummaryResponseSchema = v.InferOutput<
  typeof WorkspaceMetricsSummaryResponseSchema
>

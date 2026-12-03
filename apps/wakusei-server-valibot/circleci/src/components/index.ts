import * as v from 'valibot'

export const JSONDurationSchema = v.pipe(v.string(), v.regex(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/))

export type JSONDurationSchema = v.InferOutput<typeof JSONDurationSchema>

export const ClaimResponseSchema = v.object({
  audience: v.optional(v.array(v.string())),
  audience_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  org_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
  ttl: v.optional(JSONDurationSchema),
  ttl_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ClaimResponseSchema = v.InferOutput<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = v.partial(
  v.object({ audience: v.array(v.string()), ttl: JSONDurationSchema }),
)

export type PatchClaimsRequestSchema = v.InferOutput<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = v.partial(
  v.object({
    created: v.array(v.pipe(v.string(), v.description('policy names'))),
    deleted: v.array(v.pipe(v.string(), v.description('policy names'))),
    modified: v.array(v.pipe(v.string(), v.description('policy names'))),
  }),
)

export type BundleDiffSchema = v.InferOutput<typeof BundleDiffSchema>

export const BundlePayloadSchema = v.partial(
  v.object({ policies: v.record(v.string(), v.pipe(v.string(), v.description('policy content'))) }),
)

export type BundlePayloadSchema = v.InferOutput<typeof BundlePayloadSchema>

export const ViolationSchema = v.object({ reason: v.string(), rule: v.string() })

export type ViolationSchema = v.InferOutput<typeof ViolationSchema>

export const DecisionSchema = v.object({
  enabled_rules: v.optional(v.array(v.string())),
  hard_failures: v.optional(v.array(ViolationSchema)),
  reason: v.optional(v.string()),
  soft_failures: v.optional(v.array(ViolationSchema)),
  status: v.string(),
})

export type DecisionSchema = v.InferOutput<typeof DecisionSchema>

export const DecisionLogSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    decision: DecisionSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    metadata: v.partial(
      v.object({
        build_number: v.pipe(v.number(), v.integer()),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ssh_rerun: v.boolean(),
        vcs: v.partial(
          v.object({
            branch: v.string(),
            origin_repository_url: v.string(),
            release_tag: v.string(),
            target_repository_url: v.string(),
          }),
        ),
      }),
    ),
    policies: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.codePoints(128))),
      v.description('policy-name-to-hash-map'),
      v.metadata({
        examples: [
          {
            policy_name1:
              '1f40fc92da241694750979ee6cf582f2d5d7d28e18335de05abc54d0560e0f5302860c652bf08d560252aa5e74210546f369fbbbce8c12cfc7957b2652fe9a75',
            policy_name2:
              '5267768822ee624d48fce15ec5ca79cbd602cb7f4c2157a516556991f22ef8c7b5ef7b18d1ff41c59370efb0858651d44a936c11b7b144c48fe04df3c6a3e8da',
          },
        ],
      }),
    ),
    time_taken_ms: v.pipe(v.number(), v.integer()),
  }),
)

export type DecisionLogSchema = v.InferOutput<typeof DecisionLogSchema>

export const DecisionSettingsSchema = v.partial(v.object({ enabled: v.boolean() }))

export type DecisionSettingsSchema = v.InferOutput<typeof DecisionSettingsSchema>

export const PolicySchema = v.partial(
  v.object({
    content: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
    name: v.string(),
  }),
)

export type PolicySchema = v.InferOutput<typeof PolicySchema>

export const PolicyBundleSchema = v.record(v.string(), v.any())

export type PolicyBundleSchema = v.InferOutput<typeof PolicyBundleSchema>

export const GroupSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for group'),
    ),
    name: v.pipe(v.string(), v.description('Name of group')),
    description: v.pipe(v.string(), v.description('Description field on group')),
  }),
)

export type GroupSchema = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.partial(
  v.strictObject({
    items: v.array(GroupSchema),
    next_page_token: v.nullable(v.string()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type GroupsSchema = v.InferOutput<typeof GroupsSchema>

export const ContextListSchema = v.strictObject({
  items: v.array(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the context.'),
      ),
      name: v.pipe(v.string(), v.description('The user defined name of the context.')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the context was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
    }),
  ),
  next_page_token: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A token to pass as a `page-token` query parameter to return the next page of results.',
    ),
  ),
})

export type ContextListSchema = v.InferOutput<typeof ContextListSchema>

export const ContextCreatedSchema = v.strictObject({
  name: v.pipe(v.string(), v.description('The user defined name of the context.')),
  owner: v.union([
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['account', 'organization']),
          v.description(
            'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
          ),
          v.metadata({ examples: ['organization'] }),
        ),
      ),
    }),
    v.strictObject({
      slug: v.pipe(
        v.string(),
        v.description(
          'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.literal('organization'),
          v.description(
            'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
          ),
        ),
      ),
    }),
  ]),
})

export type ContextCreatedSchema = v.InferOutput<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = v.pipe(
  v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
  v.description('message response'),
)

export type DeleteContextResponseSchema = v.InferOutput<typeof DeleteContextResponseSchema>

export const ContextSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the context.'),
  ),
  name: v.pipe(v.string(), v.description('The user defined name of the context.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the context was created.'),
    v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
  ),
})

export type ContextSchema = v.InferOutput<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = v.partial(
  v.strictObject({
    items: v.array(
      v.partial(
        v.strictObject({
          context_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('UUID of the context'),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('UUID of the restriction'),
          ),
          project_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
            ),
          ),
          restriction_type: v.pipe(
            v.picklist(['project', 'expression', 'group']),
            v.description('Type of the restriction'),
          ),
          restriction_value: v.pipe(
            v.string(),
            v.description('Value used to evaluate the restriction'),
          ),
        }),
      ),
    ),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('Token that can be used to retrieve next page of results'),
    ),
  }),
)

export type ContextProjectRestrictionsListSchema = v.InferOutput<
  typeof ContextProjectRestrictionsListSchema
>

export const EnvVarListSchema = v.strictObject({
  items: v.array(
    v.strictObject({
      variable: v.pipe(
        v.string(),
        v.description('The name of the environment variable'),
        v.metadata({ examples: ['POSTGRES_USER'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the environment variable was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the environment variable was updated'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
      context_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ID of the context (UUID)'),
      ),
    }),
  ),
  next_page_token: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A token to pass as a `page-token` query parameter to return the next page of results.',
    ),
  ),
})

export type EnvVarListSchema = v.InferOutput<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = v.pipe(
  v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
  v.description('message response'),
)

export type DeleteEnvVarSchema = v.InferOutput<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = v.union([
  v.strictObject({
    variable: v.pipe(
      v.string(),
      v.description('The name of the environment variable'),
      v.metadata({ examples: ['POSTGRES_USER'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the environment variable was created.'),
      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the environment variable was updated'),
      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
    ),
    context_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the context (UUID)'),
    ),
  }),
  v.pipe(
    v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
])

export type UpdateEnvVarSchema = v.InferOutput<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = v.partial(
  v.strictObject({
    advanced: v.partial(
      v.strictObject({
        autocancel_builds: v.pipe(
          v.boolean(),
          v.description(
            'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
          ),
        ),
        build_fork_prs: v.pipe(
          v.boolean(),
          v.description('Run builds for pull requests from forks.'),
        ),
        build_prs_only: v.pipe(
          v.boolean(),
          v.description(
            'Once enabled, we will only build branches that have associated pull requests open.',
          ),
        ),
        disable_ssh: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
          ),
        ),
        forks_receive_secret_env_vars: v.pipe(
          v.boolean(),
          v.description(
            "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
          ),
        ),
        oss: v.pipe(
          v.boolean(),
          v.description(
            'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
          ),
        ),
        set_github_status: v.pipe(
          v.boolean(),
          v.description(
            "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
          ),
        ),
        setup_workflows: v.pipe(
          v.boolean(),
          v.description(
            'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
          ),
        ),
        write_settings_requires_admin: v.pipe(
          v.boolean(),
          v.description(
            'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
          ),
        ),
        pr_only_branch_overrides: v.pipe(
          v.array(v.string()),
          v.description(
            'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
          ),
        ),
      }),
    ),
  }),
)

export type ProjectSettingsSchema = v.InferOutput<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID of the project restriction'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      ),
    ),
    restriction_type: v.pipe(
      v.picklist(['project', 'expression', 'group']),
      v.description('Type of the restriction'),
    ),
    restriction_value: v.pipe(v.string(), v.description('Value used to evaluate the restriction')),
  }),
)

export type RestrictionCreatedSchema = v.InferOutput<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = v.partial(
  v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) }),
)

export type RestrictionDeletedSchema = v.InferOutput<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = v.strictObject({
  usage_export_job_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: v.picklist(['created', 'processing', 'failed', 'completed']),
  start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  download_urls: v.pipe(
    v.array(v.pipe(v.string(), v.url())),
    v.description(
      'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    ),
  ),
})

export type UsageExportJobSchema = v.InferOutput<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = v.strictObject({
  usage_export_job_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: v.picklist(['created', 'processing', 'failed', 'completed']),
  download_urls: v.pipe(
    v.array(v.pipe(v.string(), v.url())),
    v.description(
      'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    ),
  ),
  error_reason: v.optional(v.string()),
})

export type GetUsageExportJobStatusSchema = v.InferOutput<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = v.partial(
  v.strictObject({
    definition_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
      ),
      v.metadata({ examples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'] }),
    ),
    config: v.pipe(
      v.partial(
        v.strictObject({
          branch: v.pipe(
            v.string(),
            v.description(
              'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
            ),
            v.metadata({ examples: ['main'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
            ),
            v.metadata({ examples: ['v2'] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ branch: 'main' }] }),
    ),
    checkout: v.pipe(
      v.partial(
        v.strictObject({
          branch: v.pipe(
            v.string(),
            v.description(
              'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
            ),
            v.metadata({ examples: ['main'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
            ),
            v.metadata({ examples: ['v2'] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ tag: 'v2' }] }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
      ),
      v.metadata({
        examples: [{ example_param: 'my value', example_param2: true, example_param3: 3 }],
      }),
    ),
  }),
)

export type TriggerPipelineRequestSchema = v.InferOutput<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = v.partial(
  v.strictObject({
    message: v.pipe(
      v.string(),
      v.description('A message indicating the reason why a pipeline was not triggered'),
      v.metadata({ examples: ['Ignoring pipeline due to CI skip in the commit'] }),
    ),
  }),
)

export type PipelineNotTriggeredResponseSchema = v.InferOutput<
  typeof PipelineNotTriggeredResponseSchema
>

export const PipelineTriggeredResponseSchema = v.partial(
  v.strictObject({
    state: v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type PipelineTriggeredResponseSchema = v.InferOutput<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = v.partial(
  v.strictObject({
    full_name: v.pipe(
      v.string(),
      v.description('The fully-qualified name of the repository.'),
      v.metadata({ examples: ['some-org/some-repo-name'] }),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      v.metadata({ examples: ['some-repo-id'] }),
    ),
  }),
)

export type PipelineDefinitionRepoSchema = v.InferOutput<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the pipeline definition.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the pipeline definition.'),
      v.metadata({ examples: ['some pipeline'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the pipeline definition.'),
      v.metadata({ examples: ['some pipeline description'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the pipeline definition was created.'),
    ),
    config_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description('The integration provider for this resource.'),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: PipelineDefinitionRepoSchema,
          file_path: v.pipe(
            v.string(),
            v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
            v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
          ),
        }),
      ),
      v.description(
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
      ),
    ),
    checkout_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description('The integration provider for this resource.'),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: PipelineDefinitionRepoSchema,
        }),
      ),
      v.description('The resource to be used when running the `checkout` command.'),
    ),
  }),
)

export type PipelineDefinitionSchema = v.InferOutput<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = v.partial(
  v.strictObject({ items: v.array(PipelineDefinitionSchema) }),
)

export type PipelineDefinitionListSchema = v.InferOutput<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = v.strictObject({
  name: v.pipe(
    v.string(),
    v.description('The name of the pipeline definition.'),
    v.metadata({ examples: ['Some pipeline name'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the pipeline definition.'),
      v.metadata({ examples: ['Some pipeline description'] }),
    ),
  ),
  config_source: v.union([
    v.pipe(
      v.strictObject({
        provider: v.pipe(
          v.picklist(['github_app', 'github_server']),
          v.description(
            'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
          ),
          v.metadata({ examples: ['github_app'] }),
        ),
        repo: v.strictObject({
          external_id: v.pipe(
            v.string(),
            v.description(
              'External identifier for the repository, as defined by the respective version control provider.',
            ),
            v.metadata({ examples: ['some-repo-id'] }),
          ),
        }),
        file_path: v.pipe(
          v.string(),
          v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
          v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
        ),
      }),
      v.description('Config source for external providers (repo required)'),
    ),
    v.pipe(
      v.strictObject({
        provider: v.pipe(
          v.literal('circleci'),
          v.description('The integration provider for this resource.'),
        ),
        file_path: v.pipe(
          v.string(),
          v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
          v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
        ),
      }),
      v.description('Config source for CircleCI provider (no repo required)'),
    ),
  ]),
  checkout_source: v.pipe(
    v.strictObject({
      provider: v.pipe(
        v.picklist(['github_app', 'github_server']),
        v.description(
          'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
        ),
        v.metadata({ examples: ['github_app'] }),
      ),
      repo: v.strictObject({
        external_id: v.pipe(
          v.string(),
          v.description(
            'External identifier for the repository, as defined by the respective version control provider.',
          ),
          v.metadata({ examples: ['some-repo-id'] }),
        ),
      }),
    }),
    v.description('The resource to be used when running the `checkout` command.'),
  ),
})

export type CreatePipelineDefinitionRequestSchema = v.InferOutput<
  typeof CreatePipelineDefinitionRequestSchema
>

export const UpdatePipelineDefinitionRequestSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('The name of the pipeline definition.'),
      v.metadata({ examples: ['Some pipeline name'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the pipeline definition.'),
      v.metadata({ examples: ['Some pipeline description'] }),
    ),
    config_source: v.pipe(
      v.partial(
        v.strictObject({
          file_path: v.pipe(
            v.string(),
            v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
            v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
          ),
        }),
      ),
      v.description(
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
      ),
    ),
    checkout_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description(
              'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
            ),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: v.partial(
            v.strictObject({
              external_id: v.pipe(
                v.string(),
                v.description(
                  'External identifier for the repository, as defined by the respective version control provider.',
                ),
                v.metadata({ examples: ['some-repo-id'] }),
              ),
            }),
          ),
        }),
      ),
      v.description('The resource to be used when running the `checkout` command.'),
    ),
  }),
)

export type UpdatePipelineDefinitionRequestSchema = v.InferOutput<
  typeof UpdatePipelineDefinitionRequestSchema
>

export const PipelineDefinitionDeletedSchema = v.partial(
  v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) }),
)

export type PipelineDefinitionDeletedSchema = v.InferOutput<typeof PipelineDefinitionDeletedSchema>

export const TriggerEventPresetSchema = v.pipe(
  v.picklist([
    'all-pushes',
    'only-tags',
    'default-branch-pushes',
    'only-build-prs',
    'only-open-prs',
    'only-labeled-prs',
    'only-merged-prs',
    'only-ready-for-review-prs',
    'only-build-pushes-to-non-draft-prs',
    'only-merged-or-closed-prs',
    'pr-comment-equals-run-ci',
    'non-draft-pr-opened',
    'pushes-to-merge-queues',
  ]),
  v.description(
    'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
  ),
  v.metadata({ examples: ['all-pushes'] }),
)

export type TriggerEventPresetSchema = v.InferOutput<typeof TriggerEventPresetSchema>

export const TriggerSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the trigger.'),
    ),
    event_name: v.pipe(
      v.string(),
      v.description('The name of the event that will trigger the pipeline.'),
      v.metadata({ examples: ['some event name'] }),
    ),
    event_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description(
              'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
            ),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: v.pipe(
            v.partial(
              v.strictObject({
                full_name: v.pipe(
                  v.string(),
                  v.description('The fully-qualified name of the repository.'),
                  v.metadata({ examples: ['some-org/some-repo-name'] }),
                ),
                external_id: v.pipe(
                  v.string(),
                  v.description(
                    'External identifier for the repository, as defined by the respective version control provider.',
                  ),
                  v.metadata({ examples: ['some-repo-id'] }),
                ),
              }),
            ),
            v.description(
              'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
            ),
          ),
          webhook: v.pipe(
            v.partial(
              v.strictObject({
                url: v.pipe(
                  v.string(),
                  v.description('The URL to use when triggering this webhook.'),
                  v.metadata({
                    examples: ['https://some-webhook.invalid/some-endpoint?secret=some-secret'],
                  }),
                ),
                sender: v.pipe(
                  v.string(),
                  v.description('The name of the webhook sender.'),
                  v.metadata({ examples: ['datadog'] }),
                ),
              }),
            ),
            v.description(
              'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
            ),
          ),
          schedule: v.pipe(
            v.partial(
              v.strictObject({
                cron_expression: v.pipe(
                  v.string(),
                  v.description('The cron expression defining when this trigger fires.'),
                  v.metadata({ examples: ['*/5 * * * *'] }),
                ),
                attribution_actor: v.pipe(
                  v.partial(
                    v.strictObject({
                      id: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description(
                          'The unique ID of the user that pipeline runs are attributed to.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
                  ),
                ),
              }),
            ),
            v.description(
              'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
            ),
          ),
        }),
      ),
      v.description(
        'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
      ),
    ),
    event_preset: TriggerEventPresetSchema,
    checkout_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      ),
      v.metadata({ examples: ['some-checkout-ref'] }),
    ),
    config_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      ),
      v.metadata({ examples: ['some-config-ref'] }),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      ),
      v.metadata({ examples: [{ deploy_env: 'staging' }] }),
    ),
  }),
)

export type TriggerSchema = v.InferOutput<typeof TriggerSchema>

export const TriggerListSchema = v.partial(v.strictObject({ items: v.array(TriggerSchema) }))

export type TriggerListSchema = v.InferOutput<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = v.strictObject({
  event_source: v.pipe(
    v.strictObject({
      provider: v.pipe(
        v.string(),
        v.description(
          'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
        ),
        v.metadata({ examples: ['github_app'] }),
      ),
      repo: v.optional(
        v.pipe(
          v.strictObject({
            external_id: v.pipe(
              v.string(),
              v.description(
                'External identifier for the repository, as defined by the respective version control provider.',
              ),
              v.metadata({ examples: ['some-repo-id'] }),
            ),
          }),
          v.description(
            'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
          ),
        ),
      ),
      webhook: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              sender: v.pipe(
                v.string(),
                v.description('The sender of the webhook.'),
                v.metadata({ examples: ['some-webhook-sender'] }),
              ),
            }),
          ),
          v.description(
            'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
          ),
        ),
      ),
      schedule: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              cron_expression: v.pipe(
                v.string(),
                v.description(
                  'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                ),
                v.metadata({ examples: ['*/5 * * * *'] }),
              ),
              attribution_actor: v.pipe(
                v.picklist(['current', 'system']),
                v.description(
                  'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                ),
                v.metadata({ examples: ['current'] }),
              ),
            }),
          ),
          v.description(
            'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
          ),
        ),
      ),
    }),
    v.description(
      'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
    ),
  ),
  event_preset: v.optional(
    v.pipe(
      TriggerEventPresetSchema,
      v.description(
        'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
      ),
    ),
  ),
  checkout_ref: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      ),
      v.metadata({ examples: ['some-checkout-ref'] }),
    ),
  ),
  config_ref: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      ),
      v.metadata({ examples: ['some-config-ref'] }),
    ),
  ),
  event_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      ),
      v.metadata({ examples: ['some-event-name'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      ),
      v.metadata({ examples: [{ deploy_env: 'staging' }] }),
    ),
  ),
})

export type CreateTriggerRequestSchema = v.InferOutput<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = v.partial(
  v.strictObject({
    event_preset: TriggerEventPresetSchema,
    checkout_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when checking out code for pipeline runs created from this trigger.',
      ),
      v.metadata({ examples: ['some-checkout-ref'] }),
    ),
    config_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when fetching config for pipeline runs created from this trigger.',
      ),
      v.metadata({ examples: ['some-config-ref'] }),
    ),
    event_name: v.pipe(
      v.string(),
      v.description(
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      ),
      v.metadata({ examples: ['some event name'] }),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description(
        'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    event_source: v.partial(
      v.strictObject({
        webhook: v.partial(
          v.strictObject({
            sender: v.pipe(
              v.string(),
              v.description(
                'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
              ),
              v.metadata({ examples: ['some sender'] }),
            ),
          }),
        ),
        schedule: v.pipe(
          v.partial(
            v.strictObject({
              cron_expression: v.pipe(
                v.string(),
                v.description(
                  'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                ),
                v.metadata({ examples: ['*/5 * * * *'] }),
              ),
              attribution_actor: v.pipe(
                v.picklist(['current', 'system']),
                v.description(
                  'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                ),
                v.metadata({ examples: ['current'] }),
              ),
            }),
          ),
          v.description(
            'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
          ),
        ),
      }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      ),
      v.metadata({ examples: [{ deploy_env: 'staging' }] }),
    ),
  }),
)

export type UpdateTriggerRequestSchema = v.InferOutput<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = v.partial(
  v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) }),
)

export type TriggerDeletedSchema = v.InferOutput<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = v.strictObject({
  component_name: v.pipe(
    v.string(),
    v.description('The component name'),
    v.metadata({ examples: ['frontend'] }),
  ),
  current_version: v.pipe(
    v.string(),
    v.description('The current version'),
    v.metadata({ examples: ['1.0.0'] }),
  ),
  environment_name: v.pipe(
    v.string(),
    v.description('The environment name'),
    v.metadata({ examples: ['production'] }),
  ),
  namespace: v.optional(
    v.pipe(v.string(), v.description('The namespace'), v.metadata({ examples: ['default'] })),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('The extra parameters for the rollback pipeline'),
      v.metadata({ examples: [{ param1: 'value1', param2: 'value2' }] }),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.string(),
      v.description('The reason for the rollback'),
      v.metadata({ examples: ['The component is down'] }),
    ),
  ),
  target_version: v.pipe(
    v.string(),
    v.description('The target version'),
    v.metadata({ examples: ['1.0.1'] }),
  ),
})

export type RollbackProjectRequestSchema = v.InferOutput<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the rollback pipeline or the command created to handle the rollback',
      ),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    rollback_type: v.pipe(
      v.string(),
      v.description('The type of the rollback'),
      v.metadata({ examples: ['PIPELINE'] }),
    ),
  }),
)

export type RollbackProjectResponseSchema = v.InferOutput<typeof RollbackProjectResponseSchema>

export const LabelSchema = v.partial(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.description('The key of the label'),
      v.metadata({ examples: ['env'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the label'),
      v.metadata({ examples: ['prod'] }),
    ),
  }),
)

export type LabelSchema = v.InferOutput<typeof LabelSchema>

export const ComponentSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The component ID'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The component name'),
      v.metadata({ examples: ['service-a'] }),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The project ID of the component'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    labels: v.pipe(v.array(LabelSchema), v.description('The labels associated with the component')),
    release_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of releases for this component'),
      v.metadata({ examples: [1] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the component was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the component was updated'),
    ),
  }),
)

export type ComponentSchema = v.InferOutput<typeof ComponentSchema>

export const PaginatedComponentListSchema = v.partial(
  v.strictObject({
    items: v.array(ComponentSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('The pagination token to use when fetching the next page in this result set.'),
    ),
  }),
)

export type PaginatedComponentListSchema = v.InferOutput<typeof PaginatedComponentListSchema>

export const VersionSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('The version name'),
      v.metadata({ examples: ['1.0.0'] }),
    ),
    environment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the environment in which the version has been deployed'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    namespace: v.pipe(
      v.string(),
      v.description('The namespace in which the version was deployed'),
      v.metadata({ examples: ['default'] }),
    ),
    is_live: v.pipe(
      v.boolean(),
      v.description('Whether the version is live or not'),
      v.metadata({ examples: [true] }),
    ),
    pipeline_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the pipeline that deployed the version'),
      v.metadata({ examples: ['cc54a110-d03f-4916-96fc-ff36a1221ed7'] }),
    ),
    workflow_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the CircleCI workflow that deployed the version'),
      v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
    ),
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the CircleCI job that deployed the version'),
      v.metadata({ examples: ['f7e18b53-db27-4706-ad77-b16dc1e6fc53'] }),
    ),
    job_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of the CircleCI job that deployed the version'),
      v.metadata({ examples: [123] }),
    ),
    last_deployed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time at which the version was last deployed'),
    ),
  }),
)

export type VersionSchema = v.InferOutput<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = v.partial(
  v.strictObject({
    items: v.array(VersionSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('The pagination token to use when fetching the next page in this result set.'),
    ),
  }),
)

export type PaginatedComponentVersionListSchema = v.InferOutput<
  typeof PaginatedComponentVersionListSchema
>

export const EnvironmentSchema = v.partial(
  v.strictObject({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the environment was created'),
    ),
    description: v.pipe(
      v.string(),
      v.description('Short description given to the environment'),
      v.metadata({ examples: ['some description'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The environment ID'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    labels: v.pipe(v.array(LabelSchema), v.description('The labels associated to the environment')),
    name: v.pipe(
      v.string(),
      v.description('The environment name'),
      v.metadata({ examples: ['prod-app'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the environment was updated'),
    ),
  }),
)

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = v.partial(
  v.strictObject({
    items: v.array(EnvironmentSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('The pagination token to use when fetching the next page in this result set.'),
    ),
  }),
)

export type PaginatedEnvironmentListSchema = v.InferOutput<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The exporter ID.'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    org_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The organization ID that owns this exporter.'),
      v.metadata({ examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'] }),
    ),
    endpoint: v.pipe(
      v.string(),
      v.description('The OTLP endpoint to send spans to.'),
      v.metadata({ examples: ['otel.example.com:4317'] }),
    ),
    protocol: v.pipe(
      v.picklist(['grpc', 'http']),
      v.description('The OTLP transport to use when exporting data.'),
      v.metadata({ examples: ['grpc'] }),
    ),
    insecure: v.pipe(
      v.boolean(),
      v.description('Whether to use an insecure connection to the endpoint.'),
      v.metadata({ examples: [false] }),
    ),
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
      ),
    ),
    issues: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
      ),
    ),
  }),
)

export type ExporterSchema = v.InferOutput<typeof ExporterSchema>

export const ExporterListSchema = v.array(ExporterSchema)

export type ExporterListSchema = v.InferOutput<typeof ExporterListSchema>

export const CreateExporterRequestSchema = v.strictObject({
  org_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The organization ID to create the exporter for.'),
    v.metadata({ examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'] }),
  ),
  endpoint: v.pipe(
    v.string(),
    v.description(
      "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
    ),
    v.metadata({ examples: ['otel.example.com:4317'] }),
  ),
  protocol: v.pipe(
    v.picklist(['grpc', 'http']),
    v.description('The OTLP transport to use when exporting data.'),
    v.metadata({ examples: ['grpc'] }),
  ),
  insecure: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether to use an insecure connection to the endpoint.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  headers: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Additional headers to include in export requests.'),
    ),
  ),
})

export type CreateExporterRequestSchema = v.InferOutput<typeof CreateExporterRequestSchema>

export const WebhookScopeSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the scope being used (at the moment, only project ID is supported).'),
      v.metadata({ examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of the scope being used.'),
      v.metadata({ examples: ['project'] }),
    ),
  }),
  v.description('The scope in which the relevant events that will trigger webhooks.'),
)

export type WebhookScopeSchema = v.InferOutput<typeof WebhookScopeSchema>

export const WebhookSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the webhook.'),
    v.metadata({ examples: ['8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the webhook.'),
    v.metadata({ examples: ['my-webhook'] }),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
    ),
    v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
  ),
  verify_tls: v.pipe(
    v.boolean(),
    v.description('Whether to enforce TLS certificate verification when delivering the webhook.'),
    v.metadata({ examples: [true] }),
  ),
  signing_secret: v.pipe(
    v.string(),
    v.description(
      'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
    ),
    v.metadata({ examples: ['********'] }),
  ),
  events: v.pipe(
    v.pipe(
      v.array(v.picklist(['workflow-completed', 'job-completed'])),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Events that will trigger the webhook.'),
    v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
  ),
  scope: WebhookScopeSchema,
  is_enabled: v.pipe(
    v.boolean(),
    v.description('Whether the webhook is enabled.'),
    v.metadata({ examples: [true] }),
  ),
  auto_disabled_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the webhook was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the webhook was last updated.'),
  ),
})

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>

export const WebhookListSchema = v.strictObject({
  items: v.array(WebhookSchema),
  next_page_token: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A token to pass as a `page-token` query parameter to return the next page of results.',
    ),
  ),
})

export type WebhookListSchema = v.InferOutput<typeof WebhookListSchema>

export const CreateWebhookScopeSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('ID of the scope being used (at the moment, only project ID is supported).'),
      v.metadata({ examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'] }),
    ),
    type: v.pipe(
      v.literal('project'),
      v.description('Type of the scope being used.'),
      v.metadata({ examples: ['project'] }),
    ),
  }),
  v.description('The scope in which the relevant events that will trigger webhooks.'),
)

export type CreateWebhookScopeSchema = v.InferOutput<typeof CreateWebhookScopeSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Name of the webhook.'),
      v.metadata({ examples: ['my-webhook'] }),
    ),
    events: v.pipe(
      v.pipe(
        v.array(v.picklist(['workflow-completed', 'job-completed'])),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Events that will trigger the webhook.'),
      v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      ),
      v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
    ),
    'verify-tls': v.pipe(
      v.boolean(),
      v.description('Whether to enforce TLS certificate verification when delivering the webhook.'),
      v.metadata({ examples: [true] }),
    ),
    'signing-secret': v.pipe(
      v.string(),
      v.description(
        'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      ),
      v.metadata({ examples: ['super-secret-value'] }),
    ),
    'is-enabled': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the webhook is enabled. Defaults to true.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    scope: CreateWebhookScopeSchema,
  }),
  v.description('The parameters for a create webhook request.'),
)

export type CreateWebhookRequestSchema = v.InferOutput<typeof CreateWebhookRequestSchema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of the webhook.'),
        v.metadata({ examples: ['my-webhook'] }),
      ),
      events: v.pipe(
        v.pipe(
          v.array(v.picklist(['workflow-completed', 'job-completed'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Events that will trigger the webhook.'),
        v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        ),
        v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
      ),
      'signing-secret': v.pipe(
        v.string(),
        v.description(
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        ),
        v.metadata({ examples: ['super-secret-value'] }),
      ),
      'verify-tls': v.pipe(
        v.boolean(),
        v.description(
          'Whether to enforce TLS certificate verification when delivering the webhook.',
        ),
        v.metadata({ examples: [true] }),
      ),
      'is-enabled': v.pipe(
        v.boolean(),
        v.description('Whether the webhook is enabled. Omit it to keep the current value.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('The parameters for an update webhook request.'),
)

export type UpdateWebhookRequestSchema = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = v.partial(
  v.strictObject({
    message: v.pipe(
      v.string(),
      v.description('Response message.'),
      v.metadata({ examples: ['Webhook deleted.'] }),
    ),
  }),
)

export type WebhookDeletedSchema = v.InferOutput<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = v.pipe(
  v.any(),
  v.metadata({
    examples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }],
  }),
)

export type PipelineValuesSchema = v.InferOutput<typeof PipelineValuesSchema>

export const WorkflowSchema = v.strictObject({
  pipeline_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the pipeline this workflow belongs to.'),
    v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
  ),
  canceled_by: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user who canceled the workflow.'),
      v.metadata({ examples: ['026a6d28-c22e-4aab-a8b4-bd7131a8ea35'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the workflow.'),
    v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f08'] }),
  ),
  auto_rerun_number: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the workflow.'),
    v.metadata({ examples: ['build-and-test'] }),
  ),
  project_slug: v.pipe(
    v.string(),
    v.description('The project-slug for the pipeline this workflow belongs to.'),
    v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
  ),
  errored_by: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user associated with the error on the workflow.'),
      v.metadata({ examples: ['c6e40f70-a80a-4ccc-af88-8d985a7bc622'] }),
    ),
  ),
  tag: v.optional(
    v.pipe(
      v.nullable(v.literal('setup')),
      v.description('Tag used for the workflow.'),
      v.metadata({ examples: ['setup'] }),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'success',
      'canceled',
      'error',
      'failed',
      'failing',
      'not_run',
      'on_hold',
      'running',
      'unauthorized',
    ]),
    v.description('The current status of the workflow.'),
  ),
  started_by: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the user who started the workflow.'),
    v.metadata({ examples: ['03987f6a-4c27-4dc1-b6ab-c7e83bb3e713'] }),
  ),
  max_auto_reruns: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of auto reruns specified for the workflow.'),
      v.metadata({ examples: [5] }),
    ),
  ),
  pipeline_number: v.pipe(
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
    v.description('The number of the pipeline this workflow belongs to.'),
    v.metadata({ examples: [25] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the workflow was created.'),
  ),
  stopped_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The date and time the workflow stopped.'),
  ),
})

export type WorkflowSchema = v.InferOutput<typeof WorkflowSchema>

export const GetJobResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  job_number: v.optional(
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
      v.description('The number of the job.'),
    ),
  ),
  type: v.optional(v.pipe(v.string(), v.description('The type of the job.'))),
  status: v.string(),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pipeline_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workflow_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  started_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  stopped_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type GetJobResponseSchema = v.InferOutput<typeof GetJobResponseSchema>

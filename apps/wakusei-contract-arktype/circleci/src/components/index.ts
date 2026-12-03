import { type } from 'arktype'

export const JSONDurationSchema = type('string').and(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/)

export type JSONDurationSchema = typeof JSONDurationSchema.infer

export const ClaimResponseSchema = type({
  'audience?': 'string[]',
  'audience_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  org_id: 'string.uuid',
  'project_id?': 'string.uuid',
  'ttl?': JSONDurationSchema,
  'ttl_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ClaimResponseSchema = typeof ClaimResponseSchema.infer

export const PatchClaimsRequestSchema = type({
  'audience?': 'string[]',
  'ttl?': JSONDurationSchema,
})

export type PatchClaimsRequestSchema = typeof PatchClaimsRequestSchema.infer

export const BundleDiffSchema = type({
  'created?': type(type('string').describe('policy names')).array(),
  'deleted?': type(type('string').describe('policy names')).array(),
  'modified?': type(type('string').describe('policy names')).array(),
})

export type BundleDiffSchema = typeof BundleDiffSchema.infer

export const BundlePayloadSchema = type({
  'policies?': type({ '[string]': type('string').describe('policy content') }),
})

export type BundlePayloadSchema = typeof BundlePayloadSchema.infer

export const ViolationSchema = type({ reason: 'string', rule: 'string' })

export type ViolationSchema = typeof ViolationSchema.infer

export const DecisionSchema = type({
  'enabled_rules?': 'string[]',
  'hard_failures?': type(ViolationSchema).array(),
  'reason?': 'string',
  'soft_failures?': type(ViolationSchema).array(),
  status: 'string',
})

export type DecisionSchema = typeof DecisionSchema.infer

export const DecisionLogSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'decision?': DecisionSchema,
  'id?': 'string.uuid',
  'metadata?': type({
    'build_number?': 'number.integer',
    'project_id?': 'string.uuid',
    'ssh_rerun?': 'boolean',
    'vcs?': type({
      'branch?': 'string',
      'origin_repository_url?': 'string',
      'release_tag?': 'string',
      'target_repository_url?': 'string',
    }),
  }),
  'policies?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length === 128 || ctx.mustBe('exactly 128 characters'),
    ),
  }).describe('policy-name-to-hash-map'),
  'time_taken_ms?': 'number.integer',
})

export type DecisionLogSchema = typeof DecisionLogSchema.infer

export const DecisionSettingsSchema = type({ 'enabled?': 'boolean' })

export type DecisionSettingsSchema = typeof DecisionSettingsSchema.infer

export const PolicySchema = type({
  'content?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'name?': 'string',
})

export type PolicySchema = typeof PolicySchema.infer

export const PolicyBundleSchema = type({ '[string]': 'unknown' })

export type PolicyBundleSchema = typeof PolicyBundleSchema.infer

export const GroupSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for group'),
  'name?': type('string').describe('Name of group'),
  'description?': type('string').describe('Description field on group'),
  '+': 'reject',
})

export type GroupSchema = typeof GroupSchema.infer

export const GroupsSchema = type({
  'items?': type(GroupSchema).array(),
  'next_page_token?': 'string | null',
  'total_count?': 'number.integer',
  '+': 'reject',
})

export type GroupsSchema = typeof GroupsSchema.infer

export const ContextListSchema = type({
  items: type(
    type({
      id: type('string.uuid').describe('The unique ID of the context.'),
      name: type('string').describe('The user defined name of the context.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the context was created.'),
      '+': 'reject',
    }),
  ).array(),
  next_page_token: type('string | null').describe(
    'A token to pass as a `page-token` query parameter to return the next page of results.',
  ),
  '+': 'reject',
})

export type ContextListSchema = typeof ContextListSchema.infer

export const ContextCreatedSchema = type({
  name: type('string').describe('The user defined name of the context.'),
  owner: type(
    type({
      id: type('string.uuid').describe(
        'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
      ),
      'type?': type("'account' | 'organization'").describe(
        'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
      ),
      '+': 'reject',
    }),
  ).or(
    type({
      slug: type('string').describe(
        'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
      ),
      'type?': type("'organization'").describe(
        'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
      ),
      '+': 'reject',
    }),
  ),
  '+': 'reject',
})

export type ContextCreatedSchema = typeof ContextCreatedSchema.infer

export const DeleteContextResponseSchema = type({
  message: type('string').describe('A human-readable message'),
  '+': 'reject',
}).describe('message response')

export type DeleteContextResponseSchema = typeof DeleteContextResponseSchema.infer

export const ContextSchema = type({
  id: type('string.uuid').describe('The unique ID of the context.'),
  name: type('string').describe('The user defined name of the context.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the context was created.'),
  '+': 'reject',
})

export type ContextSchema = typeof ContextSchema.infer

export const ContextProjectRestrictionsListSchema = type({
  'items?': type(
    type({
      'context_id?': type('string.uuid').describe('UUID of the context'),
      'id?': type('string.uuid').describe('UUID of the restriction'),
      'project_id?': type('string.uuid').describe(
        'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      ),
      'name?': type('string').describe(
        'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      ),
      'restriction_type?': type("'project' | 'expression' | 'group'").describe(
        'Type of the restriction',
      ),
      'restriction_value?': type('string').describe('Value used to evaluate the restriction'),
      '+': 'reject',
    }),
  ).array(),
  'next_page_token?': type('string | null').describe(
    'Token that can be used to retrieve next page of results',
  ),
  '+': 'reject',
})

export type ContextProjectRestrictionsListSchema = typeof ContextProjectRestrictionsListSchema.infer

export const EnvVarListSchema = type({
  items: type(
    type({
      variable: type('string').describe('The name of the environment variable'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the environment variable was created.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the environment variable was updated'),
      context_id: type('string.uuid').describe('ID of the context (UUID)'),
      '+': 'reject',
    }),
  ).array(),
  next_page_token: type('string | null').describe(
    'A token to pass as a `page-token` query parameter to return the next page of results.',
  ),
  '+': 'reject',
})

export type EnvVarListSchema = typeof EnvVarListSchema.infer

export const DeleteEnvVarSchema = type({
  message: type('string').describe('A human-readable message'),
  '+': 'reject',
}).describe('message response')

export type DeleteEnvVarSchema = typeof DeleteEnvVarSchema.infer

export const UpdateEnvVarSchema = type(
  type({
    variable: type('string').describe('The name of the environment variable'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time the environment variable was created.'),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time the environment variable was updated'),
    context_id: type('string.uuid').describe('ID of the context (UUID)'),
    '+': 'reject',
  }),
).or(
  type({ message: type('string').describe('A human-readable message'), '+': 'reject' }).describe(
    'message response',
  ),
)

export type UpdateEnvVarSchema = typeof UpdateEnvVarSchema.infer

export const ProjectSettingsSchema = type({
  'advanced?': type({
    'autocancel_builds?': type('boolean').describe(
      'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
    ),
    'build_fork_prs?': type('boolean').describe('Run builds for pull requests from forks.'),
    'build_prs_only?': type('boolean').describe(
      'Once enabled, we will only build branches that have associated pull requests open.',
    ),
    'disable_ssh?': type('boolean').describe(
      'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
    ),
    'forks_receive_secret_env_vars?': type('boolean').describe(
      "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
    ),
    'oss?': type('boolean').describe(
      'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
    ),
    'set_github_status?': type('boolean').describe(
      "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
    ),
    'setup_workflows?': type('boolean').describe(
      'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
    ),
    'write_settings_requires_admin?': type('boolean').describe(
      'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
    ),
    'pr_only_branch_overrides?': type('string[]').describe(
      'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectSettingsSchema = typeof ProjectSettingsSchema.infer

export const RestrictionCreatedSchema = type({
  'id?': type('string.uuid').describe('UUID of the project restriction'),
  'project_id?': type('string.uuid').describe(
    'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
  ),
  'name?': type('string').describe(
    'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
  ),
  'restriction_type?': type("'project' | 'expression' | 'group'").describe(
    'Type of the restriction',
  ),
  'restriction_value?': type('string').describe('Value used to evaluate the restriction'),
  '+': 'reject',
})

export type RestrictionCreatedSchema = typeof RestrictionCreatedSchema.infer

export const RestrictionDeletedSchema = type({
  'message?': type('string').describe('Response message'),
  '+': 'reject',
})

export type RestrictionDeletedSchema = typeof RestrictionDeletedSchema.infer

export const UsageExportJobSchema = type({
  usage_export_job_id: 'string.uuid',
  state: "'created' | 'processing' | 'failed' | 'completed'",
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  download_urls: type('string.url[]').describe(
    'A list of pre signed urls that the client can use to download the results of a Usage Export.',
  ),
  '+': 'reject',
})

export type UsageExportJobSchema = typeof UsageExportJobSchema.infer

export const GetUsageExportJobStatusSchema = type({
  usage_export_job_id: 'string.uuid',
  state: "'created' | 'processing' | 'failed' | 'completed'",
  download_urls: type('string.url[]').describe(
    'A list of pre signed urls that the client can use to download the results of a Usage Export.',
  ),
  'error_reason?': 'string',
  '+': 'reject',
})

export type GetUsageExportJobStatusSchema = typeof GetUsageExportJobStatusSchema.infer

export const TriggerPipelineRequestSchema = type({
  'definition_id?': type('string.uuid').describe(
    'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
  ),
  'config?': type({
    'branch?': type('string').describe(
      'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
    ),
    'tag?': type('string').describe(
      'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
    ),
    '+': 'reject',
  }),
  'checkout?': type({
    'branch?': type('string').describe(
      'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
    ),
    'tag?': type('string').describe(
      'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
    ),
    '+': 'reject',
  }),
  'parameters?': type('unknown').describe(
    'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
  ),
  '+': 'reject',
})

export type TriggerPipelineRequestSchema = typeof TriggerPipelineRequestSchema.infer

export const PipelineNotTriggeredResponseSchema = type({
  'message?': type('string').describe(
    'A message indicating the reason why a pipeline was not triggered',
  ),
  '+': 'reject',
})

export type PipelineNotTriggeredResponseSchema = typeof PipelineNotTriggeredResponseSchema.infer

export const PipelineTriggeredResponseSchema = type({
  'state?': "'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'number?': 'number.integer',
  'id?': 'string.uuid',
  '+': 'reject',
})

export type PipelineTriggeredResponseSchema = typeof PipelineTriggeredResponseSchema.infer

export const PipelineDefinitionRepoSchema = type({
  'full_name?': type('string').describe('The fully-qualified name of the repository.'),
  'external_id?': type('string').describe(
    'External identifier for the repository, as defined by the respective version control provider.',
  ),
  '+': 'reject',
})

export type PipelineDefinitionRepoSchema = typeof PipelineDefinitionRepoSchema.infer

export const PipelineDefinitionSchema = type({
  'id?': type('string.uuid').describe('The unique ID of the pipeline definition.'),
  'name?': type('string').describe('The name of the pipeline definition.'),
  'description?': type('string').describe('The description of the pipeline definition.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the pipeline definition was created.'),
  'config_source?': type({
    'provider?': type('string').describe('The integration provider for this resource.'),
    'repo?': PipelineDefinitionRepoSchema,
    'file_path?': type('string').describe(
      'Path to CircleCI config YAML file to use for this pipeline definition.',
    ),
    '+': 'reject',
  }).describe(
    'The resource that stores the CircleCI config YAML used for this pipeline definition.',
  ),
  'checkout_source?': type({
    'provider?': type('string').describe('The integration provider for this resource.'),
    'repo?': PipelineDefinitionRepoSchema,
    '+': 'reject',
  }).describe('The resource to be used when running the `checkout` command.'),
  '+': 'reject',
})

export type PipelineDefinitionSchema = typeof PipelineDefinitionSchema.infer

export const PipelineDefinitionListSchema = type({
  'items?': type(PipelineDefinitionSchema).array(),
  '+': 'reject',
})

export type PipelineDefinitionListSchema = typeof PipelineDefinitionListSchema.infer

export const CreatePipelineDefinitionRequestSchema = type({
  name: type('string').describe('The name of the pipeline definition.'),
  'description?': type('string').describe('The description of the pipeline definition.'),
  config_source: type(
    type({
      provider: type("'github_app' | 'github_server'").describe(
        'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
      ),
      repo: type({
        external_id: type('string').describe(
          'External identifier for the repository, as defined by the respective version control provider.',
        ),
        '+': 'reject',
      }),
      file_path: type('string').describe(
        'Path to CircleCI config YAML file to use for this pipeline definition.',
      ),
      '+': 'reject',
    }).describe('Config source for external providers (repo required)'),
  ).or(
    type({
      provider: type("'circleci'").describe('The integration provider for this resource.'),
      file_path: type('string').describe(
        'Path to CircleCI config YAML file to use for this pipeline definition.',
      ),
      '+': 'reject',
    }).describe('Config source for CircleCI provider (no repo required)'),
  ),
  checkout_source: type({
    provider: type("'github_app' | 'github_server'").describe(
      'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
    ),
    repo: type({
      external_id: type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }).describe('The resource to be used when running the `checkout` command.'),
  '+': 'reject',
})

export type CreatePipelineDefinitionRequestSchema =
  typeof CreatePipelineDefinitionRequestSchema.infer

export const UpdatePipelineDefinitionRequestSchema = type({
  'name?': type('string').describe('The name of the pipeline definition.'),
  'description?': type('string').describe('The description of the pipeline definition.'),
  'config_source?': type({
    'file_path?': type('string').describe(
      'Path to CircleCI config YAML file to use for this pipeline definition.',
    ),
    '+': 'reject',
  }).describe(
    'The resource that stores the CircleCI config YAML used for this pipeline definition.',
  ),
  'checkout_source?': type({
    'provider?': type('string').describe(
      'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
    ),
    'repo?': type({
      'external_id?': type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }).describe('The resource to be used when running the `checkout` command.'),
  '+': 'reject',
})

export type UpdatePipelineDefinitionRequestSchema =
  typeof UpdatePipelineDefinitionRequestSchema.infer

export const PipelineDefinitionDeletedSchema = type({
  'message?': type('string').describe('Response message'),
  '+': 'reject',
})

export type PipelineDefinitionDeletedSchema = typeof PipelineDefinitionDeletedSchema.infer

export const TriggerEventPresetSchema = type(
  "'all-pushes' | 'only-tags' | 'default-branch-pushes' | 'only-build-prs' | 'only-open-prs' | 'only-labeled-prs' | 'only-merged-prs' | 'only-ready-for-review-prs' | 'only-build-pushes-to-non-draft-prs' | 'only-merged-or-closed-prs' | 'pr-comment-equals-run-ci' | 'non-draft-pr-opened' | 'pushes-to-merge-queues'",
).describe(
  'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
)

export type TriggerEventPresetSchema = typeof TriggerEventPresetSchema.infer

export const TriggerSchema = type({
  'id?': type('string.uuid').describe('The unique ID of the trigger.'),
  'event_name?': type('string').describe('The name of the event that will trigger the pipeline.'),
  'event_source?': type({
    'provider?': type('string').describe(
      'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
    ),
    'repo?': type({
      'full_name?': type('string').describe('The fully-qualified name of the repository.'),
      'external_id?': type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }).describe(
      'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
    ),
    'webhook?': type({
      'url?': type('string').describe('The URL to use when triggering this webhook.'),
      'sender?': type('string').describe('The name of the webhook sender.'),
      '+': 'reject',
    }).describe(
      'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
    ),
    'schedule?': type({
      'cron_expression?': type('string').describe(
        'The cron expression defining when this trigger fires.',
      ),
      'attribution_actor?': type({
        'id?': type('string.uuid').describe(
          'The unique ID of the user that pipeline runs are attributed to.',
        ),
        '+': 'reject',
      }).describe(
        'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
      ),
      '+': 'reject',
    }).describe(
      'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
    ),
    '+': 'reject',
  }).describe(
    'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
  ),
  'event_preset?': TriggerEventPresetSchema,
  'checkout_ref?': type('string').describe(
    'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
  ),
  'config_ref?': type('string').describe(
    'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
  ),
  'disabled?': type('boolean').describe(
    'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
  ),
  'parameters?': type('unknown').describe(
    'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
  ),
  '+': 'reject',
})

export type TriggerSchema = typeof TriggerSchema.infer

export const TriggerListSchema = type({ 'items?': type(TriggerSchema).array(), '+': 'reject' })

export type TriggerListSchema = typeof TriggerListSchema.infer

export const CreateTriggerRequestSchema = type({
  event_source: type({
    provider: type('string').describe(
      'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
    ),
    'repo?': type({
      external_id: type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }).describe(
      'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
    ),
    'webhook?': type({
      'sender?': type('string').describe('The sender of the webhook.'),
      '+': 'reject',
    }).describe(
      'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
    ),
    'schedule?': type({
      'cron_expression?': type('string').describe(
        'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
      ),
      'attribution_actor?': type("'current' | 'system'").describe(
        'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
      ),
      '+': 'reject',
    }).describe(
      'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
    ),
    '+': 'reject',
  }).describe(
    'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
  ),
  'event_preset?': TriggerEventPresetSchema.describe(
    'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
  ),
  'checkout_ref?': type('string').describe(
    'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
  ),
  'config_ref?': type('string').describe(
    'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
  ),
  'event_name?': type('string').describe(
    'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
  ),
  'disabled?': type('boolean').describe(
    'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
  ),
  'parameters?': type('unknown').describe(
    'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
  ),
  '+': 'reject',
})

export type CreateTriggerRequestSchema = typeof CreateTriggerRequestSchema.infer

export const UpdateTriggerRequestSchema = type({
  'event_preset?': TriggerEventPresetSchema,
  'checkout_ref?': type('string').describe(
    'The ref to use when checking out code for pipeline runs created from this trigger.',
  ),
  'config_ref?': type('string').describe(
    'The ref to use when fetching config for pipeline runs created from this trigger.',
  ),
  'event_name?': type('string').describe(
    'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
  ),
  'disabled?': type('boolean').describe(
    'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
  ),
  'event_source?': type({
    'webhook?': type({
      'sender?': type('string').describe(
        'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
      ),
      '+': 'reject',
    }),
    'schedule?': type({
      'cron_expression?': type('string').describe(
        'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
      ),
      'attribution_actor?': type("'current' | 'system'").describe(
        'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
      ),
      '+': 'reject',
    }).describe(
      'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
    ),
    '+': 'reject',
  }),
  'parameters?': type('unknown').describe(
    'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
  ),
  '+': 'reject',
})

export type UpdateTriggerRequestSchema = typeof UpdateTriggerRequestSchema.infer

export const TriggerDeletedSchema = type({
  'message?': type('string').describe('Response message'),
  '+': 'reject',
})

export type TriggerDeletedSchema = typeof TriggerDeletedSchema.infer

export const RollbackProjectRequestSchema = type({
  component_name: type('string').describe('The component name'),
  current_version: type('string').describe('The current version'),
  environment_name: type('string').describe('The environment name'),
  'namespace?': type('string').describe('The namespace'),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'The extra parameters for the rollback pipeline',
  ),
  'reason?': type('string').describe('The reason for the rollback'),
  target_version: type('string').describe('The target version'),
  '+': 'reject',
})

export type RollbackProjectRequestSchema = typeof RollbackProjectRequestSchema.infer

export const RollbackProjectResponseSchema = type({
  'id?': type('string.uuid').describe(
    'The ID of the rollback pipeline or the command created to handle the rollback',
  ),
  'rollback_type?': type('string').describe('The type of the rollback'),
  '+': 'reject',
})

export type RollbackProjectResponseSchema = typeof RollbackProjectResponseSchema.infer

export const LabelSchema = type({
  'key?': type('string').describe('The key of the label'),
  'value?': type('string').describe('The value of the label'),
  '+': 'reject',
})

export type LabelSchema = typeof LabelSchema.infer

export const ComponentSchema = type({
  'id?': type('string.uuid').describe('The component ID'),
  'name?': type('string').describe('The component name'),
  'project_id?': type('string.uuid').describe('The project ID of the component'),
  'labels?': type(LabelSchema).array().describe('The labels associated with the component'),
  'release_count?': type('number.integer').describe('The number of releases for this component'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the component was created'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the component was updated'),
  '+': 'reject',
})

export type ComponentSchema = typeof ComponentSchema.infer

export const PaginatedComponentListSchema = type({
  'items?': type(ComponentSchema).array(),
  'next_page_token?': type('string | null').describe(
    'The pagination token to use when fetching the next page in this result set.',
  ),
  '+': 'reject',
})

export type PaginatedComponentListSchema = typeof PaginatedComponentListSchema.infer

export const VersionSchema = type({
  'name?': type('string').describe('The version name'),
  'environment_id?': type('string.uuid').describe(
    'The ID of the environment in which the version has been deployed',
  ),
  'namespace?': type('string').describe('The namespace in which the version was deployed'),
  'is_live?': type('boolean').describe('Whether the version is live or not'),
  'pipeline_id?': type('string.uuid').describe('The ID of the pipeline that deployed the version'),
  'workflow_id?': type('string.uuid').describe(
    'The ID of the CircleCI workflow that deployed the version',
  ),
  'job_id?': type('string.uuid').describe('The ID of the CircleCI job that deployed the version'),
  'job_number?': type('number.integer').describe(
    'The number of the CircleCI job that deployed the version',
  ),
  'last_deployed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the version was last deployed'),
  '+': 'reject',
})

export type VersionSchema = typeof VersionSchema.infer

export const PaginatedComponentVersionListSchema = type({
  'items?': type(VersionSchema).array(),
  'next_page_token?': type('string | null').describe(
    'The pagination token to use when fetching the next page in this result set.',
  ),
  '+': 'reject',
})

export type PaginatedComponentVersionListSchema = typeof PaginatedComponentVersionListSchema.infer

export const EnvironmentSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the environment was created'),
  'description?': type('string').describe('Short description given to the environment'),
  'id?': type('string.uuid').describe('The environment ID'),
  'labels?': type(LabelSchema).array().describe('The labels associated to the environment'),
  'name?': type('string').describe('The environment name'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the environment was updated'),
  '+': 'reject',
})

export type EnvironmentSchema = typeof EnvironmentSchema.infer

export const PaginatedEnvironmentListSchema = type({
  'items?': type(EnvironmentSchema).array(),
  'next_page_token?': type('string | null').describe(
    'The pagination token to use when fetching the next page in this result set.',
  ),
  '+': 'reject',
})

export type PaginatedEnvironmentListSchema = typeof PaginatedEnvironmentListSchema.infer

export const ExporterSchema = type({
  'id?': type('string.uuid').describe('The exporter ID.'),
  'org_id?': type('string.uuid').describe('The organization ID that owns this exporter.'),
  'endpoint?': type('string').describe('The OTLP endpoint to send spans to.'),
  'protocol?': type("'grpc' | 'http'").describe('The OTLP transport to use when exporting data.'),
  'insecure?': type('boolean').describe('Whether to use an insecure connection to the endpoint.'),
  'headers?': type({ '[string]': 'string' }).describe(
    'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
  ),
  'issues?': type('string[]').describe(
    'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
  ),
  '+': 'reject',
})

export type ExporterSchema = typeof ExporterSchema.infer

export const ExporterListSchema = type(ExporterSchema).array()

export type ExporterListSchema = typeof ExporterListSchema.infer

export const CreateExporterRequestSchema = type({
  org_id: type('string.uuid').describe('The organization ID to create the exporter for.'),
  endpoint: type('string').describe(
    "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
  ),
  protocol: type("'grpc' | 'http'").describe('The OTLP transport to use when exporting data.'),
  'insecure?': type('boolean').describe('Whether to use an insecure connection to the endpoint.'),
  'headers?': type({ '[string]': 'string' }).describe(
    'Additional headers to include in export requests.',
  ),
  '+': 'reject',
})

export type CreateExporterRequestSchema = typeof CreateExporterRequestSchema.infer

export const WebhookScopeSchema = type({
  id: type('string.uuid').describe(
    'ID of the scope being used (at the moment, only project ID is supported).',
  ),
  type: type('string').describe('Type of the scope being used.'),
  '+': 'reject',
}).describe('The scope in which the relevant events that will trigger webhooks.')

export type WebhookScopeSchema = typeof WebhookScopeSchema.infer

export const WebhookSchema = type({
  id: type('string.uuid').describe('The unique ID of the webhook.'),
  name: type('string').describe('Name of the webhook.'),
  url: type('string').describe(
    'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
  ),
  verify_tls: type('boolean').describe(
    'Whether to enforce TLS certificate verification when delivering the webhook.',
  ),
  signing_secret: type('string').describe(
    'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
  ),
  events: type("'workflow-completed' | 'job-completed'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Events that will trigger the webhook.'),
  scope: WebhookScopeSchema,
  is_enabled: type('boolean').describe('Whether the webhook is enabled.'),
  auto_disabled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook was last updated.'),
  '+': 'reject',
})

export type WebhookSchema = typeof WebhookSchema.infer

export const WebhookListSchema = type({
  items: type(WebhookSchema).array(),
  next_page_token: type('string | null').describe(
    'A token to pass as a `page-token` query parameter to return the next page of results.',
  ),
  '+': 'reject',
})

export type WebhookListSchema = typeof WebhookListSchema.infer

export const CreateWebhookScopeSchema = type({
  id: type('string').describe(
    'ID of the scope being used (at the moment, only project ID is supported).',
  ),
  type: type("'project'").describe('Type of the scope being used.'),
  '+': 'reject',
}).describe('The scope in which the relevant events that will trigger webhooks.')

export type CreateWebhookScopeSchema = typeof CreateWebhookScopeSchema.infer

export const CreateWebhookRequestSchema = type({
  name: type('string').describe('Name of the webhook.'),
  events: type("'workflow-completed' | 'job-completed'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Events that will trigger the webhook.'),
  url: type('string').describe(
    'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
  ),
  'verify-tls': type('boolean').describe(
    'Whether to enforce TLS certificate verification when delivering the webhook.',
  ),
  'signing-secret': type('string').describe(
    'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
  ),
  'is-enabled?': type('boolean').describe('Whether the webhook is enabled. Defaults to true.'),
  scope: CreateWebhookScopeSchema,
  '+': 'reject',
}).describe('The parameters for a create webhook request.')

export type CreateWebhookRequestSchema = typeof CreateWebhookRequestSchema.infer

export const UpdateWebhookRequestSchema = type({
  'name?': type('string').describe('Name of the webhook.'),
  'events?': type("'workflow-completed' | 'job-completed'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Events that will trigger the webhook.'),
  'url?': type('string').describe(
    'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
  ),
  'signing-secret?': type('string').describe(
    'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
  ),
  'verify-tls?': type('boolean').describe(
    'Whether to enforce TLS certificate verification when delivering the webhook.',
  ),
  'is-enabled?': type('boolean').describe(
    'Whether the webhook is enabled. Omit it to keep the current value.',
  ),
  '+': 'reject',
}).describe('The parameters for an update webhook request.')

export type UpdateWebhookRequestSchema = typeof UpdateWebhookRequestSchema.infer

export const WebhookDeletedSchema = type({
  'message?': type('string').describe('Response message.'),
  '+': 'reject',
})

export type WebhookDeletedSchema = typeof WebhookDeletedSchema.infer

export const PipelineValuesSchema = type('unknown')

export type PipelineValuesSchema = typeof PipelineValuesSchema.infer

export const WorkflowSchema = type({
  pipeline_id: type('string.uuid').describe('The ID of the pipeline this workflow belongs to.'),
  'canceled_by?': type('string.uuid').describe('The ID of the user who canceled the workflow.'),
  id: type('string.uuid').describe('The unique ID of the workflow.'),
  'auto_rerun_number?': type('number.integer').describe(
    'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
  ),
  name: type('string').describe('The name of the workflow.'),
  project_slug: type('string').describe(
    'The project-slug for the pipeline this workflow belongs to.',
  ),
  'errored_by?': type('string.uuid').describe(
    'The ID of the user associated with the error on the workflow.',
  ),
  'tag?': type("'setup' | null").describe('Tag used for the workflow.'),
  status: type(
    "'success' | 'canceled' | 'error' | 'failed' | 'failing' | 'not_run' | 'on_hold' | 'running' | 'unauthorized'",
  ).describe('The current status of the workflow.'),
  started_by: type('string.uuid').describe('The ID of the user who started the workflow.'),
  'max_auto_reruns?': type('number.integer').describe(
    'The maximum number of auto reruns specified for the workflow.',
  ),
  pipeline_number: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of the pipeline this workflow belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the workflow was created.'),
  stopped_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the workflow stopped.'),
  '+': 'reject',
})

export type WorkflowSchema = typeof WorkflowSchema.infer

export const GetJobResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  'job_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of the job.'),
  'type?': type('string').describe('The type of the job.'),
  status: 'string',
  project_id: 'string.uuid',
  pipeline_id: 'string.uuid',
  workflow_id: 'string.uuid',
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stopped_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type GetJobResponseSchema = typeof GetJobResponseSchema.infer

import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActionRunResponseOutputSchema,
  ActivateVanitySubdomainResponseOutputSchema,
  AnalyticsResponseOutputSchema,
  ApiKeyResponseOutputSchema,
  AuthConfigResponseOutputSchema,
  BranchDeleteResponseOutputSchema,
  BranchDetailResponseOutputSchema,
  BranchResponseOutputSchema,
  BranchRestoreResponseOutputSchema,
  BranchUpdateResponseOutputSchema,
  BulkUpdateFunctionResponseOutputSchema,
  CreateOrganizationV1Schema,
  CreateProjectClaimTokenResponseOutputSchema,
  CreateProviderResponseOutputSchema,
  CreateRoleResponseOutputSchema,
  DatabaseUpgradeStatusResponseOutputSchema,
  DeleteProviderResponseOutputSchema,
  DeleteRolesResponseOutputSchema,
  DeployFunctionResponseOutputSchema,
  DiskAutoscaleConfigOutputSchema,
  DiskResponseOutputSchema,
  DiskUtilMetricsResponseOutputSchema,
  FunctionResponseOutputSchema,
  FunctionSlugResponseOutputSchema,
  GetProjectAvailableRestoreVersionsResponseOutputSchema,
  GetProjectDbMetadataResponseOutputSchema,
  GetProviderResponseOutputSchema,
  InviteExternalUserJitResponseOutputSchema,
  JitAccessResponseOutputSchema,
  JitAuthorizeAccessResponseOutputSchema,
  JitListAccessResponseOutputSchema,
  LegacyApiKeysResponseOutputSchema,
  ListActionRunResponseOutputSchema,
  ListProjectAddonsResponseOutputSchema,
  ListProvidersResponseOutputSchema,
  NetworkBanResponseEnrichedOutputSchema,
  NetworkBanResponseOutputSchema,
  NetworkRestrictionsResponseOutputSchema,
  NetworkRestrictionsV2ResponseOutputSchema,
  OAuthRevokeTokenBodySchema,
  OAuthTokenResponseOutputSchema,
  OrganizationProjectClaimResponseOutputSchema,
  OrganizationProjectsResponseOutputSchema,
  OrganizationResponseV1OutputSchema,
  PgsodiumConfigResponseOutputSchema,
  PostgresConfigResponseOutputSchema,
  PostgrestConfigWithJWTSecretResponseOutputSchema,
  ProjectClaimTokenResponseOutputSchema,
  ProjectUpgradeEligibilityResponseOutputSchema,
  ProjectUpgradeInitiateResponseOutputSchema,
  ReadOnlyStatusResponseOutputSchema,
  RealtimeConfigResponseOutputSchema,
  RegionsInfoV1OutputSchema,
  SecretResponseOutputSchema,
  SigningKeyResponseOutputSchema,
  SigningKeysResponseOutputSchema,
  SnippetListOutputSchema,
  SnippetResponseOutputSchema,
  SslEnforcementResponseOutputSchema,
  StorageConfigResponseOutputSchema,
  StreamableFileSchema,
  SubdomainAvailabilityResponseOutputSchema,
  SupavisorConfigResponseOutputSchema,
  ThirdPartyAuthOutputSchema,
  TypescriptResponseOutputSchema,
  UpdateCustomHostnameResponseOutputSchema,
  UpdateProviderResponseOutputSchema,
  UpdateRunStatusResponseOutputSchema,
  UpdateSupavisorConfigResponseOutputSchema,
  V1BackupScheduleResponseOutputSchema,
  V1BackupsResponseOutputSchema,
  V1CreateProjectBodySchema,
  V1GetMigrationResponseOutputSchema,
  V1GetUsageApiCountResponseOutputSchema,
  V1GetUsageApiRequestsCountResponseOutputSchema,
  V1ListEntitlementsResponseOutputSchema,
  V1ListMigrationsResponseOutputSchema,
  V1OrganizationMemberResponseOutputSchema,
  V1OrganizationSlugResponseOutputSchema,
  V1PgbouncerConfigResponseOutputSchema,
  V1PostgrestConfigResponseOutputSchema,
  V1ProfileResponseOutputSchema,
  V1ProjectAdvisorsResponseOutputSchema,
  V1ProjectRefResponseOutputSchema,
  V1ProjectResponseOutputSchema,
  V1ProjectWithDatabaseResponseOutputSchema,
  V1RestorePointResponseSchema,
  V1ServiceHealthResponseOutputSchema,
  V1StorageBucketResponseOutputSchema,
  V1UpdatePasswordResponseOutputSchema,
  VanitySubdomainConfigResponseOutputSchema,
} from '../components'

export const getV1BranchesBranchIdOrRef = os
  .route({
    method: 'GET',
    path: '/v1/branches/{branch_id_or_ref}',
    tags: ['Environments'],
    summary: 'Get database branch config',
    description: 'Fetches configurations of the specified database branch',
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BranchDetailResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BranchesBranchIdOrRef = os
  .route({
    method: 'DELETE',
    path: '/v1/branches/{branch_id_or_ref}',
    tags: ['Environments'],
    summary: 'Delete a database branch',
    description:
      'Deletes the specified database branch. By default, deletes immediately. Use force=false to schedule deletion with 1-hour grace period (only when soft deletion is enabled).',
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'force?': type('string'),
    }),
  )
  .output(BranchDeleteResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1BranchesBranchIdOrRef = os
  .route({
    method: 'PATCH',
    path: '/v1/branches/{branch_id_or_ref}',
    tags: ['Environments'],
    summary: 'Update database branch config',
    description: 'Updates the configuration of the specified database branch',
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'branch_name?': type('string'),
      'git_branch?': type('string'),
      'reset_on_push?': type('boolean').describe(
        'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
      ),
      'persistent?': type('boolean'),
      'status?': type(
        "'CREATING_PROJECT' | 'RUNNING_MIGRATIONS' | 'MIGRATIONS_PASSED' | 'MIGRATIONS_FAILED' | 'FUNCTIONS_DEPLOYED' | 'FUNCTIONS_FAILED'",
      ),
      'request_review?': type('boolean'),
      'notify_url?': type('string.url').describe('HTTP endpoint to receive branch status updates.'),
    }),
  )
  .output(BranchResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BranchesBranchIdOrRefPush = os
  .route({
    method: 'POST',
    path: '/v1/branches/{branch_id_or_ref}/push',
    tags: ['Environments'],
    summary: 'Pushes a database branch',
    description: 'Pushes the specified database branch',
    successStatus: 201,
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'migration_version?': type('string'),
    }),
  )
  .output(BranchUpdateResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BranchesBranchIdOrRefMerge = os
  .route({
    method: 'POST',
    path: '/v1/branches/{branch_id_or_ref}/merge',
    tags: ['Environments'],
    summary: 'Merges a database branch',
    description: 'Merges the specified database branch',
    successStatus: 201,
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'migration_version?': type('string'),
    }),
  )
  .output(BranchUpdateResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BranchesBranchIdOrRefReset = os
  .route({
    method: 'POST',
    path: '/v1/branches/{branch_id_or_ref}/reset',
    tags: ['Environments'],
    summary: 'Resets a database branch',
    description: 'Resets the specified database branch',
    successStatus: 201,
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'migration_version?': type('string'),
    }),
  )
  .output(BranchUpdateResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BranchesBranchIdOrRefRestore = os
  .route({
    method: 'POST',
    path: '/v1/branches/{branch_id_or_ref}/restore',
    tags: ['Environments'],
    summary: 'Restore a scheduled branch deletion',
    description: 'Cancels scheduled deletion and restores the branch to active state',
    successStatus: 201,
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BranchRestoreResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BranchesBranchIdOrRefDiff = os
  .route({
    method: 'GET',
    path: '/v1/branches/{branch_id_or_ref}/diff',
    tags: ['Environments'],
    summary: 'Diffs a database branch',
    description:
      'Diffs the specified database branch\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      branch_id_or_ref: type(
        type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
          .describe('Project ref'),
      ).or(
        type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'included_schemas?': type('string'),
      'pgdelta?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Projects = os
  .route({
    method: 'GET',
    path: '/v1/projects',
    tags: ['Projects'],
    summary: 'List all projects',
    description: "Returns a list of all projects you've previously created.",
  })
  .output(type(V1ProjectWithDatabaseResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Projects = os
  .route({
    method: 'POST',
    path: '/v1/projects',
    tags: ['Projects'],
    summary: 'Create a project',
    successStatus: 201,
  })
  .input(V1CreateProjectBodySchema)
  .output(V1ProjectResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsAvailableRegions = os
  .route({
    method: 'GET',
    path: '/v1/projects/available-regions',
    tags: ['Projects'],
    summary: 'Gets the list of available regions that can be used for a new project',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      organization_slug: type('string'),
      'continent?': type("'NA' | 'SA' | 'EU' | 'AF' | 'AS' | 'OC' | 'AN'"),
      'desired_instance_size?': type.enumerated(
        'nano',
        'micro',
        'small',
        'medium',
        'large',
        'xlarge',
        '2xlarge',
        '4xlarge',
        '8xlarge',
        '12xlarge',
        '16xlarge',
        '24xlarge',
        '24xlarge_optimized_memory',
        '24xlarge_optimized_cpu',
        '24xlarge_high_memory',
        '48xlarge',
        '48xlarge_optimized_memory',
        '48xlarge_optimized_cpu',
        '48xlarge_high_memory',
      ),
    }),
  )
  .output(RegionsInfoV1OutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Organizations = os
  .route({
    method: 'GET',
    path: '/v1/organizations',
    tags: ['Organizations'],
    summary: 'List all organizations',
    description: 'Returns a list of organizations that you currently belong to.',
  })
  .output(type(OrganizationResponseV1OutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Organizations = os
  .route({
    method: 'POST',
    path: '/v1/organizations',
    tags: ['Organizations'],
    summary: 'Create an organization',
    successStatus: 201,
  })
  .input(CreateOrganizationV1Schema)
  .output(OrganizationResponseV1OutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OauthAuthorize = os
  .route({
    method: 'GET',
    path: '/v1/oauth/authorize',
    tags: ['OAuth'],
    summary: 'Authorize user through oauth',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 204,
  })
  .input(
    type({
      client_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      response_type: type("'code' | 'token' | 'id_token token'"),
      redirect_uri: type('string'),
      'scope?': type('string'),
      'state?': type('string'),
      'response_mode?': type('string'),
      'code_challenge?': type('string'),
      'code_challenge_method?': type("'plain' | 'sha256' | 'S256'"),
      'organization_slug?': type('string').and(/^[\w-]+$/),
      'project_ref?': type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'target_flow?': type('string'),
      'resource?': type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OauthToken = os
  .route({
    method: 'POST',
    path: '/v1/oauth/token',
    tags: ['OAuth'],
    summary: "Exchange auth code for user's access and refresh token",
    description:
      'Supports `authorization_code`, `refresh_token`, and `urn:ietf:params:oauth:grant-type:jwt-bearer` grant types. The `jwt-bearer` grant type (IDJAG — identity-directed JWT assertion) is in beta and available on Team and Enterprise plans only.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .output(OAuthTokenResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OauthRevoke = os
  .route({
    method: 'POST',
    path: '/v1/oauth/revoke',
    tags: ['OAuth'],
    summary: "Revoke oauth app authorization and it's corresponding tokens",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 204,
  })
  .input(OAuthRevokeTokenBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OauthAuthorizeProjectClaim = os
  .route({
    method: 'GET',
    path: '/v1/oauth/authorize/project-claim',
    tags: ['OAuth'],
    summary: 'Authorize user through oauth and claim a project',
    description:
      'Initiates the OAuth authorization flow for the specified provider. After successful authentication, the user can claim ownership of the specified project.',
    successStatus: 204,
  })
  .input(
    type({
      project_ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      client_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      response_type: type("'code' | 'token' | 'id_token token'"),
      redirect_uri: type('string'),
      'state?': type('string'),
      'response_mode?': type('string'),
      'code_challenge?': type('string'),
      'code_challenge_method?': type("'plain' | 'sha256' | 'S256'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Snippets = os
  .route({
    method: 'GET',
    path: '/v1/snippets',
    tags: ['Database'],
    summary: 'Lists SQL snippets for the logged in user',
  })
  .input(
    type({
      'project_ref?': type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'cursor?': type('string'),
      'limit?': type('string'),
      'sort_by?': type("'name' | 'inserted_at'"),
      'sort_order?': type("'asc' | 'desc'"),
    }),
  )
  .output(SnippetListOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SnippetsId = os
  .route({
    method: 'GET',
    path: '/v1/snippets/{id}',
    tags: ['Database'],
    summary: 'Gets a specific SQL snippet',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .output(SnippetResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Profile = os
  .route({
    method: 'GET',
    path: '/v1/profile',
    tags: ['Profile'],
    summary: "Gets the user's profile",
  })
  .output(V1ProfileResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefActions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/actions',
    tags: ['Environments'],
    summary: 'List all action runs',
    description: 'Returns a paginated list of action runs of the specified project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 10'),
    }),
  )
  .output(ListActionRunResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefActionsRunId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/actions/{run_id}',
    tags: ['Environments'],
    summary: 'Get the status of an action run',
    description: 'Returns the current status of the specified action run.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      run_id: type('string'),
    }),
  )
  .output(ActionRunResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefActionsRunIdStatus = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/actions/{run_id}/status',
    tags: ['Environments'],
    summary: 'Update the status of an action run',
    description: 'Updates the status of an ongoing action run.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      run_id: type('string'),
      'clone?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'pull?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'health?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'configure?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'migrate?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'seed?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'deploy?': type(
        "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      ),
      'api_errors?': type(
        type(
          type({
            step: "'clone' | 'pull' | 'health' | 'configure' | 'migrate' | 'seed' | 'deploy'",
            method: type('string').narrow(
              (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
            ),
            path: type('string').narrow(
              (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
            ),
            status_code: type('number.integer >= 0 & number.integer <= 599').describe(
              'HTTP status code of the response, or 0 if the request timed out',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 200'))
        .describe(
          'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
        ),
    }),
  )
  .output(UpdateRunStatusResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefActionsRunIdLogs = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/actions/{run_id}/logs',
    tags: ['Environments'],
    summary: 'Get the logs of an action run',
    description: 'Returns the logs from the specified action run.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      run_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefApiKeys = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/api-keys',
    tags: ['Secrets'],
    summary: 'Get project api keys',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'reveal?': type('string'),
    }),
  )
  .output(type(ApiKeyResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefApiKeys = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/api-keys',
    tags: ['Secrets'],
    summary: 'Creates a new API key for the project',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'reveal?': type('string'),
      type: type("'publishable' | 'secret'"),
      name: type('string')
        .and(/^[a-z_][a-z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'description?': type('string | null'),
      'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
    }),
  )
  .output(ApiKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefApiKeysLegacy = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/api-keys/legacy',
    tags: ['Secrets'],
    summary:
      'Check whether JWT based legacy (anon, service_role) API keys are enabled. This API endpoint will be removed in the future, check for HTTP 404 Not Found.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(LegacyApiKeysResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefApiKeysLegacy = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/api-keys/legacy',
    tags: ['Secrets'],
    summary:
      'Disable or re-enable JWT based legacy (anon, service_role) API keys. This API endpoint will be removed in the future, check for HTTP 404 Not Found.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      enabled: type('string'),
    }),
  )
  .output(LegacyApiKeysResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefApiKeysId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/api-keys/{id}',
    tags: ['Secrets'],
    summary: 'Get API key',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'reveal?': type('string'),
    }),
  )
  .output(ApiKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefApiKeysId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/api-keys/{id}',
    tags: ['Secrets'],
    summary: 'Deletes an API key for the project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'reveal?': type('string'),
      'was_compromised?': type('string'),
      'reason?': type('string'),
    }),
  )
  .output(ApiKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefApiKeysId = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/api-keys/{id}',
    tags: ['Secrets'],
    summary: 'Updates an API key for the project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'reveal?': type('string'),
      'name?': type('string')
        .and(/^[a-z_][a-z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'description?': type('string | null'),
      'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
    }),
  )
  .output(ApiKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefBranches = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/branches',
    tags: ['Environments'],
    summary: 'List all database branches',
    description: 'Returns all database branches of the specified project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(type(BranchResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefBranches = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/branches',
    tags: ['Environments'],
    summary: 'Create a database branch',
    description: 'Creates a database branch from the specified project.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      branch_name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'git_branch?': type('string'),
      'is_default?': type('boolean'),
      'persistent?': type('boolean'),
      'region?': type('string'),
      'desired_instance_size?': type.enumerated(
        'pico',
        'nano',
        'micro',
        'small',
        'medium',
        'large',
        'xlarge',
        '2xlarge',
        '4xlarge',
        '8xlarge',
        '12xlarge',
        '16xlarge',
        '24xlarge',
        '24xlarge_optimized_memory',
        '24xlarge_optimized_cpu',
        '24xlarge_high_memory',
        '48xlarge',
        '48xlarge_optimized_memory',
        '48xlarge_optimized_cpu',
        '48xlarge_high_memory',
      ),
      'release_channel?': type(
        "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
      ).describe('Release channel. If not provided, GA will be used.'),
      'postgres_engine?': type("'15' | '17' | '17-oriole'").describe(
        'Postgres engine version. If not provided, the latest version will be used.',
      ),
      'secrets?': type({ '[string]': 'string' }),
      'with_data?': type('boolean'),
      'notify_url?': type('string.url').describe('HTTP endpoint to receive branch status updates.'),
    }),
  )
  .output(BranchResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefBranches = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/branches',
    tags: ['Environments'],
    summary: 'Disables preview branching',
    description: 'Disables preview branching for the specified project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefBranchesName = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/branches/{name}',
    tags: ['Environments'],
    summary: 'Get a database branch',
    description: 'Fetches the specified database branch by its name.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      name: type('string'),
    }),
  )
  .output(BranchResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefCustomHostname = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/custom-hostname',
    tags: ['Domains'],
    summary: "Gets project's custom hostname config",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(UpdateCustomHostnameResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefCustomHostname = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/custom-hostname',
    tags: ['Domains'],
    summary: "Deletes a project's custom hostname configuration",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'remove_addon?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefCustomHostnameInitialize = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/custom-hostname/initialize',
    tags: ['Domains'],
    summary: "Updates project's custom hostname configuration",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      custom_hostname: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
    }),
  )
  .output(UpdateCustomHostnameResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefCustomHostnameReverify = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/custom-hostname/reverify',
    tags: ['Domains'],
    summary: "Attempts to verify the DNS configuration for project's custom hostname configuration",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(UpdateCustomHostnameResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefCustomHostnameActivate = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/custom-hostname/activate',
    tags: ['Domains'],
    summary: 'Activates a custom hostname for a project.',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(UpdateCustomHostnameResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefJitAccess = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/jit-access',
    tags: ['Database'],
    summary: "Get project's temporary access configuration.",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(
    type(type({ state: "'enabled' | 'disabled'", 'appliedSuccessfully?': 'boolean' })).or(
      type({
        state: "'unavailable'",
        unavailableReason:
          "'platform_unsupported' | 'postgres_upgrade_required' | 'ssl_enforcement_required' | 'temporarily_unavailable'",
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefJitAccess = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/jit-access',
    tags: ['Database'],
    summary: "Update project's temporary access configuration.",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      state: type("'enabled' | 'disabled'"),
    }),
  )
  .output(
    type(type({ state: "'enabled' | 'disabled'", 'appliedSuccessfully?': 'boolean' })).or(
      type({
        state: "'unavailable'",
        unavailableReason:
          "'platform_unsupported' | 'postgres_upgrade_required' | 'ssl_enforcement_required' | 'temporarily_unavailable'",
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefNetworkBansRetrieve = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/network-bans/retrieve',
    tags: ['Projects'],
    summary: "Gets project's network bans",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(NetworkBanResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefNetworkBansRetrieveEnriched = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/network-bans/retrieve/enriched',
    tags: ['Projects'],
    summary:
      "Gets project's network bans with additional information about which databases they affect",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(NetworkBanResponseEnrichedOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefNetworkBans = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/network-bans',
    tags: ['Projects'],
    summary: 'Remove network bans.',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      ipv4_addresses: type('string[]').describe('List of IP addresses to unban.'),
      'requester_ip?': type('boolean').describe(
        "Include requester's public IP in the list of addresses to unban.",
      ),
      'identifier?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefNetworkRestrictions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/network-restrictions',
    tags: ['Projects'],
    summary: "Gets project's network restrictions",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(NetworkRestrictionsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefNetworkRestrictions = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/network-restrictions',
    tags: ['Projects'],
    summary: "Updates project's network restrictions by adding or removing CIDRs",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Alpha** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'add?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }),
      'remove?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }),
    }),
  )
  .output(NetworkRestrictionsV2ResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefNetworkRestrictionsApply = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/network-restrictions/apply',
    tags: ['Projects'],
    summary: "Updates project's network restrictions",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'dbAllowedCidrs?': type('string[]'),
      'dbAllowedCidrsV6?': type('string[]'),
    }),
  )
  .output(NetworkRestrictionsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefNetworkRestrictionsReview = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/network-restrictions/review',
    tags: ['Projects'],
    summary: "Applies or rejects the change in review in a project's network restrictions",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Alpha** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      action: type("'apply' | 'reject'").describe(
        '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
      ),
      requested_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .describe(
          'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
        ),
    }),
  )
  .output(NetworkRestrictionsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefPgsodium = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/pgsodium',
    tags: ['Secrets'],
    summary: "Gets project's pgsodium config",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(PgsodiumConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefPgsodium = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/pgsodium',
    tags: ['Secrets'],
    summary:
      "Updates project's pgsodium config. Updating the root_key can cause all data encrypted with the older key to become inaccessible.",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      root_key: type('string').describe(
        'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
      ),
    }),
  )
  .output(PgsodiumConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefPostgrest = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/postgrest',
    tags: ['Rest'],
    summary: "Gets project's postgrest config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(PostgrestConfigWithJWTSecretResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefPostgrest = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/postgrest',
    tags: ['Rest'],
    summary: "Updates project's postgrest config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'db_extra_search_path?': type('string'),
      'db_schema?': type('string'),
      'max_rows?': type('number.integer >= 0 & number.integer <= 1000000'),
      'db_pool?': type('number.integer >= 0 & number.integer <= 1000'),
      'db_pool_acquisition_timeout?': type('number.integer >= 0 & number.integer <= 60'),
      'db_pool_max_lifetime?': type('number.integer >= 0 & number.integer <= 3600'),
      'db_pool_max_idletime?': type('number.integer >= 0 & number.integer <= 60'),
    }),
  )
  .output(V1PostgrestConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRef = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}',
    tags: ['Projects'],
    summary: 'Gets a specific project that belongs to the authenticated user',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1ProjectWithDatabaseResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRef = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}',
    tags: ['Projects'],
    summary: 'Deletes the given project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1ProjectRefResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRef = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}',
    tags: ['Projects'],
    summary: 'Updates the given project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(V1ProjectRefResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefSecrets = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/secrets',
    tags: ['Secrets'],
    summary: 'List all secrets',
    description: "Returns all secrets you've previously added to the specified project.",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(type(SecretResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefSecrets = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/secrets',
    tags: ['Secrets'],
    summary: 'Bulk create secrets',
    description: 'Creates multiple secrets and adds them to the specified project.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefSecrets = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/secrets',
    tags: ['Secrets'],
    summary: 'Bulk delete secrets',
    description: 'Deletes all secrets with the given names from the specified project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefSslEnforcement = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/ssl-enforcement',
    tags: ['Database'],
    summary: "Get project's SSL enforcement configuration.",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(SslEnforcementResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefSslEnforcement = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/ssl-enforcement',
    tags: ['Database'],
    summary: "Update project's SSL enforcement configuration.",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      requestedConfig: type({ database: 'boolean' }),
    }),
  )
  .output(SslEnforcementResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefTypesTypescript = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/types/typescript',
    tags: ['Database'],
    summary: 'Generate TypeScript types',
    description: 'Returns the TypeScript types of your schema for use with supabase-js.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'included_schemas?': type('string'),
    }),
  )
  .output(TypescriptResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefVanitySubdomain = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/vanity-subdomain',
    tags: ['Domains'],
    summary: 'Gets current vanity subdomain config',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(VanitySubdomainConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefVanitySubdomain = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/vanity-subdomain',
    tags: ['Domains'],
    summary: "Deletes a project's vanity subdomain configuration",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefVanitySubdomainCheckAvailability = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/vanity-subdomain/check-availability',
    tags: ['Domains'],
    summary: 'Checks vanity subdomain availability',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      vanity_subdomain: type('string').narrow(
        (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
      ),
    }),
  )
  .output(SubdomainAvailabilityResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefVanitySubdomainActivate = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/vanity-subdomain/activate',
    tags: ['Domains'],
    summary: 'Activates a vanity subdomain for a project.',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      vanity_subdomain: type('string').narrow(
        (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
      ),
    }),
  )
  .output(ActivateVanitySubdomainResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefUpgrade = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/upgrade',
    tags: ['Projects'],
    summary: "Upgrades the project's Postgres version",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      target_version: type('string'),
      'release_channel?': type("'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'"),
    }),
  )
  .output(ProjectUpgradeInitiateResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefUpgradeEligibility = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/upgrade/eligibility',
    tags: ['Projects'],
    summary: "Returns the project's eligibility for upgrades",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(ProjectUpgradeEligibilityResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefUpgradeStatus = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/upgrade/status',
    tags: ['Projects'],
    summary: "Gets the latest status of the project's upgrade",
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'tracking_id?': type('string'),
    }),
  )
  .output(DatabaseUpgradeStatusResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefReadonly = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/readonly',
    tags: ['Database'],
    summary: "Returns project's readonly mode status",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(ReadOnlyStatusResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefReadonlyTemporaryDisable = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/readonly/temporary-disable',
    tags: ['Database'],
    summary: "Disables project's readonly mode for the next 15 minutes",
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefReadReplicasSetup = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/read-replicas/setup',
    tags: ['Database'],
    summary: 'Set up a read replica',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 204,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      read_replica_region: type
        .enumerated(
          'us-east-1',
          'us-east-2',
          'us-west-1',
          'us-west-2',
          'ap-east-1',
          'ap-southeast-1',
          'ap-northeast-1',
          'ap-northeast-2',
          'ap-southeast-2',
          'eu-west-1',
          'eu-west-2',
          'eu-west-3',
          'eu-north-1',
          'eu-central-1',
          'eu-central-2',
          'ca-central-1',
          'ap-south-1',
          'sa-east-1',
        )
        .describe('Region you want your read replica to reside in'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefReadReplicasRemove = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/read-replicas/remove',
    tags: ['Database'],
    summary: 'Remove a read replica',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 204,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      database_identifier: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefHealth = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/health',
    tags: ['Projects'],
    summary: "Gets project's service health status",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      services: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').describe(
            'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
          ),
          type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'auth' | 'db' | 'db_postgres_user' | 'pooler' | 'realtime' | 'rest' | 'storage' | 'pg_bouncer'",
              ).array(),
            )
            .describe('Array of enums.'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'timeout_ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
    }),
  )
  .output(type(V1ServiceHealthResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthSigningKeysLegacy = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/signing-keys/legacy',
    tags: ['Auth'],
    summary:
      'Get the signing key information for the JWT secret imported as signing key for this project. This endpoint will be removed in the future, check for HTTP 404 Not Found.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(SigningKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefConfigAuthSigningKeysLegacy = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/config/auth/signing-keys/legacy',
    tags: ['Auth'],
    summary:
      "Set up the project's existing JWT secret as an in_use JWT signing key. This endpoint will be removed in the future always check for HTTP 404 Not Found.",
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(SigningKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthSigningKeys = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/signing-keys',
    tags: ['Auth'],
    summary: 'List all signing keys for the project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(SigningKeysResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefConfigAuthSigningKeys = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/config/auth/signing-keys',
    tags: ['Auth'],
    summary: 'Create a new signing key for the project in standby status',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      algorithm: type("'EdDSA' | 'ES256' | 'RS256' | 'HS256'"),
      'status?': type("'in_use' | 'standby'"),
      'private_jwk?': type(
        type(
          type(
            type({
              'kid?': type('string.uuid').and(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              'use?': "'sig'",
              'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
              'ext?': 'true',
              kty: "'RSA'",
              'alg?': "'RS256'",
              n: 'string',
              e: "'AQAB'",
              d: 'string',
              p: 'string',
              q: 'string',
              dp: 'string',
              dq: 'string',
              qi: 'string',
              '+': 'reject',
            }),
          ).or(
            type({
              'kid?': type('string.uuid').and(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              'use?': "'sig'",
              'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
              'ext?': 'true',
              kty: "'EC'",
              'alg?': "'ES256'",
              crv: "'P-256'",
              x: 'string',
              y: 'string',
              d: 'string',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'kid?': type('string.uuid').and(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            'use?': "'sig'",
            'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
            'ext?': 'true',
            kty: "'OKP'",
            'alg?': "'EdDSA'",
            crv: "'Ed25519'",
            x: 'string',
            d: 'string',
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'kid?': type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          'use?': "'sig'",
          'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
          'ext?': 'true',
          kty: "'oct'",
          'alg?': "'HS256'",
          k: type('string').narrow(
            (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
          ),
          '+': 'reject',
        }),
      ),
    }),
  )
  .output(SigningKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthSigningKeysId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/signing-keys/{id}',
    tags: ['Auth'],
    summary: 'Get information about a signing key',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(SigningKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefConfigAuthSigningKeysId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/config/auth/signing-keys/{id}',
    tags: ['Auth'],
    summary:
      'Remove a signing key from a project. Only possible if the key has been in revoked status for a while.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(SigningKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigAuthSigningKeysId = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/auth/signing-keys/{id}',
    tags: ['Auth'],
    summary: 'Update a signing key, mainly its status',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      status: type("'in_use' | 'previously_used' | 'revoked' | 'standby'"),
    }),
  )
  .output(SigningKeyResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuth = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth',
    tags: ['Auth'],
    summary: "Gets project's auth config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(AuthConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigAuth = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/auth',
    tags: ['Auth'],
    summary: "Updates a project's auth config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'site_url?': type(type('string').and(/^[^,]+$/)).or('null'),
      'disable_signup?': type('boolean | null'),
      'jwt_exp?': type('number.integer >= 0 & number.integer <= 604800 | null'),
      'smtp_admin_email?': type(
        type('string.email').and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
      ).or('null'),
      'smtp_host?': type('string | null'),
      'smtp_port?': type('string | null'),
      'smtp_user?': type('string | null'),
      'smtp_pass?': type('string | null'),
      'smtp_max_frequency?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      'smtp_sender_name?': type('string | null'),
      'mailer_allow_unverified_email_sign_ins?': type('boolean | null'),
      'mailer_autoconfirm?': type('boolean | null'),
      'mailer_subjects_invite?': type('string | null'),
      'mailer_subjects_confirmation?': type('string | null'),
      'mailer_subjects_recovery?': type('string | null'),
      'mailer_subjects_email_change?': type('string | null'),
      'mailer_subjects_magic_link?': type('string | null'),
      'mailer_subjects_reauthentication?': type('string | null'),
      'mailer_subjects_password_changed_notification?': type('string | null'),
      'mailer_subjects_email_changed_notification?': type('string | null'),
      'mailer_subjects_phone_changed_notification?': type('string | null'),
      'mailer_subjects_mfa_factor_enrolled_notification?': type('string | null'),
      'mailer_subjects_mfa_factor_unenrolled_notification?': type('string | null'),
      'mailer_subjects_identity_linked_notification?': type('string | null'),
      'mailer_subjects_identity_unlinked_notification?': type('string | null'),
      'mailer_templates_invite_content?': type('string | null'),
      'mailer_templates_confirmation_content?': type('string | null'),
      'mailer_templates_recovery_content?': type('string | null'),
      'mailer_templates_email_change_content?': type('string | null'),
      'mailer_templates_magic_link_content?': type('string | null'),
      'mailer_templates_reauthentication_content?': type('string | null'),
      'mailer_templates_password_changed_notification_content?': type('string | null'),
      'mailer_templates_email_changed_notification_content?': type('string | null'),
      'mailer_templates_phone_changed_notification_content?': type('string | null'),
      'mailer_templates_mfa_factor_enrolled_notification_content?': type('string | null'),
      'mailer_templates_mfa_factor_unenrolled_notification_content?': type('string | null'),
      'mailer_templates_identity_linked_notification_content?': type('string | null'),
      'mailer_templates_identity_unlinked_notification_content?': type('string | null'),
      'mailer_notifications_password_changed_enabled?': type('boolean | null'),
      'mailer_notifications_email_changed_enabled?': type('boolean | null'),
      'mailer_notifications_phone_changed_enabled?': type('boolean | null'),
      'mailer_notifications_mfa_factor_enrolled_enabled?': type('boolean | null'),
      'mailer_notifications_mfa_factor_unenrolled_enabled?': type('boolean | null'),
      'mailer_notifications_identity_linked_enabled?': type('boolean | null'),
      'mailer_notifications_identity_unlinked_enabled?': type('boolean | null'),
      'mfa_max_enrolled_factors?': type(
        'number.integer >= 0 & number.integer <= 2147483647 | null',
      ),
      'uri_allow_list?': type('string | null'),
      'external_anonymous_users_enabled?': type('boolean | null'),
      'external_email_enabled?': type('boolean | null'),
      'external_phone_enabled?': type('boolean | null'),
      'saml_enabled?': type('boolean | null'),
      'saml_external_url?': type(type('string').and(/^[^,]+$/)).or('null'),
      'security_sb_forwarded_for_enabled?': type('boolean | null'),
      'external_email_magic_link_disabled?': type('boolean'),
      'security_captcha_enabled?': type('boolean | null'),
      'security_captcha_provider?': type("'turnstile' | 'hcaptcha' | null"),
      'security_captcha_secret?': type('string | null'),
      'sessions_timebox?': type('number >= 0 | null').describe(
        'Session timebox in hours. Maximum 8760 hours (1 year).',
      ),
      'sessions_inactivity_timeout?': type('number >= 0 | null').describe(
        'Session inactivity timeout in hours. Maximum 8760 hours (1 year).',
      ),
      'sessions_single_per_user?': type('boolean | null'),
      'sessions_tags?': type(type('string').and(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/)).or('null'),
      'rate_limit_anonymous_users?': type(
        'number.integer >= 1 & number.integer <= 2147483647 | null',
      ),
      'rate_limit_email_sent?': type('number.integer >= 1 & number.integer <= 2147483647 | null'),
      'rate_limit_sms_sent?': type('number.integer >= 1 & number.integer <= 2147483647 | null'),
      'rate_limit_verify?': type('number.integer >= 1 & number.integer <= 2147483647 | null'),
      'rate_limit_token_refresh?': type(
        'number.integer >= 1 & number.integer <= 2147483647 | null',
      ),
      'rate_limit_otp?': type('number.integer >= 1 & number.integer <= 2147483647 | null'),
      'rate_limit_web3?': type('number.integer >= 1 & number.integer <= 2147483647 | null'),
      'mailer_secure_email_change_enabled?': type('boolean | null'),
      'refresh_token_rotation_enabled?': type('boolean | null'),
      'password_hibp_enabled?': type('boolean | null'),
      'password_min_length?': type('number.integer >= 6 & number.integer <= 32767 | null'),
      'password_required_characters?': type(
        type.enumerated(
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
          '',
        ),
      ).or('null'),
      'security_manual_linking_enabled?': type('boolean | null'),
      'security_update_password_require_reauthentication?': type('boolean | null'),
      'security_update_password_require_current_password?': type('boolean | null').describe(
        "Require the user's current password when updating their password.",
      ),
      'security_refresh_token_reuse_interval?': type(
        'number.integer >= 0 & number.integer <= 2147483647 | null',
      ).describe('Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).'),
      'mailer_otp_exp?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'mailer_otp_length?': type('number.integer >= 6 & number.integer <= 10 | null'),
      'sms_autoconfirm?': type('boolean | null'),
      'sms_max_frequency?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      'sms_otp_exp?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'sms_otp_length?': type('number.integer >= 0 & number.integer <= 32767'),
      'sms_provider?': type(
        "'messagebird' | 'textlocal' | 'twilio' | 'twilio_verify' | 'vonage' | null",
      ),
      'sms_messagebird_access_key?': type('string | null'),
      'sms_messagebird_originator?': type('string | null'),
      'sms_test_otp?': type(type('string').and(/^([0-9]{1,15}=[0-9]+,?)*$/)).or('null'),
      'sms_test_otp_valid_until?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'sms_textlocal_api_key?': type('string | null'),
      'sms_textlocal_sender?': type('string | null'),
      'sms_twilio_account_sid?': type('string | null'),
      'sms_twilio_auth_token?': type('string | null'),
      'sms_twilio_content_sid?': type('string | null'),
      'sms_twilio_message_service_sid?': type('string | null'),
      'sms_twilio_verify_account_sid?': type('string | null'),
      'sms_twilio_verify_auth_token?': type('string | null'),
      'sms_twilio_verify_message_service_sid?': type('string | null'),
      'sms_vonage_api_key?': type('string | null'),
      'sms_vonage_api_secret?': type('string | null'),
      'sms_vonage_from?': type('string | null'),
      'sms_template?': type('string | null'),
      'hook_mfa_verification_attempt_enabled?': type('boolean | null'),
      'hook_mfa_verification_attempt_uri?': type('string | null'),
      'hook_mfa_verification_attempt_secrets?': type('string | null'),
      'hook_password_verification_attempt_enabled?': type('boolean | null'),
      'hook_password_verification_attempt_uri?': type('string | null'),
      'hook_password_verification_attempt_secrets?': type('string | null'),
      'hook_custom_access_token_enabled?': type('boolean | null'),
      'hook_custom_access_token_uri?': type('string | null'),
      'hook_custom_access_token_secrets?': type('string | null'),
      'hook_send_sms_enabled?': type('boolean | null'),
      'hook_send_sms_uri?': type('string | null'),
      'hook_send_sms_secrets?': type('string | null'),
      'hook_send_email_enabled?': type('boolean | null'),
      'hook_send_email_uri?': type('string | null'),
      'hook_send_email_secrets?': type('string | null'),
      'hook_before_user_created_enabled?': type('boolean | null'),
      'hook_before_user_created_uri?': type('string | null'),
      'hook_before_user_created_secrets?': type('string | null'),
      'hook_after_user_created_enabled?': type('boolean | null'),
      'hook_after_user_created_uri?': type('string | null'),
      'hook_after_user_created_secrets?': type('string | null'),
      'external_apple_enabled?': type('boolean | null'),
      'external_apple_client_id?': type('string | null'),
      'external_apple_email_optional?': type('boolean | null'),
      'external_apple_secret?': type('string | null'),
      'external_apple_additional_client_ids?': type('string | null'),
      'external_azure_enabled?': type('boolean | null'),
      'external_azure_client_id?': type('string | null'),
      'external_azure_email_optional?': type('boolean | null'),
      'external_azure_secret?': type('string | null'),
      'external_azure_url?': type('string | null'),
      'external_bitbucket_enabled?': type('boolean | null'),
      'external_bitbucket_client_id?': type('string | null'),
      'external_bitbucket_email_optional?': type('boolean | null'),
      'external_bitbucket_secret?': type('string | null'),
      'external_discord_enabled?': type('boolean | null'),
      'external_discord_client_id?': type('string | null'),
      'external_discord_email_optional?': type('boolean | null'),
      'external_discord_secret?': type('string | null'),
      'external_facebook_enabled?': type('boolean | null'),
      'external_facebook_client_id?': type('string | null'),
      'external_facebook_email_optional?': type('boolean | null'),
      'external_facebook_secret?': type('string | null'),
      'external_figma_enabled?': type('boolean | null'),
      'external_figma_client_id?': type('string | null'),
      'external_figma_email_optional?': type('boolean | null'),
      'external_figma_secret?': type('string | null'),
      'external_github_enabled?': type('boolean | null'),
      'external_github_client_id?': type('string | null'),
      'external_github_email_optional?': type('boolean | null'),
      'external_github_secret?': type('string | null'),
      'external_gitlab_enabled?': type('boolean | null'),
      'external_gitlab_client_id?': type('string | null'),
      'external_gitlab_email_optional?': type('boolean | null'),
      'external_gitlab_secret?': type('string | null'),
      'external_gitlab_url?': type('string | null'),
      'external_google_enabled?': type('boolean | null'),
      'external_google_client_id?': type('string | null'),
      'external_google_email_optional?': type('boolean | null'),
      'external_google_secret?': type('string | null'),
      'external_google_additional_client_ids?': type('string | null'),
      'external_google_skip_nonce_check?': type('boolean | null'),
      'external_kakao_enabled?': type('boolean | null'),
      'external_kakao_client_id?': type('string | null'),
      'external_kakao_email_optional?': type('boolean | null'),
      'external_kakao_secret?': type('string | null'),
      'external_keycloak_enabled?': type('boolean | null'),
      'external_keycloak_client_id?': type('string | null'),
      'external_keycloak_email_optional?': type('boolean | null'),
      'external_keycloak_secret?': type('string | null'),
      'external_keycloak_url?': type('string | null'),
      'external_linkedin_oidc_enabled?': type('boolean | null'),
      'external_linkedin_oidc_client_id?': type('string | null'),
      'external_linkedin_oidc_email_optional?': type('boolean | null'),
      'external_linkedin_oidc_secret?': type('string | null'),
      'external_slack_oidc_enabled?': type('boolean | null'),
      'external_slack_oidc_client_id?': type('string | null'),
      'external_slack_oidc_email_optional?': type('boolean | null'),
      'external_slack_oidc_secret?': type('string | null'),
      'external_notion_enabled?': type('boolean | null'),
      'external_notion_client_id?': type('string | null'),
      'external_notion_email_optional?': type('boolean | null'),
      'external_notion_secret?': type('string | null'),
      'external_slack_enabled?': type('boolean | null'),
      'external_slack_client_id?': type('string | null'),
      'external_slack_email_optional?': type('boolean | null'),
      'external_slack_secret?': type('string | null'),
      'external_spotify_enabled?': type('boolean | null'),
      'external_spotify_client_id?': type('string | null'),
      'external_spotify_email_optional?': type('boolean | null'),
      'external_spotify_secret?': type('string | null'),
      'external_twitch_enabled?': type('boolean | null'),
      'external_twitch_client_id?': type('string | null'),
      'external_twitch_email_optional?': type('boolean | null'),
      'external_twitch_secret?': type('string | null'),
      'external_twitter_enabled?': type('boolean | null'),
      'external_twitter_client_id?': type('string | null'),
      'external_twitter_email_optional?': type('boolean | null'),
      'external_twitter_secret?': type('string | null'),
      'external_x_enabled?': type('boolean | null'),
      'external_x_client_id?': type('string | null'),
      'external_x_email_optional?': type('boolean | null'),
      'external_x_secret?': type('string | null'),
      'external_workos_enabled?': type('boolean | null'),
      'external_workos_client_id?': type('string | null'),
      'external_workos_secret?': type('string | null'),
      'external_workos_url?': type('string | null'),
      'external_web3_solana_enabled?': type('boolean | null'),
      'external_web3_ethereum_enabled?': type('boolean | null'),
      'external_zoom_enabled?': type('boolean | null'),
      'external_zoom_client_id?': type('string | null'),
      'external_zoom_email_optional?': type('boolean | null'),
      'external_zoom_secret?': type('string | null'),
      'db_max_pool_size?': type(
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
      ),
      'db_max_pool_size_unit?': type("'connections' | 'percent' | null"),
      'api_max_request_duration?': type(
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
      ),
      'mfa_totp_enroll_enabled?': type('boolean | null'),
      'mfa_totp_verify_enabled?': type('boolean | null'),
      'mfa_web_authn_enroll_enabled?': type('boolean | null'),
      'mfa_web_authn_verify_enabled?': type('boolean | null'),
      'passkey_enabled?': type('boolean'),
      'webauthn_rp_display_name?': type('string | null'),
      'webauthn_rp_id?': type('string | null'),
      'webauthn_rp_origins?': type('string | null'),
      'mfa_phone_enroll_enabled?': type('boolean | null'),
      'mfa_phone_verify_enabled?': type('boolean | null'),
      'mfa_phone_max_frequency?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      'mfa_phone_otp_length?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      'mfa_phone_template?': type('string | null'),
      'nimbus_oauth_client_id?': type('string | null'),
      'nimbus_oauth_client_secret?': type('string | null'),
      'oauth_server_enabled?': type('boolean | null'),
      'oauth_server_allow_dynamic_registration?': type('boolean | null'),
      'oauth_server_authorization_path?': type('string | null'),
      'custom_oauth_enabled?': type('boolean'),
    }),
  )
  .output(AuthConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthThirdPartyAuth = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/third-party-auth',
    tags: ['Auth'],
    summary: 'Lists all third-party auth integrations',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(type(ThirdPartyAuthOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefConfigAuthThirdPartyAuth = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/config/auth/third-party-auth',
    tags: ['Auth'],
    summary: 'Creates a new third-party auth integration',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'oidc_issuer_url?': type('string'),
      'jwks_url?': type('string'),
      'custom_jwks?': type('unknown'),
    }),
  )
  .output(ThirdPartyAuthOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthThirdPartyAuthTpaId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/third-party-auth/{tpa_id}',
    tags: ['Auth'],
    summary: 'Get a third-party integration',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      tpa_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .output(ThirdPartyAuthOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/config/auth/third-party-auth/{tpa_id}',
    tags: ['Auth'],
    summary: 'Removes a third-party auth integration',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      tpa_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .output(ThirdPartyAuthOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefPause = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/pause',
    tags: ['Projects'],
    summary: 'Pauses the given project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefRestart = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/restart',
    tags: ['Projects'],
    summary: 'Restarts the given project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefRestore = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/restore',
    tags: ['Projects'],
    summary: 'Lists available restore versions for the given project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(GetProjectAvailableRestoreVersionsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefRestore = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/restore',
    tags: ['Projects'],
    summary: 'Restores the given project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefRestoreCancel = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/restore/cancel',
    tags: ['Projects'],
    summary: 'Cancels the given project restoration',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefBillingAddons = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/billing/addons',
    tags: ['Billing'],
    summary: 'List billing addons and compute instance selections',
    description:
      'Returns the billing addons that are currently applied, including the active compute instance size, and lists every addon option that can be provisioned with pricing metadata.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(ListProjectAddonsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefBillingAddons = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/billing/addons',
    tags: ['Billing'],
    summary: 'Apply or update billing addons, including compute instance size',
    description:
      'Selects an addon variant, for example scaling the project’s compute instance up or down, and applies it to the project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      addon_variant: type(
        type(
          type(
            type.enumerated(
              'ci_micro',
              'ci_small',
              'ci_medium',
              'ci_large',
              'ci_xlarge',
              'ci_2xlarge',
              'ci_4xlarge',
              'ci_8xlarge',
              'ci_12xlarge',
              'ci_16xlarge',
              'ci_24xlarge',
              'ci_24xlarge_optimized_cpu',
              'ci_24xlarge_optimized_memory',
              'ci_24xlarge_high_memory',
              'ci_48xlarge',
              'ci_48xlarge_optimized_cpu',
              'ci_48xlarge_optimized_memory',
              'ci_48xlarge_high_memory',
            ),
          ).or("'cd_default'"),
        ).or("'pitr_7' | 'pitr_14' | 'pitr_28'"),
      ).or("'ipv4_default'"),
      addon_type: type(
        "'custom_domain' | 'compute_instance' | 'pitr' | 'ipv4' | 'auth_mfa_phone' | 'auth_mfa_web_authn' | 'log_drain' | 'etl_pipeline'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefBillingAddonsAddonVariant = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/billing/addons/{addon_variant}',
    tags: ['Billing'],
    summary: 'Remove billing addons or revert compute instance sizing',
    description:
      'Disables the selected addon variant, including rolling the compute instance back to its previous size.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      addon_variant: type(
        type(
          type(
            type.enumerated(
              'ci_micro',
              'ci_small',
              'ci_medium',
              'ci_large',
              'ci_xlarge',
              'ci_2xlarge',
              'ci_4xlarge',
              'ci_8xlarge',
              'ci_12xlarge',
              'ci_16xlarge',
              'ci_24xlarge',
              'ci_24xlarge_optimized_cpu',
              'ci_24xlarge_optimized_memory',
              'ci_24xlarge_high_memory',
              'ci_48xlarge',
              'ci_48xlarge_optimized_cpu',
              'ci_48xlarge_optimized_memory',
              'ci_48xlarge_high_memory',
            ),
          ).or("'cd_default'"),
        ).or("'pitr_7' | 'pitr_14' | 'pitr_28'"),
      ).or("'ipv4_default'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefClaimToken = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/claim-token',
    tags: ['Projects'],
    summary: 'Gets project claim token',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(ProjectClaimTokenResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefClaimToken = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/claim-token',
    tags: ['Projects'],
    summary: 'Creates project claim token',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(CreateProjectClaimTokenResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefClaimToken = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/claim-token',
    tags: ['Projects'],
    summary: 'Revokes project claim token',
    successStatus: 204,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAdvisorsPerformance = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/advisors/performance',
    tags: ['Advisors'],
    summary: 'Gets project performance advisors.',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1ProjectAdvisorsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAdvisorsSecurity = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/advisors/security',
    tags: ['Advisors'],
    summary: 'Gets project security advisors.',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'lint_type?': type("'sql'"),
    }),
  )
  .output(V1ProjectAdvisorsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAnalyticsEndpointsLogsAll = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/analytics/endpoints/logs.all',
    tags: ['Analytics'],
    summary: "Gets project's logs",
    description:
      'This endpoint has been removed and always responds with `410 Gone`. Use `GET /v1/projects/{ref}/analytics/endpoints/logs` instead. See the [migration guide](https://supabase.com/changelog/48235-migration-of-supabase-management-api-logs-all-analytics-endpoint-to-logs-endpoint).',
    deprecated: true,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAnalyticsEndpointsLogs = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/analytics/endpoints/logs',
    tags: ['Analytics'],
    summary: "Gets all project's logs in a single log stream",
    description:
      "Executes an SQL or LQL query on the project's unified logs stream.\n\n  Either the `iso_timestamp_start` and `iso_timestamp_end` parameters must be provided.\n  If both are not provided, only the last 1 minute of logs will be queried.\n  The timestamp range must be no more than 24 hours and is rounded to the nearest minute. If the range is more than 24 hours, a validation error will be thrown.\n\n  Filter by the `source` column to specify specific log sources, such as edge_logs, postgres_logs, etc.\n\n  Note: SQL must be written in **ClickHouse SQL dialect**.\n",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'sql?': type('string'),
      'lql?': type('string'),
      'iso_timestamp_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
      'iso_timestamp_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
    }),
  )
  .output(AnalyticsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefAnalyticsEndpointsLogs = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/analytics/endpoints/logs',
    tags: ['Analytics'],
    summary: "Gets all project's logs in a single log stream",
    description:
      "Executes an SQL or LQL query on the project's unified logs stream.\n\n  Either the `iso_timestamp_start` and `iso_timestamp_end` parameters must be provided.\n  If both are not provided, only the last 1 minute of logs will be queried.\n  The timestamp range must be no more than 24 hours and is rounded to the nearest minute. If the range is more than 24 hours, a validation error will be thrown.\n\n  Filter by the `source` column to specify specific log sources, such as edge_logs, postgres_logs, etc.\n\n  Note: SQL must be written in **ClickHouse SQL dialect**.\n",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'sql?': type('string').describe(
        'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
      ),
      'lql?': type('string').describe(
        'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
      ),
      'iso_timestamp_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
      'iso_timestamp_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
    }),
  )
  .output(AnalyticsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAnalyticsEndpointsUsageApiCounts = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/analytics/endpoints/usage.api-counts',
    tags: ['Analytics'],
    summary: "Gets project's usage api counts",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'interval?': type("'15min' | '30min' | '1hr' | '3hr' | '1day' | '3day' | '7day'"),
    }),
  )
  .output(V1GetUsageApiCountResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCount = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/analytics/endpoints/usage.api-requests-count',
    tags: ['Analytics'],
    summary: "Gets project's usage api requests count",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1GetUsageApiRequestsCountResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStats = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/analytics/endpoints/functions.combined-stats',
    tags: ['Analytics'],
    summary: "Gets a project's function combined statistics",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      interval: type("'15min' | '1hr' | '3hr' | '1day'"),
      function_id: type('string'),
    }),
  )
  .output(AnalyticsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefAnalyticsEndpointsMetrics = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/analytics/endpoints/metrics',
    tags: ['Analytics'],
    summary: "Scrape a project's metrics",
    description:
      'Prometheus scrape endpoint. Returns metrics of a customer project in the Prometheus open exposition format.',
    successDescription: 'Prometheus / OpenMetrics text exposition',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefCliLoginRole = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/cli/login-role',
    tags: ['Database'],
    summary: 'Create a login role for CLI with temporary password',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      read_only: type('boolean'),
    }),
  )
  .output(CreateRoleResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefCliLoginRole = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/cli/login-role',
    tags: ['Database'],
    summary: 'Delete existing login roles used by CLI',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(DeleteRolesResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseMigrations = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/migrations',
    tags: ['Database'],
    summary: 'List applied migration versions',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1ListMigrationsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseMigrations = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/migrations',
    tags: ['Database'],
    summary: 'Apply a database migration',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      query: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'name?': type('string'),
      'rollback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefDatabaseMigrations = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/database/migrations',
    tags: ['Database'],
    summary: 'Upsert a database migration without applying',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      query: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'name?': type('string'),
      'rollback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefDatabaseMigrations = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/database/migrations',
    tags: ['Database'],
    summary: 'Rollback database migrations and remove them from history table',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      gte: type('string').and(/^\d+$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseMigrationsVersion = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/migrations/{version}',
    tags: ['Database'],
    summary: 'Fetch an existing entry from migration history',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      version: type('string').and(/^\d+$/),
    }),
  )
  .output(V1GetMigrationResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefDatabaseMigrationsVersion = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/database/migrations/{version}',
    tags: ['Database'],
    summary: 'Patch an existing entry in migration history',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      version: type('string').and(/^\d+$/),
      'name?': type('string'),
      'rollback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseQuery = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/query',
    tags: ['Database'],
    summary: 'Run sql query',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      query: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'parameters?': type('unknown[]'),
      'read_only?': type('boolean'),
      'disable_statement_timeout?': type('boolean').describe(
        'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseQueryReadOnly = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/query/read-only',
    tags: ['Database'],
    summary: 'Run a sql query as supabase_read_only_user',
    description:
      'All entity references must be schema qualified.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      query: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'parameters?': type('unknown[]'),
      'disable_statement_timeout?': type('boolean').describe(
        'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseWebhooksEnable = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/webhooks/enable',
    tags: ['Database'],
    summary: 'Enables Database Webhooks on the project',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseContext = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/context',
    tags: ['Database'],
    summary: 'Gets database metadata for the given project.',
    description:
      'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(GetProjectDbMetadataResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefDatabasePassword = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/database/password',
    tags: ['Database'],
    summary: 'Updates the database password',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      password: type('string').narrow(
        (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
      ),
    }),
  )
  .output(V1UpdatePasswordResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseJit = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/jit',
    tags: ['Database'],
    summary: 'Get user-id to role mappings for JIT access',
    description: 'Mappings of roles a user can assume in the project database',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(JitAccessResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseJit = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/jit',
    tags: ['Database'],
    summary: 'Authorize user-id to role mappings for JIT access',
    description: 'Authorizes the request to assume a role in the project database',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      role: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      rhost: type(
        type('string.ip.v4').and(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ).or(
        type('string.ip.v6').and(
          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
        ),
      ),
    }),
  )
  .output(JitAuthorizeAccessResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefDatabaseJit = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/database/jit',
    tags: ['Database'],
    summary: 'Updates a user mapping for JIT access',
    description: 'Modifies the roles that can be assumed and for how long',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      user_id: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      roles: type(
        type({
          role: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'expires_at?': 'number',
          'allowed_networks?': type({
            'allowed_cidrs?': type(
              type({
                cidr: type(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ).and(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
              }),
            ).array(),
            'allowed_cidrs_v6?': type(
              type({
                cidr: type(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ).and(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
              }),
            ).array(),
          }),
          'branches_only?': 'boolean',
        }),
      ).array(),
    }),
  )
  .output(JitAccessResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseJitList = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/jit/list',
    tags: ['Database'],
    summary: 'List all user-id to role mappings for JIT access',
    description: 'Mappings of roles a user can assume in the project database',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(JitListAccessResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseJitInvite = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/jit/invite',
    tags: ['Database'],
    summary: 'Invites an external user to a database for JIT access',
    description:
      'Invites the external user and sets initial roles that can be assumed and for how long',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      email: type('string.email')
        .and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      roles: type(
        type({
          role: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'expires_at?': 'number',
          'allowed_networks?': type({
            'allowed_cidrs?': type(
              type({
                cidr: type(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ).and(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
              }),
            ).array(),
            'allowed_cidrs_v6?': type(
              type({
                cidr: type(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ).and(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
              }),
            ).array(),
          }),
          'branches_only?': 'boolean',
        }),
      ).array(),
    }),
  )
  .output(InviteExternalUserJitResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseJitInviteAccept = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/jit/invite/accept',
    tags: ['Database'],
    summary: 'Accepts invitation for JIT database access',
    description: 'Accepts the invitation to JIT database access',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      email: type('string.email')
        .and(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      token: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(JitAccessResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefDatabaseJitInviteInviteId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/database/jit/invite/{invite_id}',
    tags: ['Database'],
    summary: 'Deletes the invite for an external user to a database for JIT access',
    description: 'Revokes and deletes the invitation',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      invite_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefDatabaseJitUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/database/jit/{user_id}',
    tags: ['Database'],
    summary: 'Delete JIT access by user-id',
    description: 'Remove JIT mappings of a user, revoking all JIT database access',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      user_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseOpenapi = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/openapi',
    tags: ['Database'],
    summary: 'Get PostgREST OpenAPI spec',
    description:
      'Returns the PostgREST OpenAPI specification for the project. This is the replacement for querying `/rest/v1/` directly with the anon key.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'schema?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefFunctions = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/functions',
    tags: ['Edge Functions'],
    summary: 'List all functions',
    description: "Returns all functions you've previously added to the specified project.",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(type(FunctionResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefFunctions = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/functions',
    tags: ['Edge Functions'],
    summary: 'Create a function',
    description:
      'This endpoint is deprecated - use the deploy endpoint. Creates a function and adds it to the specified project.',
    deprecated: true,
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'slug?': type('string').and(/^[A-Za-z0-9_-]+$/),
      'name?': type('string'),
      'verify_jwt?': type('string'),
      'import_map?': type('string'),
      'entrypoint_path?': type('string'),
      'import_map_path?': type('string'),
      'ezbr_sha256?': type('string'),
      body: type('string'),
    }),
  )
  .output(FunctionResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefFunctions = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/functions',
    tags: ['Edge Functions'],
    summary: 'Bulk update functions',
    description:
      'Bulk update functions. It will create a new function or replace existing. The operation is idempotent. NOTE: You will need to manually bump the version.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(BulkUpdateFunctionResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefFunctions = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/functions',
    tags: ['Edge Functions'],
    summary: 'Deletes all Edge Functions from a project',
    successStatus: 204,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefFunctionsDeploy = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/functions/deploy',
    tags: ['Edge Functions'],
    summary: 'Deploy a function',
    description: 'A new endpoint to deploy functions. It will create if function does not exist.',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'slug?': type('string').and(/^[A-Za-z][A-Za-z0-9_-]*$/),
      'bundleOnly?': type('string'),
    }),
  )
  .output(DeployFunctionResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefFunctionsFunctionSlug = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/functions/{function_slug}',
    tags: ['Edge Functions'],
    summary: 'Retrieve a function',
    description: 'Retrieves a function with the specified slug and project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
    }),
  )
  .output(FunctionSlugResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefFunctionsFunctionSlug = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/functions/{function_slug}',
    tags: ['Edge Functions'],
    summary: 'Delete a function',
    description: 'Deletes a function with the specified slug from the specified project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefFunctionsFunctionSlug = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/functions/{function_slug}',
    tags: ['Edge Functions'],
    summary: 'Update a function',
    description: 'Updates a function with the specified slug and project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      'slug?': type('string').and(/^[A-Za-z0-9_-]+$/),
      'name?': type('string'),
      'verify_jwt?': type('string'),
      'import_map?': type('string'),
      'entrypoint_path?': type('string'),
      'import_map_path?': type('string'),
      'ezbr_sha256?': type('string'),
      'body?': type('string'),
    }),
  )
  .output(FunctionSlugResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefFunctionsFunctionSlugBody = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/functions/{function_slug}/body',
    tags: ['Edge Functions'],
    summary: 'Retrieve a function body',
    description: 'Retrieves a function body for the specified slug and project.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
    }),
  )
  .output(StreamableFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefStorageBuckets = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/storage/buckets',
    tags: ['Storage'],
    summary: 'Lists all buckets',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(type(V1StorageBucketResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDisk = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/disk',
    tags: ['Projects'],
    summary: 'Get database disk attributes',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(DiskResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefConfigDisk = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/config/disk',
    tags: ['Projects'],
    summary: 'Modify database disk',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      attributes: type(
        type({
          iops: 'number.integer > 0 & number.integer <= 9007199254740991',
          size_gb: 'number.integer > 0 & number.integer <= 9007199254740991',
          'throughput_mibps?': 'number.integer > 0 & number.integer <= 9007199254740991',
          type: "'gp3'",
        }),
      ).or(
        type({
          iops: 'number.integer > 0 & number.integer <= 9007199254740991',
          size_gb: 'number.integer > 0 & number.integer <= 9007199254740991',
          type: "'io2'",
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDiskUtil = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/disk/util',
    tags: ['Projects'],
    summary: 'Get disk utilization',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(DiskUtilMetricsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDiskAutoscale = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/disk/autoscale',
    tags: ['Projects'],
    summary: 'Gets project disk autoscale config',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(DiskAutoscaleConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigStorage = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/storage',
    tags: ['Storage'],
    summary: "Gets project's storage config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(StorageConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigStorage = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/storage',
    tags: ['Storage'],
    summary: "Updates project's storage config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'fileSizeLimit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 536870912000n || ctx.mustBe('at most 536870912000')),
      'features?': type({
        'imageTransformation?': type({ enabled: 'boolean' }),
        's3Protocol?': type({ enabled: 'boolean' }),
        'purgeCache?': type({ enabled: 'boolean' }),
        'icebergCatalog?': type({
          enabled: 'boolean',
          maxNamespaces: 'number.integer >= 0 & number.integer <= 9007199254740991',
          maxTables: 'number.integer >= 0 & number.integer <= 9007199254740991',
          maxCatalogs: 'number.integer >= 0 & number.integer <= 9007199254740991',
        }),
        'vectorBuckets?': type({
          enabled: 'boolean',
          maxBuckets: 'number.integer >= 0 & number.integer <= 9007199254740991',
          maxIndexes: 'number.integer >= 0 & number.integer <= 9007199254740991',
        }),
      }),
      'external?': type({ upstreamTarget: "'main' | 'canary'" }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDatabasePgbouncer = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/database/pgbouncer',
    tags: ['Database'],
    summary: "Get project's pgbouncer config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1PgbouncerConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDatabasePooler = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/database/pooler',
    tags: ['Database'],
    summary: "Gets project's supavisor config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(type(SupavisorConfigResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigDatabasePooler = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/database/pooler',
    tags: ['Database'],
    summary: "Updates project's supavisor config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'default_pool_size?': type('number.integer >= 0 & number.integer <= 3000 | null'),
      'pool_mode?': type("'transaction' | 'session'").describe(
        'Dedicated pooler mode for the project',
      ),
    }),
  )
  .output(UpdateSupavisorConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDatabasePostgres = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/database/postgres',
    tags: ['Database'],
    summary: "Gets project's Postgres config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(PostgresConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefConfigDatabasePostgres = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/config/database/postgres',
    tags: ['Database'],
    summary: "Updates project's Postgres config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'effective_cache_size?': type('string'),
      'logical_decoding_work_mem?': type('string'),
      'pg_stat_statements.max?': type('number.integer >= 100 & number.integer <= 45000'),
      'pg_net.batch_size?': type('number.integer >= 0 & number.integer <= 32767'),
      'autovacuum_max_workers?': type('number.integer >= 1 & number.integer <= 262143'),
      'autovacuum_work_mem?': type('string'),
      'cron.log_statement?': type('boolean'),
      'log_autovacuum_min_duration?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'log_checkpoints?': type('boolean'),
      'log_connections?': type('boolean'),
      'log_disconnections?': type('boolean'),
      'log_duration?': type('boolean'),
      'log_lock_waits?': type('boolean'),
      'log_recovery_conflict_waits?': type('boolean'),
      'log_replication_commands?': type('boolean'),
      'log_startup_progress_interval?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'log_temp_files?': type('string'),
      'maintenance_work_mem?': type('string'),
      'track_activity_query_size?': type('string'),
      'max_connections?': type('number.integer >= 1 & number.integer <= 262143'),
      'max_locks_per_transaction?': type('number.integer >= 10 & number.integer <= 2147483640'),
      'max_logical_replication_workers?': type('number.integer >= 0 & number.integer <= 262143'),
      'max_parallel_maintenance_workers?': type('number.integer >= 0 & number.integer <= 1024'),
      'max_parallel_workers?': type('number.integer >= 0 & number.integer <= 1024'),
      'max_parallel_workers_per_gather?': type('number.integer >= 0 & number.integer <= 1024'),
      'max_replication_slots?': type(
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      ),
      'max_slot_wal_keep_size?': type('string'),
      'max_standby_archive_delay?': type('string'),
      'max_standby_streaming_delay?': type('string'),
      'max_sync_workers_per_subscription?': type('number.integer >= 0 & number.integer <= 262143'),
      'max_wal_size?': type('string'),
      'max_wal_senders?': type(
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      ),
      'max_worker_processes?': type('number.integer >= 0 & number.integer <= 262143'),
      'session_replication_role?': type("'origin' | 'replica' | 'local'"),
      'shared_buffers?': type('string'),
      'statement_timeout?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'track_commit_timestamp?': type('boolean'),
      'wal_keep_size?': type('string'),
      'wal_sender_timeout?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'work_mem?': type('string'),
      'checkpoint_timeout?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: s'),
      'hot_standby_feedback?': type('boolean'),
      'restart_database?': type('boolean'),
    }),
  )
  .output(PostgresConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigDatabasePostgres = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/database/postgres',
    tags: ['Database'],
    summary: "Partially updates project's Postgres config",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'effective_cache_size?': type('string'),
      'logical_decoding_work_mem?': type('string'),
      'pg_stat_statements.max?': type('number.integer >= 100 & number.integer <= 45000'),
      'pg_net.batch_size?': type('number.integer >= 0 & number.integer <= 32767'),
      'autovacuum_max_workers?': type('number.integer >= 1 & number.integer <= 262143'),
      'autovacuum_work_mem?': type('string'),
      'cron.log_statement?': type('boolean'),
      'log_autovacuum_min_duration?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'log_checkpoints?': type('boolean'),
      'log_connections?': type('boolean'),
      'log_disconnections?': type('boolean'),
      'log_duration?': type('boolean'),
      'log_lock_waits?': type('boolean'),
      'log_recovery_conflict_waits?': type('boolean'),
      'log_replication_commands?': type('boolean'),
      'log_startup_progress_interval?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'log_temp_files?': type('string'),
      'maintenance_work_mem?': type('string'),
      'track_activity_query_size?': type('string'),
      'max_connections?': type('number.integer >= 1 & number.integer <= 262143'),
      'max_locks_per_transaction?': type('number.integer >= 10 & number.integer <= 2147483640'),
      'max_logical_replication_workers?': type('number.integer >= 0 & number.integer <= 262143'),
      'max_parallel_maintenance_workers?': type('number.integer >= 0 & number.integer <= 1024'),
      'max_parallel_workers?': type('number.integer >= 0 & number.integer <= 1024'),
      'max_parallel_workers_per_gather?': type('number.integer >= 0 & number.integer <= 1024'),
      'max_replication_slots?': type(
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      ),
      'max_slot_wal_keep_size?': type('string'),
      'max_standby_archive_delay?': type('string'),
      'max_standby_streaming_delay?': type('string'),
      'max_sync_workers_per_subscription?': type('number.integer >= 0 & number.integer <= 262143'),
      'max_wal_size?': type('string'),
      'max_wal_senders?': type(
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      ),
      'max_worker_processes?': type('number.integer >= 0 & number.integer <= 262143'),
      'session_replication_role?': type("'origin' | 'replica' | 'local'"),
      'shared_buffers?': type('string'),
      'statement_timeout?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'track_commit_timestamp?': type('boolean'),
      'wal_keep_size?': type('string'),
      'wal_sender_timeout?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: ms'),
      'work_mem?': type('string'),
      'checkpoint_timeout?': type('string')
        .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .describe('Default unit: s'),
      'hot_standby_feedback?': type('boolean'),
      'restart_database?': type('boolean'),
    }),
  )
  .output(PostgresConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigRealtime = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/realtime',
    tags: ['Realtime'],
    summary: 'Gets realtime configuration',
    successDescription: "Gets project's realtime configuration",
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(RealtimeConfigResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigRealtime = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/realtime',
    tags: ['Realtime'],
    summary: 'Updates realtime configuration',
    successStatus: 204,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'private_only?': type('boolean').describe('Whether to only allow private channels'),
      'connection_pool?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Sets connection pool size for Realtime Authorization',
      ),
      'postgres_changes_pool?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Sets connection pool size used to create Postgres Changes subscriptions',
      ),
      'max_concurrent_users?': type('number.integer >= 1 & number.integer <= 300000').describe(
        'Sets maximum number of concurrent users rate limit',
      ),
      'max_events_per_second?': type('number.integer >= 1 & number.integer <= 50000').describe(
        'Sets maximum number of events per second rate per channel limit',
      ),
      'max_bytes_per_second?': type('number.integer >= 1 & number.integer <= 10000000').describe(
        'Sets maximum number of bytes per second rate per channel limit',
      ),
      'max_channels_per_client?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'Sets maximum number of channels per client rate limit',
      ),
      'max_joins_per_second?': type('number.integer >= 1 & number.integer <= 5000').describe(
        'Sets maximum number of joins per second rate limit',
      ),
      'max_presence_events_per_second?': type(
        'number.integer >= 1 & number.integer <= 5000',
      ).describe('Sets maximum number of presence events per second rate limit'),
      'max_payload_size_in_kb?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'Sets maximum number of payload size in KB rate limit',
      ),
      'suspend?': type('boolean').describe(
        'Disables the Realtime service for this project when true. Set to false to re-enable it.',
      ),
      'presence_enabled?': type('boolean').describe('Whether to enable presence'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefConfigRealtimeShutdown = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/config/realtime/shutdown',
    tags: ['Realtime'],
    summary: 'Shutdowns realtime connections for a project',
    successStatus: 204,
    successDescription: 'Realtime connections shutdown successfully',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthSsoProviders = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/sso/providers',
    tags: ['Auth'],
    summary: 'Lists all SSO providers',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(ListProvidersResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefConfigAuthSsoProviders = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/config/auth/sso/providers',
    tags: ['Auth'],
    summary: 'Creates a new SSO provider',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      type: type("'saml'").describe('What type of provider will be created'),
      'metadata_xml?': type('string'),
      'metadata_url?': type('string'),
      'domains?': type('string[]'),
      'attribute_mapping?': type({
        keys: type({
          '[string]': type({
            'name?': 'string',
            'names?': 'string[]',
            'array?': 'boolean',
            'default?': type(type(type(type({})).or('number')).or('string')).or('boolean'),
          }),
        }),
      }),
      'name_id_format?': type(
        "'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'",
      ),
      'dedicated_scope?': type('boolean').describe(
        "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
      ),
    }),
  )
  .output(CreateProviderResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigAuthSsoProvidersProviderId = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/auth/sso/providers/{provider_id}',
    tags: ['Auth'],
    summary: 'Gets a SSO provider by its UUID',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      provider_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .output(GetProviderResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ProjectsRefConfigAuthSsoProvidersProviderId = os
  .route({
    method: 'PUT',
    path: '/v1/projects/{ref}/config/auth/sso/providers/{provider_id}',
    tags: ['Auth'],
    summary: 'Updates a SSO provider by its UUID',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      provider_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      'metadata_xml?': type('string'),
      'metadata_url?': type('string'),
      'domains?': type('string[]'),
      'attribute_mapping?': type({
        keys: type({
          '[string]': type({
            'name?': 'string',
            'names?': 'string[]',
            'array?': 'boolean',
            'default?': type(type(type(type({})).or('number')).or('string')).or('boolean'),
          }),
        }),
      }),
      'name_id_format?': type(
        "'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'",
      ),
    }),
  )
  .output(UpdateProviderResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ProjectsRefConfigAuthSsoProvidersProviderId = os
  .route({
    method: 'DELETE',
    path: '/v1/projects/{ref}/config/auth/sso/providers/{provider_id}',
    tags: ['Auth'],
    summary: 'Removes a SSO provider by its UUID',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      provider_id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    }),
  )
  .output(DeleteProviderResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseBackups = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/backups',
    tags: ['Database'],
    summary: 'Lists all backups',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1BackupsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseBackupsRestorePitr = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/backups/restore-pitr',
    tags: ['Database'],
    summary: 'Restores a PITR backup for a database',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      recovery_time_target_unix: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseBackupsRestorePoint = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/backups/restore-point',
    tags: ['Database'],
    summary: 'Get restore points for project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
    }),
  )
  .output(V1RestorePointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseBackupsRestorePoint = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/backups/restore-point',
    tags: ['Database'],
    summary: 'Initiates a creation of a restore point for a database',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
    }),
  )
  .output(V1RestorePointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseBackupsRestore = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/backups/restore',
    tags: ['Database'],
    summary: 'Restores a physical backup for a database',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      id: type('number.integer >= -9007199254740991 & number.integer <= 9007199254740991'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefDatabaseBackupsSchedule = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/database/backups/schedule',
    tags: ['Database'],
    summary: 'Gets the backup schedule for a project',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
    }),
  )
  .output(V1BackupScheduleResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefDatabaseBackupsSchedule = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/database/backups/schedule',
    tags: ['Database'],
    summary: 'Updates the backup schedule time for a project',
    description:
      'Sets the time at which the daily backup runs. The change takes effect on the next backup window that includes the new time. If the new time has already passed for today, the first backup at the new time will occur the following day. It can only be updated 3 times per 24 hours.',
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      schedule_for: type('string')
        .and(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
        .describe('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
    }),
  )
  .output(V1BackupScheduleResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ProjectsRefDatabaseBackupsUndo = os
  .route({
    method: 'POST',
    path: '/v1/projects/{ref}/database/backups/undo',
    tags: ['Database'],
    summary: 'Initiates an undo to a given restore point',
    successStatus: 201,
  })
  .input(
    type({
      ref: type('string')
        .and(/^[a-z]+$/)
        .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlugEntitlements = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}/entitlements',
    tags: ['Organizations'],
    summary: 'Get entitlements for an organization',
    description:
      'Returns the entitlements available to the organization based on their plan and any overrides.',
  })
  .input(type({ slug: type('string').and(/^[\w-]+$/) }))
  .output(V1ListEntitlementsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlugMembers = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}/members',
    tags: ['Organizations'],
    summary: 'List members of an organization',
  })
  .input(type({ slug: type('string').and(/^[\w-]+$/) }))
  .output(type(V1OrganizationMemberResponseOutputSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlug = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}',
    tags: ['Organizations'],
    summary: 'Gets information about the organization',
  })
  .input(type({ slug: type('string').and(/^[\w-]+$/) }))
  .output(V1OrganizationSlugResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlugProjectClaimToken = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}/project-claim/{token}',
    tags: ['Organizations'],
    summary: 'Gets project details for the specified organization and claim token',
  })
  .input(type({ slug: type('string').and(/^[\w-]+$/), token: type('string') }))
  .output(OrganizationProjectClaimResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsSlugProjectClaimToken = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{slug}/project-claim/{token}',
    tags: ['Organizations'],
    summary: 'Claims project for the specified organization',
    successStatus: 204,
  })
  .input(type({ slug: type('string').and(/^[\w-]+$/), token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlugProjects = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}/projects',
    tags: ['Projects'],
    summary: 'Gets all projects for the given organization',
    description:
      'Returns a paginated list of projects for the specified organization.\n\nThis endpoint uses offset-based pagination. Use the `offset` parameter to skip a number of projects and the `limit` parameter to control the number of projects returned per page.',
  })
  .input(
    type({
      slug: type('string').and(/^[\w-]+$/),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'search?': type('string'),
      'sort?': type("'name_asc' | 'name_desc' | 'created_asc' | 'created_desc'"),
      'statuses?': type('string'),
    }),
  )
  .output(OrganizationProjectsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      force: z
        .string()
        .meta({ examples: [false] })
        .exactOptional(),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      branch_name: z.string().exactOptional(),
      git_branch: z.string().exactOptional(),
      reset_on_push: z
        .boolean()
        .meta({
          description:
            'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
          deprecated: true,
        })
        .exactOptional(),
      persistent: z.boolean().exactOptional(),
      status: z
        .enum([
          'CREATING_PROJECT',
          'RUNNING_MIGRATIONS',
          'MIGRATIONS_PASSED',
          'MIGRATIONS_FAILED',
          'FUNCTIONS_DEPLOYED',
          'FUNCTIONS_FAILED',
        ])
        .exactOptional(),
      request_review: z.boolean().exactOptional(),
      notify_url: z
        .url()
        .meta({ description: 'HTTP endpoint to receive branch status updates.' })
        .exactOptional(),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      migration_version: z.string().exactOptional(),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      migration_version: z.string().exactOptional(),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      migration_version: z.string().exactOptional(),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      branch_id_or_ref: z
        .union([
          z
            .string()
            .regex(/^[a-z]+$/)
            .length(20)
            .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .meta({ deprecated: true }),
        ])
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      included_schemas: z
        .string()
        .meta({ examples: ['public,auth'] })
        .exactOptional(),
      pgdelta: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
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
  .output(z.array(V1ProjectWithDatabaseResponseOutputSchema))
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
    z.object({
      organization_slug: z.string().meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      continent: z
        .enum(['NA', 'SA', 'EU', 'AF', 'AS', 'OC', 'AN'])
        .meta({ examples: ['NA'] })
        .exactOptional(),
      desired_instance_size: z
        .enum([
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
        ])
        .exactOptional(),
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
  .output(z.array(OrganizationResponseV1OutputSchema))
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
    z.object({
      client_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['66666666-6666-4666-8666-666666666666'] }),
      response_type: z.enum(['code', 'token', 'id_token token']).meta({ examples: ['code'] }),
      redirect_uri: z.string().meta({ examples: ['https://app.acme.com/auth/callback'] }),
      scope: z
        .string()
        .meta({ examples: ['projects:read projects:write'] })
        .exactOptional(),
      state: z
        .string()
        .meta({ examples: ['st_9f4d3a206b2e4a7e8c91'] })
        .exactOptional(),
      response_mode: z
        .string()
        .meta({ examples: ['query'] })
        .exactOptional(),
      code_challenge: z
        .string()
        .meta({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] })
        .exactOptional(),
      code_challenge_method: z
        .enum(['plain', 'sha256', 'S256'])
        .meta({ examples: ['S256'] })
        .exactOptional(),
      organization_slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] })
        .exactOptional(),
      project_ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] })
        .exactOptional(),
      target_flow: z.string().exactOptional(),
      resource: z
        .url()
        .meta({ examples: ['https://mcp.supabase.com/projects'] })
        .exactOptional(),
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
    z.object({
      project_ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      client_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['66666666-6666-4666-8666-666666666666'] }),
      response_type: z.enum(['code', 'token', 'id_token token']).meta({ examples: ['code'] }),
      redirect_uri: z.string().meta({ examples: ['https://app.acme.com/auth/callback'] }),
      state: z
        .string()
        .meta({ examples: ['st_9f4d3a206b2e4a7e8c91'] })
        .exactOptional(),
      response_mode: z
        .string()
        .meta({ examples: ['query'] })
        .exactOptional(),
      code_challenge: z
        .string()
        .meta({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] })
        .exactOptional(),
      code_challenge_method: z
        .enum(['plain', 'sha256', 'S256'])
        .meta({ examples: ['S256'] })
        .exactOptional(),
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
    z.object({
      project_ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] })
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      sort_by: z.enum(['name', 'inserted_at']).exactOptional(),
      sort_order: z.enum(['asc', 'desc']).exactOptional(),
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['44444444-4444-4444-8444-444444444444'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0),
        )
        .meta({ examples: [0] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(10),
        )
        .meta({ examples: [20] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      run_id: z.string().meta({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      run_id: z.string().meta({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
      clone: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      pull: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      health: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      configure: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      migrate: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      seed: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      deploy: z
        .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
        .exactOptional(),
      api_errors: z
        .array(
          z.object({
            step: z.enum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy']),
            method: z.string().max(16),
            path: z.string().max(512),
            status_code: z
              .int()
              .min(0)
              .max(599)
              .meta({
                description: 'HTTP status code of the response, or 0 if the request timed out',
              }),
          }),
        )
        .max(200)
        .meta({
          description:
            'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
        })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      run_id: z.string().meta({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      reveal: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
    }),
  )
  .output(z.array(ApiKeyResponseOutputSchema))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      reveal: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
      type: z.enum(['publishable', 'secret']),
      name: z
        .string()
        .regex(/^[a-z_][a-z0-9_]+$/)
        .min(4)
        .max(64),
      description: z.string().nullable().exactOptional(),
      secret_jwt_template: z.record(z.string(), z.any()).nullable().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      enabled: z.string().meta({ examples: ['true'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      reveal: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      reveal: z
        .string()
        .meta({ examples: [true] })
        .exactOptional(),
      was_compromised: z
        .string()
        .meta({ examples: [false] })
        .exactOptional(),
      reason: z
        .string()
        .meta({ examples: ['rotating_key'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      reveal: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[a-z_][a-z0-9_]+$/)
        .min(4)
        .max(64)
        .exactOptional(),
      description: z.string().nullable().exactOptional(),
      secret_jwt_template: z.record(z.string(), z.any()).nullable().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(z.array(BranchResponseOutputSchema))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      branch_name: z.string().min(1),
      git_branch: z.string().exactOptional(),
      is_default: z.boolean().exactOptional(),
      persistent: z.boolean().exactOptional(),
      region: z.string().exactOptional(),
      desired_instance_size: z
        .enum([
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
        ])
        .exactOptional(),
      release_channel: z
        .enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'])
        .meta({ description: 'Release channel. If not provided, GA will be used.' })
        .exactOptional(),
      postgres_engine: z
        .enum(['15', '17', '17-oriole'])
        .meta({
          description: 'Postgres engine version. If not provided, the latest version will be used.',
        })
        .exactOptional(),
      secrets: z.record(z.string(), z.string()).exactOptional(),
      with_data: z.boolean().exactOptional(),
      notify_url: z
        .url()
        .meta({ description: 'HTTP endpoint to receive branch status updates.' })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      name: z.string().meta({ examples: ['preview-login-page'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      remove_addon: z.string().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      custom_hostname: z.string().min(1).max(253),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(
    z.xor([
      z.object({
        state: z.enum(['enabled', 'disabled']),
        appliedSuccessfully: z.boolean().exactOptional(),
      }),
      z.object({
        state: z.literal('unavailable'),
        unavailableReason: z.enum([
          'platform_unsupported',
          'postgres_upgrade_required',
          'ssl_enforcement_required',
          'temporarily_unavailable',
        ]),
      }),
    ]),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      state: z.enum(['enabled', 'disabled']),
    }),
  )
  .output(
    z.xor([
      z.object({
        state: z.enum(['enabled', 'disabled']),
        appliedSuccessfully: z.boolean().exactOptional(),
      }),
      z.object({
        state: z.literal('unavailable'),
        unavailableReason: z.enum([
          'platform_unsupported',
          'postgres_upgrade_required',
          'ssl_enforcement_required',
          'temporarily_unavailable',
        ]),
      }),
    ]),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      ipv4_addresses: z.array(z.string()).meta({ description: 'List of IP addresses to unban.' }),
      requester_ip: z
        .boolean()
        .default(false)
        .meta({ description: "Include requester's public IP in the list of addresses to unban." })
        .exactOptional(),
      identifier: z.string().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      add: z
        .object({
          dbAllowedCidrs: z.array(z.string()).exactOptional(),
          dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
      remove: z
        .object({
          dbAllowedCidrs: z.array(z.string()).exactOptional(),
          dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      dbAllowedCidrs: z.array(z.string()).exactOptional(),
      dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      action: z
        .enum(['apply', 'reject'])
        .meta({
          description:
            '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
        }),
      requested_at: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({
          description:
            'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
        }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      root_key: z
        .string()
        .meta({ description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).' }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      db_extra_search_path: z.string().exactOptional(),
      db_schema: z.string().exactOptional(),
      max_rows: z.int().min(0).max(1000000).exactOptional(),
      db_pool: z.int().min(0).max(1000).exactOptional(),
      db_pool_acquisition_timeout: z.int().min(0).max(60).exactOptional(),
      db_pool_max_lifetime: z.int().min(0).max(3600).exactOptional(),
      db_pool_max_idletime: z.int().min(0).max(60).exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      name: z.string().min(1).max(256),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(z.array(SecretResponseOutputSchema))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      requestedConfig: z.object({ database: z.boolean() }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      included_schemas: z
        .string()
        .default('public')
        .meta({ examples: ['public,auth'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      vanity_subdomain: z.string().max(63),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      vanity_subdomain: z.string().max(63),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      target_version: z.string(),
      release_channel: z
        .enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'])
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      tracking_id: z
        .string()
        .meta({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      read_replica_region: z
        .enum([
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
        ])
        .meta({ description: 'Region you want your read replica to reside in' }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      database_identifier: z.string(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      services: z
        .union([
          z
            .string()
            .meta({
              description:
                'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
              examples: [['auth,db', 'auth']],
            }),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'auth',
                  'db',
                  'db_postgres_user',
                  'pooler',
                  'realtime',
                  'rest',
                  'storage',
                  'pg_bouncer',
                ]),
              ),
            )
            .meta({
              description: 'Array of enums.',
              examples: [['{field}=auth&{field}=db', '{field}=auth']],
            }),
        ])
        .meta({ examples: [['auth,db', 'auth']] }),
      timeout_ms: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .meta({ examples: [2000] })
        .exactOptional(),
    }),
  )
  .output(z.array(V1ServiceHealthResponseOutputSchema))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      algorithm: z.enum(['EdDSA', 'ES256', 'RS256', 'HS256']),
      status: z.enum(['in_use', 'standby']).exactOptional(),
      private_jwk: z
        .xor([
          z.strictObject({
            kid: z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .exactOptional(),
            use: z.literal('sig').exactOptional(),
            key_ops: z
              .array(z.enum(['sign', 'verify']))
              .length(2)
              .exactOptional(),
            ext: z.literal(true).exactOptional(),
            kty: z.literal('RSA'),
            alg: z.literal('RS256').exactOptional(),
            n: z.string(),
            e: z.literal('AQAB'),
            d: z.string(),
            p: z.string(),
            q: z.string(),
            dp: z.string(),
            dq: z.string(),
            qi: z.string(),
          }),
          z.strictObject({
            kid: z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .exactOptional(),
            use: z.literal('sig').exactOptional(),
            key_ops: z
              .array(z.enum(['sign', 'verify']))
              .length(2)
              .exactOptional(),
            ext: z.literal(true).exactOptional(),
            kty: z.literal('EC'),
            alg: z.literal('ES256').exactOptional(),
            crv: z.literal('P-256'),
            x: z.string(),
            y: z.string(),
            d: z.string(),
          }),
          z.strictObject({
            kid: z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .exactOptional(),
            use: z.literal('sig').exactOptional(),
            key_ops: z
              .array(z.enum(['sign', 'verify']))
              .length(2)
              .exactOptional(),
            ext: z.literal(true).exactOptional(),
            kty: z.literal('OKP'),
            alg: z.literal('EdDSA').exactOptional(),
            crv: z.literal('Ed25519'),
            x: z.string(),
            d: z.string(),
          }),
          z.strictObject({
            kid: z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              )
              .exactOptional(),
            use: z.literal('sig').exactOptional(),
            key_ops: z
              .array(z.enum(['sign', 'verify']))
              .length(2)
              .exactOptional(),
            ext: z.literal(true).exactOptional(),
            kty: z.literal('oct'),
            alg: z.literal('HS256').exactOptional(),
            k: z.string().min(16),
          }),
        ])
        .exactOptional(),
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['33333333-3333-4333-8333-333333333333'] }),
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['33333333-3333-4333-8333-333333333333'] }),
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['33333333-3333-4333-8333-333333333333'] }),
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      status: z.enum(['in_use', 'previously_used', 'revoked', 'standby']),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      site_url: z
        .string()
        .regex(/^[^,]+$/)
        .nullable()
        .exactOptional(),
      disable_signup: z.boolean().nullable().exactOptional(),
      jwt_exp: z.int().min(0).max(604800).nullable().exactOptional(),
      smtp_admin_email: z
        .email()
        .regex(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        )
        .nullable()
        .exactOptional(),
      smtp_host: z.string().nullable().exactOptional(),
      smtp_port: z.string().nullable().exactOptional(),
      smtp_user: z.string().nullable().exactOptional(),
      smtp_pass: z.string().nullable().exactOptional(),
      smtp_max_frequency: z.int().min(0).max(32767).nullable().exactOptional(),
      smtp_sender_name: z.string().nullable().exactOptional(),
      mailer_allow_unverified_email_sign_ins: z.boolean().nullable().exactOptional(),
      mailer_autoconfirm: z.boolean().nullable().exactOptional(),
      mailer_subjects_invite: z.string().nullable().exactOptional(),
      mailer_subjects_confirmation: z.string().nullable().exactOptional(),
      mailer_subjects_recovery: z.string().nullable().exactOptional(),
      mailer_subjects_email_change: z.string().nullable().exactOptional(),
      mailer_subjects_magic_link: z.string().nullable().exactOptional(),
      mailer_subjects_reauthentication: z.string().nullable().exactOptional(),
      mailer_subjects_password_changed_notification: z.string().nullable().exactOptional(),
      mailer_subjects_email_changed_notification: z.string().nullable().exactOptional(),
      mailer_subjects_phone_changed_notification: z.string().nullable().exactOptional(),
      mailer_subjects_mfa_factor_enrolled_notification: z.string().nullable().exactOptional(),
      mailer_subjects_mfa_factor_unenrolled_notification: z.string().nullable().exactOptional(),
      mailer_subjects_identity_linked_notification: z.string().nullable().exactOptional(),
      mailer_subjects_identity_unlinked_notification: z.string().nullable().exactOptional(),
      mailer_templates_invite_content: z.string().nullable().exactOptional(),
      mailer_templates_confirmation_content: z.string().nullable().exactOptional(),
      mailer_templates_recovery_content: z.string().nullable().exactOptional(),
      mailer_templates_email_change_content: z.string().nullable().exactOptional(),
      mailer_templates_magic_link_content: z.string().nullable().exactOptional(),
      mailer_templates_reauthentication_content: z.string().nullable().exactOptional(),
      mailer_templates_password_changed_notification_content: z.string().nullable().exactOptional(),
      mailer_templates_email_changed_notification_content: z.string().nullable().exactOptional(),
      mailer_templates_phone_changed_notification_content: z.string().nullable().exactOptional(),
      mailer_templates_mfa_factor_enrolled_notification_content: z
        .string()
        .nullable()
        .exactOptional(),
      mailer_templates_mfa_factor_unenrolled_notification_content: z
        .string()
        .nullable()
        .exactOptional(),
      mailer_templates_identity_linked_notification_content: z.string().nullable().exactOptional(),
      mailer_templates_identity_unlinked_notification_content: z
        .string()
        .nullable()
        .exactOptional(),
      mailer_notifications_password_changed_enabled: z.boolean().nullable().exactOptional(),
      mailer_notifications_email_changed_enabled: z.boolean().nullable().exactOptional(),
      mailer_notifications_phone_changed_enabled: z.boolean().nullable().exactOptional(),
      mailer_notifications_mfa_factor_enrolled_enabled: z.boolean().nullable().exactOptional(),
      mailer_notifications_mfa_factor_unenrolled_enabled: z.boolean().nullable().exactOptional(),
      mailer_notifications_identity_linked_enabled: z.boolean().nullable().exactOptional(),
      mailer_notifications_identity_unlinked_enabled: z.boolean().nullable().exactOptional(),
      mfa_max_enrolled_factors: z.int().min(0).max(2147483647).nullable().exactOptional(),
      uri_allow_list: z.string().nullable().exactOptional(),
      external_anonymous_users_enabled: z.boolean().nullable().exactOptional(),
      external_email_enabled: z.boolean().nullable().exactOptional(),
      external_phone_enabled: z.boolean().nullable().exactOptional(),
      saml_enabled: z.boolean().nullable().exactOptional(),
      saml_external_url: z
        .string()
        .regex(/^[^,]+$/)
        .nullable()
        .exactOptional(),
      security_sb_forwarded_for_enabled: z.boolean().nullable().exactOptional(),
      external_email_magic_link_disabled: z.boolean().exactOptional(),
      security_captcha_enabled: z.boolean().nullable().exactOptional(),
      security_captcha_provider: z.enum(['turnstile', 'hcaptcha']).nullable().exactOptional(),
      security_captcha_secret: z.string().nullable().exactOptional(),
      sessions_timebox: z
        .number()
        .min(0)
        .nullable()
        .meta({ description: 'Session timebox in hours. Maximum 8760 hours (1 year).' })
        .exactOptional(),
      sessions_inactivity_timeout: z
        .number()
        .min(0)
        .nullable()
        .meta({ description: 'Session inactivity timeout in hours. Maximum 8760 hours (1 year).' })
        .exactOptional(),
      sessions_single_per_user: z.boolean().nullable().exactOptional(),
      sessions_tags: z
        .string()
        .regex(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/)
        .nullable()
        .exactOptional(),
      rate_limit_anonymous_users: z.int().min(1).max(2147483647).nullable().exactOptional(),
      rate_limit_email_sent: z.int().min(1).max(2147483647).nullable().exactOptional(),
      rate_limit_sms_sent: z.int().min(1).max(2147483647).nullable().exactOptional(),
      rate_limit_verify: z.int().min(1).max(2147483647).nullable().exactOptional(),
      rate_limit_token_refresh: z.int().min(1).max(2147483647).nullable().exactOptional(),
      rate_limit_otp: z.int().min(1).max(2147483647).nullable().exactOptional(),
      rate_limit_web3: z.int().min(1).max(2147483647).nullable().exactOptional(),
      mailer_secure_email_change_enabled: z.boolean().nullable().exactOptional(),
      refresh_token_rotation_enabled: z.boolean().nullable().exactOptional(),
      password_hibp_enabled: z.boolean().nullable().exactOptional(),
      password_min_length: z.int().min(6).max(32767).nullable().exactOptional(),
      password_required_characters: z
        .enum([
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
          '',
        ])
        .nullable()
        .exactOptional(),
      security_manual_linking_enabled: z.boolean().nullable().exactOptional(),
      security_update_password_require_reauthentication: z.boolean().nullable().exactOptional(),
      security_update_password_require_current_password: z
        .boolean()
        .nullable()
        .meta({ description: "Require the user's current password when updating their password." })
        .exactOptional(),
      security_refresh_token_reuse_interval: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({
          description: 'Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).',
        })
        .exactOptional(),
      mailer_otp_exp: z.int().min(0).max(2147483647).exactOptional(),
      mailer_otp_length: z.int().min(6).max(10).nullable().exactOptional(),
      sms_autoconfirm: z.boolean().nullable().exactOptional(),
      sms_max_frequency: z.int().min(0).max(32767).nullable().exactOptional(),
      sms_otp_exp: z.int().min(0).max(2147483647).nullable().exactOptional(),
      sms_otp_length: z.int().min(0).max(32767).exactOptional(),
      sms_provider: z
        .enum(['messagebird', 'textlocal', 'twilio', 'twilio_verify', 'vonage'])
        .nullable()
        .exactOptional(),
      sms_messagebird_access_key: z.string().nullable().exactOptional(),
      sms_messagebird_originator: z.string().nullable().exactOptional(),
      sms_test_otp: z
        .string()
        .regex(/^([0-9]{1,15}=[0-9]+,?)*$/)
        .nullable()
        .exactOptional(),
      sms_test_otp_valid_until: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .nullable()
        .exactOptional(),
      sms_textlocal_api_key: z.string().nullable().exactOptional(),
      sms_textlocal_sender: z.string().nullable().exactOptional(),
      sms_twilio_account_sid: z.string().nullable().exactOptional(),
      sms_twilio_auth_token: z.string().nullable().exactOptional(),
      sms_twilio_content_sid: z.string().nullable().exactOptional(),
      sms_twilio_message_service_sid: z.string().nullable().exactOptional(),
      sms_twilio_verify_account_sid: z.string().nullable().exactOptional(),
      sms_twilio_verify_auth_token: z.string().nullable().exactOptional(),
      sms_twilio_verify_message_service_sid: z.string().nullable().exactOptional(),
      sms_vonage_api_key: z.string().nullable().exactOptional(),
      sms_vonage_api_secret: z.string().nullable().exactOptional(),
      sms_vonage_from: z.string().nullable().exactOptional(),
      sms_template: z.string().nullable().exactOptional(),
      hook_mfa_verification_attempt_enabled: z.boolean().nullable().exactOptional(),
      hook_mfa_verification_attempt_uri: z.string().nullable().exactOptional(),
      hook_mfa_verification_attempt_secrets: z.string().nullable().exactOptional(),
      hook_password_verification_attempt_enabled: z.boolean().nullable().exactOptional(),
      hook_password_verification_attempt_uri: z.string().nullable().exactOptional(),
      hook_password_verification_attempt_secrets: z.string().nullable().exactOptional(),
      hook_custom_access_token_enabled: z.boolean().nullable().exactOptional(),
      hook_custom_access_token_uri: z.string().nullable().exactOptional(),
      hook_custom_access_token_secrets: z.string().nullable().exactOptional(),
      hook_send_sms_enabled: z.boolean().nullable().exactOptional(),
      hook_send_sms_uri: z.string().nullable().exactOptional(),
      hook_send_sms_secrets: z.string().nullable().exactOptional(),
      hook_send_email_enabled: z.boolean().nullable().exactOptional(),
      hook_send_email_uri: z.string().nullable().exactOptional(),
      hook_send_email_secrets: z.string().nullable().exactOptional(),
      hook_before_user_created_enabled: z.boolean().nullable().exactOptional(),
      hook_before_user_created_uri: z.string().nullable().exactOptional(),
      hook_before_user_created_secrets: z.string().nullable().exactOptional(),
      hook_after_user_created_enabled: z.boolean().nullable().exactOptional(),
      hook_after_user_created_uri: z.string().nullable().exactOptional(),
      hook_after_user_created_secrets: z.string().nullable().exactOptional(),
      external_apple_enabled: z.boolean().nullable().exactOptional(),
      external_apple_client_id: z.string().nullable().exactOptional(),
      external_apple_email_optional: z.boolean().nullable().exactOptional(),
      external_apple_secret: z.string().nullable().exactOptional(),
      external_apple_additional_client_ids: z.string().nullable().exactOptional(),
      external_azure_enabled: z.boolean().nullable().exactOptional(),
      external_azure_client_id: z.string().nullable().exactOptional(),
      external_azure_email_optional: z.boolean().nullable().exactOptional(),
      external_azure_secret: z.string().nullable().exactOptional(),
      external_azure_url: z.string().nullable().exactOptional(),
      external_bitbucket_enabled: z.boolean().nullable().exactOptional(),
      external_bitbucket_client_id: z.string().nullable().exactOptional(),
      external_bitbucket_email_optional: z.boolean().nullable().exactOptional(),
      external_bitbucket_secret: z.string().nullable().exactOptional(),
      external_discord_enabled: z.boolean().nullable().exactOptional(),
      external_discord_client_id: z.string().nullable().exactOptional(),
      external_discord_email_optional: z.boolean().nullable().exactOptional(),
      external_discord_secret: z.string().nullable().exactOptional(),
      external_facebook_enabled: z.boolean().nullable().exactOptional(),
      external_facebook_client_id: z.string().nullable().exactOptional(),
      external_facebook_email_optional: z.boolean().nullable().exactOptional(),
      external_facebook_secret: z.string().nullable().exactOptional(),
      external_figma_enabled: z.boolean().nullable().exactOptional(),
      external_figma_client_id: z.string().nullable().exactOptional(),
      external_figma_email_optional: z.boolean().nullable().exactOptional(),
      external_figma_secret: z.string().nullable().exactOptional(),
      external_github_enabled: z.boolean().nullable().exactOptional(),
      external_github_client_id: z.string().nullable().exactOptional(),
      external_github_email_optional: z.boolean().nullable().exactOptional(),
      external_github_secret: z.string().nullable().exactOptional(),
      external_gitlab_enabled: z.boolean().nullable().exactOptional(),
      external_gitlab_client_id: z.string().nullable().exactOptional(),
      external_gitlab_email_optional: z.boolean().nullable().exactOptional(),
      external_gitlab_secret: z.string().nullable().exactOptional(),
      external_gitlab_url: z.string().nullable().exactOptional(),
      external_google_enabled: z.boolean().nullable().exactOptional(),
      external_google_client_id: z.string().nullable().exactOptional(),
      external_google_email_optional: z.boolean().nullable().exactOptional(),
      external_google_secret: z.string().nullable().exactOptional(),
      external_google_additional_client_ids: z.string().nullable().exactOptional(),
      external_google_skip_nonce_check: z.boolean().nullable().exactOptional(),
      external_kakao_enabled: z.boolean().nullable().exactOptional(),
      external_kakao_client_id: z.string().nullable().exactOptional(),
      external_kakao_email_optional: z.boolean().nullable().exactOptional(),
      external_kakao_secret: z.string().nullable().exactOptional(),
      external_keycloak_enabled: z.boolean().nullable().exactOptional(),
      external_keycloak_client_id: z.string().nullable().exactOptional(),
      external_keycloak_email_optional: z.boolean().nullable().exactOptional(),
      external_keycloak_secret: z.string().nullable().exactOptional(),
      external_keycloak_url: z.string().nullable().exactOptional(),
      external_linkedin_oidc_enabled: z.boolean().nullable().exactOptional(),
      external_linkedin_oidc_client_id: z.string().nullable().exactOptional(),
      external_linkedin_oidc_email_optional: z.boolean().nullable().exactOptional(),
      external_linkedin_oidc_secret: z.string().nullable().exactOptional(),
      external_slack_oidc_enabled: z.boolean().nullable().exactOptional(),
      external_slack_oidc_client_id: z.string().nullable().exactOptional(),
      external_slack_oidc_email_optional: z.boolean().nullable().exactOptional(),
      external_slack_oidc_secret: z.string().nullable().exactOptional(),
      external_notion_enabled: z.boolean().nullable().exactOptional(),
      external_notion_client_id: z.string().nullable().exactOptional(),
      external_notion_email_optional: z.boolean().nullable().exactOptional(),
      external_notion_secret: z.string().nullable().exactOptional(),
      external_slack_enabled: z.boolean().nullable().exactOptional(),
      external_slack_client_id: z.string().nullable().exactOptional(),
      external_slack_email_optional: z.boolean().nullable().exactOptional(),
      external_slack_secret: z.string().nullable().exactOptional(),
      external_spotify_enabled: z.boolean().nullable().exactOptional(),
      external_spotify_client_id: z.string().nullable().exactOptional(),
      external_spotify_email_optional: z.boolean().nullable().exactOptional(),
      external_spotify_secret: z.string().nullable().exactOptional(),
      external_twitch_enabled: z.boolean().nullable().exactOptional(),
      external_twitch_client_id: z.string().nullable().exactOptional(),
      external_twitch_email_optional: z.boolean().nullable().exactOptional(),
      external_twitch_secret: z.string().nullable().exactOptional(),
      external_twitter_enabled: z.boolean().nullable().exactOptional(),
      external_twitter_client_id: z.string().nullable().exactOptional(),
      external_twitter_email_optional: z.boolean().nullable().exactOptional(),
      external_twitter_secret: z.string().nullable().exactOptional(),
      external_x_enabled: z.boolean().nullable().exactOptional(),
      external_x_client_id: z.string().nullable().exactOptional(),
      external_x_email_optional: z.boolean().nullable().exactOptional(),
      external_x_secret: z.string().nullable().exactOptional(),
      external_workos_enabled: z.boolean().nullable().exactOptional(),
      external_workos_client_id: z.string().nullable().exactOptional(),
      external_workos_secret: z.string().nullable().exactOptional(),
      external_workos_url: z.string().nullable().exactOptional(),
      external_web3_solana_enabled: z.boolean().nullable().exactOptional(),
      external_web3_ethereum_enabled: z.boolean().nullable().exactOptional(),
      external_zoom_enabled: z.boolean().nullable().exactOptional(),
      external_zoom_client_id: z.string().nullable().exactOptional(),
      external_zoom_email_optional: z.boolean().nullable().exactOptional(),
      external_zoom_secret: z.string().nullable().exactOptional(),
      db_max_pool_size: z
        .int()
        .min(-9007199254740991)
        .max(9007199254740991)
        .nullable()
        .exactOptional(),
      db_max_pool_size_unit: z.enum(['connections', 'percent']).nullable().exactOptional(),
      api_max_request_duration: z
        .int()
        .min(-9007199254740991)
        .max(9007199254740991)
        .nullable()
        .exactOptional(),
      mfa_totp_enroll_enabled: z.boolean().nullable().exactOptional(),
      mfa_totp_verify_enabled: z.boolean().nullable().exactOptional(),
      mfa_web_authn_enroll_enabled: z.boolean().nullable().exactOptional(),
      mfa_web_authn_verify_enabled: z.boolean().nullable().exactOptional(),
      passkey_enabled: z.boolean().exactOptional(),
      webauthn_rp_display_name: z.string().nullable().exactOptional(),
      webauthn_rp_id: z.string().nullable().exactOptional(),
      webauthn_rp_origins: z.string().nullable().exactOptional(),
      mfa_phone_enroll_enabled: z.boolean().nullable().exactOptional(),
      mfa_phone_verify_enabled: z.boolean().nullable().exactOptional(),
      mfa_phone_max_frequency: z.int().min(0).max(32767).nullable().exactOptional(),
      mfa_phone_otp_length: z.int().min(0).max(32767).nullable().exactOptional(),
      mfa_phone_template: z.string().nullable().exactOptional(),
      nimbus_oauth_client_id: z.string().nullable().exactOptional(),
      nimbus_oauth_client_secret: z.string().nullable().exactOptional(),
      oauth_server_enabled: z.boolean().nullable().exactOptional(),
      oauth_server_allow_dynamic_registration: z.boolean().nullable().exactOptional(),
      oauth_server_authorization_path: z.string().nullable().exactOptional(),
      custom_oauth_enabled: z.boolean().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(z.array(ThirdPartyAuthOutputSchema))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      oidc_issuer_url: z.string().exactOptional(),
      jwks_url: z.string().exactOptional(),
      custom_jwks: z.any().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      tpa_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['88888888-8888-4888-8888-888888888888'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      tpa_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['88888888-8888-4888-8888-888888888888'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      addon_variant: z.union([
        z.enum([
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
        ]),
        z.literal('cd_default'),
        z.enum(['pitr_7', 'pitr_14', 'pitr_28']),
        z.literal('ipv4_default'),
      ]),
      addon_type: z.enum([
        'custom_domain',
        'compute_instance',
        'pitr',
        'ipv4',
        'auth_mfa_phone',
        'auth_mfa_web_authn',
        'log_drain',
        'etl_pipeline',
      ]),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      addon_variant: z
        .union([
          z.enum([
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
          ]),
          z.literal('cd_default'),
          z.enum(['pitr_7', 'pitr_14', 'pitr_28']),
          z.literal('ipv4_default'),
        ])
        .meta({ examples: ['pitr_7'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      lint_type: z
        .literal('sql')
        .meta({ examples: ['sql'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      sql: z
        .string()
        .meta({ examples: ['select event_message from edge_logs limit 10'] })
        .exactOptional(),
      lql: z
        .string()
        .meta({ examples: ['s:event_message'] })
        .exactOptional(),
      iso_timestamp_start: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        )
        .meta({ examples: ['2025-03-01T00:00:00Z'] })
        .exactOptional(),
      iso_timestamp_end: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        )
        .meta({ examples: ['2025-03-01T23:59:59Z'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      sql: z
        .string()
        .meta({
          description:
            'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
          examples: ['select event_message from edge_logs limit 10'],
        })
        .exactOptional(),
      lql: z
        .string()
        .meta({
          description:
            'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
          examples: ['s:event_message'],
        })
        .exactOptional(),
      iso_timestamp_start: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        )
        .meta({ examples: ['2025-03-01T00:00:00Z'] })
        .exactOptional(),
      iso_timestamp_end: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        )
        .meta({ examples: ['2025-03-01T23:59:59Z'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      interval: z
        .enum(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day'])
        .meta({ examples: ['1day'] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      interval: z.enum(['15min', '1hr', '3hr', '1day']).meta({ examples: ['1hr'] }),
      function_id: z.string().meta({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      read_only: z.boolean(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      query: z.string().min(1),
      name: z.string().exactOptional(),
      rollback: z.string().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      query: z.string().min(1),
      name: z.string().exactOptional(),
      rollback: z.string().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      gte: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['20250312000000'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      version: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['20250312000000'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      version: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['20250312000000'] }),
      name: z.string().exactOptional(),
      rollback: z.string().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      query: z.string().min(1),
      parameters: z.array(z.any()).exactOptional(),
      read_only: z.boolean().exactOptional(),
      disable_statement_timeout: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      query: z.string().min(1),
      parameters: z.array(z.any()).exactOptional(),
      disable_statement_timeout: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      password: z.string().min(4),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      role: z.string().min(1),
      rhost: z.union([
        z
          .ipv4()
          .regex(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        z
          .ipv6()
          .regex(
            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
          ),
      ]),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      user_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .min(1),
      roles: z.array(
        z.object({
          role: z.string().min(1),
          expires_at: z.number().exactOptional(),
          allowed_networks: z
            .object({
              allowed_cidrs: z
                .array(
                  z.object({
                    cidr: z
                      .cidrv4()
                      .regex(
                        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                      ),
                  }),
                )
                .exactOptional(),
              allowed_cidrs_v6: z
                .array(
                  z.object({
                    cidr: z
                      .cidrv6()
                      .regex(
                        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                      ),
                  }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          branches_only: z.boolean().exactOptional(),
        }),
      ),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      email: z
        .email()
        .regex(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        )
        .min(1),
      roles: z.array(
        z.object({
          role: z.string().min(1),
          expires_at: z.number().exactOptional(),
          allowed_networks: z
            .object({
              allowed_cidrs: z
                .array(
                  z.object({
                    cidr: z
                      .cidrv4()
                      .regex(
                        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                      ),
                  }),
                )
                .exactOptional(),
              allowed_cidrs_v6: z
                .array(
                  z.object({
                    cidr: z
                      .cidrv6()
                      .regex(
                        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                      ),
                  }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          branches_only: z.boolean().exactOptional(),
        }),
      ),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      email: z
        .email()
        .regex(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        )
        .min(1),
      token: z.string().min(1),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      invite_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['55555555-5555-4555-8555-555555555555'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      user_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['55555555-5555-4555-8555-555555555555'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      schema: z.string().default('public').exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(z.array(FunctionResponseOutputSchema))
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      slug: z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ examples: ['hello-world'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Hello World'] })
        .exactOptional(),
      verify_jwt: z
        .string()
        .meta({ examples: [true] })
        .exactOptional(),
      import_map: z
        .string()
        .meta({ examples: [false] })
        .exactOptional(),
      entrypoint_path: z
        .string()
        .meta({ examples: ['index.ts'] })
        .exactOptional(),
      import_map_path: z
        .string()
        .meta({ examples: ['import_map.json'] })
        .exactOptional(),
      ezbr_sha256: z
        .string()
        .meta({ examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'] })
        .exactOptional(),
      body: z.string(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      slug: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_-]*$/)
        .meta({ examples: ['hello-world'] })
        .exactOptional(),
      bundleOnly: z
        .string()
        .meta({ examples: [false] })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      function_slug: z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ examples: ['hello-world'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      function_slug: z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ examples: ['hello-world'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      function_slug: z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ examples: ['hello-world'] }),
      slug: z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ examples: ['hello-world'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Hello World'] })
        .exactOptional(),
      verify_jwt: z
        .string()
        .meta({ examples: [true] })
        .exactOptional(),
      import_map: z
        .string()
        .meta({ examples: [false] })
        .exactOptional(),
      entrypoint_path: z
        .string()
        .meta({ examples: ['index.ts'] })
        .exactOptional(),
      import_map_path: z
        .string()
        .meta({ examples: ['import_map.json'] })
        .exactOptional(),
      ezbr_sha256: z
        .string()
        .meta({ examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'] })
        .exactOptional(),
      body: z.string().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      function_slug: z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ examples: ['hello-world'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(z.array(V1StorageBucketResponseOutputSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDisk = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/disk',
    tags: ['Projects'],
    summary: 'Get database disk attributes',
  })
  .input(
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      attributes: z.xor([
        z.object({
          iops: z.int().positive().max(9007199254740991),
          size_gb: z.int().positive().max(9007199254740991),
          throughput_mibps: z.int().positive().max(9007199254740991).exactOptional(),
          type: z.literal('gp3'),
        }),
        z.object({
          iops: z.int().positive().max(9007199254740991),
          size_gb: z.int().positive().max(9007199254740991),
          type: z.literal('io2'),
        }),
      ]),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      fileSizeLimit: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(536870912000n))
        .exactOptional(),
      features: z
        .object({
          imageTransformation: z.object({ enabled: z.boolean() }).exactOptional(),
          s3Protocol: z.object({ enabled: z.boolean() }).exactOptional(),
          purgeCache: z.object({ enabled: z.boolean() }).exactOptional(),
          icebergCatalog: z
            .object({
              enabled: z.boolean(),
              maxNamespaces: z.int().min(0).max(9007199254740991),
              maxTables: z.int().min(0).max(9007199254740991),
              maxCatalogs: z.int().min(0).max(9007199254740991),
            })
            .exactOptional(),
          vectorBuckets: z
            .object({
              enabled: z.boolean(),
              maxBuckets: z.int().min(0).max(9007199254740991),
              maxIndexes: z.int().min(0).max(9007199254740991),
            })
            .exactOptional(),
        })
        .exactOptional(),
      external: z.object({ upstreamTarget: z.enum(['main', 'canary']) }).exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
    }),
  )
  .output(z.array(SupavisorConfigResponseOutputSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigDatabasePooler = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/database/pooler',
    tags: ['Database'],
    summary: "Updates project's supavisor config",
  })
  .input(
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      default_pool_size: z.int().min(0).max(3000).nullable().exactOptional(),
      pool_mode: z
        .enum(['transaction', 'session'])
        .meta({ description: 'Dedicated pooler mode for the project' })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      effective_cache_size: z.string().exactOptional(),
      logical_decoding_work_mem: z.string().exactOptional(),
      'pg_stat_statements.max': z.int().min(100).max(45000).exactOptional(),
      'pg_net.batch_size': z.int().min(0).max(32767).exactOptional(),
      autovacuum_max_workers: z.int().min(1).max(262143).exactOptional(),
      autovacuum_work_mem: z.string().exactOptional(),
      'cron.log_statement': z.boolean().exactOptional(),
      log_autovacuum_min_duration: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      log_checkpoints: z.boolean().exactOptional(),
      log_connections: z.boolean().exactOptional(),
      log_disconnections: z.boolean().exactOptional(),
      log_duration: z.boolean().exactOptional(),
      log_lock_waits: z.boolean().exactOptional(),
      log_recovery_conflict_waits: z.boolean().exactOptional(),
      log_replication_commands: z.boolean().exactOptional(),
      log_startup_progress_interval: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      log_temp_files: z.string().exactOptional(),
      maintenance_work_mem: z.string().exactOptional(),
      track_activity_query_size: z.string().exactOptional(),
      max_connections: z.int().min(1).max(262143).exactOptional(),
      max_locks_per_transaction: z.int().min(10).max(2147483640).exactOptional(),
      max_logical_replication_workers: z.int().min(0).max(262143).exactOptional(),
      max_parallel_maintenance_workers: z.int().min(0).max(1024).exactOptional(),
      max_parallel_workers: z.int().min(0).max(1024).exactOptional(),
      max_parallel_workers_per_gather: z.int().min(0).max(1024).exactOptional(),
      max_replication_slots: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
      max_slot_wal_keep_size: z.string().exactOptional(),
      max_standby_archive_delay: z.string().exactOptional(),
      max_standby_streaming_delay: z.string().exactOptional(),
      max_sync_workers_per_subscription: z.int().min(0).max(262143).exactOptional(),
      max_wal_size: z.string().exactOptional(),
      max_wal_senders: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
      max_worker_processes: z.int().min(0).max(262143).exactOptional(),
      session_replication_role: z.enum(['origin', 'replica', 'local']).exactOptional(),
      shared_buffers: z.string().exactOptional(),
      statement_timeout: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      track_commit_timestamp: z.boolean().exactOptional(),
      wal_keep_size: z.string().exactOptional(),
      wal_sender_timeout: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      work_mem: z.string().exactOptional(),
      checkpoint_timeout: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: s' })
        .exactOptional(),
      hot_standby_feedback: z.boolean().exactOptional(),
      restart_database: z.boolean().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      effective_cache_size: z.string().exactOptional(),
      logical_decoding_work_mem: z.string().exactOptional(),
      'pg_stat_statements.max': z.int().min(100).max(45000).exactOptional(),
      'pg_net.batch_size': z.int().min(0).max(32767).exactOptional(),
      autovacuum_max_workers: z.int().min(1).max(262143).exactOptional(),
      autovacuum_work_mem: z.string().exactOptional(),
      'cron.log_statement': z.boolean().exactOptional(),
      log_autovacuum_min_duration: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      log_checkpoints: z.boolean().exactOptional(),
      log_connections: z.boolean().exactOptional(),
      log_disconnections: z.boolean().exactOptional(),
      log_duration: z.boolean().exactOptional(),
      log_lock_waits: z.boolean().exactOptional(),
      log_recovery_conflict_waits: z.boolean().exactOptional(),
      log_replication_commands: z.boolean().exactOptional(),
      log_startup_progress_interval: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      log_temp_files: z.string().exactOptional(),
      maintenance_work_mem: z.string().exactOptional(),
      track_activity_query_size: z.string().exactOptional(),
      max_connections: z.int().min(1).max(262143).exactOptional(),
      max_locks_per_transaction: z.int().min(10).max(2147483640).exactOptional(),
      max_logical_replication_workers: z.int().min(0).max(262143).exactOptional(),
      max_parallel_maintenance_workers: z.int().min(0).max(1024).exactOptional(),
      max_parallel_workers: z.int().min(0).max(1024).exactOptional(),
      max_parallel_workers_per_gather: z.int().min(0).max(1024).exactOptional(),
      max_replication_slots: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
      max_slot_wal_keep_size: z.string().exactOptional(),
      max_standby_archive_delay: z.string().exactOptional(),
      max_standby_streaming_delay: z.string().exactOptional(),
      max_sync_workers_per_subscription: z.int().min(0).max(262143).exactOptional(),
      max_wal_size: z.string().exactOptional(),
      max_wal_senders: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
      max_worker_processes: z.int().min(0).max(262143).exactOptional(),
      session_replication_role: z.enum(['origin', 'replica', 'local']).exactOptional(),
      shared_buffers: z.string().exactOptional(),
      statement_timeout: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      track_commit_timestamp: z.boolean().exactOptional(),
      wal_keep_size: z.string().exactOptional(),
      wal_sender_timeout: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: ms' })
        .exactOptional(),
      work_mem: z.string().exactOptional(),
      checkpoint_timeout: z
        .string()
        .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
        .meta({ description: 'Default unit: s' })
        .exactOptional(),
      hot_standby_feedback: z.boolean().exactOptional(),
      restart_database: z.boolean().exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      private_only: z
        .boolean()
        .meta({ description: 'Whether to only allow private channels' })
        .exactOptional(),
      connection_pool: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Sets connection pool size for Realtime Authorization' })
        .exactOptional(),
      postgres_changes_pool: z
        .int()
        .min(1)
        .max(100)
        .meta({
          description: 'Sets connection pool size used to create Postgres Changes subscriptions',
        })
        .exactOptional(),
      max_concurrent_users: z
        .int()
        .min(1)
        .max(300000)
        .meta({ description: 'Sets maximum number of concurrent users rate limit' })
        .exactOptional(),
      max_events_per_second: z
        .int()
        .min(1)
        .max(50000)
        .meta({ description: 'Sets maximum number of events per second rate per channel limit' })
        .exactOptional(),
      max_bytes_per_second: z
        .int()
        .min(1)
        .max(10000000)
        .meta({ description: 'Sets maximum number of bytes per second rate per channel limit' })
        .exactOptional(),
      max_channels_per_client: z
        .int()
        .min(1)
        .max(10000)
        .meta({ description: 'Sets maximum number of channels per client rate limit' })
        .exactOptional(),
      max_joins_per_second: z
        .int()
        .min(1)
        .max(5000)
        .meta({ description: 'Sets maximum number of joins per second rate limit' })
        .exactOptional(),
      max_presence_events_per_second: z
        .int()
        .min(1)
        .max(5000)
        .meta({ description: 'Sets maximum number of presence events per second rate limit' })
        .exactOptional(),
      max_payload_size_in_kb: z
        .int()
        .min(1)
        .max(10000)
        .meta({ description: 'Sets maximum number of payload size in KB rate limit' })
        .exactOptional(),
      suspend: z
        .boolean()
        .meta({
          description:
            'Disables the Realtime service for this project when true. Set to false to re-enable it.',
        })
        .exactOptional(),
      presence_enabled: z
        .boolean()
        .meta({ description: 'Whether to enable presence' })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      type: z.literal('saml').meta({ description: 'What type of provider will be created' }),
      metadata_xml: z.string().exactOptional(),
      metadata_url: z.string().exactOptional(),
      domains: z.array(z.string()).exactOptional(),
      attribute_mapping: z
        .object({
          keys: z.record(
            z.string(),
            z.object({
              name: z.string().exactOptional(),
              names: z.array(z.string()).exactOptional(),
              array: z.boolean().exactOptional(),
              default: z.union([z.object({}), z.number(), z.string(), z.boolean()]).exactOptional(),
            }),
          ),
        })
        .exactOptional(),
      name_id_format: z
        .enum([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ])
        .exactOptional(),
      dedicated_scope: z
        .boolean()
        .meta({
          description:
            "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
        })
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      provider_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['77777777-7777-4777-8777-777777777777'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      provider_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['77777777-7777-4777-8777-777777777777'] }),
      metadata_xml: z.string().exactOptional(),
      metadata_url: z.string().exactOptional(),
      domains: z.array(z.string()).exactOptional(),
      attribute_mapping: z
        .object({
          keys: z.record(
            z.string(),
            z.object({
              name: z.string().exactOptional(),
              names: z.array(z.string()).exactOptional(),
              array: z.boolean().exactOptional(),
              default: z.union([z.object({}), z.number(), z.string(), z.boolean()]).exactOptional(),
            }),
          ),
        })
        .exactOptional(),
      name_id_format: z
        .enum([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ])
        .exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      provider_id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        )
        .meta({ examples: ['77777777-7777-4777-8777-777777777777'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      recovery_time_target_unix: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(9007199254740991n)),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      name: z.string().max(20).exactOptional(),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      name: z.string().max(20),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      id: z.int().min(-9007199254740991).max(9007199254740991),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      schedule_for: z
        .string()
        .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
        .meta({
          description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
          examples: ['04:00:00'],
        }),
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
    z.object({
      ref: z
        .string()
        .regex(/^[a-z]+$/)
        .length(20)
        .meta({ examples: ['abcdefghijklmnopqrst'] }),
      name: z.string().max(20),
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
  .input(
    z.object({
      slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
    }),
  )
  .output(V1ListEntitlementsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlugMembers = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}/members',
    tags: ['Organizations'],
    summary: 'List members of an organization',
  })
  .input(
    z.object({
      slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
    }),
  )
  .output(z.array(V1OrganizationMemberResponseOutputSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlug = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}',
    tags: ['Organizations'],
    summary: 'Gets information about the organization',
  })
  .input(
    z.object({
      slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
    }),
  )
  .output(V1OrganizationSlugResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlugProjectClaimToken = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}/project-claim/{token}',
    tags: ['Organizations'],
    summary: 'Gets project details for the specified organization and claim token',
  })
  .input(
    z.object({
      slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      token: z.string().meta({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
    }),
  )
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
  .input(
    z.object({
      slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      token: z.string().meta({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
    }),
  )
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
    z.object({
      slug: z
        .string()
        .regex(/^[\w-]+$/)
        .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9007199254740991),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .meta({ examples: [20] })
        .exactOptional(),
      search: z
        .string()
        .meta({ examples: ['acme'] })
        .exactOptional(),
      sort: z
        .enum(['name_asc', 'name_desc', 'created_asc', 'created_desc'])
        .default('name_asc')
        .meta({ examples: ['created_desc'] })
        .exactOptional(),
      statuses: z
        .string()
        .meta({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })
        .exactOptional(),
    }),
  )
  .output(OrganizationProjectsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

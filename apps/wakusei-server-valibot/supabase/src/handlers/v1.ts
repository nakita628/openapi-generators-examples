import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      force: v.optional(v.pipe(v.string(), v.metadata({ examples: [false] }))),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      branch_name: v.optional(v.string()),
      git_branch: v.optional(v.string()),
      reset_on_push: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      persistent: v.optional(v.boolean()),
      status: v.optional(
        v.picklist([
          'CREATING_PROJECT',
          'RUNNING_MIGRATIONS',
          'MIGRATIONS_PASSED',
          'MIGRATIONS_FAILED',
          'FUNCTIONS_DEPLOYED',
          'FUNCTIONS_FAILED',
        ]),
      ),
      request_review: v.optional(v.boolean()),
      notify_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('HTTP endpoint to receive branch status updates.'),
        ),
      ),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      migration_version: v.optional(v.string()),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      migration_version: v.optional(v.string()),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      migration_version: v.optional(v.string()),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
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
    v.object({
      branch_id_or_ref: v.pipe(
        v.union([
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.description('Project ref'),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      included_schemas: v.optional(v.pipe(v.string(), v.metadata({ examples: ['public,auth'] }))),
      pgdelta: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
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
  .output(v.array(V1ProjectWithDatabaseResponseOutputSchema))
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
    v.object({
      organization_slug: v.pipe(v.string(), v.metadata({ examples: ['tsrqponmlkjihgfedcba'] })),
      continent: v.optional(
        v.pipe(
          v.picklist(['NA', 'SA', 'EU', 'AF', 'AS', 'OC', 'AN']),
          v.metadata({ examples: ['NA'] }),
        ),
      ),
      desired_instance_size: v.optional(
        v.picklist([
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
        ]),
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
  .output(v.array(OrganizationResponseV1OutputSchema))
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
    v.object({
      client_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['66666666-6666-4666-8666-666666666666'] }),
      ),
      response_type: v.pipe(
        v.picklist(['code', 'token', 'id_token token']),
        v.metadata({ examples: ['code'] }),
      ),
      redirect_uri: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://app.acme.com/auth/callback'] }),
      ),
      scope: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['projects:read projects:write'] })),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] }))),
      response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
      code_challenge: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
        ),
      ),
      code_challenge_method: v.optional(
        v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
      ),
      organization_slug: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      ),
      project_ref: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      ),
      target_flow: v.optional(v.string()),
      resource: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://mcp.supabase.com/projects'] }),
        ),
      ),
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
    v.object({
      project_ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      client_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['66666666-6666-4666-8666-666666666666'] }),
      ),
      response_type: v.pipe(
        v.picklist(['code', 'token', 'id_token token']),
        v.metadata({ examples: ['code'] }),
      ),
      redirect_uri: v.pipe(
        v.string(),
        v.metadata({ examples: ['https://app.acme.com/auth/callback'] }),
      ),
      state: v.optional(v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] }))),
      response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
      code_challenge: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
        ),
      ),
      code_challenge_method: v.optional(
        v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
      ),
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
    v.object({
      project_ref: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(v.string()),
      sort_by: v.optional(v.picklist(['name', 'inserted_at'])),
      sort_order: v.optional(v.picklist(['asc', 'desc'])),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['44444444-4444-4444-8444-444444444444'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(10),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      clone: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      pull: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      health: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      configure: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      migrate: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      seed: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      deploy: v.optional(
        v.picklist(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING']),
      ),
      api_errors: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.object({
                step: v.picklist([
                  'clone',
                  'pull',
                  'health',
                  'configure',
                  'migrate',
                  'seed',
                  'deploy',
                ]),
                method: v.pipe(v.string(), v.maxCodePoints(16)),
                path: v.pipe(v.string(), v.maxCodePoints(512)),
                status_code: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(599)),
                  v.description('HTTP status code of the response, or 0 if the request timed out'),
                ),
              }),
            ),
            v.maxLength(200),
          ),
          v.description(
            'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
          ),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      reveal: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
    }),
  )
  .output(v.array(ApiKeyResponseOutputSchema))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      reveal: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      type: v.picklist(['publishable', 'secret']),
      name: v.pipe(
        v.string(),
        v.regex(/^[a-z_][a-z0-9_]+$/),
        v.minCodePoints(4),
        v.maxCodePoints(64),
      ),
      description: v.optional(v.nullable(v.string())),
      secret_jwt_template: v.optional(v.nullable(v.record(v.string(), v.any()))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      enabled: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      ),
      reveal: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      ),
      reveal: v.optional(v.pipe(v.string(), v.metadata({ examples: [true] }))),
      was_compromised: v.optional(v.pipe(v.string(), v.metadata({ examples: [false] }))),
      reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['rotating_key'] }))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
      ),
      reveal: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      name: v.optional(
        v.pipe(v.string(), v.regex(/^[a-z_][a-z0-9_]+$/), v.minCodePoints(4), v.maxCodePoints(64)),
      ),
      description: v.optional(v.nullable(v.string())),
      secret_jwt_template: v.optional(v.nullable(v.record(v.string(), v.any()))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(v.array(BranchResponseOutputSchema))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      branch_name: v.pipe(v.string(), v.minCodePoints(1)),
      git_branch: v.optional(v.string()),
      is_default: v.optional(v.boolean()),
      persistent: v.optional(v.boolean()),
      region: v.optional(v.string()),
      desired_instance_size: v.optional(
        v.picklist([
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
        ]),
      ),
      release_channel: v.optional(
        v.pipe(
          v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
          v.description('Release channel. If not provided, GA will be used.'),
        ),
      ),
      postgres_engine: v.optional(
        v.pipe(
          v.picklist(['15', '17', '17-oriole']),
          v.description(
            'Postgres engine version. If not provided, the latest version will be used.',
          ),
        ),
      ),
      secrets: v.optional(v.record(v.string(), v.string())),
      with_data: v.optional(v.boolean()),
      notify_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('HTTP endpoint to receive branch status updates.'),
        ),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['preview-login-page'] })),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      remove_addon: v.optional(v.string()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      custom_hostname: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(
    v.union([
      v.object({
        state: v.picklist(['enabled', 'disabled']),
        appliedSuccessfully: v.optional(v.boolean()),
      }),
      v.object({
        state: v.literal('unavailable'),
        unavailableReason: v.picklist([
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      state: v.picklist(['enabled', 'disabled']),
    }),
  )
  .output(
    v.union([
      v.object({
        state: v.picklist(['enabled', 'disabled']),
        appliedSuccessfully: v.optional(v.boolean()),
      }),
      v.object({
        state: v.literal('unavailable'),
        unavailableReason: v.picklist([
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      ipv4_addresses: v.pipe(v.array(v.string()), v.description('List of IP addresses to unban.')),
      requester_ip: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description("Include requester's public IP in the list of addresses to unban."),
        ),
      ),
      identifier: v.optional(v.string()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      add: v.optional(
        v.partial(
          v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
        ),
      ),
      remove: v.optional(
        v.partial(
          v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
        ),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      dbAllowedCidrs: v.optional(v.array(v.string())),
      dbAllowedCidrsV6: v.optional(v.array(v.string())),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      action: v.pipe(
        v.picklist(['apply', 'reject']),
        v.description(
          '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
        ),
      ),
      requested_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      root_key: v.pipe(
        v.string(),
        v.description('The pgsodium root key: 32 bytes, hex-encoded (64 characters).'),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      db_extra_search_path: v.optional(v.string()),
      db_schema: v.optional(v.string()),
      max_rows: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000000))),
      db_pool: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
      db_pool_acquisition_timeout: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60)),
      ),
      db_pool_max_lifetime: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
      ),
      db_pool_max_idletime: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60)),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(v.array(SecretResponseOutputSchema))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      requestedConfig: v.object({ database: v.boolean() }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      included_schemas: v.optional(
        v.pipe(v.optional(v.string(), 'public'), v.metadata({ examples: ['public,auth'] })),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      vanity_subdomain: v.pipe(v.string(), v.maxCodePoints(63)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      vanity_subdomain: v.pipe(v.string(), v.maxCodePoints(63)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      target_version: v.string(),
      release_channel: v.optional(
        v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      tracking_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] })),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      read_replica_region: v.pipe(
        v.picklist([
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
        ]),
        v.description('Region you want your read replica to reside in'),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      database_identifier: v.string(),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      services: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
            ),
            v.metadata({ examples: [['auth,db', 'auth']] }),
          ),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
            ),
            v.description('Array of enums.'),
            v.metadata({ examples: [['{field}=auth&{field}=db', '{field}=auth']] }),
          ),
        ]),
        v.metadata({ examples: [['auth,db', 'auth']] }),
      ),
      timeout_ms: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(10000),
          ),
          v.metadata({ examples: [2000] }),
        ),
      ),
    }),
  )
  .output(v.array(V1ServiceHealthResponseOutputSchema))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      algorithm: v.picklist(['EdDSA', 'ES256', 'RS256', 'HS256']),
      status: v.optional(v.picklist(['in_use', 'standby'])),
      private_jwk: v.optional(
        v.union([
          v.strictObject({
            kid: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            use: v.optional(v.literal('sig')),
            key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
            ext: v.optional(v.literal(true)),
            kty: v.literal('RSA'),
            alg: v.optional(v.literal('RS256')),
            n: v.string(),
            e: v.literal('AQAB'),
            d: v.string(),
            p: v.string(),
            q: v.string(),
            dp: v.string(),
            dq: v.string(),
            qi: v.string(),
          }),
          v.strictObject({
            kid: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            use: v.optional(v.literal('sig')),
            key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
            ext: v.optional(v.literal(true)),
            kty: v.literal('EC'),
            alg: v.optional(v.literal('ES256')),
            crv: v.literal('P-256'),
            x: v.string(),
            y: v.string(),
            d: v.string(),
          }),
          v.strictObject({
            kid: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            use: v.optional(v.literal('sig')),
            key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
            ext: v.optional(v.literal(true)),
            kty: v.literal('OKP'),
            alg: v.optional(v.literal('EdDSA')),
            crv: v.literal('Ed25519'),
            x: v.string(),
            d: v.string(),
          }),
          v.strictObject({
            kid: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            use: v.optional(v.literal('sig')),
            key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
            ext: v.optional(v.literal(true)),
            kty: v.literal('oct'),
            alg: v.optional(v.literal('HS256')),
            k: v.pipe(v.string(), v.minCodePoints(16)),
          }),
        ]),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
      ),
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
      ),
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
      ),
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      status: v.picklist(['in_use', 'previously_used', 'revoked', 'standby']),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      site_url: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^[^,]+$/)))),
      disable_signup: v.optional(v.nullable(v.boolean())),
      jwt_exp: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(604800))),
      ),
      smtp_admin_email: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.email(),
            v.regex(
              /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
            ),
          ),
        ),
      ),
      smtp_host: v.optional(v.nullable(v.string())),
      smtp_port: v.optional(v.nullable(v.string())),
      smtp_user: v.optional(v.nullable(v.string())),
      smtp_pass: v.optional(v.nullable(v.string())),
      smtp_max_frequency: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      ),
      smtp_sender_name: v.optional(v.nullable(v.string())),
      mailer_allow_unverified_email_sign_ins: v.optional(v.nullable(v.boolean())),
      mailer_autoconfirm: v.optional(v.nullable(v.boolean())),
      mailer_subjects_invite: v.optional(v.nullable(v.string())),
      mailer_subjects_confirmation: v.optional(v.nullable(v.string())),
      mailer_subjects_recovery: v.optional(v.nullable(v.string())),
      mailer_subjects_email_change: v.optional(v.nullable(v.string())),
      mailer_subjects_magic_link: v.optional(v.nullable(v.string())),
      mailer_subjects_reauthentication: v.optional(v.nullable(v.string())),
      mailer_subjects_password_changed_notification: v.optional(v.nullable(v.string())),
      mailer_subjects_email_changed_notification: v.optional(v.nullable(v.string())),
      mailer_subjects_phone_changed_notification: v.optional(v.nullable(v.string())),
      mailer_subjects_mfa_factor_enrolled_notification: v.optional(v.nullable(v.string())),
      mailer_subjects_mfa_factor_unenrolled_notification: v.optional(v.nullable(v.string())),
      mailer_subjects_identity_linked_notification: v.optional(v.nullable(v.string())),
      mailer_subjects_identity_unlinked_notification: v.optional(v.nullable(v.string())),
      mailer_templates_invite_content: v.optional(v.nullable(v.string())),
      mailer_templates_confirmation_content: v.optional(v.nullable(v.string())),
      mailer_templates_recovery_content: v.optional(v.nullable(v.string())),
      mailer_templates_email_change_content: v.optional(v.nullable(v.string())),
      mailer_templates_magic_link_content: v.optional(v.nullable(v.string())),
      mailer_templates_reauthentication_content: v.optional(v.nullable(v.string())),
      mailer_templates_password_changed_notification_content: v.optional(v.nullable(v.string())),
      mailer_templates_email_changed_notification_content: v.optional(v.nullable(v.string())),
      mailer_templates_phone_changed_notification_content: v.optional(v.nullable(v.string())),
      mailer_templates_mfa_factor_enrolled_notification_content: v.optional(v.nullable(v.string())),
      mailer_templates_mfa_factor_unenrolled_notification_content: v.optional(
        v.nullable(v.string()),
      ),
      mailer_templates_identity_linked_notification_content: v.optional(v.nullable(v.string())),
      mailer_templates_identity_unlinked_notification_content: v.optional(v.nullable(v.string())),
      mailer_notifications_password_changed_enabled: v.optional(v.nullable(v.boolean())),
      mailer_notifications_email_changed_enabled: v.optional(v.nullable(v.boolean())),
      mailer_notifications_phone_changed_enabled: v.optional(v.nullable(v.boolean())),
      mailer_notifications_mfa_factor_enrolled_enabled: v.optional(v.nullable(v.boolean())),
      mailer_notifications_mfa_factor_unenrolled_enabled: v.optional(v.nullable(v.boolean())),
      mailer_notifications_identity_linked_enabled: v.optional(v.nullable(v.boolean())),
      mailer_notifications_identity_unlinked_enabled: v.optional(v.nullable(v.boolean())),
      mfa_max_enrolled_factors: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      ),
      uri_allow_list: v.optional(v.nullable(v.string())),
      external_anonymous_users_enabled: v.optional(v.nullable(v.boolean())),
      external_email_enabled: v.optional(v.nullable(v.boolean())),
      external_phone_enabled: v.optional(v.nullable(v.boolean())),
      saml_enabled: v.optional(v.nullable(v.boolean())),
      saml_external_url: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^[^,]+$/)))),
      security_sb_forwarded_for_enabled: v.optional(v.nullable(v.boolean())),
      external_email_magic_link_disabled: v.optional(v.boolean()),
      security_captcha_enabled: v.optional(v.nullable(v.boolean())),
      security_captcha_provider: v.optional(v.nullable(v.picklist(['turnstile', 'hcaptcha']))),
      security_captcha_secret: v.optional(v.nullable(v.string())),
      sessions_timebox: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0))),
          v.description('Session timebox in hours. Maximum 8760 hours (1 year).'),
        ),
      ),
      sessions_inactivity_timeout: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.minValue(0))),
          v.description('Session inactivity timeout in hours. Maximum 8760 hours (1 year).'),
        ),
      ),
      sessions_single_per_user: v.optional(v.nullable(v.boolean())),
      sessions_tags: v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/))),
      ),
      rate_limit_anonymous_users: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      rate_limit_email_sent: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      rate_limit_sms_sent: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      rate_limit_verify: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      rate_limit_token_refresh: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      rate_limit_otp: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      rate_limit_web3: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647))),
      ),
      mailer_secure_email_change_enabled: v.optional(v.nullable(v.boolean())),
      refresh_token_rotation_enabled: v.optional(v.nullable(v.boolean())),
      password_hibp_enabled: v.optional(v.nullable(v.boolean())),
      password_min_length: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(6), v.maxValue(32767))),
      ),
      password_required_characters: v.optional(
        v.nullable(
          v.picklist([
            'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
            'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
            'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
            '',
          ]),
        ),
      ),
      security_manual_linking_enabled: v.optional(v.nullable(v.boolean())),
      security_update_password_require_reauthentication: v.optional(v.nullable(v.boolean())),
      security_update_password_require_current_password: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description("Require the user's current password when updating their password."),
        ),
      ),
      security_refresh_token_reuse_interval: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
          v.description(
            'Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).',
          ),
        ),
      ),
      mailer_otp_exp: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      mailer_otp_length: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(6), v.maxValue(10))),
      ),
      sms_autoconfirm: v.optional(v.nullable(v.boolean())),
      sms_max_frequency: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      ),
      sms_otp_exp: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      ),
      sms_otp_length: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      sms_provider: v.optional(
        v.nullable(v.picklist(['messagebird', 'textlocal', 'twilio', 'twilio_verify', 'vonage'])),
      ),
      sms_messagebird_access_key: v.optional(v.nullable(v.string())),
      sms_messagebird_originator: v.optional(v.nullable(v.string())),
      sms_test_otp: v.optional(
        v.nullable(v.pipe(v.string(), v.regex(/^([0-9]{1,15}=[0-9]+,?)*$/))),
      ),
      sms_test_otp_valid_until: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      sms_textlocal_api_key: v.optional(v.nullable(v.string())),
      sms_textlocal_sender: v.optional(v.nullable(v.string())),
      sms_twilio_account_sid: v.optional(v.nullable(v.string())),
      sms_twilio_auth_token: v.optional(v.nullable(v.string())),
      sms_twilio_content_sid: v.optional(v.nullable(v.string())),
      sms_twilio_message_service_sid: v.optional(v.nullable(v.string())),
      sms_twilio_verify_account_sid: v.optional(v.nullable(v.string())),
      sms_twilio_verify_auth_token: v.optional(v.nullable(v.string())),
      sms_twilio_verify_message_service_sid: v.optional(v.nullable(v.string())),
      sms_vonage_api_key: v.optional(v.nullable(v.string())),
      sms_vonage_api_secret: v.optional(v.nullable(v.string())),
      sms_vonage_from: v.optional(v.nullable(v.string())),
      sms_template: v.optional(v.nullable(v.string())),
      hook_mfa_verification_attempt_enabled: v.optional(v.nullable(v.boolean())),
      hook_mfa_verification_attempt_uri: v.optional(v.nullable(v.string())),
      hook_mfa_verification_attempt_secrets: v.optional(v.nullable(v.string())),
      hook_password_verification_attempt_enabled: v.optional(v.nullable(v.boolean())),
      hook_password_verification_attempt_uri: v.optional(v.nullable(v.string())),
      hook_password_verification_attempt_secrets: v.optional(v.nullable(v.string())),
      hook_custom_access_token_enabled: v.optional(v.nullable(v.boolean())),
      hook_custom_access_token_uri: v.optional(v.nullable(v.string())),
      hook_custom_access_token_secrets: v.optional(v.nullable(v.string())),
      hook_send_sms_enabled: v.optional(v.nullable(v.boolean())),
      hook_send_sms_uri: v.optional(v.nullable(v.string())),
      hook_send_sms_secrets: v.optional(v.nullable(v.string())),
      hook_send_email_enabled: v.optional(v.nullable(v.boolean())),
      hook_send_email_uri: v.optional(v.nullable(v.string())),
      hook_send_email_secrets: v.optional(v.nullable(v.string())),
      hook_before_user_created_enabled: v.optional(v.nullable(v.boolean())),
      hook_before_user_created_uri: v.optional(v.nullable(v.string())),
      hook_before_user_created_secrets: v.optional(v.nullable(v.string())),
      hook_after_user_created_enabled: v.optional(v.nullable(v.boolean())),
      hook_after_user_created_uri: v.optional(v.nullable(v.string())),
      hook_after_user_created_secrets: v.optional(v.nullable(v.string())),
      external_apple_enabled: v.optional(v.nullable(v.boolean())),
      external_apple_client_id: v.optional(v.nullable(v.string())),
      external_apple_email_optional: v.optional(v.nullable(v.boolean())),
      external_apple_secret: v.optional(v.nullable(v.string())),
      external_apple_additional_client_ids: v.optional(v.nullable(v.string())),
      external_azure_enabled: v.optional(v.nullable(v.boolean())),
      external_azure_client_id: v.optional(v.nullable(v.string())),
      external_azure_email_optional: v.optional(v.nullable(v.boolean())),
      external_azure_secret: v.optional(v.nullable(v.string())),
      external_azure_url: v.optional(v.nullable(v.string())),
      external_bitbucket_enabled: v.optional(v.nullable(v.boolean())),
      external_bitbucket_client_id: v.optional(v.nullable(v.string())),
      external_bitbucket_email_optional: v.optional(v.nullable(v.boolean())),
      external_bitbucket_secret: v.optional(v.nullable(v.string())),
      external_discord_enabled: v.optional(v.nullable(v.boolean())),
      external_discord_client_id: v.optional(v.nullable(v.string())),
      external_discord_email_optional: v.optional(v.nullable(v.boolean())),
      external_discord_secret: v.optional(v.nullable(v.string())),
      external_facebook_enabled: v.optional(v.nullable(v.boolean())),
      external_facebook_client_id: v.optional(v.nullable(v.string())),
      external_facebook_email_optional: v.optional(v.nullable(v.boolean())),
      external_facebook_secret: v.optional(v.nullable(v.string())),
      external_figma_enabled: v.optional(v.nullable(v.boolean())),
      external_figma_client_id: v.optional(v.nullable(v.string())),
      external_figma_email_optional: v.optional(v.nullable(v.boolean())),
      external_figma_secret: v.optional(v.nullable(v.string())),
      external_github_enabled: v.optional(v.nullable(v.boolean())),
      external_github_client_id: v.optional(v.nullable(v.string())),
      external_github_email_optional: v.optional(v.nullable(v.boolean())),
      external_github_secret: v.optional(v.nullable(v.string())),
      external_gitlab_enabled: v.optional(v.nullable(v.boolean())),
      external_gitlab_client_id: v.optional(v.nullable(v.string())),
      external_gitlab_email_optional: v.optional(v.nullable(v.boolean())),
      external_gitlab_secret: v.optional(v.nullable(v.string())),
      external_gitlab_url: v.optional(v.nullable(v.string())),
      external_google_enabled: v.optional(v.nullable(v.boolean())),
      external_google_client_id: v.optional(v.nullable(v.string())),
      external_google_email_optional: v.optional(v.nullable(v.boolean())),
      external_google_secret: v.optional(v.nullable(v.string())),
      external_google_additional_client_ids: v.optional(v.nullable(v.string())),
      external_google_skip_nonce_check: v.optional(v.nullable(v.boolean())),
      external_kakao_enabled: v.optional(v.nullable(v.boolean())),
      external_kakao_client_id: v.optional(v.nullable(v.string())),
      external_kakao_email_optional: v.optional(v.nullable(v.boolean())),
      external_kakao_secret: v.optional(v.nullable(v.string())),
      external_keycloak_enabled: v.optional(v.nullable(v.boolean())),
      external_keycloak_client_id: v.optional(v.nullable(v.string())),
      external_keycloak_email_optional: v.optional(v.nullable(v.boolean())),
      external_keycloak_secret: v.optional(v.nullable(v.string())),
      external_keycloak_url: v.optional(v.nullable(v.string())),
      external_linkedin_oidc_enabled: v.optional(v.nullable(v.boolean())),
      external_linkedin_oidc_client_id: v.optional(v.nullable(v.string())),
      external_linkedin_oidc_email_optional: v.optional(v.nullable(v.boolean())),
      external_linkedin_oidc_secret: v.optional(v.nullable(v.string())),
      external_slack_oidc_enabled: v.optional(v.nullable(v.boolean())),
      external_slack_oidc_client_id: v.optional(v.nullable(v.string())),
      external_slack_oidc_email_optional: v.optional(v.nullable(v.boolean())),
      external_slack_oidc_secret: v.optional(v.nullable(v.string())),
      external_notion_enabled: v.optional(v.nullable(v.boolean())),
      external_notion_client_id: v.optional(v.nullable(v.string())),
      external_notion_email_optional: v.optional(v.nullable(v.boolean())),
      external_notion_secret: v.optional(v.nullable(v.string())),
      external_slack_enabled: v.optional(v.nullable(v.boolean())),
      external_slack_client_id: v.optional(v.nullable(v.string())),
      external_slack_email_optional: v.optional(v.nullable(v.boolean())),
      external_slack_secret: v.optional(v.nullable(v.string())),
      external_spotify_enabled: v.optional(v.nullable(v.boolean())),
      external_spotify_client_id: v.optional(v.nullable(v.string())),
      external_spotify_email_optional: v.optional(v.nullable(v.boolean())),
      external_spotify_secret: v.optional(v.nullable(v.string())),
      external_twitch_enabled: v.optional(v.nullable(v.boolean())),
      external_twitch_client_id: v.optional(v.nullable(v.string())),
      external_twitch_email_optional: v.optional(v.nullable(v.boolean())),
      external_twitch_secret: v.optional(v.nullable(v.string())),
      external_twitter_enabled: v.optional(v.nullable(v.boolean())),
      external_twitter_client_id: v.optional(v.nullable(v.string())),
      external_twitter_email_optional: v.optional(v.nullable(v.boolean())),
      external_twitter_secret: v.optional(v.nullable(v.string())),
      external_x_enabled: v.optional(v.nullable(v.boolean())),
      external_x_client_id: v.optional(v.nullable(v.string())),
      external_x_email_optional: v.optional(v.nullable(v.boolean())),
      external_x_secret: v.optional(v.nullable(v.string())),
      external_workos_enabled: v.optional(v.nullable(v.boolean())),
      external_workos_client_id: v.optional(v.nullable(v.string())),
      external_workos_secret: v.optional(v.nullable(v.string())),
      external_workos_url: v.optional(v.nullable(v.string())),
      external_web3_solana_enabled: v.optional(v.nullable(v.boolean())),
      external_web3_ethereum_enabled: v.optional(v.nullable(v.boolean())),
      external_zoom_enabled: v.optional(v.nullable(v.boolean())),
      external_zoom_client_id: v.optional(v.nullable(v.string())),
      external_zoom_email_optional: v.optional(v.nullable(v.boolean())),
      external_zoom_secret: v.optional(v.nullable(v.string())),
      db_max_pool_size: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
        ),
      ),
      db_max_pool_size_unit: v.optional(v.nullable(v.picklist(['connections', 'percent']))),
      api_max_request_duration: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
        ),
      ),
      mfa_totp_enroll_enabled: v.optional(v.nullable(v.boolean())),
      mfa_totp_verify_enabled: v.optional(v.nullable(v.boolean())),
      mfa_web_authn_enroll_enabled: v.optional(v.nullable(v.boolean())),
      mfa_web_authn_verify_enabled: v.optional(v.nullable(v.boolean())),
      passkey_enabled: v.optional(v.boolean()),
      webauthn_rp_display_name: v.optional(v.nullable(v.string())),
      webauthn_rp_id: v.optional(v.nullable(v.string())),
      webauthn_rp_origins: v.optional(v.nullable(v.string())),
      mfa_phone_enroll_enabled: v.optional(v.nullable(v.boolean())),
      mfa_phone_verify_enabled: v.optional(v.nullable(v.boolean())),
      mfa_phone_max_frequency: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      ),
      mfa_phone_otp_length: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      ),
      mfa_phone_template: v.optional(v.nullable(v.string())),
      nimbus_oauth_client_id: v.optional(v.nullable(v.string())),
      nimbus_oauth_client_secret: v.optional(v.nullable(v.string())),
      oauth_server_enabled: v.optional(v.nullable(v.boolean())),
      oauth_server_allow_dynamic_registration: v.optional(v.nullable(v.boolean())),
      oauth_server_authorization_path: v.optional(v.nullable(v.string())),
      custom_oauth_enabled: v.optional(v.boolean()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(v.array(ThirdPartyAuthOutputSchema))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      oidc_issuer_url: v.optional(v.string()),
      jwks_url: v.optional(v.string()),
      custom_jwks: v.optional(v.any()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      tpa_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['88888888-8888-4888-8888-888888888888'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      tpa_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['88888888-8888-4888-8888-888888888888'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      addon_variant: v.union([
        v.picklist([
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
        v.literal('cd_default'),
        v.picklist(['pitr_7', 'pitr_14', 'pitr_28']),
        v.literal('ipv4_default'),
      ]),
      addon_type: v.picklist([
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      addon_variant: v.pipe(
        v.union([
          v.picklist([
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
          v.literal('cd_default'),
          v.picklist(['pitr_7', 'pitr_14', 'pitr_28']),
          v.literal('ipv4_default'),
        ]),
        v.metadata({ examples: ['pitr_7'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      lint_type: v.optional(v.pipe(v.literal('sql'), v.metadata({ examples: ['sql'] }))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      sql: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['select event_message from edge_logs limit 10'] }),
        ),
      ),
      lql: v.optional(v.pipe(v.string(), v.metadata({ examples: ['s:event_message'] }))),
      iso_timestamp_start: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          v.metadata({ examples: ['2025-03-01T00:00:00Z'] }),
        ),
      ),
      iso_timestamp_end: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          v.metadata({ examples: ['2025-03-01T23:59:59Z'] }),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      sql: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
          ),
          v.metadata({ examples: ['select event_message from edge_logs limit 10'] }),
        ),
      ),
      lql: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
          ),
          v.metadata({ examples: ['s:event_message'] }),
        ),
      ),
      iso_timestamp_start: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          v.metadata({ examples: ['2025-03-01T00:00:00Z'] }),
        ),
      ),
      iso_timestamp_end: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
            ),
          ),
          v.metadata({ examples: ['2025-03-01T23:59:59Z'] }),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      interval: v.optional(
        v.pipe(
          v.picklist(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day']),
          v.metadata({ examples: ['1day'] }),
        ),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      interval: v.pipe(
        v.picklist(['15min', '1hr', '3hr', '1day']),
        v.metadata({ examples: ['1hr'] }),
      ),
      function_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      read_only: v.boolean(),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      query: v.pipe(v.string(), v.minCodePoints(1)),
      name: v.optional(v.string()),
      rollback: v.optional(v.string()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      query: v.pipe(v.string(), v.minCodePoints(1)),
      name: v.optional(v.string()),
      rollback: v.optional(v.string()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      gte: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/)),
        v.metadata({ examples: ['20250312000000'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      version: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/)),
        v.metadata({ examples: ['20250312000000'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      version: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/)),
        v.metadata({ examples: ['20250312000000'] }),
      ),
      name: v.optional(v.string()),
      rollback: v.optional(v.string()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      query: v.pipe(v.string(), v.minCodePoints(1)),
      parameters: v.optional(v.array(v.any())),
      read_only: v.optional(v.boolean()),
      disable_statement_timeout: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
          ),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      query: v.pipe(v.string(), v.minCodePoints(1)),
      parameters: v.optional(v.array(v.any())),
      disable_statement_timeout: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
          ),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      password: v.pipe(v.string(), v.minCodePoints(4)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      role: v.pipe(v.string(), v.minCodePoints(1)),
      rhost: v.union([
        v.pipe(
          v.string(),
          v.ipv4(),
          v.regex(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
        v.pipe(
          v.string(),
          v.ipv6(),
          v.regex(
            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
          ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      roles: v.array(
        v.object({
          role: v.pipe(v.string(), v.minCodePoints(1)),
          expires_at: v.optional(v.number()),
          allowed_networks: v.optional(
            v.partial(
              v.object({
                allowed_cidrs: v.array(
                  v.object({
                    cidr: v.pipe(
                      v.string(),
                      v.regex(
                        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                      ),
                      v.regex(
                        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                      ),
                    ),
                  }),
                ),
                allowed_cidrs_v6: v.array(
                  v.object({
                    cidr: v.pipe(
                      v.string(),
                      v.regex(
                        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                      ),
                      v.regex(
                        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
          branches_only: v.optional(v.boolean()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      email: v.pipe(
        v.string(),
        v.email(),
        v.regex(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
        v.minCodePoints(1),
      ),
      roles: v.array(
        v.object({
          role: v.pipe(v.string(), v.minCodePoints(1)),
          expires_at: v.optional(v.number()),
          allowed_networks: v.optional(
            v.partial(
              v.object({
                allowed_cidrs: v.array(
                  v.object({
                    cidr: v.pipe(
                      v.string(),
                      v.regex(
                        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                      ),
                      v.regex(
                        /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                      ),
                    ),
                  }),
                ),
                allowed_cidrs_v6: v.array(
                  v.object({
                    cidr: v.pipe(
                      v.string(),
                      v.regex(
                        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                      ),
                      v.regex(
                        /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
          branches_only: v.optional(v.boolean()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      email: v.pipe(
        v.string(),
        v.email(),
        v.regex(
          /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
        v.minCodePoints(1),
      ),
      token: v.pipe(v.string(), v.minCodePoints(1)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      invite_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['55555555-5555-4555-8555-555555555555'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['55555555-5555-4555-8555-555555555555'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      schema: v.optional(v.optional(v.string(), 'public')),
    }),
  )
  .output(v.object({}))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(v.array(FunctionResponseOutputSchema))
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      slug: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hello World'] }))),
      verify_jwt: v.optional(v.pipe(v.string(), v.metadata({ examples: [true] }))),
      import_map: v.optional(v.pipe(v.string(), v.metadata({ examples: [false] }))),
      entrypoint_path: v.optional(v.pipe(v.string(), v.metadata({ examples: ['index.ts'] }))),
      import_map_path: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['import_map.json'] })),
      ),
      ezbr_sha256: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
          }),
        ),
      ),
      body: v.string(),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      slug: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_-]*$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      ),
      bundleOnly: v.optional(v.pipe(v.string(), v.metadata({ examples: [false] }))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      function_slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
        v.metadata({ examples: ['hello-world'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      function_slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
        v.metadata({ examples: ['hello-world'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      function_slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
        v.metadata({ examples: ['hello-world'] }),
      ),
      slug: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hello World'] }))),
      verify_jwt: v.optional(v.pipe(v.string(), v.metadata({ examples: [true] }))),
      import_map: v.optional(v.pipe(v.string(), v.metadata({ examples: [false] }))),
      entrypoint_path: v.optional(v.pipe(v.string(), v.metadata({ examples: ['index.ts'] }))),
      import_map_path: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['import_map.json'] })),
      ),
      ezbr_sha256: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
          }),
        ),
      ),
      body: v.optional(v.string()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      function_slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
        v.metadata({ examples: ['hello-world'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(v.array(V1StorageBucketResponseOutputSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsRefConfigDisk = os
  .route({
    method: 'GET',
    path: '/v1/projects/{ref}/config/disk',
    tags: ['Projects'],
    summary: 'Get database disk attributes',
  })
  .input(
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      attributes: v.union([
        v.object({
          iops: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          size_gb: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          throughput_mibps: v.optional(
            v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          ),
          type: v.literal('gp3'),
        }),
        v.object({
          iops: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          size_gb: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
          type: v.literal('io2'),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      fileSizeLimit: v.optional(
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
          v.maxValue(536870912000n),
        ),
      ),
      features: v.optional(
        v.partial(
          v.object({
            imageTransformation: v.object({ enabled: v.boolean() }),
            s3Protocol: v.object({ enabled: v.boolean() }),
            purgeCache: v.object({ enabled: v.boolean() }),
            icebergCatalog: v.object({
              enabled: v.boolean(),
              maxNamespaces: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
              maxTables: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
              maxCatalogs: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
            }),
            vectorBuckets: v.object({
              enabled: v.boolean(),
              maxBuckets: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
              maxIndexes: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(0),
                v.maxValue(9007199254740991),
              ),
            }),
          }),
        ),
      ),
      external: v.optional(v.object({ upstreamTarget: v.picklist(['main', 'canary']) })),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
    }),
  )
  .output(v.array(SupavisorConfigResponseOutputSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ProjectsRefConfigDatabasePooler = os
  .route({
    method: 'PATCH',
    path: '/v1/projects/{ref}/config/database/pooler',
    tags: ['Database'],
    summary: "Updates project's supavisor config",
  })
  .input(
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      default_pool_size: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3000))),
      ),
      pool_mode: v.optional(
        v.pipe(
          v.picklist(['transaction', 'session']),
          v.description('Dedicated pooler mode for the project'),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      effective_cache_size: v.optional(v.string()),
      logical_decoding_work_mem: v.optional(v.string()),
      'pg_stat_statements.max': v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(45000)),
      ),
      'pg_net.batch_size': v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ),
      autovacuum_max_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
      ),
      autovacuum_work_mem: v.optional(v.string()),
      'cron.log_statement': v.optional(v.boolean()),
      log_autovacuum_min_duration: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      log_checkpoints: v.optional(v.boolean()),
      log_connections: v.optional(v.boolean()),
      log_disconnections: v.optional(v.boolean()),
      log_duration: v.optional(v.boolean()),
      log_lock_waits: v.optional(v.boolean()),
      log_recovery_conflict_waits: v.optional(v.boolean()),
      log_replication_commands: v.optional(v.boolean()),
      log_startup_progress_interval: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      log_temp_files: v.optional(v.string()),
      maintenance_work_mem: v.optional(v.string()),
      track_activity_query_size: v.optional(v.string()),
      max_connections: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
      ),
      max_locks_per_transaction: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2147483640)),
      ),
      max_logical_replication_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      ),
      max_parallel_maintenance_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      ),
      max_parallel_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      ),
      max_parallel_workers_per_gather: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      ),
      max_replication_slots: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      ),
      max_slot_wal_keep_size: v.optional(v.string()),
      max_standby_archive_delay: v.optional(v.string()),
      max_standby_streaming_delay: v.optional(v.string()),
      max_sync_workers_per_subscription: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      ),
      max_wal_size: v.optional(v.string()),
      max_wal_senders: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      ),
      max_worker_processes: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      ),
      session_replication_role: v.optional(v.picklist(['origin', 'replica', 'local'])),
      shared_buffers: v.optional(v.string()),
      statement_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      track_commit_timestamp: v.optional(v.boolean()),
      wal_keep_size: v.optional(v.string()),
      wal_sender_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      work_mem: v.optional(v.string()),
      checkpoint_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: s'),
        ),
      ),
      hot_standby_feedback: v.optional(v.boolean()),
      restart_database: v.optional(v.boolean()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      effective_cache_size: v.optional(v.string()),
      logical_decoding_work_mem: v.optional(v.string()),
      'pg_stat_statements.max': v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(45000)),
      ),
      'pg_net.batch_size': v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ),
      autovacuum_max_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
      ),
      autovacuum_work_mem: v.optional(v.string()),
      'cron.log_statement': v.optional(v.boolean()),
      log_autovacuum_min_duration: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      log_checkpoints: v.optional(v.boolean()),
      log_connections: v.optional(v.boolean()),
      log_disconnections: v.optional(v.boolean()),
      log_duration: v.optional(v.boolean()),
      log_lock_waits: v.optional(v.boolean()),
      log_recovery_conflict_waits: v.optional(v.boolean()),
      log_replication_commands: v.optional(v.boolean()),
      log_startup_progress_interval: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      log_temp_files: v.optional(v.string()),
      maintenance_work_mem: v.optional(v.string()),
      track_activity_query_size: v.optional(v.string()),
      max_connections: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
      ),
      max_locks_per_transaction: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(2147483640)),
      ),
      max_logical_replication_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      ),
      max_parallel_maintenance_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      ),
      max_parallel_workers: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      ),
      max_parallel_workers_per_gather: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      ),
      max_replication_slots: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      ),
      max_slot_wal_keep_size: v.optional(v.string()),
      max_standby_archive_delay: v.optional(v.string()),
      max_standby_streaming_delay: v.optional(v.string()),
      max_sync_workers_per_subscription: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      ),
      max_wal_size: v.optional(v.string()),
      max_wal_senders: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      ),
      max_worker_processes: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      ),
      session_replication_role: v.optional(v.picklist(['origin', 'replica', 'local'])),
      shared_buffers: v.optional(v.string()),
      statement_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      track_commit_timestamp: v.optional(v.boolean()),
      wal_keep_size: v.optional(v.string()),
      wal_sender_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: ms'),
        ),
      ),
      work_mem: v.optional(v.string()),
      checkpoint_timeout: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
          v.description('Default unit: s'),
        ),
      ),
      hot_standby_feedback: v.optional(v.boolean()),
      restart_database: v.optional(v.boolean()),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      private_only: v.optional(
        v.pipe(v.boolean(), v.description('Whether to only allow private channels')),
      ),
      connection_pool: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Sets connection pool size for Realtime Authorization'),
        ),
      ),
      postgres_changes_pool: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Sets connection pool size used to create Postgres Changes subscriptions'),
        ),
      ),
      max_concurrent_users: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300000)),
          v.description('Sets maximum number of concurrent users rate limit'),
        ),
      ),
      max_events_per_second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)),
          v.description('Sets maximum number of events per second rate per channel limit'),
        ),
      ),
      max_bytes_per_second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000000)),
          v.description('Sets maximum number of bytes per second rate per channel limit'),
        ),
      ),
      max_channels_per_client: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          v.description('Sets maximum number of channels per client rate limit'),
        ),
      ),
      max_joins_per_second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
          v.description('Sets maximum number of joins per second rate limit'),
        ),
      ),
      max_presence_events_per_second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
          v.description('Sets maximum number of presence events per second rate limit'),
        ),
      ),
      max_payload_size_in_kb: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          v.description('Sets maximum number of payload size in KB rate limit'),
        ),
      ),
      suspend: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Disables the Realtime service for this project when true. Set to false to re-enable it.',
          ),
        ),
      ),
      presence_enabled: v.optional(
        v.pipe(v.boolean(), v.description('Whether to enable presence')),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      type: v.pipe(v.literal('saml'), v.description('What type of provider will be created')),
      metadata_xml: v.optional(v.string()),
      metadata_url: v.optional(v.string()),
      domains: v.optional(v.array(v.string())),
      attribute_mapping: v.optional(
        v.object({
          keys: v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.string(),
                names: v.array(v.string()),
                array: v.boolean(),
                default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
              }),
            ),
          ),
        }),
      ),
      name_id_format: v.optional(
        v.picklist([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ]),
      ),
      dedicated_scope: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
          ),
        ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      provider_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      provider_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
      ),
      metadata_xml: v.optional(v.string()),
      metadata_url: v.optional(v.string()),
      domains: v.optional(v.array(v.string())),
      attribute_mapping: v.optional(
        v.object({
          keys: v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.string(),
                names: v.array(v.string()),
                array: v.boolean(),
                default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
              }),
            ),
          ),
        }),
      ),
      name_id_format: v.optional(
        v.picklist([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ]),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      provider_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      recovery_time_target_unix: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(9007199254740991n),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      name: v.pipe(v.string(), v.maxCodePoints(20)),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      id: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      schedule_for: v.pipe(
        v.pipe(v.string(), v.regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)),
        v.description('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
        v.metadata({ examples: ['04:00:00'] }),
      ),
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
    v.object({
      ref: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
        v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
      ),
      name: v.pipe(v.string(), v.maxCodePoints(20)),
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
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/)),
        v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
      ),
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
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/)),
        v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
      ),
    }),
  )
  .output(v.array(V1OrganizationMemberResponseOutputSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsSlug = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{slug}',
    tags: ['Organizations'],
    summary: 'Gets information about the organization',
  })
  .input(
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/)),
        v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
      ),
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
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/)),
        v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
      ),
      token: v.pipe(
        v.string(),
        v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      ),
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
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/)),
        v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
      ),
      token: v.pipe(
        v.string(),
        v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      ),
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
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]+$/)),
        v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [20], default: 100 }),
        ),
      ),
      search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['acme'] }))),
      sort: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['name_asc', 'name_desc', 'created_asc', 'created_desc']),
            'name_asc',
          ),
          v.metadata({ examples: ['created_desc'] }),
        ),
      ),
      statuses: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })),
      ),
    }),
  )
  .output(OrganizationProjectsResponseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

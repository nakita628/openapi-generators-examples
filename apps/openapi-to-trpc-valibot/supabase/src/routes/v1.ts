import { initTRPC, TRPCError } from '@trpc/server'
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
  BulkUpdateFunctionBodySchema,
  BulkUpdateFunctionResponseOutputSchema,
  CreateOrganizationV1Schema,
  CreateProjectClaimTokenResponseOutputSchema,
  CreateProviderResponseOutputSchema,
  CreateRoleResponseOutputSchema,
  CreateSecretBodySchema,
  DatabaseUpgradeStatusResponseOutputSchema,
  DeleteProviderResponseOutputSchema,
  DeleteRolesResponseOutputSchema,
  DeleteSecretsBodySchema,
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BranchesBranchIdOrRef: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BranchesBranchIdOrRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BranchesBranchIdOrRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefPush: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefMerge: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefReset: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BranchesBranchIdOrRefDiff: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .output(v.array(V1ProjectWithDatabaseResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
    .input(V1CreateProjectBodySchema)
    .output(V1ProjectResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsAvailableRegions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure.output(v.array(OrganizationResponseV1OutputSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Organizations: t.procedure
    .input(CreateOrganizationV1Schema)
    .output(OrganizationResponseV1OutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OauthAuthorize: t.procedure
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
        state: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure.output(OAuthTokenResponseOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OauthRevoke: t.procedure.input(OAuthRevokeTokenBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OauthAuthorizeProjectClaim: t.procedure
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
        state: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Snippets: t.procedure
    .input(
      v.partial(
        v.object({
          project_ref: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          cursor: v.string(),
          limit: v.string(),
          sort_by: v.picklist(['name', 'inserted_at']),
          sort_order: v.picklist(['asc', 'desc']),
        }),
      ),
    )
    .output(SnippetListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SnippetsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profile: t.procedure.output(V1ProfileResponseOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsRefActions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.number(), v.minValue(0)), v.metadata({ examples: [0] })),
        ),
        limit: v.optional(
          v.pipe(v.pipe(v.number(), v.minValue(10)), v.metadata({ examples: [20] })),
        ),
      }),
    )
    .output(ListActionRunResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV1ProjectsRefActions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefActionsRunId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefActionsRunIdStatus: t.procedure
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
                    v.description(
                      'HTTP status code of the response, or 0 if the request timed out',
                    ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefActionsRunIdLogs: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeys: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefApiKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeysLegacy: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(LegacyApiKeysResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefApiKeysLegacy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeysId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefApiKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefApiKeysId: t.procedure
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
          v.pipe(
            v.string(),
            v.regex(/^[a-z_][a-z0-9_]+$/),
            v.minCodePoints(4),
            v.maxCodePoints(64),
          ),
        ),
        description: v.optional(v.nullable(v.string())),
        secret_jwt_template: v.optional(v.nullable(v.record(v.string(), v.any()))),
      }),
    )
    .output(ApiKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBranches: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(v.array(BranchResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefBranches: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefBranches: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBranchesName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefCustomHostname: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefCustomHostname: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        remove_addon: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameInitialize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameReverify: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameActivate: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefJitAccess: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefJitAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkBansRetrieve: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(NetworkBanResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkBansRetrieveEnriched: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(NetworkBanResponseEnrichedOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefNetworkBans: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        ipv4_addresses: v.pipe(
          v.array(v.string()),
          v.description('List of IP addresses to unban.'),
        ),
        requester_ip: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Include requester's public IP in the list of addresses to unban."),
        ),
        identifier: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefNetworkRestrictions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(NetworkRestrictionsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefNetworkRestrictions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        add: v.optional(
          v.partial(
            v.object({
              dbAllowedCidrs: v.array(v.string()),
              dbAllowedCidrsV6: v.array(v.string()),
            }),
          ),
        ),
        remove: v.optional(
          v.partial(
            v.object({
              dbAllowedCidrs: v.array(v.string()),
              dbAllowedCidrsV6: v.array(v.string()),
            }),
          ),
        ),
      }),
    )
    .output(NetworkRestrictionsV2ResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkRestrictionsApply: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkRestrictionsReview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefPgsodium: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(PgsodiumConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefPgsodium: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefPostgrest: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(PostgrestConfigWithJWTSecretResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefPostgrest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRef: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1ProjectWithDatabaseResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRef: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1ProjectRefResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefSecrets: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(v.array(SecretResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefSecrets: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        body: CreateSecretBodySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefSecrets: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        body: DeleteSecretsBodySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefSslEnforcement: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(SslEnforcementResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefSslEnforcement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefTypesTypescript: t.procedure
    .input(
      v.object({
        included_schemas: v.pipe(
          v.optional(v.string(), 'public'),
          v.metadata({ examples: ['public,auth'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(TypescriptResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefVanitySubdomain: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(VanitySubdomainConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefVanitySubdomain: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefVanitySubdomainCheckAvailability: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefVanitySubdomainActivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefUpgrade: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefUpgradeEligibility: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(ProjectUpgradeEligibilityResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefUpgradeStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefReadonly: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(ReadOnlyStatusResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadonlyTemporaryDisable: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadReplicasSetup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadReplicasRemove: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        database_identifier: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefHealth: t.procedure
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
              v.description('Array of enums.'),
              v.metadata({ examples: [['{field}=auth&{field}=db', '{field}=auth']] }),
            ),
          ]),
          v.metadata({ examples: [['auth,db', 'auth']] }),
        ),
        timeout_ms: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
            v.metadata({ examples: [2000] }),
          ),
        ),
      }),
    )
    .output(v.array(V1ServiceHealthResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeysLegacy: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSigningKeysLegacy: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeys: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(SigningKeysResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSigningKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeysId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthSigningKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigAuthSigningKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuth: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(AuthConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigAuth: t.procedure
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
        mailer_templates_mfa_factor_enrolled_notification_content: v.optional(
          v.nullable(v.string()),
        ),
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
        sms_otp_length: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthThirdPartyAuth: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(v.array(ThirdPartyAuthOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthThirdPartyAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthThirdPartyAuthTpaId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefPause: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestart: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefRestore: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(GetProjectAvailableRestoreVersionsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestore: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestoreCancel: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBillingAddons: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(ListProjectAddonsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefBillingAddons: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefBillingAddonsAddonVariant: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefClaimToken: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(ProjectClaimTokenResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefClaimToken: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(CreateProjectClaimTokenResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefClaimToken: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAdvisorsPerformance: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1ProjectAdvisorsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAdvisorsSecurity: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsLogsAll: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsLogs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefAnalyticsEndpointsLogs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsUsageApiCounts: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCount: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1GetUsageApiRequestsCountResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStats: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsMetrics: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCliLoginRole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefCliLoginRole: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(DeleteRolesResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseMigrations: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1ListMigrationsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefDatabaseMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseMigrationsVersion: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabaseMigrationsVersion: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseQuery: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        query: v.pipe(v.string(), v.minCodePoints(1)),
        parameters: v.optional(v.array(v.any())),
        read_only: v.optional(v.boolean()),
        disable_statement_timeout: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseQueryReadOnly: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        query: v.pipe(v.string(), v.minCodePoints(1)),
        parameters: v.optional(v.array(v.any())),
        disable_statement_timeout: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseWebhooksEnable: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseContext: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(GetProjectDbMetadataResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabasePassword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseJit: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(JitAccessResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefDatabaseJit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseJitList: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(JitListAccessResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJitInvite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJitInviteAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseJitInviteInviteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseJitUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseOpenapi: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        schema: v.optional(v.string(), 'public'),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(v.array(FunctionResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefFunctions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        body: BulkUpdateFunctionBodySchema,
      }),
    )
    .output(BulkUpdateFunctionResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefFunctions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefFunctions: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefFunctionsDeploy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctionsFunctionSlug: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefFunctionsFunctionSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefFunctionsFunctionSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctionsFunctionSlugBody: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefStorageBuckets: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(v.array(V1StorageBucketResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDisk: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(DiskResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigDisk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDiskUtil: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(DiskUtilMetricsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDiskAutoscale: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(DiskAutoscaleConfigOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigStorage: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(StorageConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigStorage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePgbouncer: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1PgbouncerConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePooler: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(v.array(SupavisorConfigResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigDatabasePooler: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePostgres: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(PostgresConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefConfigDatabasePostgres: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigDatabasePostgres: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigRealtime: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(RealtimeConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigRealtime: t.procedure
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
            v.description(
              'Sets connection pool size used to create Postgres Changes subscriptions',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigRealtimeShutdown: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSsoProviders: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(ListProvidersResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSsoProviders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackups: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1BackupsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestorePitr: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackupsRestorePoint: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestorePoint: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackupsSchedule: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    )
    .output(V1BackupScheduleResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabaseBackupsSchedule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsUndo: t.procedure
    .input(
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(20)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugEntitlements: t.procedure
    .input(
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    )
    .output(V1ListEntitlementsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugMembers: t.procedure
    .input(
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    )
    .output(v.array(V1OrganizationMemberResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    )
    .output(V1OrganizationSlugResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugProjectClaimToken: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsSlugProjectClaimToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugProjects: t.procedure
    .input(
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
            0,
          ),
          v.metadata({ examples: [0] }),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.metadata({ examples: [20] }),
        ),
        search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['acme'] }))),
        sort: v.pipe(
          v.optional(
            v.picklist(['name_asc', 'name_desc', 'created_asc', 'created_desc']),
            'name_asc',
          ),
          v.metadata({ examples: ['created_desc'] }),
        ),
        statuses: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })),
        ),
      }),
    )
    .output(OrganizationProjectsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

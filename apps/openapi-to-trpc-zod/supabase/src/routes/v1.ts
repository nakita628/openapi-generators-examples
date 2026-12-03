import { initTRPC, TRPCError } from '@trpc/server'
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BranchesBranchIdOrRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BranchesBranchIdOrRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefPush: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefMerge: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefReset: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BranchesBranchIdOrRefDiff: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .output(z.array(V1ProjectWithDatabaseResponseOutputSchema))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure.output(z.array(OrganizationResponseV1OutputSchema)).query(() => {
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Snippets: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SnippetsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profile: t.procedure.output(V1ProfileResponseOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsRefActions: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        offset: z
          .number()
          .min(0)
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z
          .number()
          .min(10)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(ListActionRunResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV1ProjectsRefActions: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefActionsRunId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefActionsRunIdStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefActionsRunIdLogs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeys: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefApiKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeysLegacy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefApiKeysLegacy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeysId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefApiKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefApiKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBranches: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefBranches: t.procedure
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
            description:
              'Postgres engine version. If not provided, the latest version will be used.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefBranches: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBranchesName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefCustomHostname: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefCustomHostname: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameInitialize: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameReverify: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameActivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefJitAccess: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefJitAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkBansRetrieve: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkBansRetrieveEnriched: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefNetworkBans: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefNetworkRestrictions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefNetworkRestrictions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkRestrictionsApply: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkRestrictionsReview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefPgsodium: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefPgsodium: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefPostgrest: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefPostgrest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRef: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRef: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefSecrets: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefSecrets: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        body: CreateSecretBodySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefSecrets: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        body: DeleteSecretsBodySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefSslEnforcement: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefSslEnforcement: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefTypesTypescript: t.procedure
    .input(
      z.object({
        included_schemas: z
          .string()
          .default('public')
          .meta({ examples: ['public,auth'] })
          .exactOptional(),
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .output(TypescriptResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefVanitySubdomain: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefVanitySubdomain: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefVanitySubdomainCheckAvailability: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefVanitySubdomainActivate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefUpgrade: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefUpgradeEligibility: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefUpgradeStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefReadonly: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadonlyTemporaryDisable: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadReplicasSetup: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadReplicasRemove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefHealth: t.procedure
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
              .array(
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
              )
              .meta({
                description: 'Array of enums.',
                examples: [['{field}=auth&{field}=db', '{field}=auth']],
              }),
          ])
          .meta({ examples: [['auth,db', 'auth']] }),
        timeout_ms: z
          .int()
          .min(0)
          .max(10000)
          .meta({ examples: [2000] })
          .exactOptional(),
      }),
    )
    .output(z.array(V1ServiceHealthResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeysLegacy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSigningKeysLegacy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeys: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSigningKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeysId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthSigningKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigAuthSigningKeysId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuth: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigAuth: t.procedure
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
        mailer_templates_password_changed_notification_content: z
          .string()
          .nullable()
          .exactOptional(),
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
        mailer_templates_identity_linked_notification_content: z
          .string()
          .nullable()
          .exactOptional(),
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
          .meta({
            description: 'Session inactivity timeout in hours. Maximum 8760 hours (1 year).',
          })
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
          .meta({
            description: "Require the user's current password when updating their password.",
          })
          .exactOptional(),
        security_refresh_token_reuse_interval: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({
            description:
              'Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthThirdPartyAuth: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthThirdPartyAuth: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthThirdPartyAuthTpaId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefPause: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestart: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefRestore: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestore: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestoreCancel: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBillingAddons: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefBillingAddons: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefBillingAddonsAddonVariant: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefClaimToken: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefClaimToken: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefClaimToken: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAdvisorsPerformance: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAdvisorsSecurity: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsLogsAll: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsLogs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefAnalyticsEndpointsLogs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsUsageApiCounts: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStats: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsMetrics: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCliLoginRole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefCliLoginRole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseMigrations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefDatabaseMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseMigrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseMigrationsVersion: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabaseMigrationsVersion: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseQuery: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseQueryReadOnly: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseWebhooksEnable: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseContext: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabasePassword: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseJit: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefDatabaseJit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJit: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseJitList: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJitInvite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJitInviteAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseJitInviteInviteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseJitUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseOpenapi: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefFunctions: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
        body: BulkUpdateFunctionBodySchema,
      }),
    )
    .output(BulkUpdateFunctionResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefFunctions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefFunctions: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefFunctionsDeploy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctionsFunctionSlug: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefFunctionsFunctionSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefFunctionsFunctionSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctionsFunctionSlugBody: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefStorageBuckets: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDisk: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigDisk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDiskUtil: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDiskAutoscale: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigStorage: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigStorage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePgbouncer: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePooler: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigDatabasePooler: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePostgres: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefConfigDatabasePostgres: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigDatabasePostgres: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigRealtime: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigRealtime: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigRealtimeShutdown: t.procedure
    .input(
      z.object({
        ref: z
          .string()
          .regex(/^[a-z]+$/)
          .length(20)
          .meta({ examples: ['abcdefghijklmnopqrst'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSsoProviders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSsoProviders: t.procedure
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
                default: z
                  .union([z.object({}), z.number(), z.string(), z.boolean()])
                  .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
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
                default: z
                  .union([z.object({}), z.number(), z.string(), z.boolean()])
                  .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackups: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestorePitr: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackupsRestorePoint: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestorePoint: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackupsSchedule: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabaseBackupsSchedule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsUndo: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugEntitlements: t.procedure
    .input(
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    )
    .output(V1ListEntitlementsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugMembers: t.procedure
    .input(
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    )
    .output(z.array(V1OrganizationMemberResponseOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlug: t.procedure
    .input(
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
      }),
    )
    .output(V1OrganizationSlugResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugProjectClaimToken: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsSlugProjectClaimToken: t.procedure
    .input(
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
        token: z.string().meta({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugProjects: t.procedure
    .input(
      z.object({
        slug: z
          .string()
          .regex(/^[\w-]+$/)
          .meta({ examples: ['tsrqponmlkjihgfedcba'] }),
        offset: z
          .int()
          .min(0)
          .max(9007199254740991)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

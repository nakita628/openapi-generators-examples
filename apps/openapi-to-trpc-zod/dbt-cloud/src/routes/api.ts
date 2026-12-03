import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountConnectionDetailResponseSchema,
  AccountConnectionListResponseSchema,
  AccountListEnvelopedSchema,
  AccountScopedPATResponseEnvelopedSchema,
  AdapterSchemaResponseEnvelopedSchema,
  AdapterVersionEnumSchema,
  AnalyticsCredentialsDeleteResponseSchema,
  AnalyticsCredentialsDetailResponseSchema,
  AnalyticsCredentialsListResponseSchema,
  ApacheSparkConnectionSchema,
  AthenaConnectionSchema,
  AuditLogBulkExportDownloadResponseEnvelopedSchema,
  AuditLogBulkExportStatusResponseEnvelopedSchema,
  AuditLogStartBulkExportResponseEnvelopedSchema,
  BaseConnectionV3EnvelopedSchema,
  BaseConnectionV3ListEnvelopedSchema,
  BigqueryConnectionSchema,
  BigqueryConnectionV1Schema,
  BulkPutSuccessResponseEnvelopedSchema,
  ClickHouseConnectionSchema,
  ConnectionTypeEnumSchema,
  CreateAccountScopedPATBodyTypeEnumSchema,
  CreateEnvironmentVariableValuesBodySchema,
  CreateSubscriptionResponseEnvelopeSchema,
  CredentialsRequestRequestSchema,
  CredentialsResponseEnvelopedSchema,
  CredentialsResponseListEnvelopedSchema,
  CustomAttributesComponentSchema,
  CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
  CustomEnvironmentVariableEnvelopedSchema,
  CustomEnvironmentVariableTypeEnumSchema,
  DatabricksConnectionSchema,
  DatabricksSparkConnectionSchema,
  DbtAdapterEnvelopedSchema,
  DbtAdapterVersionSchema,
  DeleteSubscriptionResponseEnvelopeSchema,
  DeploymentTypeEnumSchema,
  DetailAccountUserResponseSchema,
  DetailCreateAccountScopedPATResponseSchema,
  DetailCreateSCIMTokenResponseSchema,
  DetailCreateServiceTokenResponseSchema,
  DetailFavoriteAssetResponseSchema,
  DetailGithubApplicationResponseSchema,
  DetailGroupSCIMResponseSchema,
  DetailLineageIntegrationResponseSchema,
  DetailSCIMConfigResponseSchema,
  DetailSCIMListResponseSchema,
  DetailSCIMResourceTypeResponseSchema,
  DetailSCIMTokenResponseSchema,
  DetailServiceTokenResponseSchema,
  DetailUserSCIMResponseSchema,
  EntraExtraDataRequestSchema,
  EnvVarEnvironmentResponseSchema,
  EnvVarJobResponseSchema,
  EnvVarUserResponseSchema,
  EnvironmentOverridesResponseSchema,
  EnvironmentV3EnvelopedSchema,
  EnvironmentV3ListEnvelopedSchema,
  EventResponseEnvelopeSchema,
  ExtendedAttributesResponseSchema,
  FabricConnectionSchema,
  GetLineageIntegrationWatchSelectionResponseSchema,
  GetWebhooksReceiptResponseEnvelopeSchema,
  GitCloneStrategyEnumSchema,
  GroupEnvelopedSchema,
  GroupListEnvelopedSchema,
  GroupMemberComponentSchema,
  GroupPermissionListEnvelopedSchema,
  GroupPermissionRequestSchema,
  IPRestrictionCidrBodySchema,
  IPRestrictionRuleEnvelopedSchema,
  IPRestrictionRuleListEnvelopedSchema,
  IPRestrictionRuleSchema,
  IPRestrictionRuleSetEnvelopedSchema,
  IPRestrictionSetValidateSchema,
  IPRestrictionTypeSchema,
  InventoryEnvironmentResponseSchema,
  InventoryJobGroupsResponseSchema,
  InventorySummaryResponseSchema,
  InviteUsersResponseEnvelopedSchema,
  JobTimezonesResponseSchema,
  LicenseMapEnvelopedSchema,
  LicenseMapListEnvelopedSchema,
  LicenseTypeEnumSchema,
  LineageIntegrationConfigSchemaSchema,
  LineageIntegrationTypeSchema,
  ListGithubApplicationResponseSchema,
  ListGroupSCIMResponseSchema,
  ListLineageIntegrationCollectionResponseSchema,
  ListLineageIntegrationResponseSchema,
  ListSCIMTokenResponseSchema,
  ListServiceTokenResponseSchema,
  ListUserSCIMResponseSchema,
  ListWebhooksReceiptsResponseEnvelopeSchema,
  MantleEligibilityResponseSchema,
  OAuthConfigurationEnvelopedSchema,
  OAuthConfigurationListEnvelopedSchema,
  OptionalApacheSparkConnectionSchema,
  OptionalAthenaConnectionSchema,
  OptionalBigqueryConnectionSchema,
  OptionalBigqueryConnectionV1Schema,
  OptionalClickHouseConnectionSchema,
  OptionalDatabricksConnectionSchema,
  OptionalDatabricksSparkConnectionSchema,
  OptionalFabricConnectionSchema,
  OptionalLineageIntegrationConfigSchemaSchema,
  OptionalPostgresConnectionSchema,
  OptionalRedshiftConnectionSchema,
  OptionalSalesforceConnectionSchema,
  OptionalSnowflakeConnectionSchema,
  OptionalSynapseConnectionSchema,
  OptionalTeradataConnectionSchema,
  OptionalTrinoConnectionSchema,
  PaginatedWebhooksEventsSchema,
  PaginatedWebhooksSubscriptionsSchema,
  PatchOperationSchema,
  PostgresConnectionSchema,
  PrivateEndpointDetailResponseSchema,
  PrivateEndpointListResponseSchema,
  ProfileDetailResponseSchema,
  ProfileListResponseSchema,
  ProjectEnvelopedSchema,
  ProjectListEnvelopedSchema,
  PublicAuditLogListEnvelopedSchema,
  RedshiftConnectionSchema,
  RemoteBackendEnumSchema,
  RepositoryV3EnvelopedSchema,
  RepositoryV3ListEnvelopedSchema,
  SalesforceConnectionSchema,
  SemanticLayerCredentialsListEnvelopedSchema,
  ServiceTokenListEnvelopedSchema,
  ServiceTokenPermissionGrantSchema,
  ServiceTokenPermissionListEnvelopedSchema,
  SnowflakeConnectionSchema,
  SubscriptionResponseEnvelopeSchema,
  SynapseConnectionSchema,
  TargetDbtVersionEnumSchema,
  TeradataConnectionSchema,
  TestSubscriptionResponseEnvelopeSchema,
  TrinoConnectionSchema,
  Type24eEnumSchema,
  Type76eEnumSchema,
  UpdateEnvironmentVariableValuesBodySchema,
  UpdateSubscriptionResponseEnvelopeSchema,
  UserCredentialsEnvelopedSchema,
  UserCredentialsListEnvelopedSchema,
  UserEmailComponentSchema,
  UserListEnvelopedSchema,
  UserNameComponentSchema,
  UserOperationComponentSchema,
  ViewEnumSchema,
  WatchSelectionItemSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV3Accounts: t.procedure
    .input(z.object({ include_related: z.string().exactOptional() }))
    .output(AccountListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdAnalyticsCredentials: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        adapter_version: z.string().exactOptional(),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(AnalyticsCredentialsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdAnalyticsCredentials: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The Connection ID' }),
        config: z
          .object({})
          .meta({ description: 'The adapter-specific configuration for the credentials' })
          .exactOptional(),
      }),
    )
    .output(AnalyticsCredentialsDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdAnalyticsCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(AnalyticsCredentialsDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdAnalyticsCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AnalyticsCredentialsDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdAnalyticsCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        config: z
          .object({})
          .meta({ description: 'The adapter-specific configuration for the credentials' })
          .exactOptional(),
      }),
    )
    .output(AnalyticsCredentialsDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdAssignGroups: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        desired_group_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        add_group_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        remove_group_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .output(GroupListEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdAuditLogs: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(PublicAuditLogListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdAuditLogsDownload: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdAuditLogsExport: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(AuditLogBulkExportStatusResponseEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdAuditLogsExport: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AuditLogStartBulkExportResponseEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownload: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        job_identifier: z.string(),
      }),
    )
    .output(AuditLogBulkExportDownloadResponseEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdConnections: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        adapter_version: z
          .enum([
            'apache_spark_v0',
            'athena_v0',
            'bigquery_v0',
            'bigquery_v1',
            'clickhouse_v0',
            'databricks_spark_v0',
            'databricks_v0',
            'fabric_v0',
            'postgres_v0',
            'redshift_v0',
            'salesforce_v0',
            'snowflake_v0',
            'synapse_v0',
            'teradata_v0',
            'trino_v0',
          ])
          .exactOptional(),
        has_analytics_credentials: z.boolean().exactOptional(),
        has_catalog_ingestion_enabled: z.boolean().exactOptional(),
        has_cost_insights_enabled: z.boolean().exactOptional(),
        has_cost_management_enabled: z.boolean().exactOptional(),
        has_platform_metadata_credentials: z.boolean().exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z.int().exactOptional(),
        private_endpoint_id: z.string().exactOptional(),
      }),
    )
    .output(AccountConnectionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdConnections: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        name: z.string().meta({ description: 'The name of the connection' }),
        adapter_version: DbtAdapterVersionSchema.meta({
          description:
            'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
        }),
        private_link_endpoint_id: z.string().exactOptional(),
        is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
        oauth_configuration_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        config: z
          .union([
            SnowflakeConnectionSchema,
            PostgresConnectionSchema,
            RedshiftConnectionSchema,
            BigqueryConnectionSchema,
            BigqueryConnectionV1Schema,
            ClickHouseConnectionSchema,
            DatabricksConnectionSchema,
            DatabricksSparkConnectionSchema,
            TrinoConnectionSchema,
            FabricConnectionSchema,
            SynapseConnectionSchema,
            ApacheSparkConnectionSchema,
            AthenaConnectionSchema,
            SalesforceConnectionSchema,
            TeradataConnectionSchema,
          ])
          .meta({ description: 'The adapter-specific configuration for the connection' }),
      }),
    )
    .output(AccountConnectionDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdConnectionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(AccountConnectionDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdConnectionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdConnectionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().meta({ description: 'The name of the connection' }).exactOptional(),
        private_link_endpoint_id: z.string().exactOptional(),
        is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
        oauth_configuration_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        config: z
          .union([
            OptionalSnowflakeConnectionSchema,
            OptionalPostgresConnectionSchema,
            OptionalRedshiftConnectionSchema,
            OptionalBigqueryConnectionSchema,
            OptionalBigqueryConnectionV1Schema,
            OptionalClickHouseConnectionSchema,
            OptionalDatabricksConnectionSchema,
            OptionalDatabricksSparkConnectionSchema,
            OptionalTrinoConnectionSchema,
            OptionalFabricConnectionSchema,
            OptionalSynapseConnectionSchema,
            OptionalApacheSparkConnectionSchema,
            OptionalAthenaConnectionSchema,
            OptionalSalesforceConnectionSchema,
            OptionalTeradataConnectionSchema,
          ])
          .meta({ description: 'The adapter-specific configuration for the connection' })
          .exactOptional(),
      }),
    )
    .output(AccountConnectionDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCache: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        environment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdFavoriteAssets: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        environment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(DetailFavoriteAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdGithubApplications: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        github_base_url: z.string().exactOptional(),
        include_related: z.string().exactOptional(),
        install_url: z.string().exactOptional(),
      }),
    )
    .output(ListGithubApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdGithubApplications: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        github_base_url: z.string(),
        app_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        client_id: z.string(),
        private_key: z.string().meta({ writeOnly: true }),
        client_secret: z.string().meta({ writeOnly: true }),
        install_url: z.string().exactOptional(),
        private_link_endpoint_id: z.string().exactOptional(),
      }),
    )
    .output(DetailGithubApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdGithubApplicationsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailGithubApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdGithubApplicationsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdGithubApplicationsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        app_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: "The GitHub App's ID" })
          .exactOptional(),
        github_base_url: z
          .string()
          .meta({ description: 'The base URL of the GitHub instance' })
          .exactOptional(),
        install_url: z
          .string()
          .meta({ description: 'The URL used to install the GitHub App' })
          .exactOptional(),
        client_id: z
          .string()
          .meta({ description: 'The OAuth client ID for the GitHub App' })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({ description: 'The OAuth client secret for the GitHub App', writeOnly: true })
          .exactOptional(),
        private_key: z
          .string()
          .meta({ description: 'The private key for the GitHub App', writeOnly: true })
          .exactOptional(),
        private_link_endpoint_id: z
          .string()
          .meta({
            description:
              'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
          })
          .exactOptional(),
      }),
    )
    .output(DetailGithubApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdGroupPermissionsGroupId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        '': z.array(GroupPermissionRequestSchema),
      }),
    )
    .output(GroupPermissionListEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdGroups: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        name: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pk__in: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
      }),
    )
    .output(GroupListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdGroups: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string(),
        state: z
          .int()
          .default(1)
          .meta({ description: '1 is active, 2 deletes the group.' })
          .exactOptional(),
        assign_by_default: z.boolean().default(false).exactOptional(),
        sso_mapping_groups: z.array(z.string()).exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        group_permissions: z
          .array(z.object({}))
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        member_count: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
        scim_managed: z.boolean().meta({ description: 'Read-only, ignored.' }).exactOptional(),
      }),
    )
    .output(GroupEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdGroupsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(GroupEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdGroupsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        assign_by_default: z.boolean(),
        sso_mapping_groups: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(GroupEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdInvites: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        email_addresses: z.array(z.string().min(1)),
        license_type: LicenseTypeEnumSchema,
        group_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .output(InviteUsersResponseEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdIpRestrictions: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(IPRestrictionRuleListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdIpRestrictions: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
        type: IPRestrictionTypeSchema.meta({ description: '1 allows the ranges, 2 denies them.' }),
        description: z.string().exactOptional(),
        rule_set_enabled: z.boolean().exactOptional(),
        cidrs: z.array(IPRestrictionCidrBodySchema).default([]).exactOptional(),
        ip_restriction_rule_set_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
        created_by_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        enabled_for_service_tokens: z
          .boolean()
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
      }),
    )
    .output(IPRestrictionRuleEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdIpRestrictionsSet: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        enabled: z.boolean(),
        state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
      }),
    )
    .output(IPRestrictionRuleSetEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdIpRestrictionsSetIdValidate: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(IPRestrictionSetValidateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        rule_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(IPRestrictionSetValidateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdIpRestrictionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(IPRestrictionRuleEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AccountsAccountIdIpRestrictionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
        type: IPRestrictionTypeSchema.meta({ description: '1 allows the ranges, 2 denies them.' }),
        description: z.string().exactOptional(),
        rule_set_enabled: z.boolean().exactOptional(),
        cidrs: z.array(IPRestrictionCidrBodySchema).default([]).exactOptional(),
        ip_restriction_rule_set_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
        created_by_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
        enabled_for_service_tokens: z
          .boolean()
          .meta({ description: 'Read-only, ignored.' })
          .exactOptional(),
      }),
    )
    .output(IPRestrictionRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdIpRestrictionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdJobsTimezones: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(JobTimezonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdLicenseMaps: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
      }),
    )
    .output(LicenseMapListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdLicenseMaps: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        license_type: LicenseTypeEnumSchema,
        state: z
          .int()
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
        sso_license_mapping_groups: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(LicenseMapEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdLicenseMapsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(LicenseMapEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdLicenseMapsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        license_type: LicenseTypeEnumSchema,
        state: z
          .int()
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
        sso_license_mapping_groups: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(LicenseMapEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdLicenseMapsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdMantleMigrationStatus: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n)),
          )
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(MantleEligibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisable: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        environment_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .min(1)
          .max(100)
          .exactOptional(),
        all: z.boolean().default(false).exactOptional(),
        view: ViewEnumSchema.exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        excluded_environment_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .max(100)
          .exactOptional(),
        cursor: z.string().max(4096).exactOptional(),
      }),
    )
    .output(EnvironmentOverridesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnable: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        environment_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .min(1)
          .max(100)
          .exactOptional(),
        all: z.boolean().default(false).exactOptional(),
        view: ViewEnumSchema.exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        excluded_environment_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .max(100)
          .exactOptional(),
        cursor: z.string().max(4096).exactOptional(),
        target_dbt_version: TargetDbtVersionEnumSchema.meta({
          description: 'Explicit migration target; only latest is supported.',
        }),
      }),
    )
    .output(EnvironmentOverridesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdMigrationInventoryEnvironments: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_run_summary: z.boolean().exactOptional(),
        include_summary: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        view: z.enum(['all', 'enabled']).exactOptional(),
      }),
    )
    .output(InventoryEnvironmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroups: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        compliant_limit: z.int().exactOptional(),
        compliant_offset: z.int().exactOptional(),
        environment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        legacy_limit: z.int().exactOptional(),
        legacy_offset: z.int().exactOptional(),
      }),
    )
    .output(InventoryJobGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdMigrationInventorySummary: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        excluded_environment_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n)),
          )
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        include_action_counts: z.boolean().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        view: z.enum(['all', 'enabled']).exactOptional(),
      }),
    )
    .output(InventorySummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdOauthConfigurations: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        client_id: z.string().exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(OAuthConfigurationListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdOauthConfigurations: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        type: z.string().min(1),
        name: z.string().min(1).exactOptional(),
        extra_data: EntraExtraDataRequestSchema.exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        authorize_url: z.string().min(1).exactOptional(),
        token_url: z.string().min(1).exactOptional(),
        redirect_uri: z.string().min(1).exactOptional(),
      }),
    )
    .output(OAuthConfigurationEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdOauthConfigurationsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(OAuthConfigurationEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdOauthConfigurationsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        type: z.string().min(1),
        name: z.string().min(1).exactOptional(),
        extra_data: EntraExtraDataRequestSchema.exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        authorize_url: z.string().min(1).exactOptional(),
        token_url: z.string().min(1).exactOptional(),
        redirect_uri: z.string().min(1).exactOptional(),
      }),
    )
    .output(OAuthConfigurationEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdOauthConfigurationsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdPrivateEndpoints: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(PrivateEndpointListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdPrivateEndpoints: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        pl_endpoint_ksuid: z.string(),
      }),
    )
    .output(PrivateEndpointDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        pl_endpoint_ksuid: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        pl_endpoint_ksuid: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjects: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pk__gt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pk__in: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
      }),
    )
    .output(ProjectListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjects: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1).meta({ description: 'The name of the project' }),
        description: z
          .string()
          .min(1)
          .meta({ description: 'The description of the project' })
          .exactOptional(),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The active connection' })
          .exactOptional(),
        repository_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The active repository' })
          .exactOptional(),
        semantic_layer_config_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The active semantic layer configuration' })
          .exactOptional(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        dbt_project_subdirectory: z
          .string()
          .min(1)
          .meta({
            description: 'The path in the associated repository where a dbt project can be found',
          })
          .exactOptional(),
        docs_job_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The job used for docs generation' })
          .exactOptional(),
        freshness_job_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The job used for source freshness generation' })
          .exactOptional(),
        type: Type24eEnumSchema.meta({
          description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
        }),
      }),
    )
    .output(ProjectEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(ProjectEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1).meta({ description: 'The name of the project' }),
        description: z
          .string()
          .min(1)
          .meta({ description: 'The description of the project' })
          .exactOptional(),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The active connection' })
          .exactOptional(),
        repository_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The active repository' })
          .exactOptional(),
        semantic_layer_config_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The active semantic layer configuration' })
          .exactOptional(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        dbt_project_subdirectory: z
          .string()
          .min(1)
          .meta({
            description: 'The path in the associated repository where a dbt project can be found',
          })
          .exactOptional(),
        docs_job_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The job used for docs generation' })
          .exactOptional(),
        freshness_job_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The job used for source freshness generation' })
          .exactOptional(),
        type: Type24eEnumSchema.meta({
          description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
        }),
      }),
    )
    .output(ProjectEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdAdapters: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        created_by_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        created_by_service_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        adapter_version: AdapterVersionEnumSchema,
        metadata_json: z.any(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    )
    .output(DbtAdapterEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdAdaptersId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DbtAdapterEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdAdaptersId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        created_by_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        created_by_service_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        adapter_version: AdapterVersionEnumSchema,
        metadata_json: z.any(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    )
    .output(DbtAdapterEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdConnections: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        adapter_version: z
          .enum([
            'apache_spark_v0',
            'databricks_spark_v0',
            'databricks_v0',
            'trino_v0',
            'snowflake_v0',
            'bigquery_v0',
            'bigquery_v1',
            'postgres_v0',
            'redshift_v0',
            'salesforce_v0',
            'synapse_v0',
            'fabric_v0',
            'athena_v0',
            'teradata_v0',
            'clickhouse_v0',
          ])
          .exactOptional(),
        has_catalog_ingestion_enabled: z.boolean().exactOptional(),
        has_cost_insights_enabled: z.boolean().exactOptional(),
        has_cost_management_enabled: z.boolean().exactOptional(),
        has_platform_metadata_credentials: z.boolean().exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
      }),
    )
    .output(BaseConnectionV3ListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdConnections: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1).meta({ description: 'The name of the connection' }),
        type: ConnectionTypeEnumSchema,
        adapter_version: AdapterVersionEnumSchema.exactOptional(),
        created_by_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        created_by_service_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        oauth_configuration_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          })
          .exactOptional(),
      }),
    )
    .output(BaseConnectionV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdConnectionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(BaseConnectionV3EnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdConnectionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1).meta({ description: 'The name of the connection' }),
        type: ConnectionTypeEnumSchema,
        adapter_version: AdapterVersionEnumSchema.exactOptional(),
        created_by_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        created_by_service_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        oauth_configuration_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          })
          .exactOptional(),
      }),
    )
    .output(BaseConnectionV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdCredentials: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CredentialsResponseListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdCredentials: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: CredentialsRequestRequestSchema,
      }),
    )
    .output(CredentialsResponseEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CredentialsResponseEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: CredentialsRequestRequestSchema,
      }),
    )
    .output(CredentialsResponseEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdProjectsProjectIdCredentialsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: CredentialsRequestRequestSchema,
      }),
    )
    .output(CredentialsResponseEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariables: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
        type: CustomEnvironmentVariableTypeEnumSchema,
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        environment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        job_definition_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        raw_value: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        display_value: z.string().min(1).exactOptional(),
        state: z
          .int()
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(CustomEnvironmentVariableEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
        type: CustomEnvironmentVariableTypeEnumSchema,
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        environment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        job_definition_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        raw_value: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        display_value: z.string().min(1).exactOptional(),
        state: z
          .int()
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(CustomEnvironmentVariableEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        env_vars: UpdateEnvironmentVariableValuesBodySchema,
      }),
    )
    .output(BulkPutSuccessResponseEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        env_var: z.union([
          z.array(CreateEnvironmentVariableValuesBodySchema),
          CreateEnvironmentVariableValuesBodySchema,
        ]),
      }),
    )
    .output(CustomEnvironmentVariableBulkResponseListEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironment: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EnvVarEnvironmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJob: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        job_definition_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EnvVarJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUser: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EnvVarUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironments: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        dbt_version: z.string().exactOptional(),
        dbt_version__in: z.array(z.string()).exactOptional(),
        deployment_type: z.enum(['production', 'staging']).exactOptional(),
        deployment_type__in: z.array(z.enum(['production', 'staging'])).exactOptional(),
        id__gt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        name: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pk__in: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id__in: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(EnvironmentV3ListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironments: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          })
          .exactOptional(),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          })
          .exactOptional(),
        extended_attributes_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().min(1).meta({ description: 'The name of the environment' }),
        dbt_version: z
          .string()
          .min(1)
          .meta({ description: 'The default dbt Version to use for this environment' }),
        type: Type76eEnumSchema,
        use_custom_branch: z.boolean(),
        custom_branch: z.string().min(1).exactOptional(),
        supports_docs: z.boolean(),
        deployment_type: DeploymentTypeEnumSchema.exactOptional(),
        enable_model_query_history: z.boolean().default(false).exactOptional(),
        enable_dbt_state: z.boolean().default(false).exactOptional(),
        enable_dbt_state_model_lock: z.boolean(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        primary_profile_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The id of the primary profile for this environment' })
          .exactOptional(),
      }),
    )
    .output(EnvironmentV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EnvironmentV3EnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          })
          .exactOptional(),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          })
          .exactOptional(),
        extended_attributes_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().min(1).meta({ description: 'The name of the environment' }),
        dbt_version: z
          .string()
          .min(1)
          .meta({ description: 'The default dbt Version to use for this environment' }),
        type: Type76eEnumSchema,
        use_custom_branch: z.boolean(),
        custom_branch: z.string().min(1).exactOptional(),
        supports_docs: z.boolean(),
        deployment_type: DeploymentTypeEnumSchema.exactOptional(),
        enable_model_query_history: z.boolean().default(false).exactOptional(),
        enable_dbt_state: z.boolean().default(false).exactOptional(),
        enable_dbt_state_model_lock: z.boolean(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        primary_profile_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The id of the primary profile for this environment' })
          .exactOptional(),
      }),
    )
    .output(EnvironmentV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributes: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        extended_attributes: z
          .object({})
          .meta({
            description:
              'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
          }),
      }),
    )
    .output(ExtendedAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ExtendedAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        extended_attributes: z
          .object({})
          .meta({
            description:
              'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
          }),
        state: z.int().exactOptional(),
      }),
    )
    .output(ExtendedAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineage: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ListLineageIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineage: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: LineageIntegrationTypeSchema.meta({ description: 'The name of the integration' }),
        config: LineageIntegrationConfigSchemaSchema.meta({
          description: 'The integration configuration for this type of integration',
        }).exactOptional(),
      }),
    )
    .output(DetailLineageIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DetailLineageIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: LineageIntegrationTypeSchema.meta({
          description: 'The name of the integration',
        }).exactOptional(),
        config: OptionalLineageIntegrationConfigSchemaSchema.meta({
          description: 'The integration configuration for this type of integration',
        }).exactOptional(),
      }),
    )
    .output(DetailLineageIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollections: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        collection_id: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ListLineageIntegrationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionId:
    t.procedure
      .input(
        z.object({
          account_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          collection_id: z.string(),
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          include_related: z.string().exactOptional(),
          project_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        }),
      )
      .output(ListLineageIntegrationCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelections: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        to_add: z
          .array(WatchSelectionItemSchema)
          .meta({ description: 'Collections to start watching' })
          .exactOptional(),
        to_remove: z
          .array(z.string())
          .meta({ description: 'Identifiers of collections to stop watching' })
          .exactOptional(),
      }),
    )
    .output(GetLineageIntegrationWatchSelectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdManagedRepositories: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
      }),
    )
    .output(RepositoryV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownload: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        repository_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdProfiles: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_related: z.string().exactOptional(),
        key: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        profile_ids: z.any().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProfileListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdProfiles: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        key: z
          .string()
          .meta({
            description:
              'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
          }),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the connection' }),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the credentials' }),
        extended_attributes_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the extended attributes' })
          .exactOptional(),
      }),
    )
    .output(ProfileDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdProfilesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProfileDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdProfilesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdProjectsProjectIdProfilesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        key: z
          .string()
          .meta({
            description:
              'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
          })
          .exactOptional(),
        connection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
          })
          .exactOptional(),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
          })
          .exactOptional(),
        extended_attributes_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the extended attributes. Set to null to unset.' })
          .exactOptional(),
      }),
    )
    .output(ProfileDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdRepositories: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id__in: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        remote_url: z.string().exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
      }),
    )
    .output(RepositoryV3ListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdRepositories: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        full_name: z
          .string()
          .min(1)
          .meta({
            description:
              "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          })
          .exactOptional(),
        remote_backend: RemoteBackendEnumSchema.meta({
          description:
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        }).exactOptional(),
        git_clone_strategy: GitCloneStrategyEnumSchema.meta({
          description:
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        }).exactOptional(),
        deploy_key_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        repository_credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        github_installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        github_webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        git_provider_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(RepositoryV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdProjectsProjectIdRepositoriesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RepositoryV3EnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdProjectsProjectIdRepositoriesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        full_name: z
          .string()
          .min(1)
          .meta({
            description:
              "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          })
          .exactOptional(),
        remote_backend: RemoteBackendEnumSchema.meta({
          description:
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        }).exactOptional(),
        git_clone_strategy: GitCloneStrategyEnumSchema.meta({
          description:
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        }).exactOptional(),
        deploy_key_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        repository_credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        github_installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        github_webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        git_provider_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(RepositoryV3EnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimConfig: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailSCIMConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdScimConfig: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        enabled: z.boolean(),
        manual_updates_allowed: z.boolean(),
        scim_controlled_license_type: z.boolean().exactOptional(),
      }),
    )
    .output(DetailSCIMConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimConfigTokens: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(ListSCIMTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdScimConfigTokens: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string(),
      }),
    )
    .output(DetailCreateSCIMTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimConfigTokensId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailSCIMTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdScimConfigTokensId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2Groups: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(ListGroupSCIMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdScimV2Groups: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        schemas: z.array(z.string()).meta({ description: 'The SCIM schema of the request' }),
        externalId: z
          .string()
          .meta({ description: 'The external ID of the group', examples: ['12uhdfs0'] })
          .exactOptional(),
        displayName: z.string().meta({ description: 'The display name of the group' }),
        members: z
          .array(GroupMemberComponentSchema)
          .meta({ description: 'The members of the group' })
          .exactOptional(),
      }),
    )
    .output(DetailGroupSCIMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2GroupsGroupId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_id: z.string(),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailGroupSCIMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AccountsAccountIdScimV2GroupsGroupId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_id: z.string(),
        schemas: z.array(z.string()).meta({ description: 'The SCIM schema of the request' }),
        externalId: z
          .string()
          .meta({ description: 'The external ID of the group', examples: ['12uhdfs0'] })
          .exactOptional(),
        displayName: z.string().meta({ description: 'The display name of the group' }),
        members: z
          .array(GroupMemberComponentSchema)
          .meta({ description: 'The members of the group' })
          .exactOptional(),
      }),
    )
    .output(DetailGroupSCIMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdScimV2GroupsGroupId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdScimV2GroupsGroupId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_id: z.string(),
        Operations: z
          .array(PatchOperationSchema)
          .meta({ description: 'The operations to perform' }),
        schemas: z
          .array(z.any())
          .default(['urn:ietf:params:scim:api:messages:2.0:PatchOp'])
          .exactOptional(),
      }),
    )
    .output(DetailGroupSCIMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2ResourceTypes: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailSCIMListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2ResourceTypesResourceType: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        resource_type: z.string(),
      }),
    )
    .output(DetailSCIMResourceTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2Schemas: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailSCIMListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2SchemasSchemaUri: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        schema_uri: z.string(),
      }),
    )
    .output(DetailSCIMResourceTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2ServiceProviderConfig: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2Users: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(ListUserSCIMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdScimV2Users: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        schemas: z
          .array(z.string())
          .meta({ description: 'The user schemas supported by the SCIM provider' }),
        externalId: z
          .string()
          .meta({
            description: "The external ID of the user (user's scim id)",
            examples: ['12uhdfs0'],
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({ description: 'The username for the user which is their email address' }),
        active: z.boolean().meta({ description: 'Whether the user is active' }),
        name: UserNameComponentSchema.meta({
          description: "The user's name components",
          examples: [{ givenName: 'John', familyName: 'Smith' }],
        }),
        emails: z
          .array(UserEmailComponentSchema)
          .meta({
            description: "The user's email addresses",
            examples: [[{ value: 'john.smith@example.com', primary: true }]],
          }),
        'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User':
          CustomAttributesComponentSchema.meta({
            description:
              "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
            examples: [{ licenseType: 'developer' }],
          }).exactOptional(),
      }),
    )
    .output(DetailUserSCIMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdScimV2UsersUserId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        user_id: z.string(),
      }),
    )
    .output(DetailUserSCIMResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AccountsAccountIdScimV2UsersUserId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z.string(),
        schemas: z
          .array(z.string())
          .meta({ description: 'The user schemas supported by the SCIM provider' }),
        externalId: z
          .string()
          .meta({
            description: "The external ID of the user (user's scim id)",
            examples: ['12uhdfs0'],
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({ description: 'The username for the user which is their email address' }),
        active: z.boolean().meta({ description: 'Whether the user is active' }),
        name: UserNameComponentSchema.meta({
          description: "The user's name components",
          examples: [{ givenName: 'John', familyName: 'Smith' }],
        }),
        emails: z
          .array(UserEmailComponentSchema)
          .meta({
            description: "The user's email addresses",
            examples: [[{ value: 'john.smith@example.com', primary: true }]],
          }),
        'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User':
          CustomAttributesComponentSchema.meta({
            description: 'Custom attributes for the user. This is where licenseType will be stored',
            examples: [{ licenseType: 'developer' }],
          }).exactOptional(),
      }),
    )
    .output(DetailUserSCIMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdScimV2UsersUserId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV3AccountsAccountIdScimV2UsersUserId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z.string(),
        schemas: z
          .array(z.string())
          .meta({ description: 'The user schemas supported by the SCIM provider' }),
        Operations: z
          .array(UserOperationComponentSchema)
          .meta({ description: 'The operations to perform on the user' }),
      }),
    )
    .output(DetailUserSCIMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdSemanticLayerCredentials: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        state: z
          .xor([z.int(), z.enum(['active', 'deleted', 'all'])])
          .default('active')
          .exactOptional(),
      }),
    )
    .output(SemanticLayerCredentialsListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdServiceTokens: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(ListServiceTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdServiceTokens: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        name: z.string().meta({ description: 'The name of the service token' }),
        permission_grants: z
          .array(ServiceTokenPermissionGrantSchema)
          .meta({ description: 'Permissions to assign to the service token' })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
          })
          .exactOptional(),
        service_principal_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
          })
          .exactOptional(),
        metadata_only: z
          .boolean()
          .default(false)
          .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
          .exactOptional(),
        webhooks_only: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DetailCreateServiceTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdServiceTokensId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailServiceTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AccountsAccountIdServiceTokensId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().meta({ description: 'The name of the service token' }),
      }),
    )
    .output(DetailServiceTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdServiceTokensId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissions: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        service_token_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ServiceTokenPermissionListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdUsers: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        include_related: z.string().exactOptional(),
        license_type: z.enum(['analyst', 'developer', 'it', 'read_only']).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        omit_permissions: z.enum(['0', '1']).exactOptional(),
        order_by: z
          .enum([
            '-created_at',
            '-date_joined',
            '-email',
            '-email_verified',
            '-first_name',
            '-id',
            '-last_login',
            '-last_name',
            '-license_type',
            '-pk',
            '-scim_managed',
            '-updated_at',
            '-username',
            'created_at',
            'date_joined',
            'email',
            'email_verified',
            'first_name',
            'id',
            'last_login',
            'last_name',
            'license_type',
            'pk',
            'scim_managed',
            'updated_at',
            'username',
          ])
          .exactOptional(),
        pk: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pk__in: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(UserListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdUsersId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(DetailAccountUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdUsersUserIdAccountApikeys: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ServiceTokenListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdUsersUserIdAccountApikeys: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().min(1),
        type: CreateAccountScopedPATBodyTypeEnumSchema.exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
          })
          .exactOptional(),
      }),
    )
    .output(DetailCreateAccountScopedPATResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdUsersUserIdAccountApikeysId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AccountScopedPATResponseEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdUsersUserIdAccountApikeysId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expires_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(DetailCreateAccountScopedPATResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksEventEventId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        event_id: z.string(),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(EventResponseEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksEventEventIdReceipts: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        event_id: z.string(),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(ListWebhooksReceiptsResponseEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksReceiptReceiptId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        receipt_id: z.string(),
      }),
    )
    .output(GetWebhooksReceiptResponseEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        subscription_id: z.string(),
      }),
    )
    .output(SubscriptionResponseEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        subscription_id: z.string(),
        id: z.string().min(1).exactOptional(),
        name: z.string().min(1).meta({ description: 'Webhook name' }),
        description: z.string().min(1).meta({ description: 'Webhook description' }).exactOptional(),
        event_types: z
          .array(z.any())
          .meta({ description: 'Event types that trigger this webhook. Must not be empty.' }),
        job_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
          })
          .exactOptional(),
        client_url: z.string().min(1).meta({ description: 'Endpoint where events are sent' }),
        active: z
          .boolean()
          .meta({ description: 'Whether or not this Webhook is currently active' }),
        http_status_code: z
          .string()
          .min(1)
          .meta({
            description:
              'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          })
          .exactOptional(),
        dispatched_at: z
          .string()
          .min(1)
          .meta({ description: 'Timestamp of when the webhook was last dispatched.' })
          .exactOptional(),
        deactivate_reason: z
          .string()
          .min(1)
          .meta({ description: 'Reason for deactivation' })
          .exactOptional(),
        account_identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(UpdateSubscriptionResponseEnvelopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        subscription_id: z.string(),
      }),
    )
    .output(DeleteSubscriptionResponseEnvelopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceipt: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        event_id: z.string(),
        include_related: z.string().exactOptional(),
        subscription_id: z.string(),
      }),
    )
    .output(ListWebhooksReceiptsResponseEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEvents: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        subscription_id: z.string(),
      }),
    )
    .output(PaginatedWebhooksEventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTest: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        subscription_id: z.string(),
      }),
    )
    .output(TestSubscriptionResponseEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AccountsAccountIdWebhooksSubscriptions: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(PaginatedWebhooksSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3AccountsAccountIdWebhooksSubscriptions: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        id: z.string().min(1).exactOptional(),
        name: z.string().min(1).meta({ description: 'Webhook name' }),
        description: z.string().min(1).meta({ description: 'Webhook description' }).exactOptional(),
        event_types: z
          .array(z.any())
          .meta({ description: 'Event types that trigger this webhook. Must not be empty.' }),
        job_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
          })
          .exactOptional(),
        client_url: z.string().min(1).meta({ description: 'Endpoint where events are sent' }),
        active: z
          .boolean()
          .meta({ description: 'Whether or not this Webhook is currently active' }),
        http_status_code: z
          .string()
          .min(1)
          .meta({
            description:
              'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          })
          .exactOptional(),
        dispatched_at: z
          .string()
          .min(1)
          .meta({ description: 'Timestamp of when the webhook was last dispatched.' })
          .exactOptional(),
        deactivate_reason: z
          .string()
          .min(1)
          .meta({ description: 'Reason for deactivation' })
          .exactOptional(),
        account_identifier: z.string().min(1).exactOptional(),
      }),
    )
    .output(CreateSubscriptionResponseEnvelopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AdapterSchema: t.procedure
    .input(
      z.object({
        adapter_version: z.enum([
          'apache_spark_v0',
          'athena_v0',
          'bigquery_v0',
          'bigquery_v1',
          'clickhouse_v0',
          'databricks_spark_v0',
          'databricks_v0',
          'fabric_v0',
          'postgres_v0',
          'redshift_v0',
          'salesforce_v0',
          'snowflake_v0',
          'synapse_v0',
          'teradata_v0',
          'trino_v0',
        ]),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(AdapterSchemaResponseEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3UsersUserIdCredentials: t.procedure
    .input(
      z.object({
        include_related: z.string().exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserCredentialsListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3UsersUserIdCredentials: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The account the user credentials are associated with' }),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The project the user credentials are associated with' }),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The credentials the user is associated with' }),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    )
    .output(UserCredentialsEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3UsersUserIdCredentialsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_related: z.string().exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserCredentialsListEnvelopedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3UsersUserIdCredentialsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The account the user credentials are associated with' }),
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The project the user credentials are associated with' }),
        credentials_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The credentials the user is associated with' }),
        state: z
          .int()
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    )
    .output(UserCredentialsEnvelopedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3UsersUserIdCredentialsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

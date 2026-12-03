import { os } from '@orpc/server'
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
  DetailLineageIntegrationResponseSchema,
  DetailSCIMConfigResponseSchema,
  DetailSCIMTokenResponseSchema,
  DetailServiceTokenResponseSchema,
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
  ListLineageIntegrationCollectionResponseSchema,
  ListLineageIntegrationResponseSchema,
  ListSCIMTokenResponseSchema,
  ListServiceTokenResponseSchema,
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

export const getApiV3Accounts = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/',
    tags: ['Accounts'],
    description: 'List the Accounts that your API Token is authorized to access.',
  })
  .input(z.object({ include_related: z.string().exactOptional() }))
  .output(AccountListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdAnalyticsCredentials = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/analytics-credentials/',
    tags: ['Analytics Credentials'],
    description: 'List all Analytics Credentialss.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      adapter_version: z.string().exactOptional(),
      connection_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(AnalyticsCredentialsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdAnalyticsCredentials = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/analytics-credentials/',
    tags: ['Analytics Credentials'],
    description: 'Create a new Analytics Credentials.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdAnalyticsCredentialsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
    tags: ['Analytics Credentials'],
    description: 'Retrieve details of a specific Analytics Credentials.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(AnalyticsCredentialsDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdAnalyticsCredentialsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
    tags: ['Analytics Credentials'],
    description: 'Delete an existing Analytics Credentials Detail View.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(AnalyticsCredentialsDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdAnalyticsCredentialsId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
    tags: ['Analytics Credentials'],
    description: 'Update an existing Analytics Credentials.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      config: z
        .object({})
        .meta({ description: 'The adapter-specific configuration for the credentials' })
        .exactOptional(),
    }),
  )
  .output(AnalyticsCredentialsDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdAssignGroups = os
  .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/assign-groups/', tags: ['Groups'] })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdAuditLogs = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/audit-logs/',
    tags: ['Audit Logs'],
    description:
      'Fetch paginated audit log events.\n\nNote: This API is only available to enterprise customers.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(PublicAuditLogListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdAuditLogsDownload = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/audit-logs/download/',
    tags: ['Audit Logs'],
    description:
      'Generate audit log CSV\n\nNote: This API is only available to enterprise customers.',
    successDescription: 'A CSV file',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdAuditLogsExport = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/audit-logs/export/',
    tags: ['Audit Logs'],
    description:
      'Check the status of a bulk export request.\n\nNote: This API is only available to enterprise customers.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(AuditLogBulkExportStatusResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdAuditLogsExport = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/audit-logs/export/',
    tags: ['Audit Logs'],
    description:
      'Submit a bulk export request.\n\nNote: This API is only available to enterprise customers.',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }))
  .output(AuditLogStartBulkExportResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownload = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/audit-logs/export/{job_identifier}/download/',
    tags: ['Audit Logs'],
    description:
      'Download a bulk export of audit log events.\n\nNote: This API is only available to enterprise customers.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      job_identifier: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(AuditLogBulkExportDownloadResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdConnections = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/connections/',
    tags: ['Connections'],
    description: 'List all Account Connections.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
      has_analytics_credentials: z.stringbool().exactOptional(),
      has_catalog_ingestion_enabled: z.stringbool().exactOptional(),
      has_cost_insights_enabled: z.stringbool().exactOptional(),
      has_cost_management_enabled: z.stringbool().exactOptional(),
      has_platform_metadata_credentials: z.stringbool().exactOptional(),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name__icontains: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      private_endpoint_id: z.string().exactOptional(),
    }),
  )
  .output(AccountConnectionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdConnections = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/connections/',
    tags: ['Connections'],
    description: 'Create a new Account Connection.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdConnectionsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/connections/{id}/',
    tags: ['Connections'],
    description: 'Retrieve details of a specific Account Connection.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(AccountConnectionDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/connections/{id}/',
    tags: ['Connections'],
    description: 'Delete an existing Account Connection Delete.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdConnectionsId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/connections/{id}/',
    tags: ['Connections'],
    description: 'Update an existing Account Connection.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCache = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/environments/{environment_id}/sao-cache/',
    tags: ['Environments'],
    description:
      'Clear the environment SAO (State Aware Orchestration) cache in Redis for the given environment',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      environment_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdFavoriteAssets = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/favorite-assets/',
    tags: ['Favorite Assets'],
    description: 'List all Favorite Asset Responses.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      environment_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(DetailFavoriteAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdGithubApplications = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/github-applications/',
    tags: ['Github Applications'],
    description: 'List all Github Applications.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      app_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      github_base_url: z.string().exactOptional(),
      include_related: z.string().exactOptional(),
      install_url: z.string().exactOptional(),
    }),
  )
  .output(ListGithubApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdGithubApplications = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/github-applications/',
    tags: ['Github Applications'],
    description: 'Create a new Github Application.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdGithubApplicationsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/github-applications/{id}/',
    tags: ['Github Applications'],
    description: 'Retrieve details of a specific Github Application.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DetailGithubApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdGithubApplicationsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/github-applications/{id}/',
    tags: ['Github Applications'],
    description: 'Delete an existing Github Application.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdGithubApplicationsId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/github-applications/{id}/',
    tags: ['Github Applications'],
    description: 'Update an existing Github Application.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdGroupPermissionsGroupId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/group-permissions/{group_id}/',
    tags: ['Groups'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      group_id: z.coerce.bigint().pipe(z.int64()),
      '': z.array(GroupPermissionRequestSchema),
    }),
  )
  .output(GroupPermissionListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdGroups = os
  .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/groups/', tags: ['Groups'] })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      name__icontains: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pk__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        )
        .exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
    }),
  )
  .output(GroupListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdGroups = os
  .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/groups/', tags: ['Groups'] })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdGroupsId = os
  .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/groups/{id}/', tags: ['Groups'] })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(GroupEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdGroupsId = os
  .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/groups/{id}/', tags: ['Groups'] })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdInvites = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/invites/',
    tags: ['Invites'],
    description: 'Send email invites to users who you wish to add to this account',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdIpRestrictions = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/ip-restrictions/',
    tags: ['IP Restriction Endpoints'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(IPRestrictionRuleListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdIpRestrictions = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/ip-restrictions/',
    tags: ['IP Restriction Endpoints'],
    description:
      'Save net-new ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdIpRestrictionsSet = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/ip-restrictions-set/',
    tags: ['IP Restriction Endpoints'],
    description: 'Toggle the enablement of the IP restriction feature.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      enabled: z.boolean(),
      state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
    }),
  )
  .output(IPRestrictionRuleSetEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidate = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/',
    tags: ['IP Restriction Endpoints'],
    description:
      'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(IPRestrictionSetValidateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/{rule_id}',
    tags: ['IP Restriction Endpoints'],
    description:
      'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set - excluding the ip rule id\npassed into the url',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      rule_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(IPRestrictionSetValidateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdIpRestrictionsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
    tags: ['IP Restriction Endpoints'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(IPRestrictionRuleEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AccountsAccountIdIpRestrictionsId = os
  .route({
    method: 'PUT',
    path: '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
    tags: ['IP Restriction Endpoints'],
    description:
      'Update an existing ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdIpRestrictionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
    tags: ['IP Restriction Endpoints'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdJobsTimezones = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/jobs/timezones/',
    tags: ['Jobs'],
    description: 'The IANA timezone names a job schedule may use.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(JobTimezonesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdLicenseMaps = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/license-maps/',
    tags: ['License Maps'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
    }),
  )
  .output(LicenseMapListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdLicenseMaps = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/license-maps/',
    tags: ['License Maps'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdLicenseMapsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/license-maps/{id}/',
    tags: ['License Maps'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(LicenseMapEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdLicenseMapsId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/license-maps/{id}/',
    tags: ['License Maps'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdLicenseMapsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/license-maps/{id}/',
    tags: ['License Maps'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdMantleMigrationStatus = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/mantle-migration/status/',
    tags: ['Mantle Migration'],
    description:
      'Return ordered eligibility results for 1-100 projects. Unavailable projects have no status.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_ids: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.coerce.bigint().pipe(z.int64().min(1n)))
            .min(1)
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        ),
      ),
    }),
  )
  .output(MantleEligibilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisable = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/disable/',
    tags: ['Migration Inventory'],
    description:
      'Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnable = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/enable/',
    tags: ['Migration Inventory'],
    description:
      'Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdMigrationInventoryEnvironments = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/migration-inventory/environments/',
    tags: ['Migration Inventory'],
    description:
      'List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_run_summary: z.stringbool().exactOptional(),
      include_summary: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      view: z.enum(['all', 'enabled']).exactOptional(),
    }),
  )
  .output(InventoryEnvironmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroups = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/migration-inventory/environments/{environment_id}/job-groups/',
    tags: ['Migration Inventory'],
    description:
      'Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      environment_id: z.coerce.bigint().pipe(z.int64()),
      compliant_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      compliant_offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      include_related: z.string().exactOptional(),
      legacy_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      legacy_offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(InventoryJobGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdMigrationInventorySummary = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/migration-inventory/summary/',
    tags: ['Migration Inventory'],
    description:
      'Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      excluded_environment_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64().min(1n)))
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      include_action_counts: z.stringbool().exactOptional(),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      view: z.enum(['all', 'enabled']).exactOptional(),
    }),
  )
  .output(InventorySummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdOauthConfigurations = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/oauth-configurations/',
    tags: ['OAuth Configurations'],
    description: 'List OAuthConfigurations',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      client_id: z.string().exactOptional(),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(OAuthConfigurationListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdOauthConfigurations = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/oauth-configurations/',
    tags: ['OAuth Configurations'],
    description: 'Create a new OAuthConfiguration',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdOauthConfigurationsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
    tags: ['OAuth Configurations'],
    description: 'Retrieve an OAuth Configuration',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(OAuthConfigurationEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdOauthConfigurationsId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
    tags: ['OAuth Configurations'],
    description: 'Update an OAuthConfiguration',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdOauthConfigurationsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
    tags: ['OAuth Configurations'],
    description: 'Delete an OAuth Configuration',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdPrivateEndpoints = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/private-endpoints/',
    tags: ['Private Endpoints'],
    description: 'List all Private Endpoints.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(PrivateEndpointListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdPrivateEndpoints = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/private-endpoints/',
    tags: ['Private Endpoints'],
    description: 'Create a new Private Endpoints List Alias View.',
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    tags: ['Private Endpoints'],
    description: 'Retrieve details of a specific Private Endpoint.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      pl_endpoint_ksuid: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(PrivateEndpointDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    tags: ['Private Endpoints'],
    description: '-',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    tags: ['Private Endpoints'],
    description: '-',
    successDescription: 'No response body',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjects = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/',
    tags: ['Projects'],
    description: 'List Projects',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      name__icontains: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pk__gt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pk__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        )
        .exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
    }),
  )
  .output(ProjectListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjects = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/',
    tags: ['Projects'],
    description: 'Create a new Project',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{id}/',
    tags: ['Projects'],
    description: 'Retrieve a Project',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ProjectEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{id}/',
    tags: ['Projects'],
    description: 'Update a Project',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{id}/',
    tags: ['Projects'],
    description: 'Delete Project',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdAdapters = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/',
    tags: ['Adapters'],
    description:
      'Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdAdaptersId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    tags: ['Adapters'],
    description: 'Get an adapter by ID.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DbtAdapterEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    tags: ['Adapters'],
    description: 'Update an adapter.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    tags: ['Adapters'],
    description: 'Delete an adapter.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdConnections = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
    tags: ['Connections'],
    description: 'List Connections',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
      has_catalog_ingestion_enabled: z.stringbool().exactOptional(),
      has_cost_insights_enabled: z.stringbool().exactOptional(),
      has_cost_management_enabled: z.stringbool().exactOptional(),
      has_platform_metadata_credentials: z.stringbool().exactOptional(),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
    }),
  )
  .output(BaseConnectionV3ListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdConnections = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
    tags: ['Connections'],
    description: 'Create a new Connection',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    tags: ['Connections'],
    description: 'Retrieve a Connection',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(BaseConnectionV3EnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    tags: ['Connections'],
    description: 'Update a Connection',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    tags: ['Connections'],
    description: 'Delete a Connection',
    deprecated: true,
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdCredentials = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
    tags: ['Credentials'],
    description:
      'List the credentials for a given project.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(CredentialsResponseListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdCredentials = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
    tags: ['Credentials'],
    description:
      'Create a new set of credentials to associate with a user or environment.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(CredentialsResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    tags: ['Credentials'],
    description:
      'Fetch a specific set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(CredentialsResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    tags: ['Credentials'],
    description:
      'Update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(CredentialsResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    tags: ['Credentials'],
    description: 'Delete a set of credentials.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdProjectsProjectIdCredentialsId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    tags: ['Credentials'],
    description:
      'Partially update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(CredentialsResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariables = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
    tags: ['Environment Variables'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      env_var: z.union([
        z.array(CreateEnvironmentVariableValuesBodySchema),
        CreateEnvironmentVariableValuesBodySchema,
      ]),
    }),
  )
  .output(CustomEnvironmentVariableBulkResponseListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk = os
  .route({
    method: 'PUT',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      env_vars: UpdateEnvironmentVariableValuesBodySchema,
    }),
  )
  .output(BulkPutSuccessResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    tags: ['Environment Variables'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironment = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/environment/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(EnvVarEnvironmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJob = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/job/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      job_definition_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(EnvVarJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUser = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/user/',
    tags: ['Environment Variables'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      user_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(EnvVarUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironments = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
    tags: ['Environments'],
    description: 'List Environments',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      credentials_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      dbt_version: z.string().exactOptional(),
      dbt_version__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      deployment_type: z.enum(['production', 'staging']).exactOptional(),
      deployment_type__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['production', 'staging'])),
        )
        .exactOptional(),
      id__gt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      name__icontains: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pk__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        )
        .exactOptional(),
      project_id__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        )
        .exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(EnvironmentV3ListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironments = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
    tags: ['Environments'],
    description: 'Create a new Environment',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    tags: ['Environments'],
    description: 'Retrieve an Environment',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(EnvironmentV3EnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    tags: ['Environments'],
    description:
      'Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null). To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    tags: ['Environments'],
    description: 'Delete an Environment',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributes = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/',
    tags: ['Extended Attributes'],
    description: 'Create a new Extended Attributes record.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      extended_attributes: z
        .object({})
        .meta({
          description:
            'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
        }),
    }),
  )
  .output(ExtendedAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    tags: ['Extended Attributes'],
    description: 'Retrieve an existing Extended Attributes record.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ExtendedAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    tags: ['Extended Attributes'],
    description: 'Delete an existing Extended Attributes record.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    tags: ['Extended Attributes'],
    description: 'Update an existing Extended Attributes record.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineage = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
    tags: ['Lineage Integrations'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ListLineageIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineage = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
    tags: ['Lineage Integrations'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      name: LineageIntegrationTypeSchema.meta({ description: 'The name of the integration' }),
      config: LineageIntegrationConfigSchemaSchema.meta({
        description: 'The integration configuration for this type of integration',
      }).exactOptional(),
    }),
  )
  .output(DetailLineageIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    tags: ['Lineage Integrations'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DetailLineageIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    tags: ['Lineage Integrations'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    tags: ['Lineage Integrations'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      name: LineageIntegrationTypeSchema.meta({
        description: 'The name of the integration',
      }).exactOptional(),
      config: OptionalLineageIntegrationConfigSchemaSchema.meta({
        description: 'The integration configuration for this type of integration',
      }).exactOptional(),
    }),
  )
  .output(DetailLineageIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollections = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/collections/',
    tags: ['Lineage Integrations'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      collection_id: z.string().exactOptional(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ListLineageIntegrationCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionId =
  os
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/collections/{collection_id}/',
      tags: ['Lineage Integrations'],
    })
    .input(
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        collection_id: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        include_related: z.string().exactOptional(),
      }),
    )
    .output(ListLineageIntegrationCollectionResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelections = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/selections',
    tags: ['Lineage Integrations'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdManagedRepositories = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/',
    tags: ['Repositories'],
    description: 'Create a new dbt Cloud managed repository.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().min(1),
    }),
  )
  .output(RepositoryV3EnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownload = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/{repository_id}/download/',
    tags: ['Projects Managed Repositories'],
    description: 'Download a managed repository as a ZIP archive',
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      repository_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdProfiles = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/',
    tags: ['Profiles'],
    description:
      'List profiles.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      connection_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      include_related: z.string().exactOptional(),
      key: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      profile_ids: z.any().exactOptional(),
    }),
  )
  .output(ProfileListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdProfiles = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/',
    tags: ['Profiles'],
    description:
      'Create a new profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    tags: ['Profiles'],
    description:
      'Retrieve a specific profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ProfileDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdProfilesId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    tags: ['Profiles'],
    description:
      'Delete an existing profile. The profile must not be assigned to any deployment environments in order to be deleted.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdProjectsProjectIdProfilesId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    tags: ['Profiles'],
    description:
      'Update an existing profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdRepositories = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
    tags: ['Repositories'],
    description: 'List repositories for the given project',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      project_id__in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        )
        .exactOptional(),
      remote_url: z.string().exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
    }),
  )
  .output(RepositoryV3ListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdRepositories = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
    tags: ['Repositories'],
    description: 'Create a new repository for the given project',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    tags: ['Repositories'],
    description: 'Get a repository by ID',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(RepositoryV3EnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    tags: ['Repositories'],
    description: 'Update a repository',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    tags: ['Repositories'],
    description: 'Delete a repository',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimConfig = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim-config/',
    tags: ['SCIM Endpoints'],
    description: 'Retrieve the SCIM configuration for the account',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DetailSCIMConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdScimConfig = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/scim-config/',
    tags: ['SCIM Endpoints'],
    description: 'Create SCIM configuration for the account',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      enabled: z.boolean(),
      manual_updates_allowed: z.boolean(),
      scim_controlled_license_type: z.boolean().exactOptional(),
    }),
  )
  .output(DetailSCIMConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimConfigTokens = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim-config/tokens/',
    tags: ['SCIM Endpoints'],
    description: 'Retrieve all SCIM tokens',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ListSCIMTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdScimConfigTokens = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/scim-config/tokens/',
    tags: ['SCIM Endpoints'],
    description: 'Create a SCIM token',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()), name: z.string() }))
  .output(DetailCreateSCIMTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimConfigTokensId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/',
    tags: ['SCIM Endpoints'],
    description: 'Retrieve the specified SCIM token',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DetailSCIMTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdScimConfigTokensId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/',
    tags: ['SCIM Endpoints'],
    description: 'Delete the specified SCIM token',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2Groups = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups',
    tags: ['SCIM Endpoints'],
    description: 'List all groups via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdScimV2Groups = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups',
    tags: ['SCIM Endpoints'],
    description: 'Create a group via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2GroupsGroupId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    tags: ['SCIM Endpoints'],
    description: 'Get a group via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      group_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AccountsAccountIdScimV2GroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    tags: ['SCIM Endpoints'],
    description: 'Update a group via SCIM using PUT',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdScimV2GroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    tags: ['SCIM Endpoints'],
    description: 'Delete a group via SCIM',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdScimV2GroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    tags: ['SCIM Endpoints'],
    description: 'Update a group via SCIM using PATCH',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      group_id: z.string(),
      Operations: z.array(PatchOperationSchema).meta({ description: 'The operations to perform' }),
      schemas: z
        .array(z.any())
        .default(['urn:ietf:params:scim:api:messages:2.0:PatchOp'])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2ResourceTypes = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes',
    tags: ['SCIM Endpoints'],
    description: 'Get Supported SCIM Resource Types',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2ResourceTypesResourceType = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes/{resource_type}',
    tags: ['SCIM Endpoints'],
    description: 'Get Supported SCIM Resource Type Details',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      resource_type: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2Schemas = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/Schemas',
    tags: ['SCIM Endpoints'],
    description: 'Get Supported SCIM Schemas',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2SchemasSchemaUri = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/Schemas/{schema_uri}',
    tags: ['SCIM Endpoints'],
    description: 'Get Supported SCIM Schema Details',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      schema_uri: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2ServiceProviderConfig = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/ServiceProviderConfig',
    tags: ['SCIM Endpoints'],
    description: 'Get the SCIM Service Provider Config',
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2Users = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users',
    tags: ['SCIM Endpoints'],
    description: 'List all users via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdScimV2Users = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users',
    tags: ['SCIM Endpoints'],
    description: 'Create a user via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdScimV2UsersUserId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    tags: ['SCIM Endpoints'],
    description: 'Get a user via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AccountsAccountIdScimV2UsersUserId = os
  .route({
    method: 'PUT',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    tags: ['SCIM Endpoints'],
    description: 'Replace a user via SCIM using PUT',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdScimV2UsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    tags: ['SCIM Endpoints'],
    description:
      'Delete a user via SCIM. This endpoint will remove the users license from the account.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdScimV2UsersUserId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    tags: ['SCIM Endpoints'],
    description: 'Update a user attribute(s) via SCIM',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.string(),
      schemas: z
        .array(z.string())
        .meta({ description: 'The user schemas supported by the SCIM provider' }),
      Operations: z
        .array(UserOperationComponentSchema)
        .meta({ description: 'The operations to perform on the user' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdSemanticLayerCredentials = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/semantic-layer-credentials/',
    tags: ['Semantic Layer Credentials'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      order_by: z.string().default('id').exactOptional(),
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      state: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.enum(['active', 'deleted', 'all']),
        ])
        .default('active')
        .exactOptional(),
    }),
  )
  .output(SemanticLayerCredentialsListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdServiceTokens = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/service-tokens/',
    tags: ['Service Tokens'],
    description:
      "Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or\nnone if the caller can't see it. Without it, a caller who can read service tokens gets the\naccount's tokens as before; anyone else gets the tokens of every principal they can see.",
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(ListServiceTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdServiceTokens = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/service-tokens/',
    tags: ['Service Tokens'],
    description: 'This endpoint is used to generate a new service token for the account.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdServiceTokensId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/service-tokens/{id}/',
    tags: ['Service Tokens'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DetailServiceTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AccountsAccountIdServiceTokensId = os
  .route({
    method: 'PUT',
    path: '/api/v3/accounts/{account_id}/service-tokens/{id}/',
    tags: ['Service Tokens'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().meta({ description: 'The name of the service token' }),
    }),
  )
  .output(DetailServiceTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdServiceTokensId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/service-tokens/{id}/',
    tags: ['Service Tokens'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissions = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/service-tokens/{service_token_id}/permissions/',
    tags: ['Service Tokens'],
    description: 'List permissions of a given ServiceToken for an account.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      service_token_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ServiceTokenPermissionListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdUsers = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/users/',
    tags: ['Users'],
    description: 'List users for a given account.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      include_related: z.string().exactOptional(),
      license_type: z.enum(['analyst', 'developer', 'it', 'read_only']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pk__in: z.string().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(UserListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdUsersId = os
  .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/users/{id}/', tags: ['Users'] })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(DetailAccountUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeys = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/',
    tags: ['Users'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ServiceTokenListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeys = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/',
    tags: ['Users'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    tags: ['Users'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(AccountScopedPATResponseEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysId = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    tags: ['Users'],
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
      expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(DetailCreateAccountScopedPATResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    tags: ['Users'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksEventEventId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/event/{event_id}',
    tags: ['Webhooks'],
    description:
      'Get a specific event given an event_id.\nThis endpoint is deprecated and should not be called anymore.',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      event_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(EventResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksEventEventIdReceipts = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/event/{event_id}/receipts',
    tags: ['Webhooks'],
    description:
      'Get all receipts for a given event id.\nThis endpoint is deprecated and should not be called anymore.',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      event_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ListWebhooksReceiptsResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksReceiptReceiptId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/receipt/{receipt_id}',
    tags: ['Webhooks'],
    description:
      'Get a specific receipt given its id.\nThis endpoint is deprecated and should not be called anymore.',
    deprecated: true,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      receipt_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(GetWebhooksReceiptResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    tags: ['Webhooks'],
    description: 'Get a specific subscription with a subscription id',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      subscription_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(SubscriptionResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId = os
  .route({
    method: 'PUT',
    path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    tags: ['Webhooks'],
    description: 'Edit a subscription given a subscription id',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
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
      active: z.boolean().meta({ description: 'Whether or not this Webhook is currently active' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    tags: ['Webhooks'],
    description: 'Delete a specific subscription',
  })
  .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }))
  .output(DeleteSubscriptionResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceipt = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/event/{event_id}/receipt',
    tags: ['Webhooks'],
    description: 'Get the receipt for a given subscription id and event id.',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      event_id: z.string(),
      subscription_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(ListWebhooksReceiptsResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEvents = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/events',
    tags: ['Webhooks'],
    description: 'Get all events for a specific subscription',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      subscription_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(PaginatedWebhooksEventsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTest = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/test',
    tags: ['Webhooks'],
    description: 'Test the client endpoint for a given subscription',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      subscription_id: z.string(),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(TestSubscriptionResponseEnvelopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdWebhooksSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/webhooks/subscriptions',
    tags: ['Webhooks'],
    description: 'Given an account id list all webhook subscriptions',
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedWebhooksSubscriptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdWebhooksSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v3/accounts/{account_id}/webhooks/subscriptions',
    tags: ['Webhooks'],
    description: 'Create a new webhook subscription',
    successStatus: 201,
  })
  .input(
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      active: z.boolean().meta({ description: 'Whether or not this Webhook is currently active' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AdapterSchema = os
  .route({
    method: 'GET',
    path: '/api/v3/adapter-schema/',
    tags: ['Adapter Schema'],
    description:
      '"\n        Fetch the schema for a given adapter. The schema will include details on available fields for connections and credentials.\n\n        Notes:\n        - salesforce_v0 is currently in beta and not available to all users.\n        ',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3UsersUserIdCredentials = os
  .route({
    method: 'GET',
    path: '/api/v3/users/{user_id}/credentials/',
    tags: ['Users'],
    description:
      "List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
  })
  .input(
    z.object({
      user_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(UserCredentialsListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3UsersUserIdCredentials = os
  .route({
    method: 'POST',
    path: '/api/v3/users/{user_id}/credentials/',
    tags: ['Users'],
    description:
      "Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
  })
  .input(
    z.object({
      user_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3UsersUserIdCredentialsId = os
  .route({
    method: 'GET',
    path: '/api/v3/users/{user_id}/credentials/{id}/',
    tags: ['Users'],
    description:
      "Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
      include_related: z.string().exactOptional(),
    }),
  )
  .output(UserCredentialsListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3UsersUserIdCredentialsId = os
  .route({
    method: 'POST',
    path: '/api/v3/users/{user_id}/credentials/{id}/',
    tags: ['Users'],
    description:
      "Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      user_id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV3UsersUserIdCredentialsId = os
  .route({
    method: 'DELETE',
    path: '/api/v3/users/{user_id}/credentials/{id}/',
    tags: ['Users'],
    description:
      "Delete a development credentials / user association. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({ id: z.coerce.bigint().pipe(z.int64()), user_id: z.coerce.bigint().pipe(z.int64()) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

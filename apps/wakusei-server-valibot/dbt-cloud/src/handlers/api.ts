import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ include_related: v.optional(v.string()) }))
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      adapter_version: v.optional(v.string()),
      connection_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      connection_id: v.pipe(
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
        v.description('The Connection ID'),
      ),
      config: v.optional(
        v.pipe(
          v.object({}),
          v.description('The adapter-specific configuration for the credentials'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      config: v.optional(
        v.pipe(
          v.object({}),
          v.description('The adapter-specific configuration for the credentials'),
        ),
      ),
    }),
  )
  .output(AnalyticsCredentialsDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdAssignGroups = os
  .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/assign-groups/', tags: ['Groups'] })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      desired_group_ids: v.optional(
        v.array(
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
      ),
      add_group_ids: v.optional(
        v.array(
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
      ),
      remove_group_ids: v.optional(
        v.array(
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
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      job_identifier: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      adapter_version: v.optional(
        v.picklist([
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
      ),
      has_analytics_credentials: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_catalog_ingestion_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_cost_insights_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_cost_management_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_platform_metadata_credentials: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name__icontains: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      private_endpoint_id: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the connection')),
      adapter_version: v.pipe(
        DbtAdapterVersionSchema,
        v.description(
          'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
        ),
      ),
      private_link_endpoint_id: v.optional(v.string()),
      is_ssh_tunnel_enabled: v.optional(v.optional(v.boolean(), false)),
      oauth_configuration_id: v.optional(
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
      config: v.pipe(
        v.union([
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
        ]),
        v.description('The adapter-specific configuration for the connection'),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the connection'))),
      private_link_endpoint_id: v.optional(v.string()),
      is_ssh_tunnel_enabled: v.optional(v.optional(v.boolean(), false)),
      oauth_configuration_id: v.optional(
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
      config: v.optional(
        v.pipe(
          v.union([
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
          ]),
          v.description('The adapter-specific configuration for the connection'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      app_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      github_base_url: v.optional(v.string()),
      include_related: v.optional(v.string()),
      install_url: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      github_base_url: v.string(),
      app_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      client_id: v.string(),
      private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      install_url: v.optional(v.string()),
      private_link_endpoint_id: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      app_id: v.optional(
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
          v.description("The GitHub App's ID"),
        ),
      ),
      github_base_url: v.optional(
        v.pipe(v.string(), v.description('The base URL of the GitHub instance')),
      ),
      install_url: v.optional(
        v.pipe(v.string(), v.description('The URL used to install the GitHub App')),
      ),
      client_id: v.optional(
        v.pipe(v.string(), v.description('The OAuth client ID for the GitHub App')),
      ),
      client_secret: v.optional(
        v.pipe(
          v.string(),
          v.description('The OAuth client secret for the GitHub App'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      private_key: v.optional(
        v.pipe(
          v.string(),
          v.description('The private key for the GitHub App'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      private_link_endpoint_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
          ),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '': v.array(GroupPermissionRequestSchema),
    }),
  )
  .output(GroupPermissionListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdGroups = os
  .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/groups/', tags: ['Groups'] })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      name: v.optional(v.string()),
      name__icontains: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pk__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
    }),
  )
  .output(GroupListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdGroups = os
  .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/groups/', tags: ['Groups'] })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      state: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('1 is active, 2 deletes the group.'),
        ),
      ),
      assign_by_default: v.optional(v.optional(v.boolean(), false)),
      sso_mapping_groups: v.optional(v.array(v.string())),
      id: v.optional(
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
          v.description('Read-only, ignored.'),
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
          v.description('Read-only, ignored.'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      group_permissions: v.optional(
        v.pipe(v.array(v.object({})), v.description('Read-only, ignored.')),
      ),
      member_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
      ),
      scim_managed: v.optional(v.pipe(v.boolean(), v.description('Read-only, ignored.'))),
    }),
  )
  .output(GroupEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdGroupsId = os
  .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/groups/{id}/', tags: ['Groups'] })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
    }),
  )
  .output(GroupEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV3AccountsAccountIdGroupsId = os
  .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/groups/{id}/', tags: ['Groups'] })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      assign_by_default: v.boolean(),
      sso_mapping_groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.optional(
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
      email_addresses: v.array(v.pipe(v.string(), v.minCodePoints(1))),
      license_type: LicenseTypeEnumSchema,
      group_ids: v.optional(
        v.array(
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
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.pipe(IPRestrictionTypeSchema, v.description('1 allows the ranges, 2 denies them.')),
      description: v.optional(v.string()),
      rule_set_enabled: v.optional(v.boolean()),
      cidrs: v.optional(v.optional(v.array(IPRestrictionCidrBodySchema), [])),
      ip_restriction_rule_set_id: v.optional(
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
          v.description('Read-only, ignored.'),
        ),
      ),
      state: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
      ),
      created_by_id: v.optional(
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
          v.description('Read-only, ignored.'),
        ),
      ),
      enabled_for_service_tokens: v.optional(
        v.pipe(v.boolean(), v.description('Read-only, ignored.')),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      enabled: v.boolean(),
      state: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rule_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.pipe(IPRestrictionTypeSchema, v.description('1 allows the ranges, 2 denies them.')),
      description: v.optional(v.string()),
      rule_set_enabled: v.optional(v.boolean()),
      cidrs: v.optional(v.optional(v.array(IPRestrictionCidrBodySchema), [])),
      ip_restriction_rule_set_id: v.optional(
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
          v.description('Read-only, ignored.'),
        ),
      ),
      state: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
      ),
      created_by_id: v.optional(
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
          v.description('Read-only, ignored.'),
        ),
      ),
      enabled_for_service_tokens: v.optional(
        v.pipe(v.boolean(), v.description('Read-only, ignored.')),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      license_type: LicenseTypeEnumSchema,
      state: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description(
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sso_license_mapping_groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      license_type: LicenseTypeEnumSchema,
      state: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description(
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      sso_license_mapping_groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
        v.minLength(1),
        v.maxLength(100),
        v.check((input) => new Set(input).size === input.length),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_ids: v.optional(
        v.pipe(
          v.array(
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
          v.minLength(1),
          v.maxLength(100),
        ),
      ),
      all: v.optional(v.optional(v.boolean(), false)),
      view: v.optional(ViewEnumSchema),
      project_id: v.optional(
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
      excluded_environment_ids: v.optional(
        v.pipe(
          v.array(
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
          v.maxLength(100),
        ),
      ),
      cursor: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_ids: v.optional(
        v.pipe(
          v.array(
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
          v.minLength(1),
          v.maxLength(100),
        ),
      ),
      all: v.optional(v.optional(v.boolean(), false)),
      view: v.optional(ViewEnumSchema),
      project_id: v.optional(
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
      excluded_environment_ids: v.optional(
        v.pipe(
          v.array(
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
          v.maxLength(100),
        ),
      ),
      cursor: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      target_dbt_version: v.pipe(
        TargetDbtVersionEnumSchema,
        v.description('Explicit migration target; only latest is supported.'),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_run_summary: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_summary: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      view: v.optional(v.picklist(['all', 'enabled'])),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      compliant_limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      compliant_offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      include_related: v.optional(v.string()),
      legacy_limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      legacy_offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      excluded_environment_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
          ),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      include_action_counts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      view: v.optional(v.picklist(['all', 'enabled'])),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      client_id: v.optional(v.string()),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
      type: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.pipe(v.string(), v.minCodePoints(1)),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      extra_data: v.optional(EntraExtraDataRequestSchema),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      client_secret: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      authorize_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      token_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      redirect_uri: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.pipe(v.string(), v.minCodePoints(1)),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      extra_data: v.optional(EntraExtraDataRequestSchema),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      client_secret: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      authorize_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      token_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      redirect_uri: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      type: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pl_endpoint_ksuid: v.string(),
      include_related: v.optional(v.string()),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pl_endpoint_ksuid: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    tags: ['Private Endpoints'],
    description: '-',
    successDescription: 'No response body',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pl_endpoint_ksuid: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdProjects = os
  .route({
    method: 'GET',
    path: '/api/v3/accounts/{account_id}/projects/',
    tags: ['Projects'],
    description: 'List Projects',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      name__icontains: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pk__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pk__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the project'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The description of the project'),
        ),
      ),
      connection_id: v.optional(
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
          v.description('The active connection'),
        ),
      ),
      repository_id: v.optional(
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
          v.description('The active repository'),
        ),
      ),
      semantic_layer_config_id: v.optional(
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
          v.description('The active semantic layer configuration'),
        ),
      ),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      dbt_project_subdirectory: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The path in the associated repository where a dbt project can be found'),
        ),
      ),
      docs_job_id: v.optional(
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
          v.description('The job used for docs generation'),
        ),
      ),
      freshness_job_id: v.optional(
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
          v.description('The job used for source freshness generation'),
        ),
      ),
      type: v.pipe(
        Type24eEnumSchema,
        v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the project'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The description of the project'),
        ),
      ),
      connection_id: v.optional(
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
          v.description('The active connection'),
        ),
      ),
      repository_id: v.optional(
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
          v.description('The active repository'),
        ),
      ),
      semantic_layer_config_id: v.optional(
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
          v.description('The active semantic layer configuration'),
        ),
      ),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      dbt_project_subdirectory: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The path in the associated repository where a dbt project can be found'),
        ),
      ),
      docs_job_id: v.optional(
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
          v.description('The job used for docs generation'),
        ),
      ),
      freshness_job_id: v.optional(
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
          v.description('The job used for source freshness generation'),
        ),
      ),
      type: v.pipe(
        Type24eEnumSchema,
        v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      created_by_id: v.optional(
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
      created_by_service_token_id: v.optional(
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
      adapter_version: AdapterVersionEnumSchema,
      metadata_json: v.any(),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      created_by_id: v.optional(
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
      created_by_service_token_id: v.optional(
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
      adapter_version: AdapterVersionEnumSchema,
      metadata_json: v.any(),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      adapter_version: v.optional(
        v.picklist([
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
        ]),
      ),
      has_catalog_ingestion_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_cost_insights_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_cost_management_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      has_platform_metadata_credentials: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the connection'),
      ),
      type: ConnectionTypeEnumSchema,
      adapter_version: v.optional(AdapterVersionEnumSchema),
      created_by_id: v.optional(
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
      created_by_service_token_id: v.optional(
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
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      oauth_configuration_id: v.optional(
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
            'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          ),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the connection'),
      ),
      type: ConnectionTypeEnumSchema,
      adapter_version: v.optional(AdapterVersionEnumSchema),
      created_by_id: v.optional(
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
      created_by_service_token_id: v.optional(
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
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      oauth_configuration_id: v.optional(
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
            'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          ),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: CustomEnvironmentVariableTypeEnumSchema,
      user_id: v.optional(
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
      environment_id: v.optional(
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
      job_definition_id: v.optional(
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
      raw_value: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      display_value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      state: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description(
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: CustomEnvironmentVariableTypeEnumSchema,
      user_id: v.optional(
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
      environment_id: v.optional(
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
      job_definition_id: v.optional(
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
      raw_value: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      display_value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      state: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description(
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      env_var: v.union([
        v.array(CreateEnvironmentVariableValuesBodySchema),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      job_definition_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      credentials_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      dbt_version: v.optional(v.string()),
      dbt_version__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deployment_type: v.optional(v.picklist(['production', 'staging'])),
      deployment_type__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['production', 'staging'])),
        ),
      ),
      id__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      name: v.optional(v.string()),
      name__icontains: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pk__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      ),
      project_id__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
      type: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      credentials_id: v.optional(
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
            'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          ),
        ),
      ),
      connection_id: v.optional(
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
            'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          ),
        ),
      ),
      extended_attributes_id: v.optional(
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the environment'),
      ),
      dbt_version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The default dbt Version to use for this environment'),
      ),
      type: Type76eEnumSchema,
      use_custom_branch: v.boolean(),
      custom_branch: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      supports_docs: v.boolean(),
      deployment_type: v.optional(DeploymentTypeEnumSchema),
      enable_model_query_history: v.optional(v.optional(v.boolean(), false)),
      enable_dbt_state: v.optional(v.optional(v.boolean(), false)),
      enable_dbt_state_model_lock: v.boolean(),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      primary_profile_id: v.optional(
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
          v.description('The id of the primary profile for this environment'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      credentials_id: v.optional(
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
            'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          ),
        ),
      ),
      connection_id: v.optional(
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
            'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          ),
        ),
      ),
      extended_attributes_id: v.optional(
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the environment'),
      ),
      dbt_version: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The default dbt Version to use for this environment'),
      ),
      type: Type76eEnumSchema,
      use_custom_branch: v.boolean(),
      custom_branch: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      supports_docs: v.boolean(),
      deployment_type: v.optional(DeploymentTypeEnumSchema),
      enable_model_query_history: v.optional(v.optional(v.boolean(), false)),
      enable_dbt_state: v.optional(v.optional(v.boolean(), false)),
      enable_dbt_state_model_lock: v.boolean(),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      primary_profile_id: v.optional(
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
          v.description('The id of the primary profile for this environment'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      extended_attributes: v.pipe(
        v.object({}),
        v.description(
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      extended_attributes: v.pipe(
        v.object({}),
        v.description(
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
        ),
      ),
      state: v.optional(v.pipe(v.number(), v.integer())),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(LineageIntegrationTypeSchema, v.description('The name of the integration')),
      config: v.optional(
        v.pipe(
          LineageIntegrationConfigSchemaSchema,
          v.description('The integration configuration for this type of integration'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.optional(
        v.pipe(LineageIntegrationTypeSchema, v.description('The name of the integration')),
      ),
      config: v.optional(
        v.pipe(
          OptionalLineageIntegrationConfigSchemaSchema,
          v.description('The integration configuration for this type of integration'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      collection_id: v.optional(v.string()),
      include_related: v.optional(v.string()),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        collection_id: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        project_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      to_add: v.optional(
        v.pipe(v.array(WatchSelectionItemSchema), v.description('Collections to start watching')),
      ),
      to_remove: v.optional(
        v.pipe(v.array(v.string()), v.description('Identifiers of collections to stop watching')),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      repository_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      connection_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_related: v.optional(v.string()),
      key: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      profile_ids: v.optional(v.any()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
        ),
      ),
      connection_id: v.pipe(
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
        v.description('The ID of the connection'),
      ),
      credentials_id: v.pipe(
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
        v.description('The ID of the credentials'),
      ),
      extended_attributes_id: v.optional(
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
          v.description('The ID of the extended attributes'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
          ),
        ),
      ),
      connection_id: v.optional(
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
            "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
          ),
        ),
      ),
      credentials_id: v.optional(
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
            'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
          ),
        ),
      ),
      extended_attributes_id: v.optional(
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
          v.description('The ID of the extended attributes. Set to null to unset.'),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      project_id__in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
      ),
      remote_url: v.optional(v.string()),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      full_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          ),
        ),
      ),
      remote_backend: v.optional(
        v.pipe(
          RemoteBackendEnumSchema,
          v.description(
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
          ),
        ),
      ),
      git_clone_strategy: v.optional(
        v.pipe(
          GitCloneStrategyEnumSchema,
          v.description(
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
          ),
        ),
      ),
      deploy_key_id: v.optional(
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
      repository_credentials_id: v.optional(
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
      github_installation_id: v.optional(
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
      github_webhook_id: v.optional(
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
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      git_provider_id: v.optional(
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      full_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          ),
        ),
      ),
      remote_backend: v.optional(
        v.pipe(
          RemoteBackendEnumSchema,
          v.description(
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
          ),
        ),
      ),
      git_clone_strategy: v.optional(
        v.pipe(
          GitCloneStrategyEnumSchema,
          v.description(
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
          ),
        ),
      ),
      deploy_key_id: v.optional(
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
      repository_credentials_id: v.optional(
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
      github_installation_id: v.optional(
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
      github_webhook_id: v.optional(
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
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      git_provider_id: v.optional(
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      enabled: v.boolean(),
      manual_updates_allowed: v.boolean(),
      scim_controlled_license_type: v.optional(v.boolean()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
    }),
  )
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      schemas: v.pipe(v.array(v.string()), v.description('The SCIM schema of the request')),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description('The external ID of the group'),
          v.metadata({ examples: ['12uhdfs0'] }),
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the group')),
      members: v.optional(
        v.pipe(v.array(GroupMemberComponentSchema), v.description('The members of the group')),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_id: v.string(),
      schemas: v.pipe(v.array(v.string()), v.description('The SCIM schema of the request')),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description('The external ID of the group'),
          v.metadata({ examples: ['12uhdfs0'] }),
        ),
      ),
      displayName: v.pipe(v.string(), v.description('The display name of the group')),
      members: v.optional(
        v.pipe(v.array(GroupMemberComponentSchema), v.description('The members of the group')),
      ),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdScimV2GroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    tags: ['SCIM Endpoints'],
    description: 'Update a group via SCIM using PATCH',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_id: v.string(),
      Operations: v.pipe(v.array(PatchOperationSchema), v.description('The operations to perform')),
      schemas: v.optional(
        v.optional(v.array(v.any()), ['urn:ietf:params:scim:api:messages:2.0:PatchOp']),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      resource_type: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      schema_uri: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      schemas: v.pipe(
        v.array(v.string()),
        v.description('The user schemas supported by the SCIM provider'),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description("The external ID of the user (user's scim id)"),
          v.metadata({ examples: ['12uhdfs0'] }),
        ),
      ),
      userName: v.pipe(
        v.string(),
        v.description('The username for the user which is their email address'),
      ),
      active: v.pipe(v.boolean(), v.description('Whether the user is active')),
      name: v.pipe(
        UserNameComponentSchema,
        v.description("The user's name components"),
        v.metadata({ examples: [{ givenName: 'John', familyName: 'Smith' }] }),
      ),
      emails: v.pipe(
        v.array(UserEmailComponentSchema),
        v.description("The user's email addresses"),
        v.metadata({ examples: [[{ value: 'john.smith@example.com', primary: true }]] }),
      ),
      'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': v.optional(
        v.pipe(
          CustomAttributesComponentSchema,
          v.description(
            "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
          ),
          v.metadata({ examples: [{ licenseType: 'developer' }] }),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.string(),
      schemas: v.pipe(
        v.array(v.string()),
        v.description('The user schemas supported by the SCIM provider'),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description("The external ID of the user (user's scim id)"),
          v.metadata({ examples: ['12uhdfs0'] }),
        ),
      ),
      userName: v.pipe(
        v.string(),
        v.description('The username for the user which is their email address'),
      ),
      active: v.pipe(v.boolean(), v.description('Whether the user is active')),
      name: v.pipe(
        UserNameComponentSchema,
        v.description("The user's name components"),
        v.metadata({ examples: [{ givenName: 'John', familyName: 'Smith' }] }),
      ),
      emails: v.pipe(
        v.array(UserEmailComponentSchema),
        v.description("The user's email addresses"),
        v.metadata({ examples: [[{ value: 'john.smith@example.com', primary: true }]] }),
      ),
      'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': v.optional(
        v.pipe(
          CustomAttributesComponentSchema,
          v.description('Custom attributes for the user. This is where licenseType will be stored'),
          v.metadata({ examples: [{ licenseType: 'developer' }] }),
        ),
      ),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV3AccountsAccountIdScimV2UsersUserId = os
  .route({
    method: 'PATCH',
    path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    tags: ['SCIM Endpoints'],
    description: 'Update a user attribute(s) via SCIM',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.string(),
      schemas: v.pipe(
        v.array(v.string()),
        v.description('The user schemas supported by the SCIM provider'),
      ),
      Operations: v.pipe(
        v.array(UserOperationComponentSchema),
        v.description('The operations to perform on the user'),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      order_by: v.optional(v.optional(v.string(), 'id')),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      state: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.picklist(['active', 'deleted', 'all']),
          ]),
          'active',
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the service token')),
      permission_grants: v.optional(
        v.pipe(
          v.array(ServiceTokenPermissionGrantSchema),
          v.description('Permissions to assign to the service token'),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
          ),
        ),
      ),
      service_principal_id: v.optional(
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
            'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
          ),
        ),
      ),
      metadata_only: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Deprecated. Use the metadata_only permission set instead.'),
        ),
      ),
      webhooks_only: v.optional(v.optional(v.boolean(), false)),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.description('The name of the service token')),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      service_token_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      include_related: v.optional(v.string()),
      license_type: v.optional(v.picklist(['analyst', 'developer', 'it', 'read_only'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      omit_permissions: v.optional(v.picklist(['0', '1'])),
      order_by: v.optional(
        v.picklist([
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
        ]),
      ),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pk__in: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(UserListEnvelopedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV3AccountsAccountIdUsersId = os
  .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/users/{id}/', tags: ['Users'] })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.optional(CreateAccountScopedPATBodyTypeEnumSchema),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
          ),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      event_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      event_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      receipt_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
      id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook name')),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook description')),
      ),
      event_types: v.pipe(
        v.array(v.any()),
        v.description('Event types that trigger this webhook. Must not be empty.'),
      ),
      job_ids: v.optional(
        v.pipe(
          v.array(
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
          v.description('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
        ),
      ),
      client_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Endpoint where events are sent'),
      ),
      active: v.pipe(v.boolean(), v.description('Whether or not this Webhook is currently active')),
      http_status_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          ),
        ),
      ),
      dispatched_at: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timestamp of when the webhook was last dispatched.'),
        ),
      ),
      deactivate_reason: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Reason for deactivation')),
      ),
      account_identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
    }),
  )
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      event_id: v.string(),
      subscription_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
      include_related: v.optional(v.string()),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook name')),
      description: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook description')),
      ),
      event_types: v.pipe(
        v.array(v.any()),
        v.description('Event types that trigger this webhook. Must not be empty.'),
      ),
      job_ids: v.optional(
        v.pipe(
          v.array(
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
          v.description('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
        ),
      ),
      client_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Endpoint where events are sent'),
      ),
      active: v.pipe(v.boolean(), v.description('Whether or not this Webhook is currently active')),
      http_status_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          ),
        ),
      ),
      dispatched_at: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Timestamp of when the webhook was last dispatched.'),
        ),
      ),
      deactivate_reason: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Reason for deactivation')),
      ),
      account_identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
    v.object({
      adapter_version: v.picklist([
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
      include_related: v.optional(v.string()),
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
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      account_id: v.pipe(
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
        v.description('The account the user credentials are associated with'),
      ),
      project_id: v.pipe(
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
        v.description('The project the user credentials are associated with'),
      ),
      credentials_id: v.pipe(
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
        v.description('The credentials the user is associated with'),
      ),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      account_id: v.pipe(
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
        v.description('The account the user credentials are associated with'),
      ),
      project_id: v.pipe(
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
        v.description('The project the user credentials are associated with'),
      ),
      credentials_id: v.pipe(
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
        v.description('The credentials the user is associated with'),
      ),
      state: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

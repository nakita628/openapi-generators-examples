import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getApiV3Accounts: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/',
      tags: ['Accounts'],
      description: 'List the Accounts that your API Token is authorized to access.',
    })
    .input(type({ 'include_related?': type('string') }))
    .output(AccountListEnvelopedSchema),
  getApiV3AccountsAccountIdAnalyticsCredentials: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/analytics-credentials/',
      tags: ['Analytics Credentials'],
      description: 'List all Analytics Credentialss.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'adapter_version?': type('string'),
        'connection_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(AnalyticsCredentialsListResponseSchema),
  postApiV3AccountsAccountIdAnalyticsCredentials: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/analytics-credentials/',
      tags: ['Analytics Credentials'],
      description: 'Create a new Analytics Credentials.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        connection_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Connection ID'),
        'config?': type({}).describe('The adapter-specific configuration for the credentials'),
      }),
    )
    .output(AnalyticsCredentialsDetailResponseSchema),
  getApiV3AccountsAccountIdAnalyticsCredentialsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
      tags: ['Analytics Credentials'],
      description: 'Retrieve details of a specific Analytics Credentials.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(AnalyticsCredentialsDetailResponseSchema),
  deleteApiV3AccountsAccountIdAnalyticsCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
      tags: ['Analytics Credentials'],
      description: 'Delete an existing Analytics Credentials Detail View.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AnalyticsCredentialsDeleteResponseSchema),
  patchApiV3AccountsAccountIdAnalyticsCredentialsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
      tags: ['Analytics Credentials'],
      description: 'Update an existing Analytics Credentials.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'config?': type({}).describe('The adapter-specific configuration for the credentials'),
      }),
    )
    .output(AnalyticsCredentialsDetailResponseSchema),
  postApiV3AccountsAccountIdAssignGroups: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/assign-groups/',
      tags: ['Groups'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'desired_group_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'add_group_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'remove_group_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .output(GroupListEnvelopedSchema),
  getApiV3AccountsAccountIdAuditLogs: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/audit-logs/',
      tags: ['Audit Logs'],
      description:
        'Fetch paginated audit log events.\n\nNote: This API is only available to enterprise customers.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(PublicAuditLogListEnvelopedSchema),
  getApiV3AccountsAccountIdAuditLogsDownload: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/audit-logs/download/',
      tags: ['Audit Logs'],
      description:
        'Generate audit log CSV\n\nNote: This API is only available to enterprise customers.',
      successDescription: 'A CSV file',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdAuditLogsExport: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/audit-logs/export/',
      tags: ['Audit Logs'],
      description:
        'Check the status of a bulk export request.\n\nNote: This API is only available to enterprise customers.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(AuditLogBulkExportStatusResponseEnvelopedSchema),
  postApiV3AccountsAccountIdAuditLogsExport: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/audit-logs/export/',
      tags: ['Audit Logs'],
      description:
        'Submit a bulk export request.\n\nNote: This API is only available to enterprise customers.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AuditLogStartBulkExportResponseEnvelopedSchema),
  getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownload: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/audit-logs/export/{job_identifier}/download/',
      tags: ['Audit Logs'],
      description:
        'Download a bulk export of audit log events.\n\nNote: This API is only available to enterprise customers.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        job_identifier: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(AuditLogBulkExportDownloadResponseEnvelopedSchema),
  getApiV3AccountsAccountIdConnections: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/connections/',
      tags: ['Connections'],
      description: 'List all Account Connections.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'adapter_version?': type(
          "'apache_spark_v0' | 'athena_v0' | 'bigquery_v0' | 'bigquery_v1' | 'clickhouse_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'fabric_v0' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'snowflake_v0' | 'synapse_v0' | 'teradata_v0' | 'trino_v0'",
        ),
        'has_analytics_credentials?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_catalog_ingestion_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_cost_insights_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_cost_management_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_platform_metadata_credentials?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name__icontains?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'private_endpoint_id?': type('string'),
      }),
    )
    .output(AccountConnectionListResponseSchema),
  postApiV3AccountsAccountIdConnections: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/connections/',
      tags: ['Connections'],
      description: 'Create a new Account Connection.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('The name of the connection'),
        adapter_version: DbtAdapterVersionSchema.describe(
          'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
        ),
        'private_link_endpoint_id?': type('string'),
        'is_ssh_tunnel_enabled?': type('boolean'),
        'oauth_configuration_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        config: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(SnowflakeConnectionSchema).or(PostgresConnectionSchema),
                                ).or(RedshiftConnectionSchema),
                              ).or(BigqueryConnectionSchema),
                            ).or(BigqueryConnectionV1Schema),
                          ).or(ClickHouseConnectionSchema),
                        ).or(DatabricksConnectionSchema),
                      ).or(DatabricksSparkConnectionSchema),
                    ).or(TrinoConnectionSchema),
                  ).or(FabricConnectionSchema),
                ).or(SynapseConnectionSchema),
              ).or(ApacheSparkConnectionSchema),
            ).or(AthenaConnectionSchema),
          ).or(SalesforceConnectionSchema),
        )
          .or(TeradataConnectionSchema)
          .describe('The adapter-specific configuration for the connection'),
      }),
    )
    .output(AccountConnectionDetailResponseSchema),
  getApiV3AccountsAccountIdConnectionsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/connections/{id}/',
      tags: ['Connections'],
      description: 'Retrieve details of a specific Account Connection.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(AccountConnectionDetailResponseSchema),
  deleteApiV3AccountsAccountIdConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/connections/{id}/',
      tags: ['Connections'],
      description: 'Delete an existing Account Connection Delete.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  patchApiV3AccountsAccountIdConnectionsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/connections/{id}/',
      tags: ['Connections'],
      description: 'Update an existing Account Connection.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('The name of the connection'),
        'private_link_endpoint_id?': type('string'),
        'is_ssh_tunnel_enabled?': type('boolean'),
        'oauth_configuration_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'config?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(OptionalSnowflakeConnectionSchema).or(
                                    OptionalPostgresConnectionSchema,
                                  ),
                                ).or(OptionalRedshiftConnectionSchema),
                              ).or(OptionalBigqueryConnectionSchema),
                            ).or(OptionalBigqueryConnectionV1Schema),
                          ).or(OptionalClickHouseConnectionSchema),
                        ).or(OptionalDatabricksConnectionSchema),
                      ).or(OptionalDatabricksSparkConnectionSchema),
                    ).or(OptionalTrinoConnectionSchema),
                  ).or(OptionalFabricConnectionSchema),
                ).or(OptionalSynapseConnectionSchema),
              ).or(OptionalApacheSparkConnectionSchema),
            ).or(OptionalAthenaConnectionSchema),
          ).or(OptionalSalesforceConnectionSchema),
        )
          .or(OptionalTeradataConnectionSchema)
          .describe('The adapter-specific configuration for the connection'),
      }),
    )
    .output(AccountConnectionDetailResponseSchema),
  deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCache: oc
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
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        environment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdFavoriteAssets: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/favorite-assets/',
      tags: ['Favorite Assets'],
      description: 'List all Favorite Asset Responses.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'environment_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DetailFavoriteAssetResponseSchema),
  getApiV3AccountsAccountIdGithubApplications: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/github-applications/',
      tags: ['Github Applications'],
      description: 'List all Github Applications.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'app_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'github_base_url?': type('string'),
        'include_related?': type('string'),
        'install_url?': type('string'),
      }),
    )
    .output(ListGithubApplicationResponseSchema),
  postApiV3AccountsAccountIdGithubApplications: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/github-applications/',
      tags: ['Github Applications'],
      description: 'Create a new Github Application.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        github_base_url: type('string'),
        app_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        client_id: type('string'),
        private_key: type('string'),
        client_secret: type('string'),
        'install_url?': type('string'),
        'private_link_endpoint_id?': type('string'),
      }),
    )
    .output(DetailGithubApplicationResponseSchema),
  getApiV3AccountsAccountIdGithubApplicationsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/github-applications/{id}/',
      tags: ['Github Applications'],
      description: 'Retrieve details of a specific Github Application.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DetailGithubApplicationResponseSchema),
  deleteApiV3AccountsAccountIdGithubApplicationsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/github-applications/{id}/',
      tags: ['Github Applications'],
      description: 'Delete an existing Github Application.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  patchApiV3AccountsAccountIdGithubApplicationsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/github-applications/{id}/',
      tags: ['Github Applications'],
      description: 'Update an existing Github Application.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'app_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe("The GitHub App's ID"),
        'github_base_url?': type('string').describe('The base URL of the GitHub instance'),
        'install_url?': type('string').describe('The URL used to install the GitHub App'),
        'client_id?': type('string').describe('The OAuth client ID for the GitHub App'),
        'client_secret?': type('string').describe('The OAuth client secret for the GitHub App'),
        'private_key?': type('string').describe('The private key for the GitHub App'),
        'private_link_endpoint_id?': type('string').describe(
          'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
        ),
      }),
    )
    .output(DetailGithubApplicationResponseSchema),
  postApiV3AccountsAccountIdGroupPermissionsGroupId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/group-permissions/{group_id}/',
      tags: ['Groups'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        '': type(GroupPermissionRequestSchema).array(),
      }),
    )
    .output(GroupPermissionListEnvelopedSchema),
  getApiV3AccountsAccountIdGroups: oc
    .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/groups/', tags: ['Groups'] })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'name__icontains?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pk__in?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(GroupListEnvelopedSchema),
  postApiV3AccountsAccountIdGroups: oc
    .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/groups/', tags: ['Groups'] })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string'),
        'state?': type('number.integer').describe('1 is active, 2 deletes the group.'),
        'assign_by_default?': type('boolean'),
        'sso_mapping_groups?': type('string[]'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Read-only, ignored.'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read-only, ignored.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Read-only, ignored.'),
        'group_permissions?': type(type({})).array().describe('Read-only, ignored.'),
        'member_count?': type('number.integer').describe('Read-only, ignored.'),
        'scim_managed?': type('boolean').describe('Read-only, ignored.'),
      }),
    )
    .output(GroupEnvelopedSchema),
  getApiV3AccountsAccountIdGroupsId: oc
    .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/groups/{id}/', tags: ['Groups'] })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(GroupEnvelopedSchema),
  postApiV3AccountsAccountIdGroupsId: oc
    .route({ method: 'POST', path: '/api/v3/accounts/{account_id}/groups/{id}/', tags: ['Groups'] })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        assign_by_default: type('boolean'),
        'sso_mapping_groups?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(GroupEnvelopedSchema),
  postApiV3AccountsAccountIdInvites: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/invites/',
      tags: ['Invites'],
      description: 'Send email invites to users who you wish to add to this account',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        email_addresses: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        license_type: LicenseTypeEnumSchema,
        'group_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      }),
    )
    .output(InviteUsersResponseEnvelopedSchema),
  getApiV3AccountsAccountIdIpRestrictions: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/ip-restrictions/',
      tags: ['IP Restriction Endpoints'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(IPRestrictionRuleListEnvelopedSchema),
  postApiV3AccountsAccountIdIpRestrictions: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/ip-restrictions/',
      tags: ['IP Restriction Endpoints'],
      description:
        'Save net-new ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: IPRestrictionTypeSchema.describe('1 allows the ranges, 2 denies them.'),
        'description?': type('string'),
        'rule_set_enabled?': type('boolean'),
        'cidrs?': type(IPRestrictionCidrBodySchema).array(),
        'ip_restriction_rule_set_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Read-only, ignored.'),
        'state?': type('number.integer').describe('Read-only, ignored.'),
        'created_by_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Read-only, ignored.'),
        'enabled_for_service_tokens?': type('boolean').describe('Read-only, ignored.'),
      }),
    )
    .output(IPRestrictionRuleEnvelopedSchema),
  postApiV3AccountsAccountIdIpRestrictionsSet: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/ip-restrictions-set/',
      tags: ['IP Restriction Endpoints'],
      description: 'Toggle the enablement of the IP restriction feature.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        enabled: type('boolean'),
        'state?': type('number.integer').describe('Read-only, ignored.'),
      }),
    )
    .output(IPRestrictionRuleSetEnvelopedSchema),
  getApiV3AccountsAccountIdIpRestrictionsSetIdValidate: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/',
      tags: ['IP Restriction Endpoints'],
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(IPRestrictionSetValidateSchema),
  getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/{rule_id}',
      tags: ['IP Restriction Endpoints'],
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set - excluding the ip rule id\npassed into the url',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        rule_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(IPRestrictionSetValidateSchema),
  getApiV3AccountsAccountIdIpRestrictionsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
      tags: ['IP Restriction Endpoints'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(IPRestrictionRuleEnvelopedSchema),
  putApiV3AccountsAccountIdIpRestrictionsId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
      tags: ['IP Restriction Endpoints'],
      description:
        'Update an existing ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: IPRestrictionTypeSchema.describe('1 allows the ranges, 2 denies them.'),
        'description?': type('string'),
        'rule_set_enabled?': type('boolean'),
        'cidrs?': type(IPRestrictionCidrBodySchema).array(),
        'ip_restriction_rule_set_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Read-only, ignored.'),
        'state?': type('number.integer').describe('Read-only, ignored.'),
        'created_by_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Read-only, ignored.'),
        'enabled_for_service_tokens?': type('boolean').describe('Read-only, ignored.'),
      }),
    )
    .output(IPRestrictionRuleSchema),
  deleteApiV3AccountsAccountIdIpRestrictionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
      tags: ['IP Restriction Endpoints'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdJobsTimezones: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/jobs/timezones/',
      tags: ['Jobs'],
      description: 'The IANA timezone names a job schedule may use.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(JobTimezonesResponseSchema),
  getApiV3AccountsAccountIdLicenseMaps: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/license-maps/',
      tags: ['License Maps'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(LicenseMapListEnvelopedSchema),
  postApiV3AccountsAccountIdLicenseMaps: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/license-maps/',
      tags: ['License Maps'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        license_type: LicenseTypeEnumSchema,
        'state?': type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'sso_license_mapping_groups?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(LicenseMapEnvelopedSchema),
  getApiV3AccountsAccountIdLicenseMapsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/license-maps/{id}/',
      tags: ['License Maps'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(LicenseMapEnvelopedSchema),
  postApiV3AccountsAccountIdLicenseMapsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/license-maps/{id}/',
      tags: ['License Maps'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        license_type: LicenseTypeEnumSchema,
        'state?': type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'sso_license_mapping_groups?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(LicenseMapEnvelopedSchema),
  deleteApiV3AccountsAccountIdLicenseMapsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/license-maps/{id}/',
      tags: ['License Maps'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdMantleMigrationStatus: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/mantle-migration/status/',
      tags: ['Mantle Migration'],
      description:
        'Return ordered eligibility results for 1-100 projects. Unavailable projects have no status.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_ids: type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 100'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
      }),
    )
    .output(MantleEligibilityResponseSchema),
  postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisable: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/disable/',
      tags: ['Migration Inventory'],
      description:
        'Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'environment_ids?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
        'all?': type('boolean'),
        'view?': ViewEnumSchema,
        'project_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'excluded_environment_ids?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      }),
    )
    .output(EnvironmentOverridesResponseSchema),
  postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnable: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/enable/',
      tags: ['Migration Inventory'],
      description:
        'Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'environment_ids?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
        'all?': type('boolean'),
        'view?': ViewEnumSchema,
        'project_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'excluded_environment_ids?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        target_dbt_version: TargetDbtVersionEnumSchema.describe(
          'Explicit migration target; only latest is supported.',
        ),
      }),
    )
    .output(EnvironmentOverridesResponseSchema),
  getApiV3AccountsAccountIdMigrationInventoryEnvironments: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/migration-inventory/environments/',
      tags: ['Migration Inventory'],
      description:
        'List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_run_summary?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'view?': type("'all' | 'enabled'"),
      }),
    )
    .output(InventoryEnvironmentResponseSchema),
  getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroups: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/migration-inventory/environments/{environment_id}/job-groups/',
      tags: ['Migration Inventory'],
      description:
        'Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        environment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'compliant_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'compliant_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include_related?': type('string'),
        'legacy_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'legacy_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InventoryJobGroupsResponseSchema),
  getApiV3AccountsAccountIdMigrationInventorySummary: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/migration-inventory/summary/',
      tags: ['Migration Inventory'],
      description:
        'Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'excluded_environment_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
              ).array(),
            )
              .and(type('unknown[] <= 100'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
        'include_action_counts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'project_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'view?': type("'all' | 'enabled'"),
      }),
    )
    .output(InventorySummaryResponseSchema),
  getApiV3AccountsAccountIdOauthConfigurations: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/oauth-configurations/',
      tags: ['OAuth Configurations'],
      description: 'List OAuthConfigurations',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'client_id?': type('string'),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'type?': type('string'),
      }),
    )
    .output(OAuthConfigurationListEnvelopedSchema),
  postApiV3AccountsAccountIdOauthConfigurations: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/oauth-configurations/',
      tags: ['OAuth Configurations'],
      description: 'Create a new OAuthConfiguration',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'extra_data?': EntraExtraDataRequestSchema,
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authorize_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'token_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'redirect_uri?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(OAuthConfigurationEnvelopedSchema),
  getApiV3AccountsAccountIdOauthConfigurationsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
      tags: ['OAuth Configurations'],
      description: 'Retrieve an OAuth Configuration',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(OAuthConfigurationEnvelopedSchema),
  postApiV3AccountsAccountIdOauthConfigurationsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
      tags: ['OAuth Configurations'],
      description: 'Update an OAuthConfiguration',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'extra_data?': EntraExtraDataRequestSchema,
        'client_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'client_secret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'authorize_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'token_url?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'redirect_uri?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(OAuthConfigurationEnvelopedSchema),
  deleteApiV3AccountsAccountIdOauthConfigurationsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
      tags: ['OAuth Configurations'],
      description: 'Delete an OAuth Configuration',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdPrivateEndpoints: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/private-endpoints/',
      tags: ['Private Endpoints'],
      description: 'List all Private Endpoints.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(PrivateEndpointListResponseSchema),
  postApiV3AccountsAccountIdPrivateEndpoints: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/private-endpoints/',
      tags: ['Private Endpoints'],
      description: 'Create a new Private Endpoints List Alias View.',
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
      tags: ['Private Endpoints'],
      description: 'Retrieve details of a specific Private Endpoint.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pl_endpoint_ksuid: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(PrivateEndpointDetailResponseSchema),
  deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
      tags: ['Private Endpoints'],
      description: '-',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pl_endpoint_ksuid: type('string'),
      }),
    ),
  patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuid: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
      tags: ['Private Endpoints'],
      description: '-',
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        pl_endpoint_ksuid: type('string'),
      }),
    ),
  getApiV3AccountsAccountIdProjects: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/',
      tags: ['Projects'],
      description: 'List Projects',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name__icontains?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pk__gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pk__in?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(ProjectListEnvelopedSchema),
  postApiV3AccountsAccountIdProjects: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/',
      tags: ['Projects'],
      description: 'Create a new Project',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the project'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The description of the project'),
        'connection_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The active connection'),
        'repository_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The active repository'),
        'semantic_layer_config_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The active semantic layer configuration'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'dbt_project_subdirectory?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The path in the associated repository where a dbt project can be found'),
        'docs_job_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The job used for docs generation'),
        'freshness_job_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The job used for source freshness generation'),
        type: Type24eEnumSchema.describe(
          'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
        ),
      }),
    )
    .output(ProjectEnvelopedSchema),
  getApiV3AccountsAccountIdProjectsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{id}/',
      tags: ['Projects'],
      description: 'Retrieve a Project',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ProjectEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{id}/',
      tags: ['Projects'],
      description: 'Update a Project',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the project'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The description of the project'),
        'connection_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The active connection'),
        'repository_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The active repository'),
        'semantic_layer_config_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The active semantic layer configuration'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'dbt_project_subdirectory?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The path in the associated repository where a dbt project can be found'),
        'docs_job_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The job used for docs generation'),
        'freshness_job_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The job used for source freshness generation'),
        type: Type24eEnumSchema.describe(
          'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
        ),
      }),
    )
    .output(ProjectEnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{id}/',
      tags: ['Projects'],
      description: 'Delete Project',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postApiV3AccountsAccountIdProjectsProjectIdAdapters: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/',
      tags: ['Adapters'],
      description:
        'Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by_service_token_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        adapter_version: AdapterVersionEnumSchema,
        metadata_json: type('unknown'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
      }),
    )
    .output(DbtAdapterEnvelopedSchema),
  getApiV3AccountsAccountIdProjectsProjectIdAdaptersId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
      tags: ['Adapters'],
      description: 'Get an adapter by ID.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DbtAdapterEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdAdaptersId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
      tags: ['Adapters'],
      description: 'Update an adapter.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by_service_token_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        adapter_version: AdapterVersionEnumSchema,
        metadata_json: type('unknown'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
      }),
    )
    .output(DbtAdapterEnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
      tags: ['Adapters'],
      description: 'Delete an adapter.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdProjectsProjectIdConnections: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
      tags: ['Connections'],
      description: 'List Connections',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'adapter_version?': type(
          "'apache_spark_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'trino_v0' | 'snowflake_v0' | 'bigquery_v0' | 'bigquery_v1' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'synapse_v0' | 'fabric_v0' | 'athena_v0' | 'teradata_v0' | 'clickhouse_v0'",
        ),
        'has_catalog_ingestion_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_cost_insights_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_cost_management_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'has_platform_metadata_credentials?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(BaseConnectionV3ListEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdConnections: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
      tags: ['Connections'],
      description: 'Create a new Connection',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the connection'),
        type: ConnectionTypeEnumSchema,
        'adapter_version?': AdapterVersionEnumSchema,
        'created_by_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by_service_token_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'private_link_endpoint_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'oauth_configuration_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          ),
      }),
    )
    .output(BaseConnectionV3EnvelopedSchema),
  getApiV3AccountsAccountIdProjectsProjectIdConnectionsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
      tags: ['Connections'],
      description: 'Retrieve a Connection',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(BaseConnectionV3EnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdConnectionsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
      tags: ['Connections'],
      description: 'Update a Connection',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the connection'),
        type: ConnectionTypeEnumSchema,
        'adapter_version?': AdapterVersionEnumSchema,
        'created_by_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created_by_service_token_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'private_link_endpoint_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'oauth_configuration_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          ),
      }),
    )
    .output(BaseConnectionV3EnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsId: oc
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
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdProjectsProjectIdCredentials: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
      tags: ['Credentials'],
      description:
        'List the credentials for a given project.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(CredentialsResponseListEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdCredentials: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
      tags: ['Credentials'],
      description:
        'Create a new set of credentials to associate with a user or environment.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CredentialsResponseEnvelopedSchema),
  getApiV3AccountsAccountIdProjectsProjectIdCredentialsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
      tags: ['Credentials'],
      description:
        'Fetch a specific set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(CredentialsResponseEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdCredentialsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
      tags: ['Credentials'],
      description:
        'Update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CredentialsResponseEnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
      tags: ['Credentials'],
      description: 'Delete a set of credentials.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  patchApiV3AccountsAccountIdProjectsProjectIdCredentialsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
      tags: ['Credentials'],
      description:
        'Partially update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CredentialsResponseEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariables: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: CustomEnvironmentVariableTypeEnumSchema,
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'environment_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'job_definition_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'raw_value?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'display_value?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'state?': type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
      }),
    )
    .output(CustomEnvironmentVariableEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        type: CustomEnvironmentVariableTypeEnumSchema,
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'environment_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'job_definition_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'raw_value?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'display_value?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'state?': type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
      }),
    )
    .output(CustomEnvironmentVariableEnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
      tags: ['Environment Variables'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        env_var: type(type(CreateEnvironmentVariableValuesBodySchema).array()).or(
          CreateEnvironmentVariableValuesBodySchema,
        ),
      }),
    )
    .output(CustomEnvironmentVariableBulkResponseListEnvelopedSchema),
  putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk: oc
    .route({
      method: 'PUT',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        env_vars: UpdateEnvironmentVariableValuesBodySchema,
      }),
    )
    .output(BulkPutSuccessResponseEnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulk: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
      tags: ['Environment Variables'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironment: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/environment/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(EnvVarEnvironmentResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJob: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/job/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        job_definition_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EnvVarJobResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUser: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/user/',
      tags: ['Environment Variables'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EnvVarUserResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironments: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
      tags: ['Environments'],
      description: 'List Environments',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credentials_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'dbt_version?': type('string'),
        'dbt_version__in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deployment_type?': type("'production' | 'staging'"),
        'deployment_type__in?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'production' | 'staging'").array(),
        ),
        'id__gt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'name__icontains?': type('string'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pk__in?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'project_id__in?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'type?': type('string'),
      }),
    )
    .output(EnvironmentV3ListEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironments: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
      tags: ['Environments'],
      description: 'Create a new Environment',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credentials_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          ),
        'connection_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          ),
        'extended_attributes_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the environment'),
        dbt_version: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The default dbt Version to use for this environment'),
        type: Type76eEnumSchema,
        use_custom_branch: type('boolean'),
        'custom_branch?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        supports_docs: type('boolean'),
        'deployment_type?': DeploymentTypeEnumSchema,
        'enable_model_query_history?': type('boolean'),
        'enable_dbt_state?': type('boolean'),
        enable_dbt_state_model_lock: type('boolean'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'primary_profile_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The id of the primary profile for this environment'),
      }),
    )
    .output(EnvironmentV3EnvelopedSchema),
  getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
      tags: ['Environments'],
      description: 'Retrieve an Environment',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(EnvironmentV3EnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
      tags: ['Environments'],
      description:
        'Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null). To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'credentials_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          ),
        'connection_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          ),
        'extended_attributes_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the environment'),
        dbt_version: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The default dbt Version to use for this environment'),
        type: Type76eEnumSchema,
        use_custom_branch: type('boolean'),
        'custom_branch?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        supports_docs: type('boolean'),
        'deployment_type?': DeploymentTypeEnumSchema,
        'enable_model_query_history?': type('boolean'),
        'enable_dbt_state?': type('boolean'),
        enable_dbt_state_model_lock: type('boolean'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'primary_profile_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The id of the primary profile for this environment'),
      }),
    )
    .output(EnvironmentV3EnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
      tags: ['Environments'],
      description: 'Delete an Environment',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributes: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/',
      tags: ['Extended Attributes'],
      description: 'Create a new Extended Attributes record.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        extended_attributes: type({}).describe(
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
        ),
      }),
    )
    .output(ExtendedAttributesResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
      tags: ['Extended Attributes'],
      description: 'Retrieve an existing Extended Attributes record.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ExtendedAttributesResponseSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
      tags: ['Extended Attributes'],
      description: 'Delete an existing Extended Attributes record.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
      tags: ['Extended Attributes'],
      description: 'Update an existing Extended Attributes record.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        extended_attributes: type({}).describe(
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
        ),
        'state?': type('number.integer'),
      }),
    )
    .output(ExtendedAttributesResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineage: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ListLineageIntegrationResponseSchema),
  postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineage: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: LineageIntegrationTypeSchema.describe('The name of the integration'),
        'config?': LineageIntegrationConfigSchemaSchema.describe(
          'The integration configuration for this type of integration',
        ),
      }),
    )
    .output(DetailLineageIntegrationResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DetailLineageIntegrationResponseSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
      tags: ['Lineage Integrations'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': LineageIntegrationTypeSchema.describe('The name of the integration'),
        'config?': OptionalLineageIntegrationConfigSchemaSchema.describe(
          'The integration configuration for this type of integration',
        ),
      }),
    )
    .output(DetailLineageIntegrationResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollections: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/collections/',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'collection_id?': type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(ListLineageIntegrationCollectionResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/collections/{collection_id}/',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        collection_id: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ListLineageIntegrationCollectionResponseSchema),
  postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelections: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/selections',
      tags: ['Lineage Integrations'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to_add?': type(WatchSelectionItemSchema).array().describe('Collections to start watching'),
        'to_remove?': type('string[]').describe('Identifiers of collections to stop watching'),
      }),
    )
    .output(GetLineageIntegrationWatchSelectionResponseSchema),
  postApiV3AccountsAccountIdProjectsProjectIdManagedRepositories: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/',
      tags: ['Repositories'],
      description: 'Create a new dbt Cloud managed repository.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(RepositoryV3EnvelopedSchema),
  getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownload: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/{repository_id}/download/',
      tags: ['Projects Managed Repositories'],
      description: 'Download a managed repository as a ZIP archive',
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        repository_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdProjectsProjectIdProfiles: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/',
      tags: ['Profiles'],
      description:
        'List profiles.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'connection_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'key?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'profile_ids?': type('unknown'),
      }),
    )
    .output(ProfileListResponseSchema),
  postApiV3AccountsAccountIdProjectsProjectIdProfiles: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/',
      tags: ['Profiles'],
      description:
        'Create a new profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: type('string').describe(
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
        ),
        connection_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the connection'),
        credentials_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the credentials'),
        'extended_attributes_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the extended attributes'),
      }),
    )
    .output(ProfileDetailResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdProfilesId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
      tags: ['Profiles'],
      description:
        'Retrieve a specific profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ProfileDetailResponseSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdProfilesId: oc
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
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  patchApiV3AccountsAccountIdProjectsProjectIdProfilesId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
      tags: ['Profiles'],
      description:
        'Update an existing profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'key?': type('string').describe(
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
        ),
        'connection_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
          ),
        'credentials_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
          ),
        'extended_attributes_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the extended attributes. Set to null to unset.'),
      }),
    )
    .output(ProfileDetailResponseSchema),
  getApiV3AccountsAccountIdProjectsProjectIdRepositories: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
      tags: ['Repositories'],
      description: 'List repositories for the given project',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'project_id__in?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'remote_url?': type('string'),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(RepositoryV3ListEnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdRepositories: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
      tags: ['Repositories'],
      description: 'Create a new repository for the given project',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'full_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          ),
        'remote_backend?': RemoteBackendEnumSchema.describe(
          'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        ),
        'git_clone_strategy?': GitCloneStrategyEnumSchema.describe(
          'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        ),
        'deploy_key_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'repository_credentials_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'github_installation_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'github_webhook_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'private_link_endpoint_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'git_provider_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RepositoryV3EnvelopedSchema),
  getApiV3AccountsAccountIdProjectsProjectIdRepositoriesId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
      tags: ['Repositories'],
      description: 'Get a repository by ID',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(RepositoryV3EnvelopedSchema),
  postApiV3AccountsAccountIdProjectsProjectIdRepositoriesId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
      tags: ['Repositories'],
      description: 'Update a repository',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'full_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          ),
        'remote_backend?': RemoteBackendEnumSchema.describe(
          'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        ),
        'git_clone_strategy?': GitCloneStrategyEnumSchema.describe(
          'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        ),
        'deploy_key_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'repository_credentials_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'github_installation_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'github_webhook_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        'private_link_endpoint_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'git_provider_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RepositoryV3EnvelopedSchema),
  deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
      tags: ['Repositories'],
      description: 'Delete a repository',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        project_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdScimConfig: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim-config/',
      tags: ['SCIM Endpoints'],
      description: 'Retrieve the SCIM configuration for the account',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DetailSCIMConfigResponseSchema),
  postApiV3AccountsAccountIdScimConfig: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/scim-config/',
      tags: ['SCIM Endpoints'],
      description: 'Create SCIM configuration for the account',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        enabled: type('boolean'),
        manual_updates_allowed: type('boolean'),
        'scim_controlled_license_type?': type('boolean'),
      }),
    )
    .output(DetailSCIMConfigResponseSchema),
  getApiV3AccountsAccountIdScimConfigTokens: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim-config/tokens/',
      tags: ['SCIM Endpoints'],
      description: 'Retrieve all SCIM tokens',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ListSCIMTokenResponseSchema),
  postApiV3AccountsAccountIdScimConfigTokens: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/scim-config/tokens/',
      tags: ['SCIM Endpoints'],
      description: 'Create a SCIM token',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string'),
      }),
    )
    .output(DetailCreateSCIMTokenResponseSchema),
  getApiV3AccountsAccountIdScimConfigTokensId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/',
      tags: ['SCIM Endpoints'],
      description: 'Retrieve the specified SCIM token',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DetailSCIMTokenResponseSchema),
  deleteApiV3AccountsAccountIdScimConfigTokensId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/',
      tags: ['SCIM Endpoints'],
      description: 'Delete the specified SCIM token',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdScimV2Groups: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/Groups',
      tags: ['SCIM Endpoints'],
      description: 'List all groups via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  postApiV3AccountsAccountIdScimV2Groups: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/scim/v2/Groups',
      tags: ['SCIM Endpoints'],
      description: 'Create a group via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        schemas: type('string[]').describe('The SCIM schema of the request'),
        'externalId?': type('string').describe('The external ID of the group'),
        displayName: type('string').describe('The display name of the group'),
        'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2GroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
      tags: ['SCIM Endpoints'],
      description: 'Get a group via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_id: type('string'),
        'include_related?': type('string'),
      }),
    ),
  putApiV3AccountsAccountIdScimV2GroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
      tags: ['SCIM Endpoints'],
      description: 'Update a group via SCIM using PUT',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_id: type('string'),
        schemas: type('string[]').describe('The SCIM schema of the request'),
        'externalId?': type('string').describe('The external ID of the group'),
        displayName: type('string').describe('The display name of the group'),
        'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
      }),
    ),
  deleteApiV3AccountsAccountIdScimV2GroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
      tags: ['SCIM Endpoints'],
      description: 'Delete a group via SCIM',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_id: type('string'),
      }),
    ),
  patchApiV3AccountsAccountIdScimV2GroupsGroupId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
      tags: ['SCIM Endpoints'],
      description: 'Update a group via SCIM using PATCH',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        group_id: type('string'),
        Operations: type(PatchOperationSchema).array().describe('The operations to perform'),
        'schemas?': type('unknown[]'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2ResourceTypes: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes',
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Resource Types',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2ResourceTypesResourceType: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes/{resource_type}',
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Resource Type Details',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        resource_type: type('string'),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2Schemas: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/Schemas',
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Schemas',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2SchemasSchemaUri: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/Schemas/{schema_uri}',
      tags: ['SCIM Endpoints'],
      description: 'Get Supported SCIM Schema Details',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        schema_uri: type('string'),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2ServiceProviderConfig: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/ServiceProviderConfig',
      tags: ['SCIM Endpoints'],
      description: 'Get the SCIM Service Provider Config',
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  getApiV3AccountsAccountIdScimV2Users: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/Users',
      tags: ['SCIM Endpoints'],
      description: 'List all users via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    ),
  postApiV3AccountsAccountIdScimV2Users: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/scim/v2/Users',
      tags: ['SCIM Endpoints'],
      description: 'Create a user via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
        'externalId?': type('string').describe("The external ID of the user (user's scim id)"),
        userName: type('string').describe('The username for the user which is their email address'),
        active: type('boolean').describe('Whether the user is active'),
        name: UserNameComponentSchema.describe("The user's name components"),
        emails: type(UserEmailComponentSchema).array().describe("The user's email addresses"),
        'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User?':
          CustomAttributesComponentSchema.describe(
            "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
          ),
      }),
    ),
  getApiV3AccountsAccountIdScimV2UsersUserId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
      tags: ['SCIM Endpoints'],
      description: 'Get a user via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string'),
        'include_related?': type('string'),
      }),
    ),
  putApiV3AccountsAccountIdScimV2UsersUserId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
      tags: ['SCIM Endpoints'],
      description: 'Replace a user via SCIM using PUT',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string'),
        schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
        'externalId?': type('string').describe("The external ID of the user (user's scim id)"),
        userName: type('string').describe('The username for the user which is their email address'),
        active: type('boolean').describe('Whether the user is active'),
        name: UserNameComponentSchema.describe("The user's name components"),
        emails: type(UserEmailComponentSchema).array().describe("The user's email addresses"),
        'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User?':
          CustomAttributesComponentSchema.describe(
            'Custom attributes for the user. This is where licenseType will be stored',
          ),
      }),
    ),
  deleteApiV3AccountsAccountIdScimV2UsersUserId: oc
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
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string'),
      }),
    ),
  patchApiV3AccountsAccountIdScimV2UsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
      tags: ['SCIM Endpoints'],
      description: 'Update a user attribute(s) via SCIM',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string'),
        schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
        Operations: type(UserOperationComponentSchema)
          .array()
          .describe('The operations to perform on the user'),
      }),
    ),
  getApiV3AccountsAccountIdSemanticLayerCredentials: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/semantic-layer-credentials/',
      tags: ['Semantic Layer Credentials'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'order_by?': type('string'),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'project_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'state?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'active' | 'deleted' | 'all'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(SemanticLayerCredentialsListEnvelopedSchema),
  getApiV3AccountsAccountIdServiceTokens: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/service-tokens/',
      tags: ['Service Tokens'],
      description:
        "Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or\nnone if the caller can't see it. Without it, a caller who can read service tokens gets the\naccount's tokens as before; anyone else gets the tokens of every principal they can see.",
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ListServiceTokenResponseSchema),
  postApiV3AccountsAccountIdServiceTokens: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/service-tokens/',
      tags: ['Service Tokens'],
      description: 'This endpoint is used to generate a new service token for the account.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('The name of the service token'),
        'permission_grants?': type(ServiceTokenPermissionGrantSchema)
          .array()
          .describe('Permissions to assign to the service token'),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
        ),
        'service_principal_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
          ),
        'metadata_only?': type('boolean').describe(
          'Deprecated. Use the metadata_only permission set instead.',
        ),
        'webhooks_only?': type('boolean'),
      }),
    )
    .output(DetailCreateServiceTokenResponseSchema),
  getApiV3AccountsAccountIdServiceTokensId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/service-tokens/{id}/',
      tags: ['Service Tokens'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DetailServiceTokenResponseSchema),
  putApiV3AccountsAccountIdServiceTokensId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/accounts/{account_id}/service-tokens/{id}/',
      tags: ['Service Tokens'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').describe('The name of the service token'),
      }),
    )
    .output(DetailServiceTokenResponseSchema),
  deleteApiV3AccountsAccountIdServiceTokensId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/service-tokens/{id}/',
      tags: ['Service Tokens'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissions: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/service-tokens/{service_token_id}/permissions/',
      tags: ['Service Tokens'],
      description: 'List permissions of a given ServiceToken for an account.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        service_token_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ServiceTokenPermissionListEnvelopedSchema),
  getApiV3AccountsAccountIdUsers: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/users/',
      tags: ['Users'],
      description: 'List users for a given account.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'license_type?': type("'analyst' | 'developer' | 'it' | 'read_only'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'omit_permissions?': type("'0' | '1'"),
        'order_by?': type.enumerated(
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
        ),
        'pk?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pk__in?': type('string'),
        'search?': type('string'),
      }),
    )
    .output(UserListEnvelopedSchema),
  getApiV3AccountsAccountIdUsersId: oc
    .route({ method: 'GET', path: '/api/v3/accounts/{account_id}/users/{id}/', tags: ['Users'] })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(DetailAccountUserResponseSchema),
  getApiV3AccountsAccountIdUsersUserIdAccountApikeys: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/',
      tags: ['Users'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(ServiceTokenListEnvelopedSchema),
  postApiV3AccountsAccountIdUsersUserIdAccountApikeys: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/',
      tags: ['Users'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': CreateAccountScopedPATBodyTypeEnumSchema,
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
        ),
      }),
    )
    .output(DetailCreateAccountScopedPATResponseSchema),
  getApiV3AccountsAccountIdUsersUserIdAccountApikeysId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
      tags: ['Users'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(AccountScopedPATResponseEnvelopedSchema),
  postApiV3AccountsAccountIdUsersUserIdAccountApikeysId: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
      tags: ['Users'],
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(DetailCreateAccountScopedPATResponseSchema),
  deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
      tags: ['Users'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getApiV3AccountsAccountIdWebhooksEventEventId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/event/{event_id}',
      tags: ['Webhooks'],
      description:
        'Get a specific event given an event_id.\nThis endpoint is deprecated and should not be called anymore.',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        event_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(EventResponseEnvelopeSchema),
  getApiV3AccountsAccountIdWebhooksEventEventIdReceipts: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/event/{event_id}/receipts',
      tags: ['Webhooks'],
      description:
        'Get all receipts for a given event id.\nThis endpoint is deprecated and should not be called anymore.',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        event_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(ListWebhooksReceiptsResponseEnvelopeSchema),
  getApiV3AccountsAccountIdWebhooksReceiptReceiptId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/receipt/{receipt_id}',
      tags: ['Webhooks'],
      description:
        'Get a specific receipt given its id.\nThis endpoint is deprecated and should not be called anymore.',
      deprecated: true,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        receipt_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(GetWebhooksReceiptResponseEnvelopeSchema),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
      tags: ['Webhooks'],
      description: 'Get a specific subscription with a subscription id',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscription_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(SubscriptionResponseEnvelopeSchema),
  putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
      tags: ['Webhooks'],
      description: 'Edit a subscription given a subscription id',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscription_id: type('string'),
        'id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Webhook name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Webhook description'),
        event_types: type('unknown[]').describe(
          'Event types that trigger this webhook. Must not be empty.',
        ),
        'job_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
        client_url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Endpoint where events are sent'),
        active: type('boolean').describe('Whether or not this Webhook is currently active'),
        'http_status_code?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          ),
        'dispatched_at?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timestamp of when the webhook was last dispatched.'),
        'deactivate_reason?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Reason for deactivation'),
        'account_identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(UpdateSubscriptionResponseEnvelopeSchema),
  deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
      tags: ['Webhooks'],
      description: 'Delete a specific subscription',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscription_id: type('string'),
      }),
    )
    .output(DeleteSubscriptionResponseEnvelopeSchema),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceipt: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/event/{event_id}/receipt',
      tags: ['Webhooks'],
      description: 'Get the receipt for a given subscription id and event id.',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        event_id: type('string'),
        subscription_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(ListWebhooksReceiptsResponseEnvelopeSchema),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEvents: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/events',
      tags: ['Webhooks'],
      description: 'Get all events for a specific subscription',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscription_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(PaginatedWebhooksEventsSchema),
  getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTest: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/test',
      tags: ['Webhooks'],
      description: 'Test the client endpoint for a given subscription',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        subscription_id: type('string'),
        'include_related?': type('string'),
      }),
    )
    .output(TestSubscriptionResponseEnvelopeSchema),
  getApiV3AccountsAccountIdWebhooksSubscriptions: oc
    .route({
      method: 'GET',
      path: '/api/v3/accounts/{account_id}/webhooks/subscriptions',
      tags: ['Webhooks'],
      description: 'Given an account id list all webhook subscriptions',
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PaginatedWebhooksSubscriptionsSchema),
  postApiV3AccountsAccountIdWebhooksSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v3/accounts/{account_id}/webhooks/subscriptions',
      tags: ['Webhooks'],
      description: 'Create a new webhook subscription',
      successStatus: 201,
    })
    .input(
      type({
        account_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Webhook name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Webhook description'),
        event_types: type('unknown[]').describe(
          'Event types that trigger this webhook. Must not be empty.',
        ),
        'job_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
        client_url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Endpoint where events are sent'),
        active: type('boolean').describe('Whether or not this Webhook is currently active'),
        'http_status_code?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          ),
        'dispatched_at?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Timestamp of when the webhook was last dispatched.'),
        'deactivate_reason?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Reason for deactivation'),
        'account_identifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(CreateSubscriptionResponseEnvelopeSchema),
  getApiV3AdapterSchema: oc
    .route({
      method: 'GET',
      path: '/api/v3/adapter-schema/',
      tags: ['Adapter Schema'],
      description:
        '"\n        Fetch the schema for a given adapter. The schema will include details on available fields for connections and credentials.\n\n        Notes:\n        - salesforce_v0 is currently in beta and not available to all users.\n        ',
    })
    .input(
      type({
        adapter_version: type(
          "'apache_spark_v0' | 'athena_v0' | 'bigquery_v0' | 'bigquery_v1' | 'clickhouse_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'fabric_v0' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'snowflake_v0' | 'synapse_v0' | 'teradata_v0' | 'trino_v0'",
        ),
        'include_related?': type('string'),
      }),
    )
    .output(AdapterSchemaResponseEnvelopedSchema),
  getApiV3UsersUserIdCredentials: oc
    .route({
      method: 'GET',
      path: '/api/v3/users/{user_id}/credentials/',
      tags: ['Users'],
      description:
        "List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
    })
    .input(
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(UserCredentialsListEnvelopedSchema),
  postApiV3UsersUserIdCredentials: oc
    .route({
      method: 'POST',
      path: '/api/v3/users/{user_id}/credentials/',
      tags: ['Users'],
      description:
        "Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
    })
    .input(
      type({
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        account_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The account the user credentials are associated with'),
        project_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The project the user credentials are associated with'),
        credentials_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The credentials the user is associated with'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
      }),
    )
    .output(UserCredentialsEnvelopedSchema),
  getApiV3UsersUserIdCredentialsId: oc
    .route({
      method: 'GET',
      path: '/api/v3/users/{user_id}/credentials/{id}/',
      tags: ['Users'],
      description:
        "Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_related?': type('string'),
      }),
    )
    .output(UserCredentialsListEnvelopedSchema),
  postApiV3UsersUserIdCredentialsId: oc
    .route({
      method: 'POST',
      path: '/api/v3/users/{user_id}/credentials/{id}/',
      tags: ['Users'],
      description:
        "Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        account_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The account the user credentials are associated with'),
        project_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The project the user credentials are associated with'),
        credentials_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The credentials the user is associated with'),
        state: type('number.integer').describe(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
      }),
    )
    .output(UserCredentialsEnvelopedSchema),
  deleteApiV3UsersUserIdCredentialsId: oc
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
}

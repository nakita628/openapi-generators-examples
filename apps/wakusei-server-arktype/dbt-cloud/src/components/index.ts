import { type } from 'arktype'

export const DbtAdapterVersionSchema = type(
  "'apache_spark_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'trino_v0' | 'snowflake_v0' | 'bigquery_v0' | 'bigquery_v1' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'synapse_v0' | 'fabric_v0' | 'athena_v0' | 'teradata_v0' | 'clickhouse_v0'",
).describe('An enumeration.')

export type DbtAdapterVersionSchema = typeof DbtAdapterVersionSchema.infer

export const SnowflakeConnectionSchema = type({
  account: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  database: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  warehouse: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'client_session_keep_alive?': 'boolean',
  'role?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'allow_sso?': 'boolean',
  'oauth_client_id?': 'string',
  'oauth_client_secret?': 'string',
})

export type SnowflakeConnectionSchema = typeof SnowflakeConnectionSchema.infer

export const PostgresConnectionSchema = type({
  hostname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  dbname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'retries?': 'number.integer >= 0 & number.integer <= 10',
})

export type PostgresConnectionSchema = typeof PostgresConnectionSchema.infer

export const RedshiftConnectionSchema = type({
  hostname: 'string',
  dbname: 'string',
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'retries?': 'number.integer >= 0 & number.integer <= 10',
})

export type RedshiftConnectionSchema = typeof RedshiftConnectionSchema.infer

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema =
  type("'interactive' | 'batch'").describe('An enumeration.')

export type SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema =
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.infer

export const BigqueryConnectionSchema = type({
  project_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  timeout_seconds: 'number.integer > 0 & number.integer <= 86400',
  private_key_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  private_key: 'string',
  client_email: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  client_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  auth_uri: 'string',
  token_uri: 'string',
  auth_provider_x509_cert_url: 'string',
  client_x509_cert_url: 'string',
  'priority?': SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer >= 0 & number.integer <= 60',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
})

export type BigqueryConnectionSchema = typeof BigqueryConnectionSchema.infer

export const DeploymentEnvironmentAuthTypeSchema = type(
  "'service-account-json' | 'external-oauth-wif'",
).describe('An enumeration.')

export type DeploymentEnvironmentAuthTypeSchema = typeof DeploymentEnvironmentAuthTypeSchema.infer

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema =
  type("'interactive' | 'batch'").describe('An enumeration.')

export type SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema =
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.infer

export const BigqueryConnectionV1Schema = type({
  'deployment_env_auth_type?': DeploymentEnvironmentAuthTypeSchema,
  project_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'private_key_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'private_key?': 'string',
  'client_email?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'auth_uri?': 'string',
  'token_uri?': 'string',
  'auth_provider_x509_cert_url?': 'string',
  'client_x509_cert_url?': 'string',
  'job_execution_timeout_seconds?': 'number.integer > 0 & number.integer <= 86400',
  'priority?': SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer >= 0 & number.integer <= 60',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use credentials.adapter_version'),
})

export type BigqueryConnectionV1Schema = typeof BigqueryConnectionV1Schema.infer

export const ClickHouseConnectionSchema = type({
  host: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'database?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use credentials.adapter_version'),
})

export type ClickHouseConnectionSchema = typeof ClickHouseConnectionSchema.infer

export const DatabricksConnectionSchema = type({
  host: type('string').and(/.*databricks.*/),
  http_path: type('string').and(/^(\/sql\/|sql\/)/),
  'catalog?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scopes?': 'string[]',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type DatabricksConnectionSchema = typeof DatabricksConnectionSchema.infer

export const MethodSchema = type("'odbc'").describe('An enumeration.')

export type MethodSchema = typeof MethodSchema.infer

export const DatabricksSparkConnectionSchema = type({
  host: 'string',
  'method?': MethodSchema,
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'cluster?': 'string',
  'endpoint?': 'string',
  'driver?': 'string',
  'organization?': 'string',
  'user?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type DatabricksSparkConnectionSchema = typeof DatabricksSparkConnectionSchema.infer

export const TrinoConnectionSchema = type({
  host: 'string',
  'method?': 'string',
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type TrinoConnectionSchema = typeof TrinoConnectionSchema.infer

export const FabricConnectionSchema = type({
  server: 'string',
  database: 'string',
  'driver?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type FabricConnectionSchema = typeof FabricConnectionSchema.infer

export const SynapseConnectionSchema = type({
  host: 'string',
  database: 'string',
  'driver?': 'string',
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type SynapseConnectionSchema = typeof SynapseConnectionSchema.infer

export const ConnectionMethodSchema = type("'http' | 'thrift'").describe('An enumeration.')

export type ConnectionMethodSchema = typeof ConnectionMethodSchema.infer

export const ApacheSparkConnectionSchema = type({
  host: 'string',
  cluster: 'string',
  'method?': ConnectionMethodSchema,
  'connect_timeout?': 'number.integer',
  'connect_retries?': 'number.integer',
  'organization?': 'string',
  'user?': 'string',
  'auth?': 'string',
  'kerberos_service_name?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type ApacheSparkConnectionSchema = typeof ApacheSparkConnectionSchema.infer

export const AthenaConnectionSchema = type({
  region_name: 'string',
  database: 'string',
  'work_group?': 'string',
  'spark_work_group?': 'string',
  s3_staging_dir: 'string',
  's3_data_dir?': 'string',
  's3_data_naming?': 'string',
  's3_tmp_table_dir?': 'string',
  'poll_interval?': 'number.integer',
  'num_retries?': 'number.integer',
  'num_boto3_retries?': 'number.integer',
  'num_iceberg_retries?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type AthenaConnectionSchema = typeof AthenaConnectionSchema.infer

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema =
  type("'jwt_bearer'").describe('An enumeration.')

export type SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema =
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.infer

export const SalesforceConnectionSchema = type({
  login_url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'database?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'data_transform_run_timeout?': 'number.integer',
  'auth_type?': SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type SalesforceConnectionSchema = typeof SalesforceConnectionSchema.infer

export const TeradataConnectionSchema = type({
  'port?': 'string',
  'tmode?': "'ANSI'",
  host: 'string',
  'retries?': 'number.integer',
  'request_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
})

export type TeradataConnectionSchema = typeof TeradataConnectionSchema.infer

export const AccountConnectionCreateBodyRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  adapter_version: DbtAdapterVersionSchema.describe(
    'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
  ),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
                          type(type(SnowflakeConnectionSchema).or(PostgresConnectionSchema)).or(
                            RedshiftConnectionSchema,
                          ),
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
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type AccountConnectionCreateBodyRequestSchema =
  typeof AccountConnectionCreateBodyRequestSchema.infer

export const AccountConnectionDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  adapter_version: DbtAdapterVersionSchema.describe(
    'Identifies the warehouse and version of its adapter',
  ),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  oauth_redirect_uri: type('string').describe(
    'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
  ),
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_configured_for_native_oauth?': 'boolean',
  'platform_metadata_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'analytics_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
                          type(type(SnowflakeConnectionSchema).or(PostgresConnectionSchema)).or(
                            RedshiftConnectionSchema,
                          ),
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
})

export type AccountConnectionDetailSchema = typeof AccountConnectionDetailSchema.infer

export const StatusSchema = type({
  'code?': 'number.integer',
  'is_success?': 'boolean',
  'user_message?': 'string',
  'developer_message?': 'string',
})

export type StatusSchema = typeof StatusSchema.infer

export const AccountConnectionDetailResponseSchema = type({
  'status?': StatusSchema,
  data: AccountConnectionDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type AccountConnectionDetailResponseSchema =
  typeof AccountConnectionDetailResponseSchema.infer

export const AccountConnectionListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  adapter_version: DbtAdapterVersionSchema.describe(
    'Identifies the warehouse and version of its adapter',
  ),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
  environment__count: type('number.integer').describe(
    'The number of environments using this connection',
  ),
  'platform_metadata_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'analytics_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
                          type(type(SnowflakeConnectionSchema).or(PostgresConnectionSchema)).or(
                            RedshiftConnectionSchema,
                          ),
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
    .describe(
      'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
    ),
})

export type AccountConnectionListSchema = typeof AccountConnectionListSchema.infer

export const AccountConnectionListResponseSchema = type({
  'status?': StatusSchema,
  data: AccountConnectionListSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type AccountConnectionListResponseSchema = typeof AccountConnectionListResponseSchema.infer

export const OptionalSnowflakeConnectionSchema = type({
  'account?': 'string',
  'database?': 'string',
  'warehouse?': 'string',
  'client_session_keep_alive?': 'boolean',
  'role?': 'string',
  'allow_sso?': 'boolean',
  'oauth_client_id?': 'string',
  'oauth_client_secret?': 'string',
})

export type OptionalSnowflakeConnectionSchema = typeof OptionalSnowflakeConnectionSchema.infer

export const OptionalPostgresConnectionSchema = type({
  'hostname?': 'string',
  'dbname?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
})

export type OptionalPostgresConnectionSchema = typeof OptionalPostgresConnectionSchema.infer

export const OptionalRedshiftConnectionSchema = type({
  'hostname?': 'string',
  'dbname?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
})

export type OptionalRedshiftConnectionSchema = typeof OptionalRedshiftConnectionSchema.infer

export const OptionalBigqueryConnectionSchema = type({
  'project_id?': 'string',
  'timeout_seconds?': 'number.integer',
  'private_key_id?': 'string',
  'private_key?': 'string',
  'client_email?': 'string',
  'client_id?': 'string',
  'auth_uri?': 'string',
  'token_uri?': 'string',
  'auth_provider_x509_cert_url?': 'string',
  'client_x509_cert_url?': 'string',
  'priority?': SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': 'string',
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
})

export type OptionalBigqueryConnectionSchema = typeof OptionalBigqueryConnectionSchema.infer

export const OptionalBigqueryConnectionV1Schema = type({
  'deployment_env_auth_type?': DeploymentEnvironmentAuthTypeSchema,
  'project_id?': 'string',
  'private_key_id?': 'string',
  'private_key?': 'string',
  'client_email?': 'string',
  'client_id?': 'string',
  'auth_uri?': 'string',
  'token_uri?': 'string',
  'auth_provider_x509_cert_url?': 'string',
  'client_x509_cert_url?': 'string',
  'job_execution_timeout_seconds?': 'number.integer',
  'priority?': SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': 'string',
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalBigqueryConnectionV1Schema = typeof OptionalBigqueryConnectionV1Schema.infer

export const OptionalClickHouseConnectionSchema = type({
  'host?': 'string',
  'port?': 'number.integer',
  'database?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalClickHouseConnectionSchema = typeof OptionalClickHouseConnectionSchema.infer

export const OptionalDatabricksConnectionSchema = type({
  'host?': 'string',
  'http_path?': 'string',
  'catalog?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scopes?': 'string[]',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalDatabricksConnectionSchema = typeof OptionalDatabricksConnectionSchema.infer

export const OptionalDatabricksSparkConnectionSchema = type({
  'host?': 'string',
  'method?': MethodSchema,
  'port?': 'number.integer',
  'cluster?': 'string',
  'endpoint?': 'string',
  'driver?': 'string',
  'organization?': 'string',
  'user?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalDatabricksSparkConnectionSchema =
  typeof OptionalDatabricksSparkConnectionSchema.infer

export const OptionalTrinoConnectionSchema = type({
  'host?': 'string',
  'method?': 'string',
  'port?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalTrinoConnectionSchema = typeof OptionalTrinoConnectionSchema.infer

export const OptionalFabricConnectionSchema = type({
  'server?': 'string',
  'database?': 'string',
  'driver?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalFabricConnectionSchema = typeof OptionalFabricConnectionSchema.infer

export const OptionalSynapseConnectionSchema = type({
  'host?': 'string',
  'database?': 'string',
  'driver?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalSynapseConnectionSchema = typeof OptionalSynapseConnectionSchema.infer

export const OptionalApacheSparkConnectionSchema = type({
  'host?': 'string',
  'cluster?': 'string',
  'method?': ConnectionMethodSchema,
  'connect_timeout?': 'number.integer',
  'connect_retries?': 'number.integer',
  'organization?': 'string',
  'user?': 'string',
  'auth?': 'string',
  'kerberos_service_name?': 'string',
  'port?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalApacheSparkConnectionSchema = typeof OptionalApacheSparkConnectionSchema.infer

export const OptionalAthenaConnectionSchema = type({
  'region_name?': 'string',
  'database?': 'string',
  'work_group?': 'string',
  'spark_work_group?': 'string',
  's3_staging_dir?': 'string',
  's3_data_dir?': 'string',
  's3_data_naming?': 'string',
  's3_tmp_table_dir?': 'string',
  'poll_interval?': 'number.integer',
  'num_retries?': 'number.integer',
  'num_boto3_retries?': 'number.integer',
  'num_iceberg_retries?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalAthenaConnectionSchema = typeof OptionalAthenaConnectionSchema.infer

export const OptionalSalesforceConnectionSchema = type({
  'login_url?': 'string',
  'database?': 'string',
  'data_transform_run_timeout?': 'number.integer',
  'auth_type?': SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalSalesforceConnectionSchema = typeof OptionalSalesforceConnectionSchema.infer

export const OptionalTeradataConnectionSchema = type({
  'port?': 'string',
  'tmode?': 'string',
  'host?': 'string',
  'retries?': 'number.integer',
  'request_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OptionalTeradataConnectionSchema = typeof OptionalTeradataConnectionSchema.infer

export const AccountConnectionUpdateBodyRequestSchema = type({
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  'name?': type('string').describe('The name of the connection'),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type AccountConnectionUpdateBodyRequestSchema =
  typeof AccountConnectionUpdateBodyRequestSchema.infer

export const PlanEnumSchema = type
  .enumerated(
    'bc_2027',
    'cancelled',
    'cancelled_2022',
    'cancelled_2025',
    'developer',
    'developer_2022',
    'enterprise',
    'enterprise_2025',
    'enterprise_plus_2025',
    'free',
    'starter_2025',
    'team',
    'team_2022',
    'team_annual',
    'trial',
    'trial_2022',
    'trial_2025',
    'usage_2026',
    'usage_managed_2026',
  )
  .describe(
    '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  )

export type PlanEnumSchema = typeof PlanEnumSchema.infer

export const LockCauseEnumSchema = type(
  "'trial_expired' | 'cancelled' | 'unpaid' | 'provisioned_team_annual' | 'other' | 'migrated' | 'workshop' | 'frozen'",
).describe(
  '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
)

export type LockCauseEnumSchema = typeof LockCauseEnumSchema.infer

export const DefaultLicenseTypeEnumSchema = type(
  "'developer' | 'read_only' | 'analyst' | 'it'",
).describe(
  '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
)

export type DefaultLicenseTypeEnumSchema = typeof DefaultLicenseTypeEnumSchema.infer

export const GroupSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  assign_by_default: 'boolean',
  'sso_mapping_groups?': 'string[]',
})

export type GroupSchema = typeof GroupSchema.infer

export const AccountResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('The name of the account'),
  plan: PlanEnumSchema.describe(
    'The active plan type for the account\n\n* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  ),
  run_slots: type('number.integer').describe('The total number of run slots the account may use'),
  developer_seats: type('number.integer').describe(
    'The total number of developer seats the account may use',
  ),
  it_seats: type('number.integer').describe('The total number of IT seats the account may use'),
  explorer_seats: type('number.integer').describe(
    'The total number of explorer seats the account may use',
  ),
  analyst_seats: type('number.integer').describe(
    'The total number of pre-purchased analyst seats for the account',
  ),
  read_only_seats: type('number.integer').describe(
    'The total number of Read Only seats the account may use',
  ),
  locked: type('boolean').describe('Whether the account is currently locked'),
  lock_reason: type('string').describe('Why the account is locked'),
  lock_cause: LockCauseEnumSchema.describe(
    'Why the account is locked\n\n* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  ),
  unlocked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  pending_cancel: type('boolean').describe('Whether the account is pending cancellation'),
  billing_email_address: type('string').describe(
    'The email address to send billing notifications to',
  ),
  pod_memory_request_mebibytes: type('number.integer').describe(
    'The amount of memory (in MiB) to request for run pods',
  ),
  develop_pod_memory_request_mebibytes: type('number.integer').describe(
    'The amount of memory (in MiB) to request for develop pods',
  ),
  run_duration_limit_seconds: type('number.integer').describe(
    'The maximum duration that a run may is permitted to execute for before it is terminated',
  ),
  queue_limit: type('number.integer').describe(
    'The maximum number of runs that may be queued at once',
  ),
  enterprise_login_slug: type('string').describe('The enterprise login URL, if available'),
  business_critical: type('boolean').describe(
    'Whether this account is on a Business Critical plan',
  ),
  'default_license_type?': DefaultLicenseTypeEnumSchema.describe(
    "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
  ),
  starter_repo_url: type('string').describe(
    'If defined, the URL used to initialize new dbt projects',
  ),
  git_auth_level: 'string',
  identifier: type('string').describe('A globally unique (cross-cell) identifier'),
  trial_end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  static_subdomain: 'string',
  vanity_subdomain: 'string',
  run_locked_until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('(Deprecated)'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('(Deprecated)'),
  copilot_locked_until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When copilot will be enabled again for the account'),
  agent_credit_locked: type('boolean').describe(
    "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
  ),
  account_migration_events: type('unknown[]').describe('(Deprecated)'),
  groups: type(GroupSchema).array().describe('The user groups in the account'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AccountResponseSchema = typeof AccountResponseSchema.infer

export const CustomPaginationSchema = type({
  count: type('number.integer').describe('Number of items in the current page'),
  total_count: type('number.integer').describe('Total number of items'),
})

export type CustomPaginationSchema = typeof CustomPaginationSchema.infer

export const ExtraSchema = type({
  filters: type({ '[string]': 'unknown' }).describe('Filters applied to the request'),
  order_by: type('string').describe('Ordering applied to the request'),
  pagination: CustomPaginationSchema,
})

export type ExtraSchema = typeof ExtraSchema.infer

export const ResponseStatusSchema = type({
  'code?': type('number.integer').describe('HTTP status code'),
  is_success: type('boolean').describe('Whether the request was successful or not'),
  user_message: type('string').describe('End-user friendly success or error message'),
  developer_message: type('string').describe('Developer friendly success or error message'),
})

export type ResponseStatusSchema = typeof ResponseStatusSchema.infer

export const AccountListEnvelopedSchema = type({
  data: type(AccountResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type AccountListEnvelopedSchema = typeof AccountListEnvelopedSchema.infer

export const UserSchema = type({ first_name: 'string', last_name: 'string' })

export type UserSchema = typeof UserSchema.infer

export const Type34eEnumSchema = type('1 | 2 | 3 | 4').describe(
  '* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM',
)

export type Type34eEnumSchema = typeof Type34eEnumSchema.infer

export const PermissionSetEnumSchema = type
  .enumerated(
    'account_admin',
    'account_viewer',
    'admin',
    'analyst',
    'analyst_read',
    'billing_admin',
    'cost_insights_admin',
    'cost_insights_viewer',
    'cost_management_admin',
    'cost_management_viewer',
    'database_admin',
    'developer',
    'fusion_admin',
    'git_admin',
    'job_admin',
    'job_creator',
    'job_runner',
    'job_viewer',
    'manage_marketplace_apps',
    'member',
    'metadata_only',
    'notification_manager',
    'owner',
    'project_creator',
    'readonly',
    'scim_only',
    'security_admin',
    'semantic_layer_only',
    'stakeholder',
    'team_admin',
    'webhooks_only',
  )
  .describe(
    '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
  )

export type PermissionSetEnumSchema = typeof PermissionSetEnumSchema.infer

export const ServiceTokenPermissionSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  service_token_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  all_projects: 'boolean',
  permission_set: PermissionSetEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  writable_environment_categories: type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
})

export type ServiceTokenPermissionSchema = typeof ServiceTokenPermissionSchema.infer

export const AccountScopedPATResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uid?': 'string',
  'name?': 'string',
  'token?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  token_string: 'string',
  last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_identify: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserSchema,
  'type?': Type34eEnumSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata_only?': 'boolean',
  'webhooks_only?': 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  service_token_permissions: type(ServiceTokenPermissionSchema).array(),
})

export type AccountScopedPATResponseSchema = typeof AccountScopedPATResponseSchema.infer

export const AccountScopedPATResponseEnvelopedSchema = type({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
})

export type AccountScopedPATResponseEnvelopedSchema =
  typeof AccountScopedPATResponseEnvelopedSchema.infer

export const AccountScopedPATRotateRequestRequestSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AccountScopedPATRotateRequestRequestSchema =
  typeof AccountScopedPATRotateRequestRequestSchema.infer

export const LicenseTypeSchema = type("'developer' | 'read_only' | 'analyst' | 'it'").describe(
  'An enumeration.',
)

export type LicenseTypeSchema = typeof LicenseTypeSchema.infer

export const AccountUserLicenseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  license_type: LicenseTypeSchema,
})

export type AccountUserLicenseSchema = typeof AccountUserLicenseSchema.infer

export const AccountUserSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  email: type('string').describe('The email address of the user'),
  first_name: type('string').describe('The first name of the user'),
  last_name: type('string').describe('The last name of the user'),
  fullname: type('string').describe('The full name of the user'),
  email_verified: type('boolean').describe('Whether the user has verified their email'),
  license: AccountUserLicenseSchema.describe('The license assigned to the user for the account'),
  'is_active?': type('boolean').describe('A boolean indicating if this user is active'),
  'is_staff?': 'boolean',
  'scim_managed?': type('boolean').describe('Whether the user is managed via SCIM'),
})

export type AccountUserSchema = typeof AccountUserSchema.infer

export const ConnectionTypeEnumSchema = type(
  "'postgres' | 'redshift' | 'snowflake' | 'bigquery' | 'adapter'",
).describe(
  '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
)

export type ConnectionTypeEnumSchema = typeof ConnectionTypeEnumSchema.infer

export const AdapterPrivateLinkPropertiesSchema = type({
  endpoint_type: ConnectionTypeEnumSchema.describe(
    'The type of private link endpoint eligible. Typically ["adapter"]\n\n* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  ),
  'hostname_field?': type('string').describe(
    'The field in the connection schema that contains the hostname',
  ),
  strip_suffix: type('string').describe(
    'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
  ),
})

export type AdapterPrivateLinkPropertiesSchema = typeof AdapterPrivateLinkPropertiesSchema.infer

export const AdapterMetadataSchema = type({
  title: type('string').describe('Brief human-facing name for the adapter'),
  docs_link: type('string').describe('Link to the dbt core docs for this adapter'),
  image_link: 'string',
  'private_link?': AdapterPrivateLinkPropertiesSchema.describe(
    'Private link properties of the adapter; None means PrivateLink is unsupported',
  ),
})

export type AdapterMetadataSchema = typeof AdapterMetadataSchema.infer

export const FieldGroupSchema = type({ name: 'string', members: 'string[]' })

export type FieldGroupSchema = typeof FieldGroupSchema.infer

export const SchemaSchema = type({
  'field_order?': type('string[]').describe('The field order for display in the UI'),
  'field_groups?': type(FieldGroupSchema)
    .array()
    .describe('Specification of how certain fields should be grouped'),
})

export type SchemaSchema = typeof SchemaSchema.infer

export const AdapterSchema = type({
  metadata: AdapterMetadataSchema.describe('High level information about the adapter'),
  'connection?': SchemaSchema.describe('The set of connection-level fields for this adapter'),
  'credential?': SchemaSchema.describe('The set of credential-level fields for this adapter'),
  'platform_metadata_credentials?': SchemaSchema.describe(
    'The set of platform metadata credential-level fields for this adapter',
  ),
  'analytics_credentials?': SchemaSchema.describe(
    'The set of analytics credentials fields for this adapter',
  ),
  'semantic_layer_credentials?': SchemaSchema.describe(
    'The set of semantic layer credential-level fields for this adapter',
  ),
  'cost_insights_config?': SchemaSchema.describe(
    'The set of cost insights configuration fields for this adapter',
  ),
})

export type AdapterSchema = typeof AdapterSchema.infer

export const AdapterConfigSchemaSchema = type({})

export type AdapterConfigSchemaSchema = typeof AdapterConfigSchemaSchema.infer

export const AdapterSchemaResponseSchema = type({ 'adapter?': AdapterSchema })

export type AdapterSchemaResponseSchema = typeof AdapterSchemaResponseSchema.infer

export const AdapterSchemaResponseEnvelopedSchema = type({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
})

export type AdapterSchemaResponseEnvelopedSchema = typeof AdapterSchemaResponseEnvelopedSchema.infer

export const AdapterVersionEnumSchema = type(
  "'apache_spark_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'trino_v0' | 'snowflake_v0' | 'bigquery_v0' | 'bigquery_v1' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'synapse_v0' | 'fabric_v0' | 'athena_v0' | 'teradata_v0' | 'clickhouse_v0'",
).describe(
  '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
)

export type AdapterVersionEnumSchema = typeof AdapterVersionEnumSchema.infer

export const All597EnumSchema = type('false')

export type All597EnumSchema = typeof All597EnumSchema.infer

export const All61dEnumSchema = type('true')

export type All61dEnumSchema = typeof All61dEnumSchema.infer

export const SelectionEnumSchema = type("'all'")

export type SelectionEnumSchema = typeof SelectionEnumSchema.infer

export const StatusEnumSchema = type("'complete' | 'partial'")

export type StatusEnumSchema = typeof StatusEnumSchema.infer

export const StopReasonEnumSchema = type("'request_limit'")

export type StopReasonEnumSchema = typeof StopReasonEnumSchema.infer

export const AllEnvironmentOverridesResourceSchema = type({
  selection: SelectionEnumSchema,
  status: StatusEnumSchema,
  processed_environment_count: 'number.integer',
  changed_environment_count: 'number.integer',
  unchanged_environment_count: 'number.integer',
  skipped_environment_count: 'number.integer',
  remaining_environment_count: type('number.integer').describe(
    "Matching environments still after this request's slice when it committed.",
  ),
  stop_reason: type(StopReasonEnumSchema)
    .or('null')
    .describe('request_limit when more environments remain; null when complete.'),
  next_cursor: type('string | null').describe(
    'Resume with the identical all-mode selection and action.',
  ),
})

export type AllEnvironmentOverridesResourceSchema =
  typeof AllEnvironmentOverridesResourceSchema.infer

export const AnalyticsCredentialsDeleteSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the deleted credentials'),
})

export type AnalyticsCredentialsDeleteSchema = typeof AnalyticsCredentialsDeleteSchema.infer

export const AnalyticsCredentialsDeleteResponseSchema = type({
  'status?': StatusSchema,
  data: AnalyticsCredentialsDeleteSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type AnalyticsCredentialsDeleteResponseSchema =
  typeof AnalyticsCredentialsDeleteResponseSchema.infer

export const AnalyticsCredentialsDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID for the credential'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the associated account'),
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Connection ID'),
  adapter_version: type('string').describe('The adapter version'),
  config: AdapterConfigSchemaSchema.describe(
    'The adapter-specific configuration for the credentials',
  ),
})

export type AnalyticsCredentialsDetailSchema = typeof AnalyticsCredentialsDetailSchema.infer

export const AnalyticsCredentialsDetailResponseSchema = type({
  'status?': StatusSchema,
  data: AnalyticsCredentialsDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type AnalyticsCredentialsDetailResponseSchema =
  typeof AnalyticsCredentialsDetailResponseSchema.infer

export const AnalyticsCredentialsListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID for the credential'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the associated account'),
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Connection ID'),
  adapter_version: type('string').describe('The adapter version'),
})

export type AnalyticsCredentialsListSchema = typeof AnalyticsCredentialsListSchema.infer

export const V3RequestParamsSchema = type({}).describe(
  'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
)

export type V3RequestParamsSchema = typeof V3RequestParamsSchema.infer

export const V3ResponsePaginationSchema = type({
  count: 'number.integer',
  total_count: 'number.integer',
})

export type V3ResponsePaginationSchema = typeof V3ResponsePaginationSchema.infer

export const V3ResponseExtraDataSchema = type({
  'filters?': V3RequestParamsSchema,
  'order_by?': 'string | string[]',
  pagination: V3ResponsePaginationSchema,
})

export type V3ResponseExtraDataSchema = typeof V3ResponseExtraDataSchema.infer

export const AnalyticsCredentialsListResponseSchema = type({
  'status?': StatusSchema,
  data: type(AnalyticsCredentialsListSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type AnalyticsCredentialsListResponseSchema =
  typeof AnalyticsCredentialsListResponseSchema.infer

export const AssignGroupsRequestRequestSchema = type({
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'desired_group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'add_group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'remove_group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type AssignGroupsRequestRequestSchema = typeof AssignGroupsRequestRequestSchema.infer

export const AuditLogBulkExportDownloadResponseSchema = type({ 'download_url?': 'string' })

export type AuditLogBulkExportDownloadResponseSchema =
  typeof AuditLogBulkExportDownloadResponseSchema.infer

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = type({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportDownloadResponseEnvelopedSchema =
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema.infer

export const AuditLogBulkExportStatusResponseSchema = type({ 'is_running?': 'boolean' })

export type AuditLogBulkExportStatusResponseSchema =
  typeof AuditLogBulkExportStatusResponseSchema.infer

export const AuditLogBulkExportStatusResponseEnvelopedSchema = type({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportStatusResponseEnvelopedSchema =
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema.infer

export const AuditLogStartBulkExportResponseSchema = type({ 'job_id?': 'string' })

export type AuditLogStartBulkExportResponseSchema =
  typeof AuditLogStartBulkExportResponseSchema.infer

export const AuditLogStartBulkExportResponseEnvelopedSchema = type({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogStartBulkExportResponseEnvelopedSchema =
  typeof AuditLogStartBulkExportResponseEnvelopedSchema.infer

export const AvailabilityEnumSchema = type("'available' | 'empty' | 'unavailable'")

export type AvailabilityEnumSchema = typeof AvailabilityEnumSchema.infer

export const BaseConnectionV3Schema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  type: ConnectionTypeEnumSchema,
  'adapter_version?': AdapterVersionEnumSchema,
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
})

export type BaseConnectionV3Schema = typeof BaseConnectionV3Schema.infer

export const BaseConnectionV3ResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the connection is associated with'),
  'name?': type('string').describe('The name of the connection'),
  'type?': ConnectionTypeEnumSchema,
  'adapter_version?': AdapterVersionEnumSchema,
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  oauth_redirect_uri: type('string').describe(
    'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
  ),
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type BaseConnectionV3ResponseSchema = typeof BaseConnectionV3ResponseSchema.infer

export const BaseConnectionV3EnvelopedSchema = type({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3EnvelopedSchema = typeof BaseConnectionV3EnvelopedSchema.infer

export const BaseConnectionV3ListEnvelopedSchema = type({
  data: type(BaseConnectionV3ResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3ListEnvelopedSchema = typeof BaseConnectionV3ListEnvelopedSchema.infer

export const BaseConnectionV3RequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the connection is associated with'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
})

export type BaseConnectionV3RequestSchema = typeof BaseConnectionV3RequestSchema.infer

export const BasisEnumSchema = type("'effective'")

export type BasisEnumSchema = typeof BasisEnumSchema.infer

export const BigqueryCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  schema: 'string',
  target_name: 'string',
  '_refresh_token?': 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type BigqueryCredentialsSchema = typeof BigqueryCredentialsSchema.infer

export const BigqueryCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_refresh_token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type BigqueryCredentialsRequestSchema = typeof BigqueryCredentialsRequestSchema.infer

export const BlockedReasonEnumSchema = type("'not_legacy' | 'no_develop_access' | 'unavailable'")

export type BlockedReasonEnumSchema = typeof BlockedReasonEnumSchema.infer

export const BulkPutErrorResponseSchema = type({ 'reason?': 'string' })

export type BulkPutErrorResponseSchema = typeof BulkPutErrorResponseSchema.infer

export const BulkPutErrorResponseEnvelopedSchema = type({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutErrorResponseEnvelopedSchema = typeof BulkPutErrorResponseEnvelopedSchema.infer

export const BulkPutSuccessResponseSchema = type({
  'message?': 'string',
  'new_var_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'deleted_var_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'failures?': type('unknown').describe('Map of environment name to failure reason.'),
})

export type BulkPutSuccessResponseSchema = typeof BulkPutSuccessResponseSchema.infer

export const BulkPutSuccessResponseEnvelopedSchema = type({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutSuccessResponseEnvelopedSchema =
  typeof BulkPutSuccessResponseEnvelopedSchema.infer

export const CohortEnumSchema = type("'baseline_legacy'")

export type CohortEnumSchema = typeof CohortEnumSchema.infer

export const ComplianceCountsResourceSchema = type({
  total: 'number.integer',
  compliant: 'number.integer',
  non_compliant: 'number.integer',
})

export type ComplianceCountsResourceSchema = typeof ComplianceCountsResourceSchema.infer

export const ScopeEnumSchema = type("'account' | 'project'")

export type ScopeEnumSchema = typeof ScopeEnumSchema.infer

export const ComplianceSummaryResourceSchema = type({
  basis: BasisEnumSchema.describe('Compliance uses effective execution versions after overrides.'),
  scope: ScopeEnumSchema.describe('Scope of readable resources included in these counts.'),
  projects: ComplianceCountsResourceSchema,
  environments: ComplianceCountsResourceSchema,
  jobs: ComplianceCountsResourceSchema,
})

export type ComplianceSummaryResourceSchema = typeof ComplianceSummaryResourceSchema.infer

export const ServiceTokenTypeSchema = type('1 | 2 | 3 | 4').describe('An enumeration.')

export type ServiceTokenTypeSchema = typeof ServiceTokenTypeSchema.infer

export const CreateAccountScopedPATSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the service token is associated with'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': ServiceTokenTypeSchema,
  uid: type('string').describe('The unique identifier for the service token'),
  name: type('string').describe('The name of the service token'),
  state: type('number.integer').describe(
    'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'token?': type('string').describe('The hashed token secret'),
  token_string: type('string').describe('The full token string used to authenticate clients'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token stops authenticating. Null means it never expires.'),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated.'),
  'last_identify?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated.'),
  'user?': type({}).describe('Deprecated.'),
  'service_token_permissions?': type(type({})).array().describe('Deprecated.'),
  'semantic_layer_credentials?': type(type({})).array().describe('Deprecated.'),
  'metadata_only?': type('boolean').describe('Deprecated.'),
  'webhooks_only?': type('boolean').describe('Deprecated.'),
})

export type CreateAccountScopedPATSchema = typeof CreateAccountScopedPATSchema.infer

export const CreateAccountScopedPATBodyTypeEnumSchema = type('1 | 2')

export type CreateAccountScopedPATBodyTypeEnumSchema =
  typeof CreateAccountScopedPATBodyTypeEnumSchema.infer

export const CreateAccountScopedPATBodyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': CreateAccountScopedPATBodyTypeEnumSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
  ),
}).describe('Request body for creating an account-scoped personal access token.')

export type CreateAccountScopedPATBodyRequestSchema =
  typeof CreateAccountScopedPATBodyRequestSchema.infer

export const CreateAnalyticsCredentialBodyRequestSchema = type({
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Connection ID'),
  'config?': type({}).describe('The adapter-specific configuration for the credentials'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('Analytics credentials for a connection.')

export type CreateAnalyticsCredentialBodyRequestSchema =
  typeof CreateAnalyticsCredentialBodyRequestSchema.infer

export const CreateEnvironmentVariableValuesBodySchema = type({
  new_name: type('string').describe('Name of the variable to create.'),
  'project?': type('string').describe('The project-wide default value.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['new_name', 'project'].includes(key) ||
        type('string | null')
          .describe(
            'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          )
          .allows(value),
    ),
  )
  .describe('A new variable, keyed by `new_name`, and its value per environment name.')

export type CreateEnvironmentVariableValuesBodySchema =
  typeof CreateEnvironmentVariableValuesBodySchema.infer

export const CreateEnvironmentVariablesBulkBodyRequestSchema = type({
  env_var: type(type(CreateEnvironmentVariableValuesBodySchema).array()).or(
    CreateEnvironmentVariableValuesBodySchema,
  ),
  '+': 'reject',
}).describe('One variable, or a list of variables, to create.')

export type CreateEnvironmentVariablesBulkBodyRequestSchema =
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema.infer

export const CreateGroupBodyRequestSchema = type({
  name: 'string',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Defaults to the account in the path.'),
  'state?': type('number.integer').describe('1 is active, 2 deletes the group.'),
  'assign_by_default?': 'boolean',
  'sso_mapping_groups?': 'string[]',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  '+': 'reject',
}).describe('A permission group.')

export type CreateGroupBodyRequestSchema = typeof CreateGroupBodyRequestSchema.infer

export const IPRestrictionTypeSchema = type('1 | 2').describe('An enumeration.')

export type IPRestrictionTypeSchema = typeof IPRestrictionTypeSchema.infer

export const IPRestrictionCidrBodySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cidr: 'string',
  'enabled?': 'boolean',
  'state?': type('number.integer').describe('1 keeps the range, 2 deletes it.'),
  'ip_restriction_rule_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'cidr_ipv6?': type('string').describe('Read-only, ignored.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-only, ignored.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('A CIDR range in an IP restriction rule. Include `id` to update an existing range.')

export type IPRestrictionCidrBodySchema = typeof IPRestrictionCidrBodySchema.infer

export const CreateIPRestrictionBodyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: IPRestrictionTypeSchema.describe('1 allows the ranges, 2 denies them.'),
  'description?': 'string',
  'rule_set_enabled?': 'boolean',
  'cidrs?': type(IPRestrictionCidrBodySchema).array(),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'ip_restriction_rule_set_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'state?': type('number.integer').describe('Read-only, ignored.'),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'enabled_for_service_tokens?': type('boolean').describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('An IP restriction rule and its CIDR ranges.')

export type CreateIPRestrictionBodyRequestSchema = typeof CreateIPRestrictionBodyRequestSchema.infer

export const CreateManagedRepositoryRequestRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type CreateManagedRepositoryRequestRequestSchema =
  typeof CreateManagedRepositoryRequestRequestSchema.infer

export const GroupMemberComponentSchema = type({
  value: type('string').describe('The ID of the member'),
  display: type('string').describe('The display name of the member'),
})

export type GroupMemberComponentSchema = typeof GroupMemberComponentSchema.infer

export const CreateOrReplaceGroupSCIMRequestRequestSchema = type({
  schemas: type('string[]').describe('The SCIM schema of the request'),
  'externalId?': type('string').describe('The external ID of the group'),
  displayName: type('string').describe('The display name of the group'),
  'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type CreateOrReplaceGroupSCIMRequestRequestSchema =
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema.infer

export const CreateProfileBodyRequestSchema = type({
  key: type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the connection'),
  credentials_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the credentials'),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('A profile: a connection, credentials and optional extended attributes.')

export type CreateProfileBodyRequestSchema = typeof CreateProfileBodyRequestSchema.infer

export const CreateSCIMConfigurationRequestRequestSchema = type({
  enabled: 'boolean',
  manual_updates_allowed: 'boolean',
  'scim_controlled_license_type?': 'boolean',
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type CreateSCIMConfigurationRequestRequestSchema =
  typeof CreateSCIMConfigurationRequestRequestSchema.infer

export const CreateSCIMTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  token_string: 'string',
})

export type CreateSCIMTokenSchema = typeof CreateSCIMTokenSchema.infer

export const CreateSCIMTokenRequestRequestSchema = type({ name: 'string', '+': 'reject' }).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type CreateSCIMTokenRequestRequestSchema = typeof CreateSCIMTokenRequestRequestSchema.infer

export const PredefinedPermissionSetSchema = type
  .enumerated(
    'account_admin',
    'account_viewer',
    'admin',
    'analyst',
    'analyst_read',
    'billing_admin',
    'cost_insights_admin',
    'cost_insights_viewer',
    'cost_management_admin',
    'cost_management_viewer',
    'database_admin',
    'developer',
    'fusion_admin',
    'git_admin',
    'job_admin',
    'job_creator',
    'job_runner',
    'job_viewer',
    'manage_marketplace_apps',
    'member',
    'metadata_only',
    'notification_manager',
    'owner',
    'project_creator',
    'readonly',
    'scim_only',
    'security_admin',
    'semantic_layer_only',
    'stakeholder',
    'team_admin',
    'webhooks_only',
  )
  .describe('An enumeration.')

export type PredefinedPermissionSetSchema = typeof PredefinedPermissionSetSchema.infer

export const ServiceTokenPermissionGrantSchema = type({
  permission_set: PredefinedPermissionSetSchema,
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
    ),
  'writable_environment_categories?': type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
})

export type ServiceTokenPermissionGrantSchema = typeof ServiceTokenPermissionGrantSchema.infer

export const CreateServiceTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the service token is associated with'),
  uid: type('string').describe('The unique identifier for the service token'),
  name: type('string').describe('The name of the service token'),
  state: type('number.integer').describe(
    'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'permission_grants?': type(ServiceTokenPermissionGrantSchema)
    .array()
    .describe('The permissions to be assigned to the service token'),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the service token was last used'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token stops authenticating. Null means it never expires.'),
  'semantic_layer_credentials?': type(type({})).array(),
  'metadata_only?': type('boolean').describe(
    'Deprecated. Use the metadata_only permission set instead.',
  ),
  'webhooks_only?': 'boolean',
  'service_principal_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The service principal the token acts as, if any.'),
  'is_expired?': 'boolean',
  'token?': type('string').describe('The hashed token secret'),
  token_string: type('string').describe('The full token string used to authenticate clients'),
  'last_identify?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': type({}),
  'type?': ServiceTokenTypeSchema,
  'service_token_permissions?': type(type({})).array(),
})

export type CreateServiceTokenSchema = typeof CreateServiceTokenSchema.infer

export const CreateServiceTokenRequestRequestSchema = type({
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
    ),
  'metadata_only?': type('boolean').describe(
    'Deprecated. Use the metadata_only permission set instead.',
  ),
  'webhooks_only?': 'boolean',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type CreateServiceTokenRequestRequestSchema =
  typeof CreateServiceTokenRequestRequestSchema.infer

export const SubscriptionSchema = type({
  'id?': 'string',
  name: type('string').describe('Webhook name'),
  'description?': type('string').describe('Webhook description'),
  event_types: type('unknown[]').describe(
    'Event types that trigger this webhook. Must not be empty.',
  ),
  'job_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
  client_url: type('string').describe('Endpoint where events are sent'),
  active: type('boolean').describe('Whether or not this Webhook is currently active'),
  'http_status_code?': type('string').describe(
    'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
  ),
  'dispatched_at?': type('string').describe('Timestamp of when the webhook was last dispatched.'),
  'deactivate_reason?': type('string').describe('Reason for deactivation'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_identifier?': 'string',
})

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const WebhookResponseStatusSchema = type({ code: 'number.integer' })

export type WebhookResponseStatusSchema = typeof WebhookResponseStatusSchema.infer

export const CreateSubscriptionResponseEnvelopeSchema = type({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type CreateSubscriptionResponseEnvelopeSchema =
  typeof CreateSubscriptionResponseEnvelopeSchema.infer

export const UserNameComponentSchema = type({
  'givenName?': type('string').describe('The given name of the user'),
  'familyName?': type('string').describe('The family name of the user'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type UserNameComponentSchema = typeof UserNameComponentSchema.infer

export const UserEmailComponentSchema = type({
  'value?': type('string').describe('The email address of the user'),
  'primary?': type('boolean').describe(
    'Whether the email address is the primary email address of the user',
  ),
  'type?': type('string').describe('The type of the email address'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type UserEmailComponentSchema = typeof UserEmailComponentSchema.infer

export const CustomAttributesComponentSchema = type({
  licenseType: LicenseTypeSchema.describe('The license type of the user'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type CustomAttributesComponentSchema = typeof CustomAttributesComponentSchema.infer

export const CreateUserSCIMRequestRequestSchema = type({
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
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type CreateUserSCIMRequestRequestSchema = typeof CreateUserSCIMRequestRequestSchema.infer

export const PostgresCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  default_schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type PostgresCredentialsRequestSchema = typeof PostgresCredentialsRequestSchema.infer

export const RedshiftCredentialsAuthTypeEnumSchema = type("'password' | 'external_oauth'").describe(
  '* `password` - PASSWORD\n* `external_oauth` - OAUTH',
)

export type RedshiftCredentialsAuthTypeEnumSchema =
  typeof RedshiftCredentialsAuthTypeEnumSchema.infer

export const RedshiftCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  'username?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  default_schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type RedshiftCredentialsRequestSchema = typeof RedshiftCredentialsRequestSchema.infer

export const SnowflakeCredentialsAuthTypeEnumSchema = type(
  "'password' | 'keypair' | 'sso' | 'external_oauth'",
).describe(
  '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
)

export type SnowflakeCredentialsAuthTypeEnumSchema =
  typeof SnowflakeCredentialsAuthTypeEnumSchema.infer

export const SnowflakeCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'role?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'database?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'warehouse?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_refresh_token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'private_key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'private_key_passphrase?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type SnowflakeCredentialsRequestSchema = typeof SnowflakeCredentialsRequestSchema.infer

export const EncryptedJSONValueRequestSchema = type({
  '_ciphertext?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type EncryptedJSONValueRequestSchema = typeof EncryptedJSONValueRequestSchema.infer

export const DbtAdapterCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'credential_details?': EncryptedJSONValueRequestSchema,
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type DbtAdapterCredentialsRequestSchema = typeof DbtAdapterCredentialsRequestSchema.infer

export const CredentialsRequestRequestSchema = type(
  type(
    type(
      type(type(PostgresCredentialsRequestSchema).and({ type: "'postgres'" })).or(
        type(RedshiftCredentialsRequestSchema).and({ type: "'redshift'" }),
      ),
    ).or(type(SnowflakeCredentialsRequestSchema).and({ type: "'snowflake'" })),
  ).or(type(BigqueryCredentialsRequestSchema).and({ type: "'bigquery'" })),
).or(type(DbtAdapterCredentialsRequestSchema).and({ type: "'adapter'" }))

export type CredentialsRequestRequestSchema = typeof CredentialsRequestRequestSchema.infer

export const PostgresCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  username: 'string',
  default_schema: 'string',
  target_name: 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type PostgresCredentialsSchema = typeof PostgresCredentialsSchema.infer

export const RedshiftCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  'username?': 'string',
  default_schema: 'string',
  target_name: 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type RedshiftCredentialsSchema = typeof RedshiftCredentialsSchema.infer

export const SnowflakeCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: 'string',
  'user?': 'string',
  target_name: 'string',
  'role?': 'string',
  'database?': 'string',
  'warehouse?': 'string',
  '_refresh_token?': 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type SnowflakeCredentialsSchema = typeof SnowflakeCredentialsSchema.infer

export const DbtAdapterCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  target_name: 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
})

export type DbtAdapterCredentialsSchema = typeof DbtAdapterCredentialsSchema.infer

export const CredentialsResponseSchema = type(
  type(
    type(
      type(type(PostgresCredentialsSchema).and({ type: "'postgres'" })).or(
        type(RedshiftCredentialsSchema).and({ type: "'redshift'" }),
      ),
    ).or(type(SnowflakeCredentialsSchema).and({ type: "'snowflake'" })),
  ).or(type(BigqueryCredentialsSchema).and({ type: "'bigquery'" })),
).or(type(DbtAdapterCredentialsSchema).and({ type: "'adapter'" }))

export type CredentialsResponseSchema = typeof CredentialsResponseSchema.infer

export const CredentialsResponseEnvelopedSchema = type({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseEnvelopedSchema = typeof CredentialsResponseEnvelopedSchema.infer

export const CredentialsResponseListSchema = type(
  type(
    type(
      type(type(PostgresCredentialsSchema).and({ type: "'postgres'" })).or(
        type(RedshiftCredentialsSchema).and({ type: "'redshift'" }),
      ),
    ).or(type(SnowflakeCredentialsSchema).and({ type: "'snowflake'" })),
  ).or(type(BigqueryCredentialsSchema).and({ type: "'bigquery'" })),
).or(type(DbtAdapterCredentialsSchema).and({ type: "'adapter'" }))

export type CredentialsResponseListSchema = typeof CredentialsResponseListSchema.infer

export const CredentialsResponseListEnvelopedSchema = type({
  data: type(CredentialsResponseListSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseListEnvelopedSchema =
  typeof CredentialsResponseListEnvelopedSchema.infer

export const ResponseDataSchema = type({
  message: 'string',
  new_var_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'failures?': type('unknown').describe(
    'This field will detail specific failures within a single environment variable you are attempting to create.',
  ),
})

export type ResponseDataSchema = typeof ResponseDataSchema.infer

export const CustomEnvironmentVariableBulkResponseSchema = type({
  'status?': 'string',
  'status_code?': 'number.integer',
  'key_name?': 'string',
  'data?': ResponseDataSchema,
})

export type CustomEnvironmentVariableBulkResponseSchema =
  typeof CustomEnvironmentVariableBulkResponseSchema.infer

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = type({
  'status?': 'string',
  'status_code?': 'number.integer',
  'key_name?': 'string',
  'reason?': 'string',
})

export type CustomEnvironmentVariableBulkResponseFailResponseSchema =
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema.infer

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = type({
  data: type(CustomEnvironmentVariableBulkResponseFailResponseSchema).array(),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema =
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema.infer

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = type({
  data: type(CustomEnvironmentVariableBulkResponseSchema).array(),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseListEnvelopedSchema =
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema.infer

export const CustomEnvironmentVariableTypeEnumSchema = type(
  "'project' | 'environment' | 'job' | 'user'",
).describe('* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user')

export type CustomEnvironmentVariableTypeEnumSchema =
  typeof CustomEnvironmentVariableTypeEnumSchema.infer

export const Type76eEnumSchema = type("'development' | 'deployment'").describe(
  '* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT',
)

export type Type76eEnumSchema = typeof Type76eEnumSchema.infer

export const DeploymentTypeEnumSchema = type("'production' | 'staging'").describe(
  '* `production` - production\n* `staging` - staging',
)

export type DeploymentTypeEnumSchema = typeof DeploymentTypeEnumSchema.infer

export const EnvironmentV3Schema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the environment is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the environment is associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').describe('The name of the environment'),
  dbt_version: type('string').describe('The default dbt Version to use for this environment'),
  type: Type76eEnumSchema,
  use_custom_branch: 'boolean',
  'custom_branch?': 'string',
  supports_docs: 'boolean',
  'deployment_type?': DeploymentTypeEnumSchema,
  'enable_model_query_history?': 'boolean',
  'enable_dbt_state?': 'boolean',
  enable_dbt_state_model_lock: 'boolean',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'primary_profile_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the primary profile for this environment'),
})

export type EnvironmentV3Schema = typeof EnvironmentV3Schema.infer

export const CustomEnvironmentVariableResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'type?': CustomEnvironmentVariableTypeEnumSchema,
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'job_definition_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'display_value?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  environment: EnvironmentV3Schema,
})

export type CustomEnvironmentVariableResponseSchema =
  typeof CustomEnvironmentVariableResponseSchema.infer

export const CustomEnvironmentVariableEnvelopedSchema = type({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableEnvelopedSchema =
  typeof CustomEnvironmentVariableEnvelopedSchema.infer

export const CustomEnvironmentVariableRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'job_definition_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
})

export type CustomEnvironmentVariableRequestSchema =
  typeof CustomEnvironmentVariableRequestSchema.infer

export const DbtAdapterResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'adapter_version?': AdapterVersionEnumSchema,
  'metadata_json?': 'unknown',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DbtAdapterResponseSchema = typeof DbtAdapterResponseSchema.infer

export const DbtAdapterEnvelopedSchema = type({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
})

export type DbtAdapterEnvelopedSchema = typeof DbtAdapterEnvelopedSchema.infer

export const DbtAdapterRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  adapter_version: AdapterVersionEnumSchema,
  metadata_json: 'unknown',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
})

export type DbtAdapterRequestSchema = typeof DbtAdapterRequestSchema.infer

export const DeleteSubscriptionResponseDataSchema = type({ id: 'string' })

export type DeleteSubscriptionResponseDataSchema = typeof DeleteSubscriptionResponseDataSchema.infer

export const DeleteSubscriptionResponseStatusSchema = type({
  code: 'number.integer',
  is_success: 'boolean',
})

export type DeleteSubscriptionResponseStatusSchema =
  typeof DeleteSubscriptionResponseStatusSchema.infer

export const DeleteSubscriptionResponseEnvelopeSchema = type({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
})

export type DeleteSubscriptionResponseEnvelopeSchema =
  typeof DeleteSubscriptionResponseEnvelopeSchema.infer

export const DeployKeySchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  public_key: 'string',
  'state?': type('number.integer').describe('(Deprecated)'),
})

export type DeployKeySchema = typeof DeployKeySchema.infer

export const DetailAccountUserResponseSchema = type({
  'status?': StatusSchema,
  data: AccountUserSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailAccountUserResponseSchema = typeof DetailAccountUserResponseSchema.infer

export const DetailCreateAccountScopedPATResponseSchema = type({
  'status?': StatusSchema,
  data: CreateAccountScopedPATSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailCreateAccountScopedPATResponseSchema =
  typeof DetailCreateAccountScopedPATResponseSchema.infer

export const DetailCreateSCIMTokenResponseSchema = type({
  'status?': StatusSchema,
  data: CreateSCIMTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailCreateSCIMTokenResponseSchema = typeof DetailCreateSCIMTokenResponseSchema.infer

export const DetailCreateServiceTokenResponseSchema = type({
  'status?': StatusSchema,
  data: CreateServiceTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailCreateServiceTokenResponseSchema =
  typeof DetailCreateServiceTokenResponseSchema.infer

export const FavoriteAssetSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
    ),
  'environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The environment ID the favorited asset is associated with'),
  asset_id: type('string').describe('The asset ID of the favorited asset'),
  name: type('string').describe('The name of the favorited asset'),
  platform: type('string').describe('The platform of the favorited asset'),
  'asset_type?': type('string').describe('The resource type of the favorited asset'),
})

export type FavoriteAssetSchema = typeof FavoriteAssetSchema.infer

export const DetailFavoriteAssetResponseSchema = type({
  'status?': StatusSchema,
  data: FavoriteAssetSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailFavoriteAssetResponseSchema = typeof DetailFavoriteAssetResponseSchema.infer

export const GithubApplicationSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  app_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  github_base_url: 'string',
  github_api_url: 'string',
  'install_url?': 'string',
  client_id: 'string',
  oauth_redirect_uri: 'string',
  'private_link_endpoint_id?': 'string',
})

export type GithubApplicationSchema = typeof GithubApplicationSchema.infer

export const DetailGithubApplicationResponseSchema = type({
  'status?': StatusSchema,
  data: GithubApplicationSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailGithubApplicationResponseSchema =
  typeof DetailGithubApplicationResponseSchema.infer

export const MetaComponentSchema = type({
  resourceType: type('string').describe('The resource type of the metadata'),
  location: type('string').describe('The location of the resource'),
  'created?': type('string').describe('The date and time the resource was created'),
  'lastModified?': type('string').describe('The date and time the resource was last modified'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type MetaComponentSchema = typeof MetaComponentSchema.infer

export const GroupSCIMSchema = type({
  id: type('string').describe('The ID of the group'),
  'externalId?': type('string').describe('The external ID of the group'),
  displayName: type('string').describe('The display name of the group'),
  'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
  meta: MetaComponentSchema.describe('The metadata of the group'),
  'schemas?': 'unknown[]',
})

export type GroupSCIMSchema = typeof GroupSCIMSchema.infer

export const DetailGroupSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: GroupSCIMSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailGroupSCIMResponseSchema = typeof DetailGroupSCIMResponseSchema.infer

export const LineageIntegrationSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The integration's ID"),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the integration is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the integration is associated with'),
  name: type('string').describe('The name of the integration'),
})

export type LineageIntegrationSchema = typeof LineageIntegrationSchema.infer

export const DetailLineageIntegrationResponseSchema = type({
  'status?': StatusSchema,
  data: LineageIntegrationSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailLineageIntegrationResponseSchema =
  typeof DetailLineageIntegrationResponseSchema.infer

export const SCIMConfigSchema = type({
  enabled: 'boolean',
  manual_updates_allowed: 'boolean',
  scim_controlled_license_type: 'boolean',
})

export type SCIMConfigSchema = typeof SCIMConfigSchema.infer

export const DetailSCIMConfigResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMConfigSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailSCIMConfigResponseSchema = typeof DetailSCIMConfigResponseSchema.infer

export const SCIMListSchema = type({
  'schemas?': type('string[]').describe('The SCIM schema of the response'),
  totalResults: type('number.integer').describe('The total number of results'),
  startIndex: type('number.integer').describe('The start index of the results'),
  itemsPerPage: type('number.integer').describe('The number of results per page'),
  Resources: type('unknown[]').describe('The list of resources'),
})

export type SCIMListSchema = typeof SCIMListSchema.infer

export const DetailSCIMListResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMListSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailSCIMListResponseSchema = typeof DetailSCIMListResponseSchema.infer

export const SCIMSchemaExtensionSchema = type({
  schema: type('string').describe('The URI of an extension schema supported by the resource type'),
  required: type('boolean').describe(
    'Whether the extension schema is required for the resource type',
  ),
})

export type SCIMSchemaExtensionSchema = typeof SCIMSchemaExtensionSchema.infer

export const SCIMResourceTypeSchema = type({
  'schemas?': type('string[]').describe('The SCIM schema of the resource type'),
  id: type('string').describe('The ID of the resource type'),
  name: type('string').describe('The name of the resource type'),
  endpoint: type('string').describe('The endpoint to access the resource type'),
  description: type('string').describe('The description of the resource type'),
  schema: type('string').describe('The schema of the resource type'),
  'schemaExtensions?': type(SCIMSchemaExtensionSchema)
    .array()
    .describe('The extension schemas supported by the resource type'),
  meta: MetaComponentSchema.describe('The metadata of the resource type'),
})

export type SCIMResourceTypeSchema = typeof SCIMResourceTypeSchema.infer

export const DetailSCIMResourceTypeResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMResourceTypeSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailSCIMResourceTypeResponseSchema = typeof DetailSCIMResourceTypeResponseSchema.infer

export const SCIMTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SCIMTokenSchema = typeof SCIMTokenSchema.infer

export const DetailSCIMTokenResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailSCIMTokenResponseSchema = typeof DetailSCIMTokenResponseSchema.infer

export const ServiceTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the service token is associated with'),
  uid: type('string').describe('The unique identifier for the service token'),
  name: type('string').describe('The name of the service token'),
  state: type('number.integer').describe(
    'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'permission_grants?': type(ServiceTokenPermissionGrantSchema)
    .array()
    .describe('The permissions to be assigned to the service token'),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the service token was last used'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token stops authenticating. Null means it never expires.'),
  'semantic_layer_credentials?': type(type({}))
    .array()
    .describe('The semantic layer credentials associated with the service token'),
  'metadata_only?': type('boolean').describe(
    'Deprecated. Use the metadata_only permission set instead.',
  ),
  'webhooks_only?': 'boolean',
  'service_principal_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The service principal the token acts as, if any.'),
  'is_expired?': 'boolean',
})

export type ServiceTokenSchema = typeof ServiceTokenSchema.infer

export const DetailServiceTokenResponseSchema = type({
  'status?': StatusSchema,
  data: ServiceTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailServiceTokenResponseSchema = typeof DetailServiceTokenResponseSchema.infer

export const UserGroupComponentSchema = type({
  id: type('string').describe('The ID of the group'),
  'externalId?': type('string').describe('The external ID of the group'),
  displayName: type('string').describe('The display name of the group'),
  'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
  meta: MetaComponentSchema.describe('The metadata of the group'),
  'schemas?': 'unknown[]',
  value: type('string').describe('The ID of the group'),
  display: type('string').describe('The display name of the group'),
})

export type UserGroupComponentSchema = typeof UserGroupComponentSchema.infer

export const UserSCIMSchema = type({
  id: type('string').describe('The unique identifier for the user'),
  'externalId?': type('string').describe("The external ID of the user (user's scim id)"),
  userName: type('string').describe('The username for the user which is their email address'),
  active: type('boolean').describe('Whether the user is active'),
  'schemas?': type('string[]').describe('The schemas supported by the SCIM provider'),
  name: UserNameComponentSchema.describe("The user's name components"),
  emails: type(UserEmailComponentSchema).array().describe("The user's email addresses"),
  'groups?': type(UserGroupComponentSchema).array().describe('The groups the user belongs to'),
  meta: MetaComponentSchema.describe('The metadata for the user'),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User?':
    CustomAttributesComponentSchema.describe(
      'Custom attributes for the user. This is where licenseType will be stored',
    ),
})

export type UserSCIMSchema = typeof UserSCIMSchema.infer

export const DetailUserSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: UserSCIMSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type DetailUserSCIMResponseSchema = typeof DetailUserSCIMResponseSchema.infer

export const ViewEnumSchema = type("'all' | 'enabled'")

export type ViewEnumSchema = typeof ViewEnumSchema.infer

export const DisableEnvironmentOverridesBodyRequestSchema = type('unknown | unknown').describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type DisableEnvironmentOverridesBodyRequestSchema =
  typeof DisableEnvironmentOverridesBodyRequestSchema.infer

export const TargetDbtVersionEnumSchema = type("'latest'")

export type TargetDbtVersionEnumSchema = typeof TargetDbtVersionEnumSchema.infer

export const EnableEnvironmentOverridesBodyRequestSchema = type('unknown | unknown').describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type EnableEnvironmentOverridesBodyRequestSchema =
  typeof EnableEnvironmentOverridesBodyRequestSchema.infer

export const EnableIPRestrictionsBodyRequestSchema = type({
  enabled: 'boolean',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'state?': type('number.integer').describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('Turns IP restrictions on or off for the account.')

export type EnableIPRestrictionsBodyRequestSchema =
  typeof EnableIPRestrictionsBodyRequestSchema.infer

export const EncryptedJSONValueSchema = type({ '_ciphertext?': 'string' })

export type EncryptedJSONValueSchema = typeof EncryptedJSONValueSchema.infer

export const EntraExtraDataSchema = type({ application_id_uri: 'string' })

export type EntraExtraDataSchema = typeof EntraExtraDataSchema.infer

export const EntraExtraDataRequestSchema = type({
  application_id_uri: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type EntraExtraDataRequestSchema = typeof EntraExtraDataRequestSchema.infer

export const EnvVarValueSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value?': 'string',
}).describe('A single environment variable override: its database ID and display value.')

export type EnvVarValueSchema = typeof EnvVarValueSchema.infer

export const EnvVarEnvironmentDataSchema = type({
  environments: type('string[]').describe(
    "Ordered list of environment names (includes 'project' as the first entry).",
  ),
  variables: type({ '[string]': type({ '[string]': EnvVarValueSchema }) }).describe(
    "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
  ),
})

export type EnvVarEnvironmentDataSchema = typeof EnvVarEnvironmentDataSchema.infer

export const EnvVarEnvironmentResponseSchema = type({
  'status?': StatusSchema,
  data: EnvVarEnvironmentDataSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).describe('Response envelope for the environment/ environment-variable endpoint.')

export type EnvVarEnvironmentResponseSchema = typeof EnvVarEnvironmentResponseSchema.infer

export const EnvVarJobScopeMapSchema = type({
  'project?': EnvVarValueSchema,
  'environment?': EnvVarValueSchema,
  'job?': EnvVarValueSchema,
}).describe(
  'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
)

export type EnvVarJobScopeMapSchema = typeof EnvVarJobScopeMapSchema.infer

export const EnvVarJobResponseSchema = type({
  'status?': StatusSchema,
  data: type({ '[string]': EnvVarJobScopeMapSchema }),
  'extra?': type({}),
  'error_code?': 'number.integer',
}).describe(
  'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
)

export type EnvVarJobResponseSchema = typeof EnvVarJobResponseSchema.infer

export const EnvVarUserScopeMapSchema = type({
  'project?': EnvVarValueSchema,
  'environment?': EnvVarValueSchema,
  'user?': EnvVarValueSchema,
}).describe(
  'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
)

export type EnvVarUserScopeMapSchema = typeof EnvVarUserScopeMapSchema.infer

export const EnvVarUserResponseSchema = type({
  'status?': StatusSchema,
  data: type({ '[string]': EnvVarUserScopeMapSchema }),
  'extra?': type({}),
  'error_code?': 'number.integer',
}).describe(
  'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
)

export type EnvVarUserResponseSchema = typeof EnvVarUserResponseSchema.infer

export const EnvironmentOverrideResultResourceSchema = type({
  'migration_target?': type('string | null').describe(
    'Current override target; null when disabled.',
  ),
  migration_enabled: type('boolean').describe('Whether an override target is set.'),
  'migration_change_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    ),
  'migration_changed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the current change was made; null when the environment has never been upgraded.',
    ),
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  changed: 'boolean',
})

export type EnvironmentOverrideResultResourceSchema =
  typeof EnvironmentOverrideResultResourceSchema.infer

export const EnvironmentOverridesResourceSchema = type({
  results: type(EnvironmentOverrideResultResourceSchema).array(),
  changed_environment_count: 'number.integer',
})

export type EnvironmentOverridesResourceSchema = typeof EnvironmentOverridesResourceSchema.infer

export const EnvironmentOverridesResponseSchema = type({
  'status?': StatusSchema,
  data: type(EnvironmentOverridesResourceSchema).or(AllEnvironmentOverridesResourceSchema),
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type EnvironmentOverridesResponseSchema = typeof EnvironmentOverridesResponseSchema.infer

export const Type24eEnumSchema = type('0 | 1').describe('* `0` - DEFAULT\n* `1` - HYBRID')

export type Type24eEnumSchema = typeof Type24eEnumSchema.infer

export const ProjectSchema = type({
  name: type('string').describe('The name of the project'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the project is associated with'),
  'description?': type('string').describe('The description of the project'),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active connection'),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active repository'),
  'semantic_layer_config_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active semantic layer configuration'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_project_subdirectory?': type('string').describe(
    'The path in the associated repository where a dbt project can be found',
  ),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for docs generation'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for source freshness generation'),
  type: Type24eEnumSchema.describe('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
})

export type ProjectSchema = typeof ProjectSchema.infer

export const EnvironmentV3ResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the environment is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the environment is associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('The name of the environment'),
  'dbt_version?': type('string').describe('The default dbt Version to use for this environment'),
  raw_dbt_version: 'string',
  'type?': Type76eEnumSchema,
  'use_custom_branch?': 'boolean',
  'custom_branch?': 'string',
  'supports_docs?': 'boolean',
  'deployment_type?': DeploymentTypeEnumSchema,
  is_deferrable: 'boolean',
  'enable_model_query_history?': 'boolean',
  'enable_dbt_state?': 'boolean',
  'enable_dbt_state_model_lock?': 'boolean',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  project: ProjectSchema,
  'primary_profile_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the primary profile for this environment'),
  credentials: PostgresCredentialsSchema,
  fusion_readiness: 'unknown',
})

export type EnvironmentV3ResponseSchema = typeof EnvironmentV3ResponseSchema.infer

export const EnvironmentV3EnvelopedSchema = type({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3EnvelopedSchema = typeof EnvironmentV3EnvelopedSchema.infer

export const EnvironmentV3ListEnvelopedSchema = type({
  data: type(EnvironmentV3ResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3ListEnvelopedSchema = typeof EnvironmentV3ListEnvelopedSchema.infer

export const EnvironmentV3RequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the environment is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the environment is associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the environment'),
  dbt_version: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The default dbt Version to use for this environment'),
  type: Type76eEnumSchema,
  use_custom_branch: 'boolean',
  'custom_branch?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  supports_docs: 'boolean',
  'deployment_type?': DeploymentTypeEnumSchema,
  'enable_model_query_history?': 'boolean',
  'enable_dbt_state?': 'boolean',
  enable_dbt_state_model_lock: 'boolean',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'primary_profile_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the primary profile for this environment'),
})

export type EnvironmentV3RequestSchema = typeof EnvironmentV3RequestSchema.infer

export const EventSchema = type({
  id: 'string',
  subscription_id: 'string',
  account_identifier: 'string',
  job_id: 'string',
  trigger_event_type: 'string',
  payload: 'string',
  http_status_code: 'string',
  account_id: 'string',
})

export type EventSchema = typeof EventSchema.infer

export const EventResponseEnvelopeSchema = type({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
})

export type EventResponseEnvelopeSchema = typeof EventResponseEnvelopeSchema.infer

export const ExtendedAttributesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes record'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the parent account'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the parent project'),
  extended_attributes: type({}).describe('The key-value pairs stored as extended attributes'),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
})

export type ExtendedAttributesSchema = typeof ExtendedAttributesSchema.infer

export const ExtendedAttributesCreateBodyRequestSchema = type({
  extended_attributes: type({}).describe(
    'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
  ),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type ExtendedAttributesCreateBodyRequestSchema =
  typeof ExtendedAttributesCreateBodyRequestSchema.infer

export const ExtendedAttributesResponseSchema = type({
  'status?': StatusSchema,
  data: ExtendedAttributesSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type ExtendedAttributesResponseSchema = typeof ExtendedAttributesResponseSchema.infer

export const ExtendedAttributesUpdateBodyRequestSchema = type({
  extended_attributes: type({}).describe(
    'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
  ),
  'state?': 'number.integer',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type ExtendedAttributesUpdateBodyRequestSchema =
  typeof ExtendedAttributesUpdateBodyRequestSchema.infer

export const FiltersSchema = type({ offset: 'number.integer', limit: 'number.integer' })

export type FiltersSchema = typeof FiltersSchema.infer

export const GetLineageIntegrationWatchSelectionResponseSchema = type({
  added: type('number.integer').describe('Number of collections additionally being watched'),
  removed: type('number.integer').describe('Number of collections no longer being watched'),
})

export type GetLineageIntegrationWatchSelectionResponseSchema =
  typeof GetLineageIntegrationWatchSelectionResponseSchema.infer

export const ReceiptSchema = type({
  id: 'string',
  event_id: 'string',
  subscription_id: 'string',
  dispatched_at: 'string',
  http_status_code: 'string',
  error_info: 'string',
  request_body: 'string',
  request_headers: 'string',
  response_body: 'string',
})

export type ReceiptSchema = typeof ReceiptSchema.infer

export const GetWebhooksReceiptResponseEnvelopeSchema = type({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
})

export type GetWebhooksReceiptResponseEnvelopeSchema =
  typeof GetWebhooksReceiptResponseEnvelopeSchema.infer

export const GitCloneStrategyEnumSchema = type(
  "'azure_active_directory_app' | 'deploy_key' | 'deploy_token' | 'github_app' | 'git_token'",
).describe(
  '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
)

export type GitCloneStrategyEnumSchema = typeof GitCloneStrategyEnumSchema.infer

export const GroupPermissionSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  all_projects: 'boolean',
  permission_set: PermissionSetEnumSchema,
  'permission_level?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  writable_environment_categories: type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
})

export type GroupPermissionSchema = typeof GroupPermissionSchema.infer

export const GroupResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'assign_by_default?': 'boolean',
  'sso_mapping_groups?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  group_permissions: type(GroupPermissionSchema).array(),
  member_count: 'number.integer',
  scim_managed: 'boolean',
})

export type GroupResponseSchema = typeof GroupResponseSchema.infer

export const GroupEnvelopedSchema = type({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
})

export type GroupEnvelopedSchema = typeof GroupEnvelopedSchema.infer

export const GroupListEnvelopedSchema = type({
  data: type(GroupResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupListEnvelopedSchema = typeof GroupListEnvelopedSchema.infer

export const GroupPermissionResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all_projects?': 'boolean',
  'permission_set?': PermissionSetEnumSchema,
  'permission_level?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'writable_environment_categories?': type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type GroupPermissionResponseSchema = typeof GroupPermissionResponseSchema.infer

export const GroupPermissionListEnvelopedSchema = type({
  data: type(GroupPermissionResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupPermissionListEnvelopedSchema = typeof GroupPermissionListEnvelopedSchema.infer

export const GroupPermissionRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  all_projects: 'boolean',
  permission_set: PermissionSetEnumSchema,
  'permission_level?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  writable_environment_categories: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
})

export type GroupPermissionRequestSchema = typeof GroupPermissionRequestSchema.infer

export const GroupPermissionListRequestSchema = type({
  '': type(GroupPermissionRequestSchema).array(),
})

export type GroupPermissionListRequestSchema = typeof GroupPermissionListRequestSchema.infer

export const GroupRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  assign_by_default: 'boolean',
  'sso_mapping_groups?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
})

export type GroupRequestSchema = typeof GroupRequestSchema.infer

export const HumanReadableDateStrategyTypeEnumSchema = type(
  "'every_day' | 'days_of_week' | 'custom_cron' | 'interval_cron'",
).describe(
  '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
)

export type HumanReadableDateStrategyTypeEnumSchema =
  typeof HumanReadableDateStrategyTypeEnumSchema.infer

export const HumanReadableTimeStrategTypeEnumSchema = type(
  "'every_hour' | 'at_exact_hours'",
).describe('* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours')

export type HumanReadableTimeStrategTypeEnumSchema =
  typeof HumanReadableTimeStrategTypeEnumSchema.infer

export const IPRestrictionCidrSchema = type({
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  ip_restriction_rule_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  enabled: 'boolean',
  cidr: 'string',
  'cidr_ipv6?': 'string',
})

export type IPRestrictionCidrSchema = typeof IPRestrictionCidrSchema.infer

export const IPRestrictionRuleSchema = type({
  name: 'string',
  type: 'number.integer',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  ip_restriction_rule_set_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  rule_set_enabled: 'boolean',
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cidrs?': type(IPRestrictionCidrSchema).array(),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
})

export type IPRestrictionRuleSchema = typeof IPRestrictionRuleSchema.infer

export const IPRestrictionRuleResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'type?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'ip_restriction_rule_set_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rule_set_enabled?': 'boolean',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cidrs?': type(IPRestrictionCidrSchema).array(),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  enabled_for_service_tokens: 'boolean',
  'description?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type IPRestrictionRuleResponseSchema = typeof IPRestrictionRuleResponseSchema.infer

export const IPRestrictionRuleEnvelopedSchema = type({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleEnvelopedSchema = typeof IPRestrictionRuleEnvelopedSchema.infer

export const IPRestrictionRuleListEnvelopedSchema = type({
  data: type(IPRestrictionRuleResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleListEnvelopedSchema = typeof IPRestrictionRuleListEnvelopedSchema.infer

export const IPRestrictionRuleSetResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'enabled?': 'boolean',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  enabled_for_service_tokens: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type IPRestrictionRuleSetResponseSchema = typeof IPRestrictionRuleSetResponseSchema.infer

export const IPRestrictionRuleSetEnvelopedSchema = type({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleSetEnvelopedSchema = typeof IPRestrictionRuleSetEnvelopedSchema.infer

export const IPRestrictionSetValidateSchema = type({ is_valid_for_admin: 'boolean' })

export type IPRestrictionSetValidateSchema = typeof IPRestrictionSetValidateSchema.infer

export const TargetCapabilityResourceSchema = type({
  target: type('string').describe('Supported migration target. Currently only latest is offered.'),
  display_name: 'string',
  can_enable: 'boolean',
  'blocked_reason?': type('string | null').describe(
    'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
  ),
})

export type TargetCapabilityResourceSchema = typeof TargetCapabilityResourceSchema.infer

export const UnavailableReasonEnumSchema = type("'runs_read_denied' | 'no_change'")

export type UnavailableReasonEnumSchema = typeof UnavailableReasonEnumSchema.infer

export const NullEnumSchema = type('null')

export type NullEnumSchema = typeof NullEnumSchema.infer

export const MigrationRunCountsResourceSchema = type(
  type({
    succeeded: 'number.integer',
    failed: 'number.integer',
    queued: 'number.integer',
    starting: 'number.integer',
    running: 'number.integer',
    cancelled: 'number.integer',
    unknown: 'number.integer',
    no_qualifying_run: 'number.integer',
  }),
).or('null')

export type MigrationRunCountsResourceSchema = typeof MigrationRunCountsResourceSchema.infer

export const MigrationRunSummaryResourceSchema = type(
  type({
    cohort: CohortEnumSchema,
    job_count: 'number.integer',
    'change_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('Migration change whose attributed runs are counted; null when there is none.'),
    'window_started_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'When that change was made. Display only: runs are selected by change, not by time.',
      ),
    availability: AvailabilityEnumSchema,
    'unavailable_reason?': type(type(UnavailableReasonEnumSchema).or(NullEnumSchema))
      .or('null')
      .describe('no_change when the environment has never been upgraded.'),
    'counts?': type(MigrationRunCountsResourceSchema).or('null'),
  }),
).or('null')

export type MigrationRunSummaryResourceSchema = typeof MigrationRunSummaryResourceSchema.infer

export const InventoryEnvironmentSchema = type({
  'migration_target?': type('string | null').describe(
    'Current override target; null when disabled.',
  ),
  migration_enabled: type('boolean').describe('Whether an override target is set.'),
  'migration_change_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    ),
  'migration_changed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the current change was made; null when the environment has never been upgraded.',
    ),
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  environment_name: 'string',
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_name: 'string',
  environment_type: 'string',
  'deployment_type?': 'string',
  'configured_dbt_version?': 'string',
  baseline_dbt_version: type('string').describe(
    'Resolved version before applying the migration override.',
  ),
  effective_dbt_version: type('string').describe(
    'Resolved version after applying a supported migration override.',
  ),
  is_legacy: 'boolean',
  job_count: 'number.integer',
  legacy_job_count: 'number.integer',
  effective_legacy_job_count: 'number.integer',
  overridden_job_count: 'number.integer',
  can_enable: type('boolean').describe('Whether this actor may enable or replace the override.'),
  can_disable: type('boolean').describe('Whether this actor may disable the override.'),
  'enable_blocked_reason?': type('string | null').describe(
    'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
  ),
  'disable_blocked_reason?': type('string | null').describe(
    'insufficient_permissions when the actor cannot disable; null otherwise.',
  ),
  'can_read_runs?': type('boolean').describe('Omitted when include_run_summary is false.'),
  'last_run_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
    ),
  'resolved_execution_version?': type('string | null').describe(
    'Execution version; currently always equal to effective_dbt_version.',
  ),
  'execution_blocked_reason?': type('string | null').describe('Currently always null.'),
  target_capabilities: type(TargetCapabilityResourceSchema).array(),
  migration_run_summary: type(MigrationRunSummaryResourceSchema)
    .or('null')
    .describe(
      "Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true.",
    ),
})

export type InventoryEnvironmentSchema = typeof InventoryEnvironmentSchema.infer

export const OverrideActionCountsResourceSchema = type({
  eligible_environment_count: 'number.integer',
  legacy_job_count: 'number.integer',
  excluded_environment_count: 'number.integer',
})

export type OverrideActionCountsResourceSchema = typeof OverrideActionCountsResourceSchema.infer

export const OverrideActionPreviewsResourceSchema = type(
  type({
    enable_latest: OverrideActionCountsResourceSchema,
    disable: OverrideActionCountsResourceSchema,
  }),
).or('null')

export type OverrideActionPreviewsResourceSchema = typeof OverrideActionPreviewsResourceSchema.infer

export const InventorySummaryResourceSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: type('number.integer').describe(
    'Environment count in the selected worklist, before pagination.',
  ),
  supported_targets: type('string[]').describe(
    'Targets offered for new overrides; currently only latest.',
  ),
  'actions?': type(OverrideActionPreviewsResourceSchema)
    .or('null')
    .describe('Action preview when include_action_counts=true; null otherwise.'),
})

export type InventorySummaryResourceSchema = typeof InventorySummaryResourceSchema.infer

export const InventoryEnvironmentExtraDataSchema = type({
  'filters?': V3RequestParamsSchema,
  'order_by?': 'string | string[]',
  pagination: V3ResponsePaginationSchema,
  'migration_summary?': type(InventorySummaryResourceSchema)
    .or('null')
    .describe('Scoped inventory summary when include_summary=true; null otherwise.'),
})

export type InventoryEnvironmentExtraDataSchema = typeof InventoryEnvironmentExtraDataSchema.infer

export const InventoryEnvironmentResponseSchema = type({
  'status?': StatusSchema,
  data: type(InventoryEnvironmentSchema).array(),
  extra: InventoryEnvironmentExtraDataSchema,
  'error_code?': 'number.integer',
})

export type InventoryEnvironmentResponseSchema = typeof InventoryEnvironmentResponseSchema.infer

export const VersionGroupEnumSchema = type("'compliant' | 'legacy'")

export type VersionGroupEnumSchema = typeof VersionGroupEnumSchema.infer

export const LatestJobRunResourceSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    status: 'number.integer',
    status_humanized: 'string',
    status_message: 'string | null',
  }),
).or('null')

export type LatestJobRunResourceSchema = typeof LatestJobRunResourceSchema.infer

export const LastJobRunResourceSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    status: 'number.integer',
    status_humanized: 'string',
    status_message: 'string | null',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    dbt_version: type('string | null').describe(
      'Version saved on this run; null when execution has not started or the version is unknown.',
    ),
  }),
).or('null')

export type LastJobRunResourceSchema = typeof LastJobRunResourceSchema.infer

export const InventoryJobResourceSchema = type({
  migration_target: 'string | null',
  migration_enabled: type('boolean').describe('Whether an override target is set.'),
  migration_change_id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  migration_changed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  job_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  job_name: 'string',
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  configured_dbt_version: 'string | null',
  baseline_dbt_version: 'string',
  effective_dbt_version: 'string',
  version_source: 'string',
  is_legacy: 'boolean',
  is_effectively_legacy: 'boolean',
  is_overridden: 'boolean',
  is_deactivated: 'boolean',
  version_group: VersionGroupEnumSchema,
  can_read_runs: 'boolean',
  latest_run: type(LatestJobRunResourceSchema)
    .or('null')
    .describe('Newest run attributed to the current migration change; null when there is none.'),
  last_run: type(LastJobRunResourceSchema)
    .or('null')
    .describe(
      'Most recently finished run of any kind, including explicit-version runs and runs before the trial.',
    ),
  resolved_execution_version: 'string | null',
  execution_blocked_reason: 'string | null',
})

export type InventoryJobResourceSchema = typeof InventoryJobResourceSchema.infer

export const InventoryJobPaginationResourceSchema = type({
  count: 'number.integer',
  total_count: 'number.integer',
  limit: 'number.integer',
  offset: 'number.integer',
})

export type InventoryJobPaginationResourceSchema = typeof InventoryJobPaginationResourceSchema.infer

export const InventoryJobGroupPageResourceSchema = type({
  jobs: type(InventoryJobResourceSchema).array(),
  pagination: InventoryJobPaginationResourceSchema,
})

export type InventoryJobGroupPageResourceSchema = typeof InventoryJobGroupPageResourceSchema.infer

export const InventoryJobGroupsSchema = type({
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  compliant: InventoryJobGroupPageResourceSchema,
  legacy: InventoryJobGroupPageResourceSchema,
})

export type InventoryJobGroupsSchema = typeof InventoryJobGroupsSchema.infer

export const InventoryJobGroupsResponseSchema = type({
  'status?': StatusSchema,
  data: InventoryJobGroupsSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type InventoryJobGroupsResponseSchema = typeof InventoryJobGroupsResponseSchema.infer

export const InventorySummarySchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: type('number.integer').describe(
    'Environment count in the selected worklist, before pagination.',
  ),
  supported_targets: type('string[]').describe(
    'Targets offered for new overrides; currently only latest.',
  ),
  'actions?': type(OverrideActionPreviewsResourceSchema)
    .or('null')
    .describe('Action preview when include_action_counts=true; null otherwise.'),
})

export type InventorySummarySchema = typeof InventorySummarySchema.infer

export const InventorySummaryResponseSchema = type({
  'status?': StatusSchema,
  data: InventorySummarySchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type InventorySummaryResponseSchema = typeof InventorySummaryResponseSchema.infer

export const LicenseTypeEnumSchema = type("'developer' | 'read_only' | 'analyst' | 'it'").describe(
  '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
)

export type LicenseTypeEnumSchema = typeof LicenseTypeEnumSchema.infer

export const InviteUsersRequestRequestSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type InviteUsersRequestRequestSchema = typeof InviteUsersRequestRequestSchema.infer

export const InviteUsersResponseSchema = type({ 'sent?': 'string[]' })

export type InviteUsersResponseSchema = typeof InviteUsersResponseSchema.infer

export const InviteUsersResponseEnvelopedSchema = type({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
})

export type InviteUsersResponseEnvelopedSchema = typeof InviteUsersResponseEnvelopedSchema.infer

export const JobDefinitionExecutionSchema = type({ timeout_seconds: 'number.integer' })

export type JobDefinitionExecutionSchema = typeof JobDefinitionExecutionSchema.infer

export const JobDefinitionScheduleSchema = type({
  cron: type('string').describe('Cron syntax schedule for the job string'),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
})

export type JobDefinitionScheduleSchema = typeof JobDefinitionScheduleSchema.infer

export const JobDefinitionSettingsSchema = type({
  threads: type('number.integer').describe(
    'The maximum number of models to run in parallel in a single dbt run',
  ),
  target_name: type('string').describe(
    'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
  ),
})

export type JobDefinitionSettingsSchema = typeof JobDefinitionSettingsSchema.infer

export const JobDefinitionTriggersSchema = type({
  github_webhook: 'boolean',
  schedule: 'boolean',
  'git_provider_webhook?': 'boolean',
  'on_merge?': 'boolean',
  'custom_branch_only?': type('boolean').describe('(Deprecated)'),
})

export type JobDefinitionTriggersSchema = typeof JobDefinitionTriggersSchema.infer

export const JobTypeEnumSchema = type(
  "'ci' | 'scheduled' | 'other' | 'merge' | 'exposure_sync' | 'adaptive' | 'hybrid'",
).describe(
  '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
)

export type JobTypeEnumSchema = typeof JobTypeEnumSchema.infer

export const JobDefinitionV2Schema = type({
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').describe('The name of the job'),
  'description?': 'string',
  generate_docs: type('boolean').describe(
    'When true, `dbt docs generate` will be run at the end of all runs for this Job',
  ),
  run_generate_sources: 'boolean',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_version?': type('string').describe(
    "When set, overrides the dbt_version specified in the Job's Environment",
  ),
  'triggers?': JobDefinitionTriggersSchema,
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  'schedule?': JobDefinitionScheduleSchema,
  'execute_steps?': type('string[]').describe('A list of dbt commands to run'),
  'job_type?': JobTypeEnumSchema,
  'triggers_on_draft_pr?': 'boolean',
  'run_compare_changes?': 'boolean',
  'compare_changes_flags?': type('string').describe(
    'dbt syntax flags to be used for compare changes',
  ),
  'run_lint?': 'boolean',
  'errors_on_lint_failure?': 'boolean',
  'deferring_environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deferring_job_definition_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cost_optimization_features?': type('string[]').describe(
    'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
  ),
})

export type JobDefinitionV2Schema = typeof JobDefinitionV2Schema.infer

export const JobTimezonesSchema = type({
  'timezones?': type('string[]').describe(
    'Sorted IANA timezone names a job schedule may use, including UTC.',
  ),
})

export type JobTimezonesSchema = typeof JobTimezonesSchema.infer

export const JobTimezonesResponseSchema = type({
  'status?': StatusSchema,
  data: JobTimezonesSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type JobTimezonesResponseSchema = typeof JobTimezonesResponseSchema.infer

export const LicenseMapResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'license_type?': LicenseTypeEnumSchema,
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'sso_license_mapping_groups?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type LicenseMapResponseSchema = typeof LicenseMapResponseSchema.infer

export const LicenseMapEnvelopedSchema = type({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapEnvelopedSchema = typeof LicenseMapEnvelopedSchema.infer

export const LicenseMapListEnvelopedSchema = type({
  data: type(LicenseMapResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapListEnvelopedSchema = typeof LicenseMapListEnvelopedSchema.infer

export const LicenseMapRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
})

export type LicenseMapRequestSchema = typeof LicenseMapRequestSchema.infer

export const WatchSelectionTypeSchema = type("'folder' | 'dashboard'").describe('An enumeration.')

export type WatchSelectionTypeSchema = typeof WatchSelectionTypeSchema.infer

export const WatchSelectionItemSchema = type({
  identifier: 'string',
  name: 'string',
  type: WatchSelectionTypeSchema,
  'watching?': 'boolean',
})

export type WatchSelectionItemSchema = typeof WatchSelectionItemSchema.infer

export const LineageIntegrationCollectionSchema = type({
  collections: type(WatchSelectionItemSchema).array().describe('List of collections'),
})

export type LineageIntegrationCollectionSchema = typeof LineageIntegrationCollectionSchema.infer

export const LineageIntegrationConfigSchemaSchema = type({})

export type LineageIntegrationConfigSchemaSchema = typeof LineageIntegrationConfigSchemaSchema.infer

export const LineageIntegrationTypeSchema =
  type("'tableau' | 'powerbi'").describe('An enumeration.')

export type LineageIntegrationTypeSchema = typeof LineageIntegrationTypeSchema.infer

export const ListGithubApplicationResponseSchema = type({
  'status?': StatusSchema,
  data: type(GithubApplicationSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListGithubApplicationResponseSchema = typeof ListGithubApplicationResponseSchema.infer

export const ListGroupSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: type(GroupSCIMSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListGroupSCIMResponseSchema = typeof ListGroupSCIMResponseSchema.infer

export const ListLineageIntegrationCollectionResponseSchema = type({
  'status?': StatusSchema,
  data: type(LineageIntegrationCollectionSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListLineageIntegrationCollectionResponseSchema =
  typeof ListLineageIntegrationCollectionResponseSchema.infer

export const ListLineageIntegrationResponseSchema = type({
  'status?': StatusSchema,
  data: type(LineageIntegrationSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListLineageIntegrationResponseSchema = typeof ListLineageIntegrationResponseSchema.infer

export const ListSCIMTokenResponseSchema = type({
  'status?': StatusSchema,
  data: type(SCIMTokenSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListSCIMTokenResponseSchema = typeof ListSCIMTokenResponseSchema.infer

export const ListServiceTokenResponseSchema = type({
  'status?': StatusSchema,
  data: type(ServiceTokenSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListServiceTokenResponseSchema = typeof ListServiceTokenResponseSchema.infer

export const ListUserSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: type(UserSCIMSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type ListUserSCIMResponseSchema = typeof ListUserSCIMResponseSchema.infer

export const ListWebhooksReceiptsResponseEnvelopeSchema = type({
  data: type(ReceiptSchema).array(),
  status: WebhookResponseStatusSchema,
})

export type ListWebhooksReceiptsResponseEnvelopeSchema =
  typeof ListWebhooksReceiptsResponseEnvelopeSchema.infer

export const MantleStatusResourceSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  is_legacy: type('boolean').describe(
    'Whether any environment or job resolves to a pre-1.8 dbt Core version',
  ),
  oldest_legacy_version: type('string | null').describe('Oldest legacy version as "major.minor"'),
  legacy_job_count: type('number.integer').describe(
    'Jobs with an effective legacy version, pinned or inherited',
  ),
  target_dbt_version: type('string').describe('Migration target release track, currently "latest"'),
})

export type MantleStatusResourceSchema = typeof MantleStatusResourceSchema.infer

export const MantleEligibilitySchema = type({
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  eligible: 'boolean',
  blocked_reason: type(BlockedReasonEnumSchema).or('null'),
  status: type(MantleStatusResourceSchema).or('null'),
})

export type MantleEligibilitySchema = typeof MantleEligibilitySchema.infer

export const MantleEligibilityResponseSchema = type({
  'status?': StatusSchema,
  data: type(MantleEligibilitySchema).array(),
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type MantleEligibilityResponseSchema = typeof MantleEligibilityResponseSchema.infer

export const NotFoundStatusSchema = type({
  'code?': 'number.integer',
  is_success: type('boolean').describe('Whether the request was successful or not'),
  user_message: type('string').describe('End-user friendly success or error message'),
  developer_message: type('string').describe('Developer friendly success or error message'),
})

export type NotFoundStatusSchema = typeof NotFoundStatusSchema.infer

export const NotFoundSchema = type({
  'data?': type(type({ '[string]': 'unknown' })).or('null'),
  status: NotFoundStatusSchema,
})

export type NotFoundSchema = typeof NotFoundSchema.infer

export const OAuthConfigurationResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': 'string',
  'name?': 'string',
  'extra_data?': EntraExtraDataSchema,
  'client_id?': 'string',
  'authorize_url?': 'string',
  'token_url?': 'string',
  'redirect_uri?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OAuthConfigurationResponseSchema = typeof OAuthConfigurationResponseSchema.infer

export const OAuthConfigurationEnvelopedSchema = type({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationEnvelopedSchema = typeof OAuthConfigurationEnvelopedSchema.infer

export const OAuthConfigurationListEnvelopedSchema = type({
  data: type(OAuthConfigurationResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationListEnvelopedSchema =
  typeof OAuthConfigurationListEnvelopedSchema.infer

export const OAuthConfigurationRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
})

export type OAuthConfigurationRequestSchema = typeof OAuthConfigurationRequestSchema.infer

export const OptionalLineageIntegrationConfigSchemaSchema = type({})

export type OptionalLineageIntegrationConfigSchemaSchema =
  typeof OptionalLineageIntegrationConfigSchemaSchema.infer

export const PaginationSchema = type({ total_count: 'number.integer', count: 'number.integer' })

export type PaginationSchema = typeof PaginationSchema.infer

export const PaginationExtraSchema = type({ pagination: PaginationSchema, filters: FiltersSchema })

export type PaginationExtraSchema = typeof PaginationExtraSchema.infer

export const PaginatedWebhooksEventsSchema = type({
  data: type(EventSchema).array(),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksEventsSchema = typeof PaginatedWebhooksEventsSchema.infer

export const PaginatedWebhooksSubscriptionsSchema = type({
  data: type(SubscriptionSchema).array(),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksSubscriptionsSchema = typeof PaginatedWebhooksSubscriptionsSchema.infer

export const PatchGithubApplicationRequestRequestSchema = type({
  'app_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type PatchGithubApplicationRequestRequestSchema =
  typeof PatchGithubApplicationRequestRequestSchema.infer

export const PatchOpSchema = type("'add' | 'remove' | 'replace'").describe('An enumeration.')

export type PatchOpSchema = typeof PatchOpSchema.infer

export const PatchOperationSchema = type({
  op: PatchOpSchema.describe('The operation type'),
  'path?': type('string').describe('The target [sub]attribute of the operation'),
  'value?': type('unknown').describe('The value used by the operation'),
})

export type PatchOperationSchema = typeof PatchOperationSchema.infer

export const PatchGroupSCIMRequestRequestSchema = type({
  Operations: type(PatchOperationSchema).array().describe('The operations to perform'),
  'schemas?': 'unknown[]',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type PatchGroupSCIMRequestRequestSchema = typeof PatchGroupSCIMRequestRequestSchema.infer

export const PatchLineageIntegrationRequestSchema = type({
  'name?': LineageIntegrationTypeSchema.describe('The name of the integration'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the integration is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the integration is associated with'),
  'config?': OptionalLineageIntegrationConfigSchemaSchema.describe(
    'The integration configuration for this type of integration',
  ),
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type PatchLineageIntegrationRequestSchema = typeof PatchLineageIntegrationRequestSchema.infer

export const PostGithubApplicationRequestRequestSchema = type({
  github_base_url: 'string',
  app_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  client_id: 'string',
  private_key: 'string',
  client_secret: 'string',
  'install_url?': 'string',
  'private_link_endpoint_id?': 'string',
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type PostGithubApplicationRequestRequestSchema =
  typeof PostGithubApplicationRequestRequestSchema.infer

export const PostLineageIntegrationRequestSchema = type({
  name: LineageIntegrationTypeSchema.describe('The name of the integration'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the integration is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the integration is associated with'),
  'config?': LineageIntegrationConfigSchemaSchema.describe(
    'The integration configuration for this type of integration',
  ),
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type PostLineageIntegrationRequestSchema = typeof PostLineageIntegrationRequestSchema.infer

export const PostLineageIntegrationWatchSelectionRequestSchema = type({
  'to_add?': type(WatchSelectionItemSchema).array().describe('Collections to start watching'),
  'to_remove?': type('string[]').describe('Identifiers of collections to stop watching'),
  '+': 'reject',
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type PostLineageIntegrationWatchSelectionRequestSchema =
  typeof PostLineageIntegrationWatchSelectionRequestSchema.infer

export const PrivateEndpointDetailSchema = type({
  id: type('string').describe('The unique identifier of the Private Endpoint.'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  state: type('number.integer').describe('The soft-deletion state of the private endpoint record'),
  'name?': type('string').describe('The name of the Private Endpoint.'),
  'type?': type('string').describe('The type of the Private Endpoint.'),
  'private_link_endpoint?': type('string').describe(
    'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
  ),
  'cidr_range?': type('string').describe('The CIDR range associated with the Private Endpoint.'),
  'egress_cidr?': type('string').describe(
    'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
  ),
  'endpoint_identifier?': type('string').describe("The cloud provider's PrivateLink endpoint ID."),
  'endpoint_state?': type('string').describe('The current state of the Private Endpoint.'),
  'connectivity_status?': type('string').describe(
    'The connectivity status of the Private Endpoint.',
  ),
  'connection_count?': type('number.integer').describe(
    'The number of active connections using this Private Endpoint.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was last updated.'),
  'port?': type('number.integer').describe(
    'The network port associated with the Private Endpoint.',
  ),
  'provisioning_status?': type('string').describe(
    'Current provisioning status of the Private Endpoint, when known.',
  ),
  'provisioning_status_message?': type('string').describe(
    'Customer-facing message describing the current provisioning status, when one is available.',
  ),
})

export type PrivateEndpointDetailSchema = typeof PrivateEndpointDetailSchema.infer

export const PrivateEndpointDetailResponseSchema = type({
  'status?': StatusSchema,
  data: PrivateEndpointDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type PrivateEndpointDetailResponseSchema = typeof PrivateEndpointDetailResponseSchema.infer

export const PrivateEndpointListSchema = type({
  id: type('string').describe('The unique identifier of the Private Endpoint.'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  state: type('number.integer').describe('The soft-deletion state of the private endpoint record'),
  'name?': type('string').describe('The name of the Private Endpoint.'),
  'type?': type('string').describe('The type of the Private Endpoint.'),
  'private_link_endpoint?': type('string').describe(
    'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
  ),
  'cidr_range?': type('string').describe('The CIDR range associated with the Private Endpoint.'),
  'egress_cidr?': type('string').describe(
    'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
  ),
  'endpoint_identifier?': type('string').describe("The cloud provider's PrivateLink endpoint ID."),
  'endpoint_state?': type('string').describe('The current state of the Private Endpoint.'),
  'connectivity_status?': type('string').describe(
    'The connectivity status of the Private Endpoint.',
  ),
  'connection_count?': type('number.integer').describe(
    'The number of active connections using this Private Endpoint.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was last updated.'),
})

export type PrivateEndpointListSchema = typeof PrivateEndpointListSchema.infer

export const PrivateEndpointListResponseSchema = type({
  'status?': StatusSchema,
  data: type(PrivateEndpointListSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
})

export type PrivateEndpointListResponseSchema = typeof PrivateEndpointListResponseSchema.infer

export const ProfileEnvironmentBindingSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the environment binding'),
  name: type('string').describe('The name of the environment binding'),
  type: type('string').describe('The type of the environment binding'),
  deployment_type: type('string').describe('The deployment type of the environment binding'),
})

export type ProfileEnvironmentBindingSchema = typeof ProfileEnvironmentBindingSchema.infer

export const ProfileDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the profile'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project'),
  key: type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the connection. Null for profiles that have not been assigned a connection.',
    ),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes'),
  primary_bindings: type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The primary bindings for the profile'),
  'catalog_bindings?': type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The catalog bindings for the profile (deprecated)'),
})

export type ProfileDetailSchema = typeof ProfileDetailSchema.infer

export const ProfileDetailResponseSchema = type({
  'status?': StatusSchema,
  data: ProfileDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type ProfileDetailResponseSchema = typeof ProfileDetailResponseSchema.infer

export const ProfileListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the profile'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project'),
  key: type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the connection. Null for profiles that have not been assigned a connection.',
    ),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes'),
  primary_bindings: type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The primary bindings for the profile'),
  'catalog_bindings?': type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The catalog bindings for the profile (deprecated)'),
})

export type ProfileListSchema = typeof ProfileListSchema.infer

export const ProfileListResponseSchema = type({
  'status?': StatusSchema,
  data: ProfileListSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})

export type ProfileListResponseSchema = typeof ProfileListResponseSchema.infer

export const RemoteBackendEnumSchema = type(
  "'ado' | 'github' | 'managed' | 'gitlab' | 'manual_config'",
).describe(
  '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
)

export type RemoteBackendEnumSchema = typeof RemoteBackendEnumSchema.infer

export const RepositoryV3Schema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the repo is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the repo is associated with'),
  'full_name?': type('string').describe(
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_installation_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  'git_provider_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RepositoryV3Schema = typeof RepositoryV3Schema.infer

export const ProjectResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('The name of the project'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the project is associated with'),
  'description?': type('string').describe('The description of the project'),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active connection'),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active repository'),
  'semantic_layer_config_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active semantic layer configuration'),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_project_subdirectory?': type('string').describe(
    'The path in the associated repository where a dbt project can be found',
  ),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for docs generation'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for source freshness generation'),
  'type?': Type24eEnumSchema.describe('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  connection: BaseConnectionV3Schema,
  environments: type(EnvironmentV3Schema).array(),
  repository: RepositoryV3Schema,
  group_permissions: type(GroupPermissionSchema).array(),
  docs_job: JobDefinitionV2Schema,
  freshness_job: JobDefinitionV2Schema,
  fusion_readiness: 'unknown',
  default_version: type('string').describe(
    'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
  ),
})

export type ProjectResponseSchema = typeof ProjectResponseSchema.infer

export const ProjectEnvelopedSchema = type({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
})

export type ProjectEnvelopedSchema = typeof ProjectEnvelopedSchema.infer

export const ProjectListEnvelopedSchema = type({
  data: type(ProjectResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ProjectListEnvelopedSchema = typeof ProjectListEnvelopedSchema.infer

export const ProjectRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the project'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the project is associated with'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The description of the project'),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active connection'),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active repository'),
  'semantic_layer_config_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for docs generation'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for source freshness generation'),
  type: Type24eEnumSchema.describe('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
})

export type ProjectRequestSchema = typeof ProjectRequestSchema.infer

export const PublicAuditLogResponseSchema = type({
  'id?': 'string',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'source?': 'string',
  'service?': 'string',
  'actor?': 'unknown',
  'event_type?': 'string',
  'event_label?': 'string',
  'event_context?': 'unknown',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PublicAuditLogResponseSchema = typeof PublicAuditLogResponseSchema.infer

export const PublicAuditLogListEnvelopedSchema = type({
  data: type(PublicAuditLogResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type PublicAuditLogListEnvelopedSchema = typeof PublicAuditLogListEnvelopedSchema.infer

export const ReplaceUserSCIMRequestRequestSchema = type({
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
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type ReplaceUserSCIMRequestRequestSchema = typeof ReplaceUserSCIMRequestRequestSchema.infer

export const RepositoryGitlabSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  gitlab_project_id: 'number.integer',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'project_access_token_id?': 'number.integer',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type RepositoryGitlabSchema = typeof RepositoryGitlabSchema.infer

export const RepositoryV3ResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the repo is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the repo is associated with'),
  'full_name?': type('string').describe(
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_installation_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  'git_provider_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  github_repo: 'string',
  name: 'string',
  web_url: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deploy_key: DeployKeySchema,
  git_provider: 'unknown',
  gitlab: RepositoryGitlabSchema,
  is_private_link_enabled: type('boolean').describe(
    'Whether the repository is using a private link endpoint',
  ),
})

export type RepositoryV3ResponseSchema = typeof RepositoryV3ResponseSchema.infer

export const RepositoryV3EnvelopedSchema = type({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3EnvelopedSchema = typeof RepositoryV3EnvelopedSchema.infer

export const RepositoryV3ListEnvelopedSchema = type({
  data: type(RepositoryV3ResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3ListEnvelopedSchema = typeof RepositoryV3ListEnvelopedSchema.infer

export const RepositoryV3RequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the repo is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the repo is associated with'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_installation_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RepositoryV3RequestSchema = typeof RepositoryV3RequestSchema.infer

export const SchemaTypeEnumSchema = type("'semantic_layer_credentials'").describe(
  '* `semantic_layer_credentials` - semantic_layer_credentials',
)

export type SchemaTypeEnumSchema = typeof SchemaTypeEnumSchema.infer

export const ServiceTokenLiteSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uid: 'string',
  name: 'string',
})

export type ServiceTokenLiteSchema = typeof ServiceTokenLiteSchema.infer

export const SemanticLayerCredentialsResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the credentials are associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the credentials are associated with'),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    "The adapter version. Should match the associated project's adapter version.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0",
  ),
  'schema_type?': SchemaTypeEnumSchema.describe(
    "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
  ),
  'name?': type('string').describe('The user-facing name to identify these credentials.'),
  'values?': type('unknown').describe(
    'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
  ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  service_tokens: type(ServiceTokenLiteSchema).array(),
})

export type SemanticLayerCredentialsResponseSchema =
  typeof SemanticLayerCredentialsResponseSchema.infer

export const SemanticLayerCredentialsListEnvelopedSchema = type({
  data: type(SemanticLayerCredentialsResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type SemanticLayerCredentialsListEnvelopedSchema =
  typeof SemanticLayerCredentialsListEnvelopedSchema.infer

export const ServiceTokenResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uid?': 'string',
  'name?': 'string',
  'token?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  token_string: 'string',
  last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_identify: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserSchema,
  'type?': Type34eEnumSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata_only?': 'boolean',
  'webhooks_only?': 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  service_token_permissions: type(ServiceTokenPermissionSchema).array(),
})

export type ServiceTokenResponseSchema = typeof ServiceTokenResponseSchema.infer

export const ServiceTokenListEnvelopedSchema = type({
  data: type(ServiceTokenResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenListEnvelopedSchema = typeof ServiceTokenListEnvelopedSchema.infer

export const ServiceTokenPermissionResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all_projects?': 'boolean',
  'permission_set?': PermissionSetEnumSchema,
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'writable_environment_categories?': type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ServiceTokenPermissionResponseSchema = typeof ServiceTokenPermissionResponseSchema.infer

export const ServiceTokenPermissionListEnvelopedSchema = type({
  data: type(ServiceTokenPermissionResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenPermissionListEnvelopedSchema =
  typeof ServiceTokenPermissionListEnvelopedSchema.infer

export const SubscriptionRequestSchema = type({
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type SubscriptionRequestSchema = typeof SubscriptionRequestSchema.infer

export const SubscriptionResponseEnvelopeSchema = type({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type SubscriptionResponseEnvelopeSchema = typeof SubscriptionResponseEnvelopeSchema.infer

export const TestSubscriptionResponseDataSchema = type({ event_id: 'string' })

export type TestSubscriptionResponseDataSchema = typeof TestSubscriptionResponseDataSchema.infer

export const TestSubscriptionResponseEnvelopeSchema = type({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
})

export type TestSubscriptionResponseEnvelopeSchema =
  typeof TestSubscriptionResponseEnvelopeSchema.infer

export const UpdateAnalyticsCredentialBodyRequestSchema = type({
  'config?': type({}).describe('The adapter-specific configuration for the credentials'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('New values for analytics credentials.')

export type UpdateAnalyticsCredentialBodyRequestSchema =
  typeof UpdateAnalyticsCredentialBodyRequestSchema.infer

export const UpdateEnvironmentVariableValuesBodySchema = type({
  name: type('string').describe('Current name of the environment variable.'),
  'new_name?': type('string').describe(
    "New name for the environment variable. Requires 'name' to also be set.",
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['name', 'new_name'].includes(key) ||
        type('string | null')
          .describe(
            'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          )
          .allows(value),
    ),
  )
  .describe('A variable, keyed by its current `name`, and its new name and values.')

export type UpdateEnvironmentVariableValuesBodySchema =
  typeof UpdateEnvironmentVariableValuesBodySchema.infer

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = type({
  env_vars: UpdateEnvironmentVariableValuesBodySchema,
  '+': 'reject',
}).describe('The environment variable to update.')

export type UpdateEnvironmentVariablesBulkBodyRequestSchema =
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema.infer

export const UpdateIPRestrictionBodyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: IPRestrictionTypeSchema.describe('1 allows the ranges, 2 denies them.'),
  'description?': 'string',
  'rule_set_enabled?': 'boolean',
  'cidrs?': type(IPRestrictionCidrBodySchema).array(),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'ip_restriction_rule_set_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'state?': type('number.integer').describe('Read-only, ignored.'),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'enabled_for_service_tokens?': type('boolean').describe('Read-only, ignored.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('New values for an IP restriction rule and its CIDR ranges.')

export type UpdateIPRestrictionBodyRequestSchema = typeof UpdateIPRestrictionBodyRequestSchema.infer

export const UpdateProfileBodyRequestSchema = type({
  'key?': type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
    ),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes. Set to null to unset.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
}).describe('New values for a profile.')

export type UpdateProfileBodyRequestSchema = typeof UpdateProfileBodyRequestSchema.infer

export const UpdateServiceTokenRequestRequestSchema = type({
  name: type('string').describe('The name of the service token'),
}).describe('Request body for updating a service token name.')

export type UpdateServiceTokenRequestRequestSchema =
  typeof UpdateServiceTokenRequestRequestSchema.infer

export const UpdateSubscriptionResponseEnvelopeSchema = type({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type UpdateSubscriptionResponseEnvelopeSchema =
  typeof UpdateSubscriptionResponseEnvelopeSchema.infer

export const UserValueComponentSchema = type({
  active: type('boolean').describe('The active status of the user'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type UserValueComponentSchema = typeof UserValueComponentSchema.infer

export const UserOperationComponentSchema = type({
  op: PatchOpSchema.describe('The operation to perform on the user'),
  value: type(UserValueComponentSchema)
    .or('string')
    .describe('The value to perform the operation on'),
  'path?': type('string').describe('The path to the value to perform the operation on'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type UserOperationComponentSchema = typeof UserOperationComponentSchema.infer

export const UpdateUserSCIMRequestRequestSchema = type({
  schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
  Operations: type(UserOperationComponentSchema)
    .array()
    .describe('The operations to perform on the user'),
}).describe(
  'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
)

export type UpdateUserSCIMRequestRequestSchema = typeof UpdateUserSCIMRequestRequestSchema.infer

export const UserCredentialsResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the user credentials are associated with'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The user the user credentials are associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the user credentials are associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The credentials the user is associated with'),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  credentials: PostgresCredentialsSchema,
  project: ProjectSchema,
})

export type UserCredentialsResponseSchema = typeof UserCredentialsResponseSchema.infer

export const UserCredentialsEnvelopedSchema = type({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsEnvelopedSchema = typeof UserCredentialsEnvelopedSchema.infer

export const UserCredentialsListEnvelopedSchema = type({
  data: type(UserCredentialsResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsListEnvelopedSchema = typeof UserCredentialsListEnvelopedSchema.infer

export const UserCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the user credentials are associated with'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The user the user credentials are associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the user credentials are associated with'),
  credentials_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The credentials the user is associated with'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
})

export type UserCredentialsRequestSchema = typeof UserCredentialsRequestSchema.infer

export const UserLicenseSchema = type({
  license_type: type('string').describe('The type of license, e.g. `developer` or `read_only`'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
})

export type UserLicenseSchema = typeof UserLicenseSchema.infer

export const UserResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'first_name?': 'string',
  'last_name?': 'string',
  email: 'string',
  apitoken_last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  azure_active_directory_connected: 'boolean',
  azure_active_directory_token_retrieval_failure: 'boolean',
  azure_active_directory_username: 'string',
  email_connected: 'boolean',
  email_verified: 'boolean',
  enterprise_connected: 'boolean',
  enterprise_authentication_method: 'string',
  github_connected: 'boolean',
  github_username: 'string',
  gitlab_connected: 'boolean',
  gitlab_username: 'string',
  is_active: 'boolean',
  is_staff: 'boolean',
  last_login: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  show_existing_user_email_verification: 'boolean',
  sso_only_user: 'boolean',
  github_token_retrieval_failure: 'boolean',
  gitlab_token_retrieval_failure: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  permissions: type(UserLicenseSchema).array(),
  auth_provider_infos: 'unknown',
  licenses: 'unknown',
})

export type UserResponseSchema = typeof UserResponseSchema.infer

export const UserListEnvelopedSchema = type({
  data: type(UserResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserListEnvelopedSchema = typeof UserListEnvelopedSchema.infer

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema =
  type("'token'").describe('An enumeration.')

export type SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema =
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema.infer

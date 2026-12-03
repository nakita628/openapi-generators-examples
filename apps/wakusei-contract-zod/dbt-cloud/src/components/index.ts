import * as z from 'zod'

export const DbtAdapterVersionSchema = z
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
  .meta({ description: 'An enumeration.' })

export type DbtAdapterVersionSchema = z.infer<typeof DbtAdapterVersionSchema>

export const SnowflakeConnectionSchema = z.object({
  account: z.string().min(1).max(255),
  database: z.string().min(1).max(255),
  warehouse: z.string().min(1).max(255),
  client_session_keep_alive: z.boolean().default(false).exactOptional(),
  role: z.string().min(1).max(255).exactOptional(),
  allow_sso: z.boolean().default(false).exactOptional(),
  oauth_client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  oauth_client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
})

export type SnowflakeConnectionSchema = z.infer<typeof SnowflakeConnectionSchema>

export const PostgresConnectionSchema = z.object({
  hostname: z.string().min(1).max(1024),
  dbname: z.string().min(1).max(63),
  port: z.int().gt(0).max(65535).default(5432).exactOptional(),
  retries: z.int().min(0).max(10).exactOptional(),
})

export type PostgresConnectionSchema = z.infer<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = z.object({
  hostname: z.string(),
  dbname: z.string(),
  port: z.int().gt(0).max(65535).default(5439).exactOptional(),
  retries: z.int().min(0).max(10).exactOptional(),
})

export type RedshiftConnectionSchema = z.infer<typeof RedshiftConnectionSchema>

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = z
  .enum(['interactive', 'batch'])
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = z.infer<
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionSchema = z.object({
  project_id: z.string().min(1).max(255),
  timeout_seconds: z.int().gt(0).max(86400),
  private_key_id: z.string().min(1).max(255),
  private_key: z.string().meta({ writeOnly: true }),
  client_email: z.string().min(1).max(1024),
  client_id: z.string().min(1).max(255),
  auth_uri: z.string(),
  token_uri: z.string(),
  auth_provider_x509_cert_url: z.string(),
  client_x509_cert_url: z.string(),
  priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().min(1).max(255).exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().min(0).max(60).default(1).exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
})

export type BigqueryConnectionSchema = z.infer<typeof BigqueryConnectionSchema>

export const DeploymentEnvironmentAuthTypeSchema = z
  .enum(['service-account-json', 'external-oauth-wif'])
  .meta({ description: 'An enumeration.' })

export type DeploymentEnvironmentAuthTypeSchema = z.infer<
  typeof DeploymentEnvironmentAuthTypeSchema
>

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = z
  .enum(['interactive', 'batch'])
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = z.infer<
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionV1Schema = z.object({
  deployment_env_auth_type:
    DeploymentEnvironmentAuthTypeSchema.default('service-account-json').exactOptional(),
  project_id: z.string().min(1).max(255),
  private_key_id: z.string().max(255).exactOptional(),
  private_key: z.string().meta({ writeOnly: true }).exactOptional(),
  client_email: z.string().max(1024).exactOptional(),
  client_id: z.string().max(255).exactOptional(),
  auth_uri: z.string().exactOptional(),
  token_uri: z.string().exactOptional(),
  auth_provider_x509_cert_url: z.string().exactOptional(),
  client_x509_cert_url: z.string().exactOptional(),
  job_execution_timeout_seconds: z.int().gt(0).max(86400).exactOptional(),
  priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().min(1).max(255).exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().min(0).max(60).exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use credentials.adapter_version' })
    .exactOptional(),
})

export type BigqueryConnectionV1Schema = z.infer<typeof BigqueryConnectionV1Schema>

export const ClickHouseConnectionSchema = z.object({
  host: z.string().min(1).max(1024),
  port: z.int().gt(0).max(65535).default(8443).exactOptional(),
  database: z.string().max(255).default('').exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use credentials.adapter_version' })
    .exactOptional(),
})

export type ClickHouseConnectionSchema = z.infer<typeof ClickHouseConnectionSchema>

export const DatabricksConnectionSchema = z.object({
  host: z.string().regex(/.*databricks.*/),
  http_path: z.string().regex(/^(\/sql\/|sql\/)/),
  catalog: z.string().default('').exactOptional(),
  client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type DatabricksConnectionSchema = z.infer<typeof DatabricksConnectionSchema>

export const MethodSchema = z.literal('odbc').meta({ description: 'An enumeration.' })

export type MethodSchema = z.infer<typeof MethodSchema>

export const DatabricksSparkConnectionSchema = z.object({
  host: z.string(),
  method: MethodSchema.default('odbc').exactOptional(),
  port: z.int().min(1).max(65535).default(443).exactOptional(),
  cluster: z.string().default('').exactOptional(),
  endpoint: z.string().default('').exactOptional(),
  driver: z.string().default('/opt/simba/spark/lib/64/libsparkodbc_sb64.so').exactOptional(),
  organization: z.string().default('').exactOptional(),
  user: z.string().default('').exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type DatabricksSparkConnectionSchema = z.infer<typeof DatabricksSparkConnectionSchema>

export const TrinoConnectionSchema = z.object({
  host: z.string(),
  method: z.string().default('ldap').exactOptional(),
  port: z.int().gt(0).max(65535).default(443).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type TrinoConnectionSchema = z.infer<typeof TrinoConnectionSchema>

export const FabricConnectionSchema = z.object({
  server: z.string(),
  database: z.string(),
  driver: z.string().default('ODBC Driver 18 for SQL Server').exactOptional(),
  port: z.int().min(1).max(65535).default(1433).exactOptional(),
  retries: z.int().default(1).exactOptional(),
  login_timeout: z.int().default(0).exactOptional(),
  query_timeout: z.int().default(0).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type FabricConnectionSchema = z.infer<typeof FabricConnectionSchema>

export const SynapseConnectionSchema = z.object({
  host: z.string(),
  database: z.string(),
  driver: z.string().default('ODBC Driver 18 for SQL Server').exactOptional(),
  port: z.int().gt(0).max(65535).default(1433).exactOptional(),
  retries: z.int().default(1).exactOptional(),
  login_timeout: z.int().default(0).exactOptional(),
  query_timeout: z.int().default(0).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type SynapseConnectionSchema = z.infer<typeof SynapseConnectionSchema>

export const ConnectionMethodSchema = z
  .enum(['http', 'thrift'])
  .meta({ description: 'An enumeration.' })

export type ConnectionMethodSchema = z.infer<typeof ConnectionMethodSchema>

export const ApacheSparkConnectionSchema = z.object({
  host: z.string(),
  cluster: z.string(),
  method: ConnectionMethodSchema.default('http').exactOptional(),
  connect_timeout: z.int().default(10).exactOptional(),
  connect_retries: z.int().default(0).exactOptional(),
  organization: z.string().default('').exactOptional(),
  user: z.string().default('').exactOptional(),
  auth: z.string().default('').exactOptional(),
  kerberos_service_name: z.string().default('').exactOptional(),
  port: z.int().min(1).max(65535).default(443).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type ApacheSparkConnectionSchema = z.infer<typeof ApacheSparkConnectionSchema>

export const AthenaConnectionSchema = z.object({
  region_name: z.string(),
  database: z.string(),
  work_group: z.string().exactOptional(),
  spark_work_group: z.string().exactOptional(),
  s3_staging_dir: z.string(),
  s3_data_dir: z.string().exactOptional(),
  s3_data_naming: z.string().exactOptional(),
  s3_tmp_table_dir: z.string().exactOptional(),
  poll_interval: z.int().exactOptional(),
  num_retries: z.int().exactOptional(),
  num_boto3_retries: z.int().exactOptional(),
  num_iceberg_retries: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type AthenaConnectionSchema = z.infer<typeof AthenaConnectionSchema>

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = z
  .literal('jwt_bearer')
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = z.infer<
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema
>

export const SalesforceConnectionSchema = z.object({
  login_url: z.string().min(1).max(255),
  database: z.string().min(1).max(255).default('default').exactOptional(),
  data_transform_run_timeout: z.int().default(180000).exactOptional(),
  auth_type:
    SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.default('jwt_bearer').exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type SalesforceConnectionSchema = z.infer<typeof SalesforceConnectionSchema>

export const TeradataConnectionSchema = z.object({
  port: z.string().exactOptional(),
  tmode: z.literal('ANSI').default('ANSI').exactOptional(),
  host: z.string(),
  retries: z.int().exactOptional(),
  request_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type TeradataConnectionSchema = z.infer<typeof TeradataConnectionSchema>

export const AccountConnectionCreateBodyRequestSchema = z
  .strictObject({
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the connection is associated with' }),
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
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type AccountConnectionCreateBodyRequestSchema = z.infer<
  typeof AccountConnectionCreateBodyRequestSchema
>

export const AccountConnectionDetailSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  name: z.string().meta({ description: 'The name of the connection' }),
  adapter_version: DbtAdapterVersionSchema.meta({
    description: 'Identifies the warehouse and version of its adapter',
  }),
  private_link_endpoint_id: z.string().exactOptional(),
  is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
  oauth_redirect_uri: z
    .string()
    .meta({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    }),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_configured_for_native_oauth: z.boolean().exactOptional(),
  platform_metadata_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  analytics_credentials_id: z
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
})

export type AccountConnectionDetailSchema = z.infer<typeof AccountConnectionDetailSchema>

export const StatusSchema = z.object({
  code: z.int().exactOptional(),
  is_success: z.boolean().exactOptional(),
  user_message: z.string().exactOptional(),
  developer_message: z.string().default('').exactOptional(),
})

export type StatusSchema = z.infer<typeof StatusSchema>

export const AccountConnectionDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AccountConnectionDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AccountConnectionDetailResponseSchema = z.infer<
  typeof AccountConnectionDetailResponseSchema
>

export const AccountConnectionListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  name: z.string().meta({ description: 'The name of the connection' }),
  adapter_version: DbtAdapterVersionSchema.meta({
    description: 'Identifies the warehouse and version of its adapter',
  }),
  private_link_endpoint_id: z.string().exactOptional(),
  is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
  environment__count: z
    .int()
    .meta({ description: 'The number of environments using this connection' }),
  platform_metadata_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  analytics_credentials_id: z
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
    .meta({
      description:
        'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
    })
    .exactOptional(),
})

export type AccountConnectionListSchema = z.infer<typeof AccountConnectionListSchema>

export const AccountConnectionListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AccountConnectionListSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AccountConnectionListResponseSchema = z.infer<
  typeof AccountConnectionListResponseSchema
>

export const OptionalSnowflakeConnectionSchema = z.object({
  account: z.string().exactOptional(),
  database: z.string().exactOptional(),
  warehouse: z.string().exactOptional(),
  client_session_keep_alive: z.boolean().exactOptional(),
  role: z.string().exactOptional(),
  allow_sso: z.boolean().exactOptional(),
  oauth_client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  oauth_client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
})

export type OptionalSnowflakeConnectionSchema = z.infer<typeof OptionalSnowflakeConnectionSchema>

export const OptionalPostgresConnectionSchema = z.object({
  hostname: z.string().exactOptional(),
  dbname: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
})

export type OptionalPostgresConnectionSchema = z.infer<typeof OptionalPostgresConnectionSchema>

export const OptionalRedshiftConnectionSchema = z.object({
  hostname: z.string().exactOptional(),
  dbname: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
})

export type OptionalRedshiftConnectionSchema = z.infer<typeof OptionalRedshiftConnectionSchema>

export const OptionalBigqueryConnectionSchema = z.object({
  project_id: z.string().exactOptional(),
  timeout_seconds: z.int().exactOptional(),
  private_key_id: z.string().exactOptional(),
  private_key: z.string().meta({ writeOnly: true }).exactOptional(),
  client_email: z.string().exactOptional(),
  client_id: z.string().exactOptional(),
  auth_uri: z.string().exactOptional(),
  token_uri: z.string().exactOptional(),
  auth_provider_x509_cert_url: z.string().exactOptional(),
  client_x509_cert_url: z.string().exactOptional(),
  priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
})

export type OptionalBigqueryConnectionSchema = z.infer<typeof OptionalBigqueryConnectionSchema>

export const OptionalBigqueryConnectionV1Schema = z.object({
  deployment_env_auth_type: DeploymentEnvironmentAuthTypeSchema.exactOptional(),
  project_id: z.string().exactOptional(),
  private_key_id: z.string().exactOptional(),
  private_key: z.string().meta({ writeOnly: true }).exactOptional(),
  client_email: z.string().exactOptional(),
  client_id: z.string().exactOptional(),
  auth_uri: z.string().exactOptional(),
  token_uri: z.string().exactOptional(),
  auth_provider_x509_cert_url: z.string().exactOptional(),
  client_x509_cert_url: z.string().exactOptional(),
  job_execution_timeout_seconds: z.int().exactOptional(),
  priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalBigqueryConnectionV1Schema = z.infer<typeof OptionalBigqueryConnectionV1Schema>

export const OptionalClickHouseConnectionSchema = z.object({
  host: z.string().exactOptional(),
  port: z.int().exactOptional(),
  database: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalClickHouseConnectionSchema = z.infer<typeof OptionalClickHouseConnectionSchema>

export const OptionalDatabricksConnectionSchema = z.object({
  host: z.string().exactOptional(),
  http_path: z.string().exactOptional(),
  catalog: z.string().exactOptional(),
  client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalDatabricksConnectionSchema = z.infer<typeof OptionalDatabricksConnectionSchema>

export const OptionalDatabricksSparkConnectionSchema = z.object({
  host: z.string().exactOptional(),
  method: MethodSchema.exactOptional(),
  port: z.int().exactOptional(),
  cluster: z.string().exactOptional(),
  endpoint: z.string().exactOptional(),
  driver: z.string().exactOptional(),
  organization: z.string().exactOptional(),
  user: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalDatabricksSparkConnectionSchema = z.infer<
  typeof OptionalDatabricksSparkConnectionSchema
>

export const OptionalTrinoConnectionSchema = z.object({
  host: z.string().exactOptional(),
  method: z.string().exactOptional(),
  port: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalTrinoConnectionSchema = z.infer<typeof OptionalTrinoConnectionSchema>

export const OptionalFabricConnectionSchema = z.object({
  server: z.string().exactOptional(),
  database: z.string().exactOptional(),
  driver: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
  login_timeout: z.int().exactOptional(),
  query_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalFabricConnectionSchema = z.infer<typeof OptionalFabricConnectionSchema>

export const OptionalSynapseConnectionSchema = z.object({
  host: z.string().exactOptional(),
  database: z.string().exactOptional(),
  driver: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
  login_timeout: z.int().exactOptional(),
  query_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalSynapseConnectionSchema = z.infer<typeof OptionalSynapseConnectionSchema>

export const OptionalApacheSparkConnectionSchema = z.object({
  host: z.string().exactOptional(),
  cluster: z.string().exactOptional(),
  method: ConnectionMethodSchema.exactOptional(),
  connect_timeout: z.int().exactOptional(),
  connect_retries: z.int().exactOptional(),
  organization: z.string().exactOptional(),
  user: z.string().exactOptional(),
  auth: z.string().exactOptional(),
  kerberos_service_name: z.string().exactOptional(),
  port: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalApacheSparkConnectionSchema = z.infer<
  typeof OptionalApacheSparkConnectionSchema
>

export const OptionalAthenaConnectionSchema = z.object({
  region_name: z.string().exactOptional(),
  database: z.string().exactOptional(),
  work_group: z.string().exactOptional(),
  spark_work_group: z.string().exactOptional(),
  s3_staging_dir: z.string().exactOptional(),
  s3_data_dir: z.string().exactOptional(),
  s3_data_naming: z.string().exactOptional(),
  s3_tmp_table_dir: z.string().exactOptional(),
  poll_interval: z.int().exactOptional(),
  num_retries: z.int().exactOptional(),
  num_boto3_retries: z.int().exactOptional(),
  num_iceberg_retries: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalAthenaConnectionSchema = z.infer<typeof OptionalAthenaConnectionSchema>

export const OptionalSalesforceConnectionSchema = z.object({
  login_url: z.string().exactOptional(),
  database: z.string().exactOptional(),
  data_transform_run_timeout: z.int().exactOptional(),
  auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalSalesforceConnectionSchema = z.infer<typeof OptionalSalesforceConnectionSchema>

export const OptionalTeradataConnectionSchema = z.object({
  port: z.string().exactOptional(),
  tmode: z.string().exactOptional(),
  host: z.string().exactOptional(),
  retries: z.int().exactOptional(),
  request_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalTeradataConnectionSchema = z.infer<typeof OptionalTeradataConnectionSchema>

export const AccountConnectionUpdateBodyRequestSchema = z
  .strictObject({
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the connection is associated with' })
      .exactOptional(),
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
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type AccountConnectionUpdateBodyRequestSchema = z.infer<
  typeof AccountConnectionUpdateBodyRequestSchema
>

export const PlanEnumSchema = z
  .enum([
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
  ])
  .meta({
    description:
      '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  })

export type PlanEnumSchema = z.infer<typeof PlanEnumSchema>

export const LockCauseEnumSchema = z
  .enum([
    'trial_expired',
    'cancelled',
    'unpaid',
    'provisioned_team_annual',
    'other',
    'migrated',
    'workshop',
    'frozen',
  ])
  .meta({
    description:
      '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  })

export type LockCauseEnumSchema = z.infer<typeof LockCauseEnumSchema>

export const DefaultLicenseTypeEnumSchema = z
  .enum(['developer', 'read_only', 'analyst', 'it'])
  .meta({
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  })

export type DefaultLicenseTypeEnumSchema = z.infer<typeof DefaultLicenseTypeEnumSchema>

export const GroupSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  assign_by_default: z.boolean(),
  sso_mapping_groups: z.array(z.string()).exactOptional(),
})

export type GroupSchema = z.infer<typeof GroupSchema>

export const AccountResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  name: z.string().meta({ description: 'The name of the account' }).exactOptional(),
  plan: PlanEnumSchema.meta({
    description:
      'The active plan type for the account\n\n* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
    readOnly: true,
  }),
  run_slots: z
    .int()
    .default(1)
    .meta({ description: 'The total number of run slots the account may use', readOnly: true }),
  developer_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of developer seats the account may use',
      readOnly: true,
    }),
  it_seats: z
    .int()
    .default(0)
    .meta({ description: 'The total number of IT seats the account may use', readOnly: true }),
  explorer_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of explorer seats the account may use',
      readOnly: true,
    }),
  analyst_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of pre-purchased analyst seats for the account',
      readOnly: true,
    }),
  read_only_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of Read Only seats the account may use',
      readOnly: true,
    }),
  locked: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the account is currently locked', readOnly: true }),
  lock_reason: z.string().meta({ description: 'Why the account is locked', readOnly: true }),
  lock_cause: LockCauseEnumSchema.meta({
    description:
      'Why the account is locked\n\n* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
    readOnly: true,
  }),
  unlocked_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  pending_cancel: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the account is pending cancellation', readOnly: true }),
  billing_email_address: z
    .string()
    .meta({ description: 'The email address to send billing notifications to', readOnly: true }),
  pod_memory_request_mebibytes: z
    .int()
    .default(600)
    .meta({ description: 'The amount of memory (in MiB) to request for run pods', readOnly: true }),
  develop_pod_memory_request_mebibytes: z
    .int()
    .default(0)
    .meta({
      description: 'The amount of memory (in MiB) to request for develop pods',
      readOnly: true,
    }),
  run_duration_limit_seconds: z
    .int()
    .default(86400)
    .meta({
      description:
        'The maximum duration that a run may is permitted to execute for before it is terminated',
      readOnly: true,
    }),
  queue_limit: z
    .int()
    .default(50)
    .meta({ description: 'The maximum number of runs that may be queued at once', readOnly: true }),
  enterprise_login_slug: z
    .string()
    .meta({ description: 'The enterprise login URL, if available', readOnly: true }),
  business_critical: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether this account is on a Business Critical plan', readOnly: true }),
  default_license_type: DefaultLicenseTypeEnumSchema.default('read_only')
    .meta({
      description:
        "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
    })
    .exactOptional(),
  starter_repo_url: z
    .string()
    .meta({
      description: 'If defined, the URL used to initialize new dbt projects',
      readOnly: true,
    }),
  git_auth_level: z.string().meta({ readOnly: true }),
  identifier: z
    .string()
    .meta({ description: 'A globally unique (cross-cell) identifier', readOnly: true }),
  trial_end_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  static_subdomain: z.string().meta({ readOnly: true }),
  vanity_subdomain: z.string().meta({ readOnly: true }),
  run_locked_until: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  docs_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '(Deprecated)' })
    .exactOptional(),
  freshness_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '(Deprecated)' })
    .exactOptional(),
  copilot_locked_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When copilot will be enabled again for the account', readOnly: true }),
  agent_credit_locked: z
    .boolean()
    .default(false)
    .meta({
      description:
        "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
      readOnly: true,
    }),
  account_migration_events: z.array(z.any()).meta({ description: '(Deprecated)', readOnly: true }),
  groups: z
    .array(GroupSchema)
    .default([])
    .meta({ description: 'The user groups in the account', readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type AccountResponseSchema = z.infer<typeof AccountResponseSchema>

export const CustomPaginationSchema = z.object({
  count: z.int().meta({ description: 'Number of items in the current page' }),
  total_count: z.int().meta({ description: 'Total number of items' }),
})

export type CustomPaginationSchema = z.infer<typeof CustomPaginationSchema>

export const ExtraSchema = z.object({
  filters: z.record(z.string(), z.any()).meta({ description: 'Filters applied to the request' }),
  order_by: z.string().meta({ description: 'Ordering applied to the request' }),
  pagination: CustomPaginationSchema,
})

export type ExtraSchema = z.infer<typeof ExtraSchema>

export const ResponseStatusSchema = z.object({
  code: z.int().default(200).meta({ description: 'HTTP status code' }).exactOptional(),
  is_success: z.boolean().meta({ description: 'Whether the request was successful or not' }),
  user_message: z.string().meta({ description: 'End-user friendly success or error message' }),
  developer_message: z
    .string()
    .meta({ description: 'Developer friendly success or error message' }),
})

export type ResponseStatusSchema = z.infer<typeof ResponseStatusSchema>

export const AccountListEnvelopedSchema = z.object({
  data: z.array(AccountResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type AccountListEnvelopedSchema = z.infer<typeof AccountListEnvelopedSchema>

export const UserSchema = z.object({ first_name: z.string(), last_name: z.string() })

export type UserSchema = z.infer<typeof UserSchema>

export const Type34eEnumSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description: '* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM',
  })

export type Type34eEnumSchema = z.infer<typeof Type34eEnumSchema>

export const PermissionSetEnumSchema = z
  .enum([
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
  ])
  .meta({
    description:
      '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
  })

export type PermissionSetEnumSchema = z.infer<typeof PermissionSetEnumSchema>

export const ServiceTokenPermissionSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean(),
  permission_set: PermissionSetEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  writable_environment_categories: z
    .array(z.string())
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
})

export type ServiceTokenPermissionSchema = z.infer<typeof ServiceTokenPermissionSchema>

export const AccountScopedPATResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  uid: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  token_string: z.string().meta({ readOnly: true }),
  last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  last_identify: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user: UserSchema.exactOptional(),
  type: Type34eEnumSchema.exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata_only: z.boolean().default(false).exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  service_token_permissions: z
    .array(ServiceTokenPermissionSchema)
    .default([])
    .meta({ readOnly: true }),
})

export type AccountScopedPATResponseSchema = z.infer<typeof AccountScopedPATResponseSchema>

export const AccountScopedPATResponseEnvelopedSchema = z.object({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
})

export type AccountScopedPATResponseEnvelopedSchema = z.infer<
  typeof AccountScopedPATResponseEnvelopedSchema
>

export const AccountScopedPATRotateRequestRequestSchema = z.object({
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AccountScopedPATRotateRequestRequestSchema = z.infer<
  typeof AccountScopedPATRotateRequestRequestSchema
>

export const LicenseTypeSchema = z
  .enum(['developer', 'read_only', 'analyst', 'it'])
  .meta({ description: 'An enumeration.' })

export type LicenseTypeSchema = z.infer<typeof LicenseTypeSchema>

export const AccountUserLicenseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  license_type: LicenseTypeSchema,
})

export type AccountUserLicenseSchema = z.infer<typeof AccountUserLicenseSchema>

export const AccountUserSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  email: z.string().meta({ description: 'The email address of the user' }),
  first_name: z.string().meta({ description: 'The first name of the user' }),
  last_name: z.string().meta({ description: 'The last name of the user' }),
  fullname: z.string().meta({ description: 'The full name of the user' }),
  email_verified: z.boolean().meta({ description: 'Whether the user has verified their email' }),
  license: AccountUserLicenseSchema.meta({
    description: 'The license assigned to the user for the account',
  }),
  is_active: z
    .boolean()
    .default(false)
    .meta({ description: 'A boolean indicating if this user is active' })
    .exactOptional(),
  is_staff: z.boolean().default(false).exactOptional(),
  scim_managed: z
    .boolean()
    .meta({ description: 'Whether the user is managed via SCIM' })
    .exactOptional(),
})

export type AccountUserSchema = z.infer<typeof AccountUserSchema>

export const ConnectionTypeEnumSchema = z
  .enum(['postgres', 'redshift', 'snowflake', 'bigquery', 'adapter'])
  .meta({
    description:
      '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  })

export type ConnectionTypeEnumSchema = z.infer<typeof ConnectionTypeEnumSchema>

export const AdapterPrivateLinkPropertiesSchema = z.object({
  endpoint_type: ConnectionTypeEnumSchema.meta({
    description:
      'The type of private link endpoint eligible. Typically ["adapter"]\n\n* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  }),
  hostname_field: z
    .string()
    .default('host')
    .meta({ description: 'The field in the connection schema that contains the hostname' })
    .exactOptional(),
  strip_suffix: z
    .string()
    .meta({
      description:
        'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
    }),
})

export type AdapterPrivateLinkPropertiesSchema = z.infer<typeof AdapterPrivateLinkPropertiesSchema>

export const AdapterMetadataSchema = z.object({
  title: z.string().meta({ description: 'Brief human-facing name for the adapter' }),
  docs_link: z.string().meta({ description: 'Link to the dbt core docs for this adapter' }),
  image_link: z.string(),
  private_link: AdapterPrivateLinkPropertiesSchema.meta({
    description: 'Private link properties of the adapter; None means PrivateLink is unsupported',
  }).exactOptional(),
})

export type AdapterMetadataSchema = z.infer<typeof AdapterMetadataSchema>

export const FieldGroupSchema = z.object({ name: z.string(), members: z.array(z.string()) })

export type FieldGroupSchema = z.infer<typeof FieldGroupSchema>

export const SchemaSchema = z.object({
  field_order: z
    .array(z.string())
    .meta({ description: 'The field order for display in the UI' })
    .exactOptional(),
  field_groups: z
    .array(FieldGroupSchema)
    .meta({ description: 'Specification of how certain fields should be grouped' })
    .exactOptional(),
})

export type SchemaSchema = z.infer<typeof SchemaSchema>

export const AdapterSchema = z.object({
  metadata: AdapterMetadataSchema.meta({ description: 'High level information about the adapter' }),
  connection: SchemaSchema.meta({
    description: 'The set of connection-level fields for this adapter',
  }).exactOptional(),
  credential: SchemaSchema.meta({
    description: 'The set of credential-level fields for this adapter',
  }).exactOptional(),
  platform_metadata_credentials: SchemaSchema.meta({
    description: 'The set of platform metadata credential-level fields for this adapter',
  }).exactOptional(),
  analytics_credentials: SchemaSchema.meta({
    description: 'The set of analytics credentials fields for this adapter',
  }).exactOptional(),
  semantic_layer_credentials: SchemaSchema.meta({
    description: 'The set of semantic layer credential-level fields for this adapter',
  }).exactOptional(),
  cost_insights_config: SchemaSchema.meta({
    description: 'The set of cost insights configuration fields for this adapter',
  }).exactOptional(),
})

export type AdapterSchema = z.infer<typeof AdapterSchema>

export const AdapterConfigSchemaSchema = z.object({})

export type AdapterConfigSchemaSchema = z.infer<typeof AdapterConfigSchemaSchema>

export const AdapterSchemaResponseSchema = z.object({ adapter: AdapterSchema.exactOptional() })

export type AdapterSchemaResponseSchema = z.infer<typeof AdapterSchemaResponseSchema>

export const AdapterSchemaResponseEnvelopedSchema = z.object({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
})

export type AdapterSchemaResponseEnvelopedSchema = z.infer<
  typeof AdapterSchemaResponseEnvelopedSchema
>

export const AdapterVersionEnumSchema = z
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
  .meta({
    description:
      '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  })

export type AdapterVersionEnumSchema = z.infer<typeof AdapterVersionEnumSchema>

export const All597EnumSchema = z.literal(false)

export type All597EnumSchema = z.infer<typeof All597EnumSchema>

export const All61dEnumSchema = z.literal(true)

export type All61dEnumSchema = z.infer<typeof All61dEnumSchema>

export const SelectionEnumSchema = z.literal('all')

export type SelectionEnumSchema = z.infer<typeof SelectionEnumSchema>

export const StatusEnumSchema = z.enum(['complete', 'partial'])

export type StatusEnumSchema = z.infer<typeof StatusEnumSchema>

export const StopReasonEnumSchema = z.literal('request_limit')

export type StopReasonEnumSchema = z.infer<typeof StopReasonEnumSchema>

export const AllEnvironmentOverridesResourceSchema = z.object({
  selection: SelectionEnumSchema,
  status: StatusEnumSchema,
  processed_environment_count: z.int(),
  changed_environment_count: z.int(),
  unchanged_environment_count: z.int(),
  skipped_environment_count: z.int(),
  remaining_environment_count: z
    .int()
    .meta({
      description: "Matching environments still after this request's slice when it committed.",
    }),
  stop_reason: StopReasonEnumSchema.nullable().meta({
    description: 'request_limit when more environments remain; null when complete.',
  }),
  next_cursor: z
    .string()
    .nullable()
    .meta({ description: 'Resume with the identical all-mode selection and action.' }),
})

export type AllEnvironmentOverridesResourceSchema = z.infer<
  typeof AllEnvironmentOverridesResourceSchema
>

export const AnalyticsCredentialsDeleteSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the deleted credentials' }),
})

export type AnalyticsCredentialsDeleteSchema = z.infer<typeof AnalyticsCredentialsDeleteSchema>

export const AnalyticsCredentialsDeleteResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AnalyticsCredentialsDeleteSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AnalyticsCredentialsDeleteResponseSchema = z.infer<
  typeof AnalyticsCredentialsDeleteResponseSchema
>

export const AnalyticsCredentialsDetailSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID for the credential' }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the associated account' }),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Connection ID' }),
  adapter_version: z.string().meta({ description: 'The adapter version' }),
  config: AdapterConfigSchemaSchema.meta({
    description: 'The adapter-specific configuration for the credentials',
  }),
})

export type AnalyticsCredentialsDetailSchema = z.infer<typeof AnalyticsCredentialsDetailSchema>

export const AnalyticsCredentialsDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AnalyticsCredentialsDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AnalyticsCredentialsDetailResponseSchema = z.infer<
  typeof AnalyticsCredentialsDetailResponseSchema
>

export const AnalyticsCredentialsListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID for the credential' }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the associated account' }),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Connection ID' }),
  adapter_version: z.string().meta({ description: 'The adapter version' }),
})

export type AnalyticsCredentialsListSchema = z.infer<typeof AnalyticsCredentialsListSchema>

export const V3RequestParamsSchema = z
  .object({})
  .meta({
    description:
      'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
  })

export type V3RequestParamsSchema = z.infer<typeof V3RequestParamsSchema>

export const V3ResponsePaginationSchema = z.object({ count: z.int(), total_count: z.int() })

export type V3ResponsePaginationSchema = z.infer<typeof V3ResponsePaginationSchema>

export const V3ResponseExtraDataSchema = z.object({
  filters: V3RequestParamsSchema.exactOptional(),
  order_by: z.union([z.string(), z.array(z.string())]).exactOptional(),
  pagination: V3ResponsePaginationSchema,
})

export type V3ResponseExtraDataSchema = z.infer<typeof V3ResponseExtraDataSchema>

export const AnalyticsCredentialsListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(AnalyticsCredentialsListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type AnalyticsCredentialsListResponseSchema = z.infer<
  typeof AnalyticsCredentialsListResponseSchema
>

export const AssignGroupsRequestRequestSchema = z.object({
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
})

export type AssignGroupsRequestRequestSchema = z.infer<typeof AssignGroupsRequestRequestSchema>

export const AuditLogBulkExportDownloadResponseSchema = z.object({
  download_url: z.string().exactOptional(),
})

export type AuditLogBulkExportDownloadResponseSchema = z.infer<
  typeof AuditLogBulkExportDownloadResponseSchema
>

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = z.object({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportDownloadResponseEnvelopedSchema = z.infer<
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema
>

export const AuditLogBulkExportStatusResponseSchema = z.object({
  is_running: z.boolean().exactOptional(),
})

export type AuditLogBulkExportStatusResponseSchema = z.infer<
  typeof AuditLogBulkExportStatusResponseSchema
>

export const AuditLogBulkExportStatusResponseEnvelopedSchema = z.object({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportStatusResponseEnvelopedSchema = z.infer<
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema
>

export const AuditLogStartBulkExportResponseSchema = z.object({
  job_id: z.string().exactOptional(),
})

export type AuditLogStartBulkExportResponseSchema = z.infer<
  typeof AuditLogStartBulkExportResponseSchema
>

export const AuditLogStartBulkExportResponseEnvelopedSchema = z.object({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogStartBulkExportResponseEnvelopedSchema = z.infer<
  typeof AuditLogStartBulkExportResponseEnvelopedSchema
>

export const AvailabilityEnumSchema = z.enum(['available', 'empty', 'unavailable'])

export type AvailabilityEnumSchema = z.infer<typeof AvailabilityEnumSchema>

export const BaseConnectionV3Schema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the connection is associated with' }),
  name: z.string().meta({ description: 'The name of the connection' }),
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
  private_link_endpoint_id: z.string().exactOptional(),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
})

export type BaseConnectionV3Schema = z.infer<typeof BaseConnectionV3Schema>

export const BaseConnectionV3ResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the connection is associated with' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the connection' }).exactOptional(),
  type: ConnectionTypeEnumSchema.exactOptional(),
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
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  private_link_endpoint_id: z.string().exactOptional(),
  oauth_redirect_uri: z
    .string()
    .meta({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
      readOnly: true,
    }),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type BaseConnectionV3ResponseSchema = z.infer<typeof BaseConnectionV3ResponseSchema>

export const BaseConnectionV3EnvelopedSchema = z.object({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3EnvelopedSchema = z.infer<typeof BaseConnectionV3EnvelopedSchema>

export const BaseConnectionV3ListEnvelopedSchema = z.object({
  data: z.array(BaseConnectionV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3ListEnvelopedSchema = z.infer<
  typeof BaseConnectionV3ListEnvelopedSchema
>

export const BaseConnectionV3RequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the connection is associated with' }),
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
})

export type BaseConnectionV3RequestSchema = z.infer<typeof BaseConnectionV3RequestSchema>

export const BasisEnumSchema = z.literal('effective')

export type BasisEnumSchema = z.infer<typeof BasisEnumSchema>

export const BigqueryCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  schema: z.string(),
  target_name: z.string(),
  _refresh_token: z.string().exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type BigqueryCredentialsSchema = z.infer<typeof BigqueryCredentialsSchema>

export const BigqueryCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  schema: z.string().min(1),
  target_name: z.string().min(1),
  _refresh_token: z.string().min(1).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type BigqueryCredentialsRequestSchema = z.infer<typeof BigqueryCredentialsRequestSchema>

export const BlockedReasonEnumSchema = z.enum(['not_legacy', 'no_develop_access', 'unavailable'])

export type BlockedReasonEnumSchema = z.infer<typeof BlockedReasonEnumSchema>

export const BulkPutErrorResponseSchema = z.object({ reason: z.string().exactOptional() })

export type BulkPutErrorResponseSchema = z.infer<typeof BulkPutErrorResponseSchema>

export const BulkPutErrorResponseEnvelopedSchema = z.object({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutErrorResponseEnvelopedSchema = z.infer<
  typeof BulkPutErrorResponseEnvelopedSchema
>

export const BulkPutSuccessResponseSchema = z.object({
  message: z.string().exactOptional(),
  new_var_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  deleted_var_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  failures: z
    .any()
    .meta({ description: 'Map of environment name to failure reason.' })
    .exactOptional(),
})

export type BulkPutSuccessResponseSchema = z.infer<typeof BulkPutSuccessResponseSchema>

export const BulkPutSuccessResponseEnvelopedSchema = z.object({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutSuccessResponseEnvelopedSchema = z.infer<
  typeof BulkPutSuccessResponseEnvelopedSchema
>

export const CohortEnumSchema = z.literal('baseline_legacy')

export type CohortEnumSchema = z.infer<typeof CohortEnumSchema>

export const ComplianceCountsResourceSchema = z.object({
  total: z.int(),
  compliant: z.int(),
  non_compliant: z.int(),
})

export type ComplianceCountsResourceSchema = z.infer<typeof ComplianceCountsResourceSchema>

export const ScopeEnumSchema = z.enum(['account', 'project'])

export type ScopeEnumSchema = z.infer<typeof ScopeEnumSchema>

export const ComplianceSummaryResourceSchema = z.object({
  basis: BasisEnumSchema.meta({
    description: 'Compliance uses effective execution versions after overrides.',
  }),
  scope: ScopeEnumSchema.meta({
    description: 'Scope of readable resources included in these counts.',
  }),
  projects: ComplianceCountsResourceSchema,
  environments: ComplianceCountsResourceSchema,
  jobs: ComplianceCountsResourceSchema,
})

export type ComplianceSummaryResourceSchema = z.infer<typeof ComplianceSummaryResourceSchema>

export const ServiceTokenTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({ description: 'An enumeration.' })

export type ServiceTokenTypeSchema = z.infer<typeof ServiceTokenTypeSchema>

export const CreateAccountScopedPATSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the service token is associated with' }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ServiceTokenTypeSchema.exactOptional(),
  uid: z.string().meta({ description: 'The unique identifier for the service token' }),
  name: z.string().meta({ description: 'The name of the service token' }),
  state: z
    .int()
    .meta({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
  token: z.string().meta({ description: 'The hashed token secret' }).exactOptional(),
  token_string: z
    .string()
    .meta({ description: 'The full token string used to authenticate clients' }),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token stops authenticating. Null means it never expires.' })
    .exactOptional(),
  last_used: z.iso.datetime({ offset: true }).meta({ description: 'Deprecated.' }).exactOptional(),
  last_identify: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  user: z.object({}).meta({ description: 'Deprecated.' }).exactOptional(),
  service_token_permissions: z
    .array(z.object({}))
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  semantic_layer_credentials: z
    .array(z.object({}))
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  metadata_only: z.boolean().default(false).meta({ description: 'Deprecated.' }).exactOptional(),
  webhooks_only: z.boolean().default(false).meta({ description: 'Deprecated.' }).exactOptional(),
})

export type CreateAccountScopedPATSchema = z.infer<typeof CreateAccountScopedPATSchema>

export const CreateAccountScopedPATBodyTypeEnumSchema = z.union([z.literal(1), z.literal(2)])

export type CreateAccountScopedPATBodyTypeEnumSchema = z.infer<
  typeof CreateAccountScopedPATBodyTypeEnumSchema
>

export const CreateAccountScopedPATBodyRequestSchema = z
  .object({
    name: z.string().min(1),
    type: CreateAccountScopedPATBodyTypeEnumSchema.exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating an account-scoped personal access token.' })

export type CreateAccountScopedPATBodyRequestSchema = z.infer<
  typeof CreateAccountScopedPATBodyRequestSchema
>

export const CreateAnalyticsCredentialBodyRequestSchema = z
  .strictObject({
    connection_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Connection ID' }),
    config: z
      .object({})
      .meta({ description: 'The adapter-specific configuration for the credentials' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'Analytics credentials for a connection.' })

export type CreateAnalyticsCredentialBodyRequestSchema = z.infer<
  typeof CreateAnalyticsCredentialBodyRequestSchema
>

export const CreateEnvironmentVariableValuesBodySchema = z
  .looseObject({
    new_name: z.string().meta({ description: 'Name of the variable to create.' }),
    project: z.string().meta({ description: 'The project-wide default value.' }).exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['new_name', 'project'].includes(key) ||
        z
          .string()
          .nullable()
          .meta({
            description:
              'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'A new variable, keyed by `new_name`, and its value per environment name.' })

export type CreateEnvironmentVariableValuesBodySchema = z.infer<
  typeof CreateEnvironmentVariableValuesBodySchema
>

export const CreateEnvironmentVariablesBulkBodyRequestSchema = z
  .strictObject({
    env_var: z.union([
      z.array(CreateEnvironmentVariableValuesBodySchema),
      CreateEnvironmentVariableValuesBodySchema,
    ]),
  })
  .meta({ description: 'One variable, or a list of variables, to create.' })

export type CreateEnvironmentVariablesBulkBodyRequestSchema = z.infer<
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema
>

export const CreateGroupBodyRequestSchema = z
  .strictObject({
    name: z.string(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Defaults to the account in the path.' })
      .exactOptional(),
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
  })
  .meta({ description: 'A permission group.' })

export type CreateGroupBodyRequestSchema = z.infer<typeof CreateGroupBodyRequestSchema>

export const IPRestrictionTypeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'An enumeration.' })

export type IPRestrictionTypeSchema = z.infer<typeof IPRestrictionTypeSchema>

export const IPRestrictionCidrBodySchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    cidr: z.string(),
    enabled: z.boolean().default(true).exactOptional(),
    state: z.int().meta({ description: '1 keeps the range, 2 deletes it.' }).exactOptional(),
    ip_restriction_rule_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    cidr_ipv6: z.string().meta({ description: 'Read-only, ignored.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
  })

export type IPRestrictionCidrBodySchema = z.infer<typeof IPRestrictionCidrBodySchema>

export const CreateIPRestrictionBodyRequestSchema = z
  .strictObject({
    name: z.string().min(1),
    type: IPRestrictionTypeSchema.meta({ description: '1 allows the ranges, 2 denies them.' }),
    description: z.string().exactOptional(),
    rule_set_enabled: z.boolean().exactOptional(),
    cidrs: z.array(IPRestrictionCidrBodySchema).default([]).exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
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
  })
  .meta({ description: 'An IP restriction rule and its CIDR ranges.' })

export type CreateIPRestrictionBodyRequestSchema = z.infer<
  typeof CreateIPRestrictionBodyRequestSchema
>

export const CreateManagedRepositoryRequestRequestSchema = z.object({ name: z.string().min(1) })

export type CreateManagedRepositoryRequestRequestSchema = z.infer<
  typeof CreateManagedRepositoryRequestRequestSchema
>

export const GroupMemberComponentSchema = z.object({
  value: z.string().meta({ description: 'The ID of the member' }),
  display: z.string().meta({ description: 'The display name of the member' }),
})

export type GroupMemberComponentSchema = z.infer<typeof GroupMemberComponentSchema>

export const CreateOrReplaceGroupSCIMRequestRequestSchema = z
  .object({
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
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateOrReplaceGroupSCIMRequestRequestSchema = z.infer<
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema
>

export const CreateProfileBodyRequestSchema = z
  .strictObject({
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
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'A profile: a connection, credentials and optional extended attributes.' })

export type CreateProfileBodyRequestSchema = z.infer<typeof CreateProfileBodyRequestSchema>

export const CreateSCIMConfigurationRequestRequestSchema = z
  .strictObject({
    enabled: z.boolean(),
    manual_updates_allowed: z.boolean(),
    scim_controlled_license_type: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateSCIMConfigurationRequestRequestSchema = z.infer<
  typeof CreateSCIMConfigurationRequestRequestSchema
>

export const CreateSCIMTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  last_used: z.iso.datetime({ offset: true }).exactOptional(),
  token_string: z.string(),
})

export type CreateSCIMTokenSchema = z.infer<typeof CreateSCIMTokenSchema>

export const CreateSCIMTokenRequestRequestSchema = z
  .strictObject({ name: z.string() })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateSCIMTokenRequestRequestSchema = z.infer<
  typeof CreateSCIMTokenRequestRequestSchema
>

export const PredefinedPermissionSetSchema = z
  .enum([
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
  ])
  .meta({ description: 'An enumeration.' })

export type PredefinedPermissionSetSchema = z.infer<typeof PredefinedPermissionSetSchema>

export const ServiceTokenPermissionGrantSchema = z.object({
  permission_set: PredefinedPermissionSetSchema,
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    })
    .exactOptional(),
})

export type ServiceTokenPermissionGrantSchema = z.infer<typeof ServiceTokenPermissionGrantSchema>

export const CreateServiceTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the service token is associated with' }),
  uid: z.string().meta({ description: 'The unique identifier for the service token' }),
  name: z.string().meta({ description: 'The name of the service token' }),
  state: z
    .int()
    .meta({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
  permission_grants: z
    .array(ServiceTokenPermissionGrantSchema)
    .meta({ description: 'The permissions to be assigned to the service token' })
    .exactOptional(),
  last_used: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time the service token was last used' })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token stops authenticating. Null means it never expires.' })
    .exactOptional(),
  semantic_layer_credentials: z.array(z.object({})).exactOptional(),
  metadata_only: z
    .boolean()
    .default(false)
    .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
    .exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  service_principal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The service principal the token acts as, if any.' })
    .exactOptional(),
  is_expired: z.boolean().default(false).exactOptional(),
  token: z.string().meta({ description: 'The hashed token secret' }).exactOptional(),
  token_string: z
    .string()
    .meta({ description: 'The full token string used to authenticate clients' }),
  last_identify: z.iso.datetime({ offset: true }).exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user: z.object({}).exactOptional(),
  type: ServiceTokenTypeSchema.exactOptional(),
  service_token_permissions: z.array(z.object({})).exactOptional(),
})

export type CreateServiceTokenSchema = z.infer<typeof CreateServiceTokenSchema>

export const CreateServiceTokenRequestRequestSchema = z
  .object({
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
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateServiceTokenRequestRequestSchema = z.infer<
  typeof CreateServiceTokenRequestRequestSchema
>

export const SubscriptionSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().meta({ description: 'Webhook name' }),
  description: z.string().meta({ description: 'Webhook description' }).exactOptional(),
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
  client_url: z.string().meta({ description: 'Endpoint where events are sent' }),
  active: z.boolean().meta({ description: 'Whether or not this Webhook is currently active' }),
  http_status_code: z
    .string()
    .meta({
      description:
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    })
    .exactOptional(),
  dispatched_at: z
    .string()
    .meta({ description: 'Timestamp of when the webhook was last dispatched.' })
    .exactOptional(),
  deactivate_reason: z.string().meta({ description: 'Reason for deactivation' }).exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  account_identifier: z.string().exactOptional(),
})

export type SubscriptionSchema = z.infer<typeof SubscriptionSchema>

export const WebhookResponseStatusSchema = z.object({ code: z.int() })

export type WebhookResponseStatusSchema = z.infer<typeof WebhookResponseStatusSchema>

export const CreateSubscriptionResponseEnvelopeSchema = z.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type CreateSubscriptionResponseEnvelopeSchema = z.infer<
  typeof CreateSubscriptionResponseEnvelopeSchema
>

export const UserNameComponentSchema = z
  .object({
    givenName: z
      .string()
      .default('')
      .meta({ description: 'The given name of the user' })
      .exactOptional(),
    familyName: z
      .string()
      .default('')
      .meta({ description: 'The family name of the user' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserNameComponentSchema = z.infer<typeof UserNameComponentSchema>

export const UserEmailComponentSchema = z
  .object({
    value: z
      .string()
      .default('')
      .meta({ description: 'The email address of the user' })
      .exactOptional(),
    primary: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the email address is the primary email address of the user' })
      .exactOptional(),
    type: z
      .string()
      .default('work')
      .meta({ description: 'The type of the email address' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserEmailComponentSchema = z.infer<typeof UserEmailComponentSchema>

export const CustomAttributesComponentSchema = z
  .object({
    licenseType: LicenseTypeSchema.meta({
      description: 'The license type of the user',
      examples: ['developer'],
    }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CustomAttributesComponentSchema = z.infer<typeof CustomAttributesComponentSchema>

export const CreateUserSCIMRequestRequestSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The user schemas supported by the SCIM provider' }),
    externalId: z
      .string()
      .meta({ description: "The external ID of the user (user's scim id)", examples: ['12uhdfs0'] })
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
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': CustomAttributesComponentSchema.meta(
      {
        description:
          "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
        examples: [{ licenseType: 'developer' }],
      },
    ).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateUserSCIMRequestRequestSchema = z.infer<typeof CreateUserSCIMRequestRequestSchema>

export const PostgresCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  username: z.string().min(1),
  default_schema: z.string().min(1),
  target_name: z.string().min(1),
  password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type PostgresCredentialsRequestSchema = z.infer<typeof PostgresCredentialsRequestSchema>

export const RedshiftCredentialsAuthTypeEnumSchema = z
  .enum(['password', 'external_oauth'])
  .meta({ description: '* `password` - PASSWORD\n* `external_oauth` - OAUTH' })

export type RedshiftCredentialsAuthTypeEnumSchema = z.infer<
  typeof RedshiftCredentialsAuthTypeEnumSchema
>

export const RedshiftCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: z.string().min(1).default('').exactOptional(),
  default_schema: z.string().min(1),
  target_name: z.string().min(1),
  password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type RedshiftCredentialsRequestSchema = z.infer<typeof RedshiftCredentialsRequestSchema>

export const SnowflakeCredentialsAuthTypeEnumSchema = z
  .enum(['password', 'keypair', 'sso', 'external_oauth'])
  .meta({
    description:
      '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
  })

export type SnowflakeCredentialsAuthTypeEnumSchema = z.infer<
  typeof SnowflakeCredentialsAuthTypeEnumSchema
>

export const SnowflakeCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: z.string().min(1),
  user: z.string().min(1).exactOptional(),
  target_name: z.string().min(1),
  role: z.string().min(1).exactOptional(),
  database: z.string().min(1).exactOptional(),
  warehouse: z.string().min(1).exactOptional(),
  _refresh_token: z.string().min(1).exactOptional(),
  password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  private_key: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  private_key_passphrase: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type SnowflakeCredentialsRequestSchema = z.infer<typeof SnowflakeCredentialsRequestSchema>

export const EncryptedJSONValueRequestSchema = z.object({
  _ciphertext: z.string().min(1).default('NOT_SET').exactOptional(),
})

export type EncryptedJSONValueRequestSchema = z.infer<typeof EncryptedJSONValueRequestSchema>

export const DbtAdapterCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  credential_details: EncryptedJSONValueRequestSchema.meta({ writeOnly: true }).exactOptional(),
  target_name: z.string().min(1),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type DbtAdapterCredentialsRequestSchema = z.infer<typeof DbtAdapterCredentialsRequestSchema>

export const CredentialsRequestRequestSchema = z.xor([
  z.intersection(PostgresCredentialsRequestSchema, z.object({ type: z.literal('postgres') })),
  z.intersection(RedshiftCredentialsRequestSchema, z.object({ type: z.literal('redshift') })),
  z.intersection(SnowflakeCredentialsRequestSchema, z.object({ type: z.literal('snowflake') })),
  z.intersection(BigqueryCredentialsRequestSchema, z.object({ type: z.literal('bigquery') })),
  z.intersection(DbtAdapterCredentialsRequestSchema, z.object({ type: z.literal('adapter') })),
])

export type CredentialsRequestRequestSchema = z.infer<typeof CredentialsRequestRequestSchema>

export const PostgresCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  username: z.string(),
  default_schema: z.string(),
  target_name: z.string(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type PostgresCredentialsSchema = z.infer<typeof PostgresCredentialsSchema>

export const RedshiftCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: z.string().default('').exactOptional(),
  default_schema: z.string(),
  target_name: z.string(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type RedshiftCredentialsSchema = z.infer<typeof RedshiftCredentialsSchema>

export const SnowflakeCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: z.string(),
  user: z.string().exactOptional(),
  target_name: z.string(),
  role: z.string().exactOptional(),
  database: z.string().exactOptional(),
  warehouse: z.string().exactOptional(),
  _refresh_token: z.string().exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type SnowflakeCredentialsSchema = z.infer<typeof SnowflakeCredentialsSchema>

export const DbtAdapterCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  target_name: z.string(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type DbtAdapterCredentialsSchema = z.infer<typeof DbtAdapterCredentialsSchema>

export const CredentialsResponseSchema = z.xor([
  z.intersection(PostgresCredentialsSchema, z.object({ type: z.literal('postgres') })),
  z.intersection(RedshiftCredentialsSchema, z.object({ type: z.literal('redshift') })),
  z.intersection(SnowflakeCredentialsSchema, z.object({ type: z.literal('snowflake') })),
  z.intersection(BigqueryCredentialsSchema, z.object({ type: z.literal('bigquery') })),
  z.intersection(DbtAdapterCredentialsSchema, z.object({ type: z.literal('adapter') })),
])

export type CredentialsResponseSchema = z.infer<typeof CredentialsResponseSchema>

export const CredentialsResponseEnvelopedSchema = z.object({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseEnvelopedSchema = z.infer<typeof CredentialsResponseEnvelopedSchema>

export const CredentialsResponseListSchema = z.xor([
  z.intersection(PostgresCredentialsSchema, z.object({ type: z.literal('postgres') })),
  z.intersection(RedshiftCredentialsSchema, z.object({ type: z.literal('redshift') })),
  z.intersection(SnowflakeCredentialsSchema, z.object({ type: z.literal('snowflake') })),
  z.intersection(BigqueryCredentialsSchema, z.object({ type: z.literal('bigquery') })),
  z.intersection(DbtAdapterCredentialsSchema, z.object({ type: z.literal('adapter') })),
])

export type CredentialsResponseListSchema = z.infer<typeof CredentialsResponseListSchema>

export const CredentialsResponseListEnvelopedSchema = z.object({
  data: z.array(CredentialsResponseListSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseListEnvelopedSchema = z.infer<
  typeof CredentialsResponseListEnvelopedSchema
>

export const ResponseDataSchema = z.object({
  message: z.string(),
  new_var_ids: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  failures: z
    .any()
    .meta({
      description:
        'This field will detail specific failures within a single environment variable you are attempting to create.',
    })
    .exactOptional(),
})

export type ResponseDataSchema = z.infer<typeof ResponseDataSchema>

export const CustomEnvironmentVariableBulkResponseSchema = z.object({
  status: z.string().exactOptional(),
  status_code: z.int().exactOptional(),
  key_name: z.string().exactOptional(),
  data: ResponseDataSchema.exactOptional(),
})

export type CustomEnvironmentVariableBulkResponseSchema = z.infer<
  typeof CustomEnvironmentVariableBulkResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = z.object({
  status: z.string().exactOptional(),
  status_code: z.int().exactOptional(),
  key_name: z.string().exactOptional(),
  reason: z.string().exactOptional(),
})

export type CustomEnvironmentVariableBulkResponseFailResponseSchema = z.infer<
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = z.object({
  data: z.array(CustomEnvironmentVariableBulkResponseFailResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = z.infer<
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema
>

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = z.object({
  data: z.array(CustomEnvironmentVariableBulkResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseListEnvelopedSchema = z.infer<
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema
>

export const CustomEnvironmentVariableTypeEnumSchema = z
  .enum(['project', 'environment', 'job', 'user'])
  .meta({
    description:
      '* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user',
  })

export type CustomEnvironmentVariableTypeEnumSchema = z.infer<
  typeof CustomEnvironmentVariableTypeEnumSchema
>

export const Type76eEnumSchema = z
  .enum(['development', 'deployment'])
  .meta({ description: '* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT' })

export type Type76eEnumSchema = z.infer<typeof Type76eEnumSchema>

export const DeploymentTypeEnumSchema = z
  .enum(['production', 'staging'])
  .meta({ description: '* `production` - production\n* `staging` - staging' })

export type DeploymentTypeEnumSchema = z.infer<typeof DeploymentTypeEnumSchema>

export const EnvironmentV3Schema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the environment is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the environment is associated with' }),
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
  name: z.string().meta({ description: 'The name of the environment' }),
  dbt_version: z
    .string()
    .meta({ description: 'The default dbt Version to use for this environment' }),
  type: Type76eEnumSchema,
  use_custom_branch: z.boolean(),
  custom_branch: z.string().exactOptional(),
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
})

export type EnvironmentV3Schema = z.infer<typeof EnvironmentV3Schema>

export const CustomEnvironmentVariableResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  type: CustomEnvironmentVariableTypeEnumSchema.exactOptional(),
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
  display_value: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  environment: EnvironmentV3Schema.meta({ readOnly: true }),
})

export type CustomEnvironmentVariableResponseSchema = z.infer<
  typeof CustomEnvironmentVariableResponseSchema
>

export const CustomEnvironmentVariableEnvelopedSchema = z.object({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableEnvelopedSchema = z.infer<
  typeof CustomEnvironmentVariableEnvelopedSchema
>

export const CustomEnvironmentVariableRequestSchema = z.object({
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
})

export type CustomEnvironmentVariableRequestSchema = z.infer<
  typeof CustomEnvironmentVariableRequestSchema
>

export const DbtAdapterResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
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
  adapter_version: AdapterVersionEnumSchema.exactOptional(),
  metadata_json: z.any().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type DbtAdapterResponseSchema = z.infer<typeof DbtAdapterResponseSchema>

export const DbtAdapterEnvelopedSchema = z.object({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
})

export type DbtAdapterEnvelopedSchema = z.infer<typeof DbtAdapterEnvelopedSchema>

export const DbtAdapterRequestSchema = z.object({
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
})

export type DbtAdapterRequestSchema = z.infer<typeof DbtAdapterRequestSchema>

export const DeleteSubscriptionResponseDataSchema = z.object({ id: z.string() })

export type DeleteSubscriptionResponseDataSchema = z.infer<
  typeof DeleteSubscriptionResponseDataSchema
>

export const DeleteSubscriptionResponseStatusSchema = z.object({
  code: z.int(),
  is_success: z.boolean(),
})

export type DeleteSubscriptionResponseStatusSchema = z.infer<
  typeof DeleteSubscriptionResponseStatusSchema
>

export const DeleteSubscriptionResponseEnvelopeSchema = z.object({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
})

export type DeleteSubscriptionResponseEnvelopeSchema = z.infer<
  typeof DeleteSubscriptionResponseEnvelopeSchema
>

export const DeployKeySchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  public_key: z.string(),
  state: z
    .int()
    .default(1)
    .meta({ description: '(Deprecated)', examples: [1] })
    .exactOptional(),
})

export type DeployKeySchema = z.infer<typeof DeployKeySchema>

export const DetailAccountUserResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AccountUserSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailAccountUserResponseSchema = z.infer<typeof DetailAccountUserResponseSchema>

export const DetailCreateAccountScopedPATResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: CreateAccountScopedPATSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailCreateAccountScopedPATResponseSchema = z.infer<
  typeof DetailCreateAccountScopedPATResponseSchema
>

export const DetailCreateSCIMTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: CreateSCIMTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailCreateSCIMTokenResponseSchema = z.infer<
  typeof DetailCreateSCIMTokenResponseSchema
>

export const DetailCreateServiceTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: CreateServiceTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailCreateServiceTokenResponseSchema = z.infer<
  typeof DetailCreateServiceTokenResponseSchema
>

export const FavoriteAssetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
    })
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The environment ID the favorited asset is associated with' })
    .exactOptional(),
  asset_id: z.string().meta({ description: 'The asset ID of the favorited asset' }),
  name: z.string().meta({ description: 'The name of the favorited asset' }),
  platform: z.string().meta({ description: 'The platform of the favorited asset' }),
  asset_type: z
    .string()
    .meta({ description: 'The resource type of the favorited asset' })
    .exactOptional(),
})

export type FavoriteAssetSchema = z.infer<typeof FavoriteAssetSchema>

export const DetailFavoriteAssetResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: FavoriteAssetSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailFavoriteAssetResponseSchema = z.infer<typeof DetailFavoriteAssetResponseSchema>

export const GithubApplicationSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  app_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  github_base_url: z.string(),
  github_api_url: z.string(),
  install_url: z.string().exactOptional(),
  client_id: z.string(),
  oauth_redirect_uri: z.string(),
  private_link_endpoint_id: z.string().exactOptional(),
})

export type GithubApplicationSchema = z.infer<typeof GithubApplicationSchema>

export const DetailGithubApplicationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: GithubApplicationSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailGithubApplicationResponseSchema = z.infer<
  typeof DetailGithubApplicationResponseSchema
>

export const MetaComponentSchema = z
  .object({
    resourceType: z.string().meta({ description: 'The resource type of the metadata' }),
    location: z.string().meta({ description: 'The location of the resource' }),
    created: z
      .string()
      .meta({ description: 'The date and time the resource was created' })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({ description: 'The date and time the resource was last modified' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type MetaComponentSchema = z.infer<typeof MetaComponentSchema>

export const GroupSCIMSchema = z.object({
  id: z.string().meta({ description: 'The ID of the group' }),
  externalId: z.string().meta({ description: 'The external ID of the group' }).exactOptional(),
  displayName: z.string().meta({ description: 'The display name of the group' }),
  members: z
    .array(GroupMemberComponentSchema)
    .meta({ description: 'The members of the group' })
    .exactOptional(),
  meta: MetaComponentSchema.meta({ description: 'The metadata of the group' }),
  schemas: z
    .array(z.any())
    .default(['urn:ietf:params:scim:schemas:core:2.0:Group'])
    .exactOptional(),
})

export type GroupSCIMSchema = z.infer<typeof GroupSCIMSchema>

export const DetailGroupSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: GroupSCIMSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailGroupSCIMResponseSchema = z.infer<typeof DetailGroupSCIMResponseSchema>

export const LineageIntegrationSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "The integration's ID" }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the integration is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the integration is associated with' }),
  name: z.string().meta({ description: 'The name of the integration' }),
})

export type LineageIntegrationSchema = z.infer<typeof LineageIntegrationSchema>

export const DetailLineageIntegrationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: LineageIntegrationSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailLineageIntegrationResponseSchema = z.infer<
  typeof DetailLineageIntegrationResponseSchema
>

export const SCIMConfigSchema = z.object({
  enabled: z.boolean(),
  manual_updates_allowed: z.boolean(),
  scim_controlled_license_type: z.boolean(),
})

export type SCIMConfigSchema = z.infer<typeof SCIMConfigSchema>

export const DetailSCIMConfigResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMConfigSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMConfigResponseSchema = z.infer<typeof DetailSCIMConfigResponseSchema>

export const SCIMListSchema = z.object({
  schemas: z
    .array(z.string())
    .default(['urn:ietf:params:scim:api:messages:2.0:ListResponse'])
    .meta({ description: 'The SCIM schema of the response' })
    .exactOptional(),
  totalResults: z.int().meta({ description: 'The total number of results' }),
  startIndex: z.int().meta({ description: 'The start index of the results' }),
  itemsPerPage: z.int().meta({ description: 'The number of results per page' }),
  Resources: z.array(z.any()).meta({ description: 'The list of resources' }),
})

export type SCIMListSchema = z.infer<typeof SCIMListSchema>

export const DetailSCIMListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMListSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMListResponseSchema = z.infer<typeof DetailSCIMListResponseSchema>

export const SCIMSchemaExtensionSchema = z.object({
  schema: z
    .string()
    .meta({ description: 'The URI of an extension schema supported by the resource type' }),
  required: z
    .boolean()
    .meta({ description: 'Whether the extension schema is required for the resource type' }),
})

export type SCIMSchemaExtensionSchema = z.infer<typeof SCIMSchemaExtensionSchema>

export const SCIMResourceTypeSchema = z.object({
  schemas: z
    .array(z.string())
    .default(['urn:ietf:params:scim:schemas:core:2.0:ResourceType'])
    .meta({ description: 'The SCIM schema of the resource type' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource type' }),
  name: z.string().meta({ description: 'The name of the resource type' }),
  endpoint: z.string().meta({ description: 'The endpoint to access the resource type' }),
  description: z.string().meta({ description: 'The description of the resource type' }),
  schema: z.string().meta({ description: 'The schema of the resource type' }),
  schemaExtensions: z
    .array(SCIMSchemaExtensionSchema)
    .meta({ description: 'The extension schemas supported by the resource type' })
    .exactOptional(),
  meta: MetaComponentSchema.meta({ description: 'The metadata of the resource type' }),
})

export type SCIMResourceTypeSchema = z.infer<typeof SCIMResourceTypeSchema>

export const DetailSCIMResourceTypeResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMResourceTypeSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMResourceTypeResponseSchema = z.infer<
  typeof DetailSCIMResourceTypeResponseSchema
>

export const SCIMTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  last_used: z.iso.datetime({ offset: true }).exactOptional(),
})

export type SCIMTokenSchema = z.infer<typeof SCIMTokenSchema>

export const DetailSCIMTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMTokenResponseSchema = z.infer<typeof DetailSCIMTokenResponseSchema>

export const ServiceTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the service token is associated with' }),
  uid: z.string().meta({ description: 'The unique identifier for the service token' }),
  name: z.string().meta({ description: 'The name of the service token' }),
  state: z
    .int()
    .meta({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
  permission_grants: z
    .array(ServiceTokenPermissionGrantSchema)
    .meta({ description: 'The permissions to be assigned to the service token' })
    .exactOptional(),
  last_used: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time the service token was last used' })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token stops authenticating. Null means it never expires.' })
    .exactOptional(),
  semantic_layer_credentials: z
    .array(z.object({}))
    .meta({ description: 'The semantic layer credentials associated with the service token' })
    .exactOptional(),
  metadata_only: z
    .boolean()
    .default(false)
    .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
    .exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  service_principal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The service principal the token acts as, if any.' })
    .exactOptional(),
  is_expired: z.boolean().default(false).exactOptional(),
})

export type ServiceTokenSchema = z.infer<typeof ServiceTokenSchema>

export const DetailServiceTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ServiceTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailServiceTokenResponseSchema = z.infer<typeof DetailServiceTokenResponseSchema>

export const UserGroupComponentSchema = z.object({
  id: z.string().meta({ description: 'The ID of the group' }),
  externalId: z.string().meta({ description: 'The external ID of the group' }).exactOptional(),
  displayName: z.string().meta({ description: 'The display name of the group' }),
  members: z
    .array(GroupMemberComponentSchema)
    .meta({ description: 'The members of the group' })
    .exactOptional(),
  meta: MetaComponentSchema.meta({ description: 'The metadata of the group' }),
  schemas: z
    .array(z.any())
    .default(['urn:ietf:params:scim:schemas:core:2.0:Group'])
    .exactOptional(),
  value: z.string().meta({ description: 'The ID of the group' }),
  display: z.string().meta({ description: 'The display name of the group' }),
})

export type UserGroupComponentSchema = z.infer<typeof UserGroupComponentSchema>

export const UserSCIMSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the user' }),
  externalId: z
    .string()
    .meta({ description: "The external ID of the user (user's scim id)", examples: ['12uhdfs0'] })
    .exactOptional(),
  userName: z
    .string()
    .meta({ description: 'The username for the user which is their email address' }),
  active: z.boolean().meta({ description: 'Whether the user is active' }),
  schemas: z
    .array(z.string())
    .default([
      'urn:ietf:params:scim:schemas:core:2.0:User',
      'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User',
    ])
    .meta({ description: 'The schemas supported by the SCIM provider' })
    .exactOptional(),
  name: UserNameComponentSchema.meta({
    description: "The user's name components",
    examples: [{ givenName: 'John', familyName: 'Smith' }],
  }),
  emails: z
    .array(UserEmailComponentSchema)
    .meta({
      description: "The user's email addresses",
      examples: [[{ value: 'john.smith@example.com', primary: 'True' }]],
    }),
  groups: z
    .array(UserGroupComponentSchema)
    .meta({
      description: 'The groups the user belongs to',
      examples: [[{ value: '1234', externalId: 'group-1234', display: 'Example Group' }]],
    })
    .exactOptional(),
  meta: MetaComponentSchema.meta({
    description: 'The metadata for the user',
    examples: [
      {
        resourceType: 'User',
        created: '2024-01-01T00:00:00+00:00',
        lastModified: '2024-01-01T00:00:00+00:00',
        location: '/scim/v2/Users/1111',
      },
    ],
  }),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': CustomAttributesComponentSchema.meta({
    description: 'Custom attributes for the user. This is where licenseType will be stored',
    examples: [{ licenseType: 'developer' }],
  }).exactOptional(),
})

export type UserSCIMSchema = z.infer<typeof UserSCIMSchema>

export const DetailUserSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: UserSCIMSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailUserSCIMResponseSchema = z.infer<typeof DetailUserSCIMResponseSchema>

export const ViewEnumSchema = z.enum(['all', 'enabled'])

export type ViewEnumSchema = z.infer<typeof ViewEnumSchema>

export const DisableEnvironmentOverridesBodyRequestSchema = z
  .xor([
    z.any().refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success),
    z.any(),
  ])
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type DisableEnvironmentOverridesBodyRequestSchema = z.infer<
  typeof DisableEnvironmentOverridesBodyRequestSchema
>

export const TargetDbtVersionEnumSchema = z.literal('latest')

export type TargetDbtVersionEnumSchema = z.infer<typeof TargetDbtVersionEnumSchema>

export const EnableEnvironmentOverridesBodyRequestSchema = z
  .xor([
    z.any().refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success),
    z.any(),
  ])
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type EnableEnvironmentOverridesBodyRequestSchema = z.infer<
  typeof EnableEnvironmentOverridesBodyRequestSchema
>

export const EnableIPRestrictionsBodyRequestSchema = z
  .strictObject({
    enabled: z.boolean(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
  })
  .meta({ description: 'Turns IP restrictions on or off for the account.' })

export type EnableIPRestrictionsBodyRequestSchema = z.infer<
  typeof EnableIPRestrictionsBodyRequestSchema
>

export const EncryptedJSONValueSchema = z.object({
  _ciphertext: z.string().default('NOT_SET').exactOptional(),
})

export type EncryptedJSONValueSchema = z.infer<typeof EncryptedJSONValueSchema>

export const EntraExtraDataSchema = z.object({ application_id_uri: z.string() })

export type EntraExtraDataSchema = z.infer<typeof EntraExtraDataSchema>

export const EntraExtraDataRequestSchema = z.object({ application_id_uri: z.string().min(1) })

export type EntraExtraDataRequestSchema = z.infer<typeof EntraExtraDataRequestSchema>

export const EnvVarValueSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    value: z.string().exactOptional(),
  })
  .meta({
    description: 'A single environment variable override: its database ID and display value.',
  })

export type EnvVarValueSchema = z.infer<typeof EnvVarValueSchema>

export const EnvVarEnvironmentDataSchema = z.object({
  environments: z
    .array(z.string())
    .meta({
      description: "Ordered list of environment names (includes 'project' as the first entry).",
    }),
  variables: z
    .record(z.string(), z.record(z.string(), EnvVarValueSchema))
    .meta({
      description:
        "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
    }),
})

export type EnvVarEnvironmentDataSchema = z.infer<typeof EnvVarEnvironmentDataSchema>

export const EnvVarEnvironmentResponseSchema = z
  .object({
    status: StatusSchema.exactOptional(),
    data: EnvVarEnvironmentDataSchema,
    extra: z.object({}).exactOptional(),
    error_code: z.int().exactOptional(),
  })
  .meta({ description: 'Response envelope for the environment/ environment-variable endpoint.' })

export type EnvVarEnvironmentResponseSchema = z.infer<typeof EnvVarEnvironmentResponseSchema>

export const EnvVarJobScopeMapSchema = z
  .object({
    project: EnvVarValueSchema.exactOptional(),
    environment: EnvVarValueSchema.exactOptional(),
    job: EnvVarValueSchema.exactOptional(),
  })
  .meta({
    description:
      'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  })

export type EnvVarJobScopeMapSchema = z.infer<typeof EnvVarJobScopeMapSchema>

export const EnvVarJobResponseSchema = z
  .object({
    status: StatusSchema.exactOptional(),
    data: z.record(z.string(), EnvVarJobScopeMapSchema),
    extra: z.object({}).exactOptional(),
    error_code: z.int().exactOptional(),
  })
  .meta({
    description:
      'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
  })

export type EnvVarJobResponseSchema = z.infer<typeof EnvVarJobResponseSchema>

export const EnvVarUserScopeMapSchema = z
  .object({
    project: EnvVarValueSchema.exactOptional(),
    environment: EnvVarValueSchema.exactOptional(),
    user: EnvVarValueSchema.exactOptional(),
  })
  .meta({
    description:
      'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  })

export type EnvVarUserScopeMapSchema = z.infer<typeof EnvVarUserScopeMapSchema>

export const EnvVarUserResponseSchema = z
  .object({
    status: StatusSchema.exactOptional(),
    data: z.record(z.string(), EnvVarUserScopeMapSchema),
    extra: z.object({}).exactOptional(),
    error_code: z.int().exactOptional(),
  })
  .meta({
    description:
      'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
  })

export type EnvVarUserResponseSchema = z.infer<typeof EnvVarUserResponseSchema>

export const EnvironmentOverrideResultResourceSchema = z.object({
  migration_target: z
    .string()
    .nullable()
    .meta({ description: 'Current override target; null when disabled.' })
    .exactOptional(),
  migration_enabled: z.boolean().meta({ description: 'Whether an override target is set.' }),
  migration_change_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    })
    .exactOptional(),
  migration_changed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the current change was made; null when the environment has never been upgraded.',
    })
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  changed: z.boolean(),
})

export type EnvironmentOverrideResultResourceSchema = z.infer<
  typeof EnvironmentOverrideResultResourceSchema
>

export const EnvironmentOverridesResourceSchema = z.object({
  results: z.array(EnvironmentOverrideResultResourceSchema),
  changed_environment_count: z.int(),
})

export type EnvironmentOverridesResourceSchema = z.infer<typeof EnvironmentOverridesResourceSchema>

export const EnvironmentOverridesResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.union([EnvironmentOverridesResourceSchema, AllEnvironmentOverridesResourceSchema]),
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type EnvironmentOverridesResponseSchema = z.infer<typeof EnvironmentOverridesResponseSchema>

export const Type24eEnumSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })

export type Type24eEnumSchema = z.infer<typeof Type24eEnumSchema>

export const ProjectSchema = z.object({
  name: z.string().meta({ description: 'The name of the project' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the project is associated with' }),
  description: z.string().meta({ description: 'The description of the project' }).exactOptional(),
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
    .meta({ description: 'The path in the associated repository where a dbt project can be found' })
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
})

export type ProjectSchema = z.infer<typeof ProjectSchema>

export const EnvironmentV3ResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the environment is associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the environment is associated with' })
    .exactOptional(),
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
  name: z
    .string()
    .default('New Environment')
    .meta({ description: 'The name of the environment' })
    .exactOptional(),
  dbt_version: z
    .string()
    .default('latest')
    .meta({ description: 'The default dbt Version to use for this environment' })
    .exactOptional(),
  raw_dbt_version: z.string().meta({ readOnly: true }),
  type: Type76eEnumSchema.default('deployment').exactOptional(),
  use_custom_branch: z.boolean().default(false).exactOptional(),
  custom_branch: z.string().exactOptional(),
  supports_docs: z.boolean().default(false).exactOptional(),
  deployment_type: DeploymentTypeEnumSchema.exactOptional(),
  is_deferrable: z.boolean().meta({ readOnly: true }),
  enable_model_query_history: z.boolean().default(false).exactOptional(),
  enable_dbt_state: z.boolean().default(false).exactOptional(),
  enable_dbt_state_model_lock: z.boolean().default(true).exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  project: ProjectSchema.meta({ readOnly: true }),
  primary_profile_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the primary profile for this environment' })
    .exactOptional(),
  credentials: PostgresCredentialsSchema.meta({ readOnly: true }),
  fusion_readiness: z.any().meta({ readOnly: true }),
})

export type EnvironmentV3ResponseSchema = z.infer<typeof EnvironmentV3ResponseSchema>

export const EnvironmentV3EnvelopedSchema = z.object({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3EnvelopedSchema = z.infer<typeof EnvironmentV3EnvelopedSchema>

export const EnvironmentV3ListEnvelopedSchema = z.object({
  data: z.array(EnvironmentV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3ListEnvelopedSchema = z.infer<typeof EnvironmentV3ListEnvelopedSchema>

export const EnvironmentV3RequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the environment is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the environment is associated with' }),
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
})

export type EnvironmentV3RequestSchema = z.infer<typeof EnvironmentV3RequestSchema>

export const EventSchema = z.object({
  id: z.string(),
  subscription_id: z.string(),
  account_identifier: z.string(),
  job_id: z.string(),
  trigger_event_type: z.string(),
  payload: z.string(),
  http_status_code: z.string(),
  account_id: z.string(),
})

export type EventSchema = z.infer<typeof EventSchema>

export const EventResponseEnvelopeSchema = z.object({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
})

export type EventResponseEnvelopeSchema = z.infer<typeof EventResponseEnvelopeSchema>

export const ExtendedAttributesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the extended attributes record' }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the parent account' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the parent project' }),
  extended_attributes: z
    .object({})
    .meta({ description: 'The key-value pairs stored as extended attributes' }),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    })
    .exactOptional(),
})

export type ExtendedAttributesSchema = z.infer<typeof ExtendedAttributesSchema>

export const ExtendedAttributesCreateBodyRequestSchema = z
  .object({
    extended_attributes: z
      .object({})
      .meta({
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type ExtendedAttributesCreateBodyRequestSchema = z.infer<
  typeof ExtendedAttributesCreateBodyRequestSchema
>

export const ExtendedAttributesResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ExtendedAttributesSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type ExtendedAttributesResponseSchema = z.infer<typeof ExtendedAttributesResponseSchema>

export const ExtendedAttributesUpdateBodyRequestSchema = z
  .object({
    extended_attributes: z
      .object({})
      .meta({
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      }),
    state: z.int().exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type ExtendedAttributesUpdateBodyRequestSchema = z.infer<
  typeof ExtendedAttributesUpdateBodyRequestSchema
>

export const FiltersSchema = z.object({ offset: z.int(), limit: z.int() })

export type FiltersSchema = z.infer<typeof FiltersSchema>

export const GetLineageIntegrationWatchSelectionResponseSchema = z.object({
  added: z.int().meta({ description: 'Number of collections additionally being watched' }),
  removed: z.int().meta({ description: 'Number of collections no longer being watched' }),
})

export type GetLineageIntegrationWatchSelectionResponseSchema = z.infer<
  typeof GetLineageIntegrationWatchSelectionResponseSchema
>

export const ReceiptSchema = z.object({
  id: z.string(),
  event_id: z.string(),
  subscription_id: z.string(),
  dispatched_at: z.string(),
  http_status_code: z.string(),
  error_info: z.string(),
  request_body: z.string(),
  request_headers: z.string(),
  response_body: z.string(),
})

export type ReceiptSchema = z.infer<typeof ReceiptSchema>

export const GetWebhooksReceiptResponseEnvelopeSchema = z.object({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
})

export type GetWebhooksReceiptResponseEnvelopeSchema = z.infer<
  typeof GetWebhooksReceiptResponseEnvelopeSchema
>

export const GitCloneStrategyEnumSchema = z
  .enum(['azure_active_directory_app', 'deploy_key', 'deploy_token', 'github_app', 'git_token'])
  .meta({
    description:
      '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  })

export type GitCloneStrategyEnumSchema = z.infer<typeof GitCloneStrategyEnumSchema>

export const GroupPermissionSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
})

export type GroupPermissionSchema = z.infer<typeof GroupPermissionSchema>

export const GroupResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  assign_by_default: z.boolean().default(false).exactOptional(),
  sso_mapping_groups: z.array(z.string()).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  group_permissions: z.array(GroupPermissionSchema).default([]).meta({ readOnly: true }),
  member_count: z.int().meta({ readOnly: true }),
  scim_managed: z.boolean().meta({ readOnly: true }),
})

export type GroupResponseSchema = z.infer<typeof GroupResponseSchema>

export const GroupEnvelopedSchema = z.object({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
})

export type GroupEnvelopedSchema = z.infer<typeof GroupEnvelopedSchema>

export const GroupListEnvelopedSchema = z.object({
  data: z.array(GroupResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupListEnvelopedSchema = z.infer<typeof GroupListEnvelopedSchema>

export const GroupPermissionResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean().exactOptional(),
  permission_set: PermissionSetEnumSchema.exactOptional(),
  permission_level: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type GroupPermissionResponseSchema = z.infer<typeof GroupPermissionResponseSchema>

export const GroupPermissionListEnvelopedSchema = z.object({
  data: z.array(GroupPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupPermissionListEnvelopedSchema = z.infer<typeof GroupPermissionListEnvelopedSchema>

export const GroupPermissionRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string().min(1))
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
})

export type GroupPermissionRequestSchema = z.infer<typeof GroupPermissionRequestSchema>

export const GroupPermissionListRequestSchema = z.object({
  '': z.array(GroupPermissionRequestSchema),
})

export type GroupPermissionListRequestSchema = z.infer<typeof GroupPermissionListRequestSchema>

export const GroupRequestSchema = z.object({
  account_id: z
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
})

export type GroupRequestSchema = z.infer<typeof GroupRequestSchema>

export const HumanReadableDateStrategyTypeEnumSchema = z
  .enum(['every_day', 'days_of_week', 'custom_cron', 'interval_cron'])
  .meta({
    description:
      '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
  })

export type HumanReadableDateStrategyTypeEnumSchema = z.infer<
  typeof HumanReadableDateStrategyTypeEnumSchema
>

export const HumanReadableTimeStrategTypeEnumSchema = z
  .enum(['every_hour', 'at_exact_hours'])
  .meta({ description: '* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours' })

export type HumanReadableTimeStrategTypeEnumSchema = z.infer<
  typeof HumanReadableTimeStrategTypeEnumSchema
>

export const IPRestrictionCidrSchema = z.object({
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  ip_restriction_rule_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  enabled: z.boolean(),
  cidr: z.string(),
  cidr_ipv6: z.string().exactOptional(),
})

export type IPRestrictionCidrSchema = z.infer<typeof IPRestrictionCidrSchema>

export const IPRestrictionRuleSchema = z.object({
  name: z.string(),
  type: z.int(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  ip_restriction_rule_set_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  rule_set_enabled: z.boolean(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cidrs: z.array(IPRestrictionCidrSchema).exactOptional(),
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
  description: z.string().exactOptional(),
})

export type IPRestrictionRuleSchema = z.infer<typeof IPRestrictionRuleSchema>

export const IPRestrictionRuleResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  name: z.string().exactOptional(),
  type: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  ip_restriction_rule_set_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  rule_set_enabled: z.boolean().exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  cidrs: z.array(IPRestrictionCidrSchema).exactOptional(),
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
  enabled_for_service_tokens: z.boolean().meta({ readOnly: true }),
  description: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type IPRestrictionRuleResponseSchema = z.infer<typeof IPRestrictionRuleResponseSchema>

export const IPRestrictionRuleEnvelopedSchema = z.object({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleEnvelopedSchema = z.infer<typeof IPRestrictionRuleEnvelopedSchema>

export const IPRestrictionRuleListEnvelopedSchema = z.object({
  data: z.array(IPRestrictionRuleResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleListEnvelopedSchema = z.infer<
  typeof IPRestrictionRuleListEnvelopedSchema
>

export const IPRestrictionRuleSetResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  enabled_for_service_tokens: z.boolean().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type IPRestrictionRuleSetResponseSchema = z.infer<typeof IPRestrictionRuleSetResponseSchema>

export const IPRestrictionRuleSetEnvelopedSchema = z.object({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleSetEnvelopedSchema = z.infer<
  typeof IPRestrictionRuleSetEnvelopedSchema
>

export const IPRestrictionSetValidateSchema = z.object({ is_valid_for_admin: z.boolean() })

export type IPRestrictionSetValidateSchema = z.infer<typeof IPRestrictionSetValidateSchema>

export const TargetCapabilityResourceSchema = z.object({
  target: z
    .string()
    .meta({ description: 'Supported migration target. Currently only latest is offered.' }),
  display_name: z.string(),
  can_enable: z.boolean(),
  blocked_reason: z
    .string()
    .nullable()
    .meta({
      description: 'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
    })
    .exactOptional(),
})

export type TargetCapabilityResourceSchema = z.infer<typeof TargetCapabilityResourceSchema>

export const UnavailableReasonEnumSchema = z.enum(['runs_read_denied', 'no_change'])

export type UnavailableReasonEnumSchema = z.infer<typeof UnavailableReasonEnumSchema>

export const NullEnumSchema = z.literal(null)

export type NullEnumSchema = z.infer<typeof NullEnumSchema>

export const MigrationRunCountsResourceSchema = z
  .object({
    succeeded: z.int(),
    failed: z.int(),
    queued: z.int(),
    starting: z.int(),
    running: z.int(),
    cancelled: z.int(),
    unknown: z.int(),
    no_qualifying_run: z.int(),
  })
  .nullable()

export type MigrationRunCountsResourceSchema = z.infer<typeof MigrationRunCountsResourceSchema>

export const MigrationRunSummaryResourceSchema = z
  .object({
    cohort: CohortEnumSchema,
    job_count: z.int(),
    change_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'Migration change whose attributed runs are counted; null when there is none.',
      })
      .exactOptional(),
    window_started_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When that change was made. Display only: runs are selected by change, not by time.',
      })
      .exactOptional(),
    availability: AvailabilityEnumSchema,
    unavailable_reason: z
      .xor([UnavailableReasonEnumSchema, NullEnumSchema])
      .nullable()
      .meta({ description: 'no_change when the environment has never been upgraded.' })
      .exactOptional(),
    counts: MigrationRunCountsResourceSchema.nullable().exactOptional(),
  })
  .nullable()

export type MigrationRunSummaryResourceSchema = z.infer<typeof MigrationRunSummaryResourceSchema>

export const InventoryEnvironmentSchema = z.object({
  migration_target: z
    .string()
    .nullable()
    .meta({ description: 'Current override target; null when disabled.' })
    .exactOptional(),
  migration_enabled: z.boolean().meta({ description: 'Whether an override target is set.' }),
  migration_change_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    })
    .exactOptional(),
  migration_changed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the current change was made; null when the environment has never been upgraded.',
    })
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  environment_name: z.string(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_name: z.string(),
  environment_type: z.string(),
  deployment_type: z.string().exactOptional(),
  configured_dbt_version: z.string().exactOptional(),
  baseline_dbt_version: z
    .string()
    .meta({ description: 'Resolved version before applying the migration override.' }),
  effective_dbt_version: z
    .string()
    .meta({ description: 'Resolved version after applying a supported migration override.' }),
  is_legacy: z.boolean(),
  job_count: z.int(),
  legacy_job_count: z.int(),
  effective_legacy_job_count: z.int(),
  overridden_job_count: z.int(),
  can_enable: z
    .boolean()
    .meta({ description: 'Whether this actor may enable or replace the override.' }),
  can_disable: z.boolean().meta({ description: 'Whether this actor may disable the override.' }),
  enable_blocked_reason: z
    .string()
    .nullable()
    .meta({
      description:
        'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
    })
    .exactOptional(),
  disable_blocked_reason: z
    .string()
    .nullable()
    .meta({
      description: 'insufficient_permissions when the actor cannot disable; null otherwise.',
    })
    .exactOptional(),
  can_read_runs: z
    .boolean()
    .default(false)
    .meta({ description: 'Omitted when include_run_summary is false.' })
    .exactOptional(),
  last_run_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
    })
    .exactOptional(),
  resolved_execution_version: z
    .string()
    .nullable()
    .meta({ description: 'Execution version; currently always equal to effective_dbt_version.' })
    .exactOptional(),
  execution_blocked_reason: z
    .string()
    .nullable()
    .meta({ description: 'Currently always null.' })
    .exactOptional(),
  target_capabilities: z.array(TargetCapabilityResourceSchema),
  migration_run_summary: MigrationRunSummaryResourceSchema.nullable().meta({
    description:
      "Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true.",
  }),
})

export type InventoryEnvironmentSchema = z.infer<typeof InventoryEnvironmentSchema>

export const OverrideActionCountsResourceSchema = z.object({
  eligible_environment_count: z.int(),
  legacy_job_count: z.int(),
  excluded_environment_count: z.int(),
})

export type OverrideActionCountsResourceSchema = z.infer<typeof OverrideActionCountsResourceSchema>

export const OverrideActionPreviewsResourceSchema = z
  .object({
    enable_latest: OverrideActionCountsResourceSchema,
    disable: OverrideActionCountsResourceSchema,
  })
  .nullable()

export type OverrideActionPreviewsResourceSchema = z.infer<
  typeof OverrideActionPreviewsResourceSchema
>

export const InventorySummaryResourceSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: z
    .int()
    .meta({ description: 'Environment count in the selected worklist, before pagination.' }),
  supported_targets: z
    .array(z.string())
    .meta({ description: 'Targets offered for new overrides; currently only latest.' }),
  actions: OverrideActionPreviewsResourceSchema.nullable()
    .meta({ description: 'Action preview when include_action_counts=true; null otherwise.' })
    .exactOptional(),
})

export type InventorySummaryResourceSchema = z.infer<typeof InventorySummaryResourceSchema>

export const InventoryEnvironmentExtraDataSchema = z.object({
  filters: V3RequestParamsSchema.exactOptional(),
  order_by: z.union([z.string(), z.array(z.string())]).exactOptional(),
  pagination: V3ResponsePaginationSchema,
  migration_summary: InventorySummaryResourceSchema.nullable()
    .meta({ description: 'Scoped inventory summary when include_summary=true; null otherwise.' })
    .exactOptional(),
})

export type InventoryEnvironmentExtraDataSchema = z.infer<
  typeof InventoryEnvironmentExtraDataSchema
>

export const InventoryEnvironmentResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(InventoryEnvironmentSchema),
  extra: InventoryEnvironmentExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type InventoryEnvironmentResponseSchema = z.infer<typeof InventoryEnvironmentResponseSchema>

export const VersionGroupEnumSchema = z.enum(['compliant', 'legacy'])

export type VersionGroupEnumSchema = z.infer<typeof VersionGroupEnumSchema>

export const LatestJobRunResourceSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    status: z.int(),
    status_humanized: z.string(),
    status_message: z.string().nullable(),
  })
  .nullable()

export type LatestJobRunResourceSchema = z.infer<typeof LatestJobRunResourceSchema>

export const LastJobRunResourceSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    status: z.int(),
    status_humanized: z.string(),
    status_message: z.string().nullable(),
    created_at: z.iso.datetime({ offset: true }),
    dbt_version: z
      .string()
      .nullable()
      .meta({
        description:
          'Version saved on this run; null when execution has not started or the version is unknown.',
      }),
  })
  .nullable()

export type LastJobRunResourceSchema = z.infer<typeof LastJobRunResourceSchema>

export const InventoryJobResourceSchema = z.object({
  migration_target: z.string().nullable(),
  migration_enabled: z.boolean().meta({ description: 'Whether an override target is set.' }),
  migration_change_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  migration_changed_at: z.iso.datetime({ offset: true }).nullable(),
  job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  job_name: z.string(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  configured_dbt_version: z.string().nullable(),
  baseline_dbt_version: z.string(),
  effective_dbt_version: z.string(),
  version_source: z.string(),
  is_legacy: z.boolean(),
  is_effectively_legacy: z.boolean(),
  is_overridden: z.boolean(),
  is_deactivated: z.boolean(),
  version_group: VersionGroupEnumSchema,
  can_read_runs: z.boolean(),
  latest_run: LatestJobRunResourceSchema.nullable().meta({
    description: 'Newest run attributed to the current migration change; null when there is none.',
  }),
  last_run: LastJobRunResourceSchema.nullable().meta({
    description:
      'Most recently finished run of any kind, including explicit-version runs and runs before the trial.',
  }),
  resolved_execution_version: z.string().nullable(),
  execution_blocked_reason: z.string().nullable(),
})

export type InventoryJobResourceSchema = z.infer<typeof InventoryJobResourceSchema>

export const InventoryJobPaginationResourceSchema = z.object({
  count: z.int(),
  total_count: z.int(),
  limit: z.int(),
  offset: z.int(),
})

export type InventoryJobPaginationResourceSchema = z.infer<
  typeof InventoryJobPaginationResourceSchema
>

export const InventoryJobGroupPageResourceSchema = z.object({
  jobs: z.array(InventoryJobResourceSchema),
  pagination: InventoryJobPaginationResourceSchema,
})

export type InventoryJobGroupPageResourceSchema = z.infer<
  typeof InventoryJobGroupPageResourceSchema
>

export const InventoryJobGroupsSchema = z.object({
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  compliant: InventoryJobGroupPageResourceSchema,
  legacy: InventoryJobGroupPageResourceSchema,
})

export type InventoryJobGroupsSchema = z.infer<typeof InventoryJobGroupsSchema>

export const InventoryJobGroupsResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: InventoryJobGroupsSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type InventoryJobGroupsResponseSchema = z.infer<typeof InventoryJobGroupsResponseSchema>

export const InventorySummarySchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: z
    .int()
    .meta({ description: 'Environment count in the selected worklist, before pagination.' }),
  supported_targets: z
    .array(z.string())
    .meta({ description: 'Targets offered for new overrides; currently only latest.' }),
  actions: OverrideActionPreviewsResourceSchema.nullable()
    .meta({ description: 'Action preview when include_action_counts=true; null otherwise.' })
    .exactOptional(),
})

export type InventorySummarySchema = z.infer<typeof InventorySummarySchema>

export const InventorySummaryResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: InventorySummarySchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type InventorySummaryResponseSchema = z.infer<typeof InventorySummaryResponseSchema>

export const LicenseTypeEnumSchema = z
  .enum(['developer', 'read_only', 'analyst', 'it'])
  .meta({
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  })

export type LicenseTypeEnumSchema = z.infer<typeof LicenseTypeEnumSchema>

export const InviteUsersRequestRequestSchema = z.object({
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
})

export type InviteUsersRequestRequestSchema = z.infer<typeof InviteUsersRequestRequestSchema>

export const InviteUsersResponseSchema = z.object({ sent: z.array(z.string()).exactOptional() })

export type InviteUsersResponseSchema = z.infer<typeof InviteUsersResponseSchema>

export const InviteUsersResponseEnvelopedSchema = z.object({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
})

export type InviteUsersResponseEnvelopedSchema = z.infer<typeof InviteUsersResponseEnvelopedSchema>

export const JobDefinitionExecutionSchema = z.object({ timeout_seconds: z.int() })

export type JobDefinitionExecutionSchema = z.infer<typeof JobDefinitionExecutionSchema>

export const JobDefinitionScheduleSchema = z.object({
  cron: z.string().meta({ description: 'Cron syntax schedule for the job string' }),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
})

export type JobDefinitionScheduleSchema = z.infer<typeof JobDefinitionScheduleSchema>

export const JobDefinitionSettingsSchema = z.object({
  threads: z
    .int()
    .meta({ description: 'The maximum number of models to run in parallel in a single dbt run' }),
  target_name: z
    .string()
    .meta({
      description:
        'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
    }),
})

export type JobDefinitionSettingsSchema = z.infer<typeof JobDefinitionSettingsSchema>

export const JobDefinitionTriggersSchema = z.object({
  github_webhook: z.boolean(),
  schedule: z.boolean(),
  git_provider_webhook: z.boolean().exactOptional(),
  on_merge: z.boolean().exactOptional(),
  custom_branch_only: z.boolean().meta({ description: '(Deprecated)' }).exactOptional(),
})

export type JobDefinitionTriggersSchema = z.infer<typeof JobDefinitionTriggersSchema>

export const JobTypeEnumSchema = z
  .enum(['ci', 'scheduled', 'other', 'merge', 'exposure_sync', 'adaptive', 'hybrid'])
  .meta({
    description:
      '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
  })

export type JobTypeEnumSchema = z.infer<typeof JobTypeEnumSchema>

export const JobDefinitionV2Schema = z.object({
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string().meta({ description: 'The name of the job' }),
  description: z.string().exactOptional(),
  generate_docs: z
    .boolean()
    .meta({
      description: 'When true, `dbt docs generate` will be run at the end of all runs for this Job',
    }),
  run_generate_sources: z.boolean(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  dbt_version: z
    .string()
    .meta({ description: "When set, overrides the dbt_version specified in the Job's Environment" })
    .exactOptional(),
  triggers: JobDefinitionTriggersSchema.exactOptional(),
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  schedule: JobDefinitionScheduleSchema.exactOptional(),
  execute_steps: z
    .array(z.string())
    .meta({ description: 'A list of dbt commands to run' })
    .exactOptional(),
  job_type: JobTypeEnumSchema.exactOptional(),
  triggers_on_draft_pr: z.boolean().default(false).exactOptional(),
  run_compare_changes: z.boolean().default(false).exactOptional(),
  compare_changes_flags: z
    .string()
    .default('--select state:modified')
    .meta({ description: 'dbt syntax flags to be used for compare changes' })
    .exactOptional(),
  run_lint: z.boolean().default(false).exactOptional(),
  errors_on_lint_failure: z.boolean().default(true).exactOptional(),
  deferring_environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  deferring_job_definition_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  cost_optimization_features: z
    .array(z.string())
    .meta({
      description:
        'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
    })
    .exactOptional(),
})

export type JobDefinitionV2Schema = z.infer<typeof JobDefinitionV2Schema>

export const JobTimezonesSchema = z.object({
  timezones: z
    .array(z.string())
    .meta({
      description: 'Sorted IANA timezone names a job schedule may use, including UTC.',
      readOnly: true,
    })
    .exactOptional(),
})

export type JobTimezonesSchema = z.infer<typeof JobTimezonesSchema>

export const JobTimezonesResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: JobTimezonesSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type JobTimezonesResponseSchema = z.infer<typeof JobTimezonesResponseSchema>

export const LicenseMapResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  license_type: LicenseTypeEnumSchema.exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  sso_license_mapping_groups: z.array(z.string()).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type LicenseMapResponseSchema = z.infer<typeof LicenseMapResponseSchema>

export const LicenseMapEnvelopedSchema = z.object({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapEnvelopedSchema = z.infer<typeof LicenseMapEnvelopedSchema>

export const LicenseMapListEnvelopedSchema = z.object({
  data: z.array(LicenseMapResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapListEnvelopedSchema = z.infer<typeof LicenseMapListEnvelopedSchema>

export const LicenseMapRequestSchema = z.object({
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
})

export type LicenseMapRequestSchema = z.infer<typeof LicenseMapRequestSchema>

export const WatchSelectionTypeSchema = z
  .enum(['folder', 'dashboard'])
  .meta({ description: 'An enumeration.' })

export type WatchSelectionTypeSchema = z.infer<typeof WatchSelectionTypeSchema>

export const WatchSelectionItemSchema = z.object({
  identifier: z.string(),
  name: z.string(),
  type: WatchSelectionTypeSchema,
  watching: z.boolean().exactOptional(),
})

export type WatchSelectionItemSchema = z.infer<typeof WatchSelectionItemSchema>

export const LineageIntegrationCollectionSchema = z.object({
  collections: z.array(WatchSelectionItemSchema).meta({ description: 'List of collections' }),
})

export type LineageIntegrationCollectionSchema = z.infer<typeof LineageIntegrationCollectionSchema>

export const LineageIntegrationConfigSchemaSchema = z.object({})

export type LineageIntegrationConfigSchemaSchema = z.infer<
  typeof LineageIntegrationConfigSchemaSchema
>

export const LineageIntegrationTypeSchema = z
  .enum(['tableau', 'powerbi'])
  .meta({ description: 'An enumeration.' })

export type LineageIntegrationTypeSchema = z.infer<typeof LineageIntegrationTypeSchema>

export const ListGithubApplicationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(GithubApplicationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListGithubApplicationResponseSchema = z.infer<
  typeof ListGithubApplicationResponseSchema
>

export const ListGroupSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(GroupSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListGroupSCIMResponseSchema = z.infer<typeof ListGroupSCIMResponseSchema>

export const ListLineageIntegrationCollectionResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(LineageIntegrationCollectionSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListLineageIntegrationCollectionResponseSchema = z.infer<
  typeof ListLineageIntegrationCollectionResponseSchema
>

export const ListLineageIntegrationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(LineageIntegrationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListLineageIntegrationResponseSchema = z.infer<
  typeof ListLineageIntegrationResponseSchema
>

export const ListSCIMTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(SCIMTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListSCIMTokenResponseSchema = z.infer<typeof ListSCIMTokenResponseSchema>

export const ListServiceTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(ServiceTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListServiceTokenResponseSchema = z.infer<typeof ListServiceTokenResponseSchema>

export const ListUserSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(UserSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListUserSCIMResponseSchema = z.infer<typeof ListUserSCIMResponseSchema>

export const ListWebhooksReceiptsResponseEnvelopeSchema = z.object({
  data: z.array(ReceiptSchema),
  status: WebhookResponseStatusSchema,
})

export type ListWebhooksReceiptsResponseEnvelopeSchema = z.infer<
  typeof ListWebhooksReceiptsResponseEnvelopeSchema
>

export const MantleStatusResourceSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  is_legacy: z
    .boolean()
    .meta({ description: 'Whether any environment or job resolves to a pre-1.8 dbt Core version' }),
  oldest_legacy_version: z
    .string()
    .nullable()
    .meta({ description: 'Oldest legacy version as "major.minor"' }),
  legacy_job_count: z
    .int()
    .meta({ description: 'Jobs with an effective legacy version, pinned or inherited' }),
  target_dbt_version: z
    .string()
    .meta({ description: 'Migration target release track, currently "latest"' }),
})

export type MantleStatusResourceSchema = z.infer<typeof MantleStatusResourceSchema>

export const MantleEligibilitySchema = z.object({
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  eligible: z.boolean(),
  blocked_reason: BlockedReasonEnumSchema.nullable(),
  status: MantleStatusResourceSchema.nullable(),
})

export type MantleEligibilitySchema = z.infer<typeof MantleEligibilitySchema>

export const MantleEligibilityResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(MantleEligibilitySchema),
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type MantleEligibilityResponseSchema = z.infer<typeof MantleEligibilityResponseSchema>

export const NotFoundStatusSchema = z.object({
  code: z.int().default(404).exactOptional(),
  is_success: z.boolean().meta({ description: 'Whether the request was successful or not' }),
  user_message: z.string().meta({ description: 'End-user friendly success or error message' }),
  developer_message: z
    .string()
    .meta({ description: 'Developer friendly success or error message' }),
})

export type NotFoundStatusSchema = z.infer<typeof NotFoundStatusSchema>

export const NotFoundSchema = z.object({
  data: z.record(z.string(), z.any()).nullable().exactOptional(),
  status: NotFoundStatusSchema,
})

export type NotFoundSchema = z.infer<typeof NotFoundSchema>

export const OAuthConfigurationResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string().exactOptional(),
  name: z.string().exactOptional(),
  extra_data: EntraExtraDataSchema.exactOptional(),
  client_id: z.string().exactOptional(),
  authorize_url: z.string().exactOptional(),
  token_url: z.string().exactOptional(),
  redirect_uri: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type OAuthConfigurationResponseSchema = z.infer<typeof OAuthConfigurationResponseSchema>

export const OAuthConfigurationEnvelopedSchema = z.object({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationEnvelopedSchema = z.infer<typeof OAuthConfigurationEnvelopedSchema>

export const OAuthConfigurationListEnvelopedSchema = z.object({
  data: z.array(OAuthConfigurationResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationListEnvelopedSchema = z.infer<
  typeof OAuthConfigurationListEnvelopedSchema
>

export const OAuthConfigurationRequestSchema = z.object({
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
})

export type OAuthConfigurationRequestSchema = z.infer<typeof OAuthConfigurationRequestSchema>

export const OptionalLineageIntegrationConfigSchemaSchema = z.object({})

export type OptionalLineageIntegrationConfigSchemaSchema = z.infer<
  typeof OptionalLineageIntegrationConfigSchemaSchema
>

export const PaginationSchema = z.object({ total_count: z.int(), count: z.int() })

export type PaginationSchema = z.infer<typeof PaginationSchema>

export const PaginationExtraSchema = z.object({
  pagination: PaginationSchema,
  filters: FiltersSchema,
})

export type PaginationExtraSchema = z.infer<typeof PaginationExtraSchema>

export const PaginatedWebhooksEventsSchema = z.object({
  data: z.array(EventSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksEventsSchema = z.infer<typeof PaginatedWebhooksEventsSchema>

export const PaginatedWebhooksSubscriptionsSchema = z.object({
  data: z.array(SubscriptionSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksSubscriptionsSchema = z.infer<
  typeof PaginatedWebhooksSubscriptionsSchema
>

export const PatchGithubApplicationRequestRequestSchema = z
  .strictObject({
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
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PatchGithubApplicationRequestRequestSchema = z.infer<
  typeof PatchGithubApplicationRequestRequestSchema
>

export const PatchOpSchema = z
  .enum(['add', 'remove', 'replace'])
  .meta({ description: 'An enumeration.' })

export type PatchOpSchema = z.infer<typeof PatchOpSchema>

export const PatchOperationSchema = z.object({
  op: PatchOpSchema.meta({ description: 'The operation type' }),
  path: z
    .string()
    .meta({ description: 'The target [sub]attribute of the operation' })
    .exactOptional(),
  value: z.any().meta({ description: 'The value used by the operation' }).exactOptional(),
})

export type PatchOperationSchema = z.infer<typeof PatchOperationSchema>

export const PatchGroupSCIMRequestRequestSchema = z
  .object({
    Operations: z.array(PatchOperationSchema).meta({ description: 'The operations to perform' }),
    schemas: z
      .array(z.any())
      .default(['urn:ietf:params:scim:api:messages:2.0:PatchOp'])
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PatchGroupSCIMRequestRequestSchema = z.infer<typeof PatchGroupSCIMRequestRequestSchema>

export const PatchLineageIntegrationRequestSchema = z
  .strictObject({
    name: LineageIntegrationTypeSchema.meta({
      description: 'The name of the integration',
    }).exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the integration is associated with' })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The project the integration is associated with' })
      .exactOptional(),
    config: OptionalLineageIntegrationConfigSchemaSchema.meta({
      description: 'The integration configuration for this type of integration',
    }).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PatchLineageIntegrationRequestSchema = z.infer<
  typeof PatchLineageIntegrationRequestSchema
>

export const PostGithubApplicationRequestRequestSchema = z
  .strictObject({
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
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostGithubApplicationRequestRequestSchema = z.infer<
  typeof PostGithubApplicationRequestRequestSchema
>

export const PostLineageIntegrationRequestSchema = z
  .strictObject({
    name: LineageIntegrationTypeSchema.meta({ description: 'The name of the integration' }),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the integration is associated with' }),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The project the integration is associated with' })
      .exactOptional(),
    config: LineageIntegrationConfigSchemaSchema.meta({
      description: 'The integration configuration for this type of integration',
    }).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostLineageIntegrationRequestSchema = z.infer<
  typeof PostLineageIntegrationRequestSchema
>

export const PostLineageIntegrationWatchSelectionRequestSchema = z
  .strictObject({
    to_add: z
      .array(WatchSelectionItemSchema)
      .meta({ description: 'Collections to start watching' })
      .exactOptional(),
    to_remove: z
      .array(z.string())
      .meta({ description: 'Identifiers of collections to stop watching' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostLineageIntegrationWatchSelectionRequestSchema = z.infer<
  typeof PostLineageIntegrationWatchSelectionRequestSchema
>

export const PrivateEndpointDetailSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier of the Private Endpoint.' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  state: z.int().meta({ description: 'The soft-deletion state of the private endpoint record' }),
  name: z.string().meta({ description: 'The name of the Private Endpoint.' }).exactOptional(),
  type: z.string().meta({ description: 'The type of the Private Endpoint.' }).exactOptional(),
  private_link_endpoint: z
    .string()
    .meta({ description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.' })
    .exactOptional(),
  cidr_range: z
    .string()
    .meta({ description: 'The CIDR range associated with the Private Endpoint.' })
    .exactOptional(),
  egress_cidr: z
    .string()
    .meta({
      description:
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
    })
    .exactOptional(),
  endpoint_identifier: z
    .string()
    .meta({ description: "The cloud provider's PrivateLink endpoint ID." })
    .exactOptional(),
  endpoint_state: z
    .string()
    .meta({ description: 'The current state of the Private Endpoint.' })
    .exactOptional(),
  connectivity_status: z
    .string()
    .meta({ description: 'The connectivity status of the Private Endpoint.' })
    .exactOptional(),
  connection_count: z
    .int()
    .default(0)
    .meta({ description: 'The number of active connections using this Private Endpoint.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was created.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was last updated.' }),
  port: z
    .int()
    .meta({ description: 'The network port associated with the Private Endpoint.' })
    .exactOptional(),
  provisioning_status: z
    .string()
    .meta({ description: 'Current provisioning status of the Private Endpoint, when known.' })
    .exactOptional(),
  provisioning_status_message: z
    .string()
    .meta({
      description:
        'Customer-facing message describing the current provisioning status, when one is available.',
    })
    .exactOptional(),
})

export type PrivateEndpointDetailSchema = z.infer<typeof PrivateEndpointDetailSchema>

export const PrivateEndpointDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: PrivateEndpointDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type PrivateEndpointDetailResponseSchema = z.infer<
  typeof PrivateEndpointDetailResponseSchema
>

export const PrivateEndpointListSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier of the Private Endpoint.' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  state: z.int().meta({ description: 'The soft-deletion state of the private endpoint record' }),
  name: z.string().meta({ description: 'The name of the Private Endpoint.' }).exactOptional(),
  type: z.string().meta({ description: 'The type of the Private Endpoint.' }).exactOptional(),
  private_link_endpoint: z
    .string()
    .meta({ description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.' })
    .exactOptional(),
  cidr_range: z
    .string()
    .meta({ description: 'The CIDR range associated with the Private Endpoint.' })
    .exactOptional(),
  egress_cidr: z
    .string()
    .meta({
      description:
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
    })
    .exactOptional(),
  endpoint_identifier: z
    .string()
    .meta({ description: "The cloud provider's PrivateLink endpoint ID." })
    .exactOptional(),
  endpoint_state: z
    .string()
    .meta({ description: 'The current state of the Private Endpoint.' })
    .exactOptional(),
  connectivity_status: z
    .string()
    .meta({ description: 'The connectivity status of the Private Endpoint.' })
    .exactOptional(),
  connection_count: z
    .int()
    .default(0)
    .meta({ description: 'The number of active connections using this Private Endpoint.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was created.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was last updated.' }),
})

export type PrivateEndpointListSchema = z.infer<typeof PrivateEndpointListSchema>

export const PrivateEndpointListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(PrivateEndpointListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type PrivateEndpointListResponseSchema = z.infer<typeof PrivateEndpointListResponseSchema>

export const ProfileEnvironmentBindingSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the environment binding' }),
  name: z.string().meta({ description: 'The name of the environment binding' }),
  type: z.string().meta({ description: 'The type of the environment binding' }),
  deployment_type: z
    .string()
    .meta({ description: 'The deployment type of the environment binding' }),
})

export type ProfileEnvironmentBindingSchema = z.infer<typeof ProfileEnvironmentBindingSchema>

export const ProfileDetailSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the profile' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the project' }),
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
    .meta({
      description:
        'The ID of the connection. Null for profiles that have not been assigned a connection.',
    })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the extended attributes' })
    .exactOptional(),
  primary_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .meta({ description: 'The primary bindings for the profile' }),
  catalog_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .default([])
    .meta({ description: 'The catalog bindings for the profile (deprecated)' })
    .exactOptional(),
})

export type ProfileDetailSchema = z.infer<typeof ProfileDetailSchema>

export const ProfileDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ProfileDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type ProfileDetailResponseSchema = z.infer<typeof ProfileDetailResponseSchema>

export const ProfileListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the profile' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the project' }),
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
    .meta({
      description:
        'The ID of the connection. Null for profiles that have not been assigned a connection.',
    })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the extended attributes' })
    .exactOptional(),
  primary_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .meta({ description: 'The primary bindings for the profile' }),
  catalog_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .default([])
    .meta({ description: 'The catalog bindings for the profile (deprecated)' })
    .exactOptional(),
})

export type ProfileListSchema = z.infer<typeof ProfileListSchema>

export const ProfileListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ProfileListSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type ProfileListResponseSchema = z.infer<typeof ProfileListResponseSchema>

export const RemoteBackendEnumSchema = z
  .enum(['ado', 'github', 'managed', 'gitlab', 'manual_config'])
  .meta({
    description:
      '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  })

export type RemoteBackendEnumSchema = z.infer<typeof RemoteBackendEnumSchema>

export const RepositoryV3Schema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the repo is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the repo is associated with' })
    .exactOptional(),
  full_name: z
    .string()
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
  private_link_endpoint_id: z.string().exactOptional(),
  git_provider_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RepositoryV3Schema = z.infer<typeof RepositoryV3Schema>

export const ProjectResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  name: z.string().meta({ description: 'The name of the project' }).exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the project is associated with' })
    .exactOptional(),
  description: z.string().meta({ description: 'The description of the project' }).exactOptional(),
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
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  dbt_project_subdirectory: z
    .string()
    .meta({ description: 'The path in the associated repository where a dbt project can be found' })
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
  type: Type24eEnumSchema.default(0)
    .meta({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  connection: BaseConnectionV3Schema.meta({ readOnly: true }),
  environments: z.array(EnvironmentV3Schema).meta({ readOnly: true }),
  repository: RepositoryV3Schema.meta({ readOnly: true }),
  group_permissions: z.array(GroupPermissionSchema).meta({ readOnly: true }),
  docs_job: JobDefinitionV2Schema.meta({ readOnly: true }),
  freshness_job: JobDefinitionV2Schema.meta({ readOnly: true }),
  fusion_readiness: z.any().meta({ readOnly: true }),
  default_version: z
    .string()
    .meta({
      description:
        'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
      readOnly: true,
    }),
})

export type ProjectResponseSchema = z.infer<typeof ProjectResponseSchema>

export const ProjectEnvelopedSchema = z.object({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
})

export type ProjectEnvelopedSchema = z.infer<typeof ProjectEnvelopedSchema>

export const ProjectListEnvelopedSchema = z.object({
  data: z.array(ProjectResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ProjectListEnvelopedSchema = z.infer<typeof ProjectListEnvelopedSchema>

export const ProjectRequestSchema = z.object({
  name: z.string().min(1).meta({ description: 'The name of the project' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the project is associated with' }),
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
    .meta({ description: 'The path in the associated repository where a dbt project can be found' })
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
})

export type ProjectRequestSchema = z.infer<typeof ProjectRequestSchema>

export const PublicAuditLogResponseSchema = z.object({
  id: z.string().exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  source: z.string().exactOptional(),
  service: z.string().exactOptional(),
  actor: z.any().exactOptional(),
  event_type: z.string().exactOptional(),
  event_label: z.string().exactOptional(),
  event_context: z.any().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type PublicAuditLogResponseSchema = z.infer<typeof PublicAuditLogResponseSchema>

export const PublicAuditLogListEnvelopedSchema = z.object({
  data: z.array(PublicAuditLogResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type PublicAuditLogListEnvelopedSchema = z.infer<typeof PublicAuditLogListEnvelopedSchema>

export const ReplaceUserSCIMRequestRequestSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The user schemas supported by the SCIM provider' }),
    externalId: z
      .string()
      .meta({ description: "The external ID of the user (user's scim id)", examples: ['12uhdfs0'] })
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
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': CustomAttributesComponentSchema.meta(
      {
        description: 'Custom attributes for the user. This is where licenseType will be stored',
        examples: [{ licenseType: 'developer' }],
      },
    ).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type ReplaceUserSCIMRequestRequestSchema = z.infer<
  typeof ReplaceUserSCIMRequestRequestSchema
>

export const RepositoryGitlabSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  repository_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gitlab_project_id: z.int(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  project_access_token_id: z.int().exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type RepositoryGitlabSchema = z.infer<typeof RepositoryGitlabSchema>

export const RepositoryV3ResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the repo is associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the repo is associated with' })
    .exactOptional(),
  full_name: z
    .string()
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
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  private_link_endpoint_id: z.string().exactOptional(),
  git_provider_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_repo: z.string().meta({ readOnly: true }),
  name: z.string().meta({ readOnly: true }),
  web_url: z.string().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  deploy_key: DeployKeySchema.meta({ readOnly: true }),
  git_provider: z.any().meta({ readOnly: true }),
  gitlab: RepositoryGitlabSchema.meta({ readOnly: true }),
  is_private_link_enabled: z
    .boolean()
    .default(false)
    .meta({
      description: 'Whether the repository is using a private link endpoint',
      readOnly: true,
    }),
})

export type RepositoryV3ResponseSchema = z.infer<typeof RepositoryV3ResponseSchema>

export const RepositoryV3EnvelopedSchema = z.object({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3EnvelopedSchema = z.infer<typeof RepositoryV3EnvelopedSchema>

export const RepositoryV3ListEnvelopedSchema = z.object({
  data: z.array(RepositoryV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3ListEnvelopedSchema = z.infer<typeof RepositoryV3ListEnvelopedSchema>

export const RepositoryV3RequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the repo is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the repo is associated with' })
    .exactOptional(),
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
})

export type RepositoryV3RequestSchema = z.infer<typeof RepositoryV3RequestSchema>

export const SchemaTypeEnumSchema = z
  .literal('semantic_layer_credentials')
  .meta({ description: '* `semantic_layer_credentials` - semantic_layer_credentials' })

export type SchemaTypeEnumSchema = z.infer<typeof SchemaTypeEnumSchema>

export const ServiceTokenLiteSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  uid: z.string(),
  name: z.string(),
})

export type ServiceTokenLiteSchema = z.infer<typeof ServiceTokenLiteSchema>

export const SemanticLayerCredentialsResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the credentials are associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the credentials are associated with' })
    .exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      "The adapter version. Should match the associated project's adapter version.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0",
  }).exactOptional(),
  schema_type: SchemaTypeEnumSchema.default('semantic_layer_credentials')
    .meta({
      description:
        "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The user-facing name to identify these credentials.' })
    .exactOptional(),
  values: z
    .any()
    .meta({
      description:
        'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
    })
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  service_tokens: z.array(ServiceTokenLiteSchema).meta({ readOnly: true }),
})

export type SemanticLayerCredentialsResponseSchema = z.infer<
  typeof SemanticLayerCredentialsResponseSchema
>

export const SemanticLayerCredentialsListEnvelopedSchema = z.object({
  data: z.array(SemanticLayerCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type SemanticLayerCredentialsListEnvelopedSchema = z.infer<
  typeof SemanticLayerCredentialsListEnvelopedSchema
>

export const ServiceTokenResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  uid: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  token_string: z.string().meta({ readOnly: true }),
  last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  last_identify: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user: UserSchema.exactOptional(),
  type: Type34eEnumSchema.exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata_only: z.boolean().default(false).exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  service_token_permissions: z
    .array(ServiceTokenPermissionSchema)
    .default([])
    .meta({ readOnly: true }),
})

export type ServiceTokenResponseSchema = z.infer<typeof ServiceTokenResponseSchema>

export const ServiceTokenListEnvelopedSchema = z.object({
  data: z.array(ServiceTokenResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenListEnvelopedSchema = z.infer<typeof ServiceTokenListEnvelopedSchema>

export const ServiceTokenPermissionResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean().exactOptional(),
  permission_set: PermissionSetEnumSchema.exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type ServiceTokenPermissionResponseSchema = z.infer<
  typeof ServiceTokenPermissionResponseSchema
>

export const ServiceTokenPermissionListEnvelopedSchema = z.object({
  data: z.array(ServiceTokenPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenPermissionListEnvelopedSchema = z.infer<
  typeof ServiceTokenPermissionListEnvelopedSchema
>

export const SubscriptionRequestSchema = z.object({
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
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  account_identifier: z.string().min(1).exactOptional(),
})

export type SubscriptionRequestSchema = z.infer<typeof SubscriptionRequestSchema>

export const SubscriptionResponseEnvelopeSchema = z.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type SubscriptionResponseEnvelopeSchema = z.infer<typeof SubscriptionResponseEnvelopeSchema>

export const TestSubscriptionResponseDataSchema = z.object({ event_id: z.string() })

export type TestSubscriptionResponseDataSchema = z.infer<typeof TestSubscriptionResponseDataSchema>

export const TestSubscriptionResponseEnvelopeSchema = z.object({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
})

export type TestSubscriptionResponseEnvelopeSchema = z.infer<
  typeof TestSubscriptionResponseEnvelopeSchema
>

export const UpdateAnalyticsCredentialBodyRequestSchema = z
  .strictObject({
    config: z
      .object({})
      .meta({ description: 'The adapter-specific configuration for the credentials' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'New values for analytics credentials.' })

export type UpdateAnalyticsCredentialBodyRequestSchema = z.infer<
  typeof UpdateAnalyticsCredentialBodyRequestSchema
>

export const UpdateEnvironmentVariableValuesBodySchema = z
  .looseObject({
    name: z.string().meta({ description: 'Current name of the environment variable.' }),
    new_name: z
      .string()
      .meta({
        description: "New name for the environment variable. Requires 'name' to also be set.",
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['name', 'new_name'].includes(key) ||
        z
          .string()
          .nullable()
          .meta({
            description:
              'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'A variable, keyed by its current `name`, and its new name and values.' })

export type UpdateEnvironmentVariableValuesBodySchema = z.infer<
  typeof UpdateEnvironmentVariableValuesBodySchema
>

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = z
  .strictObject({ env_vars: UpdateEnvironmentVariableValuesBodySchema })
  .meta({ description: 'The environment variable to update.' })

export type UpdateEnvironmentVariablesBulkBodyRequestSchema = z.infer<
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema
>

export const UpdateIPRestrictionBodyRequestSchema = z
  .strictObject({
    name: z.string().min(1),
    type: IPRestrictionTypeSchema.meta({ description: '1 allows the ranges, 2 denies them.' }),
    description: z.string().exactOptional(),
    rule_set_enabled: z.boolean().exactOptional(),
    cidrs: z.array(IPRestrictionCidrBodySchema).default([]).exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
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
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'New values for an IP restriction rule and its CIDR ranges.' })

export type UpdateIPRestrictionBodyRequestSchema = z.infer<
  typeof UpdateIPRestrictionBodyRequestSchema
>

export const UpdateProfileBodyRequestSchema = z
  .strictObject({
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
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'New values for a profile.' })

export type UpdateProfileBodyRequestSchema = z.infer<typeof UpdateProfileBodyRequestSchema>

export const UpdateServiceTokenRequestRequestSchema = z
  .object({ name: z.string().meta({ description: 'The name of the service token' }) })
  .meta({ description: 'Request body for updating a service token name.' })

export type UpdateServiceTokenRequestRequestSchema = z.infer<
  typeof UpdateServiceTokenRequestRequestSchema
>

export const UpdateSubscriptionResponseEnvelopeSchema = z.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type UpdateSubscriptionResponseEnvelopeSchema = z.infer<
  typeof UpdateSubscriptionResponseEnvelopeSchema
>

export const UserValueComponentSchema = z
  .object({ active: z.boolean().meta({ description: 'The active status of the user' }) })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserValueComponentSchema = z.infer<typeof UserValueComponentSchema>

export const UserOperationComponentSchema = z
  .object({
    op: PatchOpSchema.meta({ description: 'The operation to perform on the user' }),
    value: z
      .union([UserValueComponentSchema, z.string()])
      .meta({ description: 'The value to perform the operation on' }),
    path: z
      .string()
      .meta({ description: 'The path to the value to perform the operation on' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserOperationComponentSchema = z.infer<typeof UserOperationComponentSchema>

export const UpdateUserSCIMRequestRequestSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The user schemas supported by the SCIM provider' }),
    Operations: z
      .array(UserOperationComponentSchema)
      .meta({ description: 'The operations to perform on the user' }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UpdateUserSCIMRequestRequestSchema = z.infer<typeof UpdateUserSCIMRequestRequestSchema>

export const UserCredentialsResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the user credentials are associated with' })
    .exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The user the user credentials are associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the user credentials are associated with' })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The credentials the user is associated with' })
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  credentials: PostgresCredentialsSchema.meta({ readOnly: true }),
  project: ProjectSchema.meta({ readOnly: true }),
})

export type UserCredentialsResponseSchema = z.infer<typeof UserCredentialsResponseSchema>

export const UserCredentialsEnvelopedSchema = z.object({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsEnvelopedSchema = z.infer<typeof UserCredentialsEnvelopedSchema>

export const UserCredentialsListEnvelopedSchema = z.object({
  data: z.array(UserCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsListEnvelopedSchema = z.infer<typeof UserCredentialsListEnvelopedSchema>

export const UserCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the user credentials are associated with' }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The user the user credentials are associated with' }),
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
})

export type UserCredentialsRequestSchema = z.infer<typeof UserCredentialsRequestSchema>

export const UserLicenseSchema = z.object({
  license_type: z
    .string()
    .meta({ description: 'The type of license, e.g. `developer` or `read_only`' }),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
})

export type UserLicenseSchema = z.infer<typeof UserLicenseSchema>

export const UserResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  first_name: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  email: z.string().meta({ readOnly: true }),
  apitoken_last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  azure_active_directory_connected: z.boolean().default(false).meta({ readOnly: true }),
  azure_active_directory_token_retrieval_failure: z.boolean().meta({ readOnly: true }),
  azure_active_directory_username: z.string().meta({ readOnly: true }),
  email_connected: z.boolean().default(false).meta({ readOnly: true }),
  email_verified: z.boolean().default(false).meta({ readOnly: true }),
  enterprise_connected: z.boolean().default(false).meta({ readOnly: true }),
  enterprise_authentication_method: z.string().meta({ readOnly: true }),
  github_connected: z.boolean().default(false).meta({ readOnly: true }),
  github_username: z.string().meta({ readOnly: true }),
  gitlab_connected: z.boolean().default(false).meta({ readOnly: true }),
  gitlab_username: z.string().meta({ readOnly: true }),
  is_active: z.boolean().default(false).meta({ readOnly: true }),
  is_staff: z.boolean().default(false).meta({ readOnly: true }),
  last_login: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  show_existing_user_email_verification: z.boolean().meta({ readOnly: true }),
  sso_only_user: z.boolean().meta({ readOnly: true }),
  github_token_retrieval_failure: z.boolean().meta({ readOnly: true }),
  gitlab_token_retrieval_failure: z.boolean().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  permissions: z.array(UserLicenseSchema).meta({ readOnly: true }),
  auth_provider_infos: z.any().meta({ readOnly: true }),
  licenses: z.any().meta({ readOnly: true }),
})

export type UserResponseSchema = z.infer<typeof UserResponseSchema>

export const UserListEnvelopedSchema = z.object({
  data: z.array(UserResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserListEnvelopedSchema = z.infer<typeof UserListEnvelopedSchema>

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = z
  .literal('token')
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = z.infer<
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema
>

import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AntiAffinityGroupRefSchema,
  AntiAffinityGroupSchema,
  BlockStorageSnapshotRefSchema,
  BlockStorageSnapshotSchema,
  BlockStorageVolumeSchema,
  CreateAiApiKeyRequestSchema,
  CreateAiApiKeyResponseSchema,
  CreateDeploymentRequestSchema,
  CreateKmsKeyRequestSchema,
  CreateKmsKeyResponseSchema,
  CreateModelRequestSchema,
  DbaasClickhouseAclConfigSchema,
  DbaasClickhouseRolesSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasClickhouseUsersSchema,
  DbaasDatabaseNameSchema,
  DbaasDatadogTagSchema,
  DbaasEndpointElasticsearchOutputSchema,
  DbaasEndpointExternalPrometheusOutputSchema,
  DbaasEndpointOpensearchOutputSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  DbaasExternalEndpointRsyslogOutputSchema,
  DbaasExternalEndpointSchema,
  DbaasExternalIntegrationSchema,
  DbaasIntegrationSchema,
  DbaasIntegrationSettingsDatadogSchema,
  DbaasIntegrationTypeSchema,
  DbaasKafkaAclIdSchema,
  DbaasKafkaAclsSchema,
  DbaasMigrationStatusSchema,
  DbaasMysqlDatabaseNameSchema,
  DbaasMysqlUserPasswordSchema,
  DbaasOpensearchAclConfigSchema,
  DbaasPgDatabaseNameSchema,
  DbaasPgPoolNameSchema,
  DbaasPgPoolSizeSchema,
  DbaasPgPoolUsernameSchema,
  DbaasPgTargetVersionsSchema,
  DbaasPostgresUsersSchema,
  DbaasServiceClickhouseSchema,
  DbaasServiceCommonSchema,
  DbaasServiceGrafanaSchema,
  DbaasServiceKafkaSchema,
  DbaasServiceLogsSchema,
  DbaasServiceMysqlSchema,
  DbaasServiceNameSchema,
  DbaasServiceOpensearchSchema,
  DbaasServicePgSchema,
  DbaasServiceThanosSchema,
  DbaasServiceTypeSchema,
  DbaasServiceValkeySchema,
  DbaasTaskSchema,
  DbaasUserClickhouseSecretsSchema,
  DbaasUserGrafanaSecretsSchema,
  DbaasUserKafkaConnectSecretsSchema,
  DbaasUserKafkaSecretsSchema,
  DbaasUserMysqlSecretsSchema,
  DbaasUserOpensearchSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasUserPostgresSecretsSchema,
  DbaasUserThanosSecretsSchema,
  DbaasUserUsernameSchema,
  DbaasUserValkeySecretsSchema,
  DbaasValkeyUserAccessControlSchema,
  DbaasValkeyUsersSchema,
  DecryptResponseSchema,
  DeployTargetRefSchema,
  DeployTargetSchema,
  DisableKmsKeyRotationResponseSchema,
  DnsDomainRecordSchema,
  DnsDomainSchema,
  ElasticIpHealthcheckSchema,
  ElasticIpRefSchema,
  ElasticIpSchema,
  EmptySchema,
  EnableKmsKeyRotationResponseSchema,
  EncryptResponseSchema,
  EnumDatadogSiteSchema,
  EnumExternalEndpointTypesSchema,
  EnumIntegrationTypesSchema,
  EnumMigrationMethodSchema,
  EnumMysqlAuthenticationPluginSchema,
  EnumOpensearchRulePermissionSchema,
  EnumPgPoolModeSchema,
  EnumPgSynchronousReplicationSchema,
  EnumPgVariantSchema,
  EnumRsyslogFormatSchema,
  EnumSortOrderSchema,
  EnvImpactReportSchema,
  EventSchema,
  GenerateDataKeyResponseSchema,
  GetAiApiKeyResponseSchema,
  GetDeploymentLogsResponseSchema,
  GetDeploymentResponseSchema,
  GetInferenceEngineHelpResponseSchema,
  GetKmsKeyResponseSchema,
  GetModelResponseSchema,
  IamApiKeyCreatedSchema,
  IamApiKeySchema,
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  ImpactBreakdownSchema,
  ImpactValueWithUnitSchema,
  InferenceEngineVersionSchema,
  InstancePasswordSchema,
  InstancePoolSchema,
  InstanceRefSchema,
  InstanceSchema,
  InstanceStateSchema,
  InstanceTypeRefSchema,
  InstanceTypeSchema,
  JsonSchemaClickhouseSchema,
  JsonSchemaGrafanaSchema,
  JsonSchemaKafkaConnectSchema,
  JsonSchemaKafkaRestSchema,
  JsonSchemaKafkaSchema,
  JsonSchemaMysqlSchema,
  JsonSchemaOpensearchSchema,
  JsonSchemaPgSchema,
  JsonSchemaPgauditSchema,
  JsonSchemaPgbouncerSchema,
  JsonSchemaPglookoutSchema,
  JsonSchemaSchemaRegistrySchema,
  JsonSchemaThanosSchema,
  JsonSchemaTimescaledbSchema,
  JsonSchemaValkeySchema,
  KubeletImageGcSchema,
  LabelsSchema,
  ListAiApiKeysResponseSchema,
  ListAiInstanceTypesResponseSchema,
  ListDeploymentsResponseSchema,
  ListKmsKeyRotationsResponseSchema,
  ListKmsKeysResponseSchema,
  ListModelsResponseSchema,
  ListRouteEntrySchema,
  ListSubnetEntrySchema,
  ListVpcEntrySchema,
  LiveBalanceSchema,
  LoadBalancerSchema,
  LoadBalancerServiceHealthcheckSchema,
  LoadBalancerServiceSchema,
  ManagerSchema,
  NetworkingSchema,
  NvidiaMigProfilesSchema,
  OperationSchema,
  OrgConsumptionQuotaResponseSchema,
  OrganizationSchema,
  PrivateNetworkOptionsSchema,
  PrivateNetworkRefSchema,
  PrivateNetworkSchema,
  PublicIpAssignmentSchema,
  QuotaSchema,
  ReEncryptResponseSchema,
  RevealAiApiKeyResponseSchema,
  RevealDeploymentApiKeyResponseSchema,
  ReverseDnsRecordSchema,
  RotateAiApiKeyResponseSchema,
  RotateKmsKeyResponseSchema,
  RouteSchema,
  ScheduleKmsKeyDeletionResponseSchema,
  SecurityGroupRefSchema,
  SecurityGroupResourceSchema,
  SecurityGroupSchema,
  SksAuditCreateSchema,
  SksAuditUpdateSchema,
  SksClusterDeprecatedResourceSchema,
  SksClusterLabelsSchema,
  SksClusterSchema,
  SksNodepoolLabelsSchema,
  SksNodepoolSchema,
  SksNodepoolTaintsSchema,
  SksOidcSchema,
  SnapshotSchema,
  SosBucketUsageSchema,
  SshKeyRefSchema,
  SshKeySchema,
  SubnetSchema,
  SuccessResponseSchema,
  TemplateRefSchema,
  TemplateSchema,
  UpdateAiApiKeyResponseSchema,
  UserSchema,
  VpcSchema,
  ZoneSchema,
} from './components'

export const contract = {
  getLoadBalancerIdServiceServiceId: oc
    .route({
      method: 'GET',
      path: '/load-balancer/{id}/service/{service-id}',
      tags: ['network-load-balancer'],
      summary: 'Retrieve Load Balancer Service details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'service-id': z.uuid() }))
    .output(LoadBalancerServiceSchema),
  putLoadBalancerIdServiceServiceId: oc
    .route({
      method: 'PUT',
      path: '/load-balancer/{id}/service/{service-id}',
      tags: ['network-load-balancer'],
      summary: 'Update a Load Balancer Service',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'service-id': z.uuid(),
        name: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        protocol: z
          .enum(['tcp', 'udp'])
          .meta({ description: 'Network traffic protocol' })
          .exactOptional(),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' })
          .exactOptional(),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" })
          .exactOptional(),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          })
          .exactOptional(),
        healthcheck: LoadBalancerServiceHealthcheckSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteLoadBalancerIdServiceServiceId: oc
    .route({
      method: 'DELETE',
      path: '/load-balancer/{id}/service/{service-id}',
      tags: ['network-load-balancer'],
      summary: 'Delete a Load Balancer Service',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'service-id': z.uuid() }))
    .output(OperationSchema),
  getDbaasExternalEndpointOpensearchEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasEndpointOpensearchOutputSchema),
  putDbaasExternalEndpointOpensearchEndpointId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Update OpenSearch Logs external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            url: z
              .string()
              .min(12)
              .max(2048)
              .meta({ description: 'OpenSearch connection URL' })
              .exactOptional(),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'OpenSearch index prefix' })
              .exactOptional(),
            'index-days-max': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(10000n))
              .meta({ description: 'Maximum number of days of logs to keep' })
              .exactOptional(),
            timeout: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(10n).max(120n))
              .meta({ description: 'OpenSearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasExternalEndpointOpensearchEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Delete OpenSearch logs external integration endpoint',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema),
  getDbaasOpensearchNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-opensearch/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Get DBaaS OpenSearch ACL configuration',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasOpensearchAclConfigSchema),
  putDbaasOpensearchNameAclConfig: oc
    .route({
      method: 'PUT',
      path: '/dbaas-opensearch/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch ACL configuration',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        acls: z
          .array(
            z.object({
              rules: z
                .array(
                  z.object({
                    index: z.string().max(249).meta({ description: 'OpenSearch index pattern' }),
                    permission: EnumOpensearchRulePermissionSchema.meta({
                      description: 'OpenSearch permission',
                    }).exactOptional(),
                  }),
                )
                .exactOptional(),
              username: DbaasUserUsernameSchema.exactOptional(),
            }),
          )
          .meta({ description: 'List of OpenSearch ACLs' })
          .exactOptional(),
        'acl-enabled': z
          .boolean()
          .meta({
            description:
              'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
          })
          .exactOptional(),
        'extended-acl-enabled': z
          .boolean()
          .meta({
            description:
              'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putInstancePoolIdScale: oc
    .route({
      method: 'PUT',
      path: '/instance-pool/{id}:scale',
      tags: ['instance-pool'],
      summary: 'Scale an Instance Pool',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Number of managed Instances' }),
      }),
    )
    .output(OperationSchema),
  postInstanceIdCreateSnapshot: oc
    .route({
      method: 'POST',
      path: '/instance/{id}:create-snapshot',
      tags: ['instance', 'snapshot'],
      summary: 'Create a Snapshot of a Compute instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postDbaasValkeyNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-valkey/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS Valkey migration',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getReverseDnsElasticIpId: oc
    .route({
      method: 'GET',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an elastic IP',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(ReverseDnsRecordSchema),
  postReverseDnsElasticIpId: oc
    .route({
      method: 'POST',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Update/Create the PTR DNS record for an elastic IP',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'domain-name': z.string().min(1).max(253).exactOptional() }))
    .output(OperationSchema),
  deleteReverseDnsElasticIpId: oc
    .route({
      method: 'DELETE',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Delete the PTR DNS record for an elastic IP',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getAntiAffinityGroup: oc
    .route({
      method: 'GET',
      path: '/anti-affinity-group',
      tags: ['anti-affinity-group'],
      summary: 'List Anti-affinity Groups',
      successDescription: '200',
    })
    .output(z.object({ 'anti-affinity-groups': z.array(AntiAffinityGroupSchema).exactOptional() })),
  postAntiAffinityGroup: oc
    .route({
      method: 'POST',
      path: '/anti-affinity-group',
      tags: ['anti-affinity-group'],
      summary: 'Create an Anti-affinity Group',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Anti-affinity Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Anti-affinity Group description' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getUsageReport: oc
    .route({
      method: 'GET',
      path: '/usage-report',
      tags: ['organization'],
      summary: 'Retrieve organization usage reports',
      description: 'Returns aggregated usage reports for an organization',
      successDescription: '200',
    })
    .input(z.object({ period: z.string().exactOptional() }))
    .output(
      z.object({
        usage: z
          .array(
            z
              .object({
                from: z
                  .string()
                  .meta({ description: 'Period Start Date', readOnly: true })
                  .exactOptional(),
                to: z
                  .string()
                  .meta({ description: 'Period End Date', readOnly: true })
                  .exactOptional(),
                product: z
                  .string()
                  .meta({ description: 'Product', readOnly: true })
                  .exactOptional(),
                variable: z
                  .string()
                  .meta({ description: 'Variable', readOnly: true })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: 'Description', readOnly: true })
                  .exactOptional(),
                quantity: z
                  .string()
                  .meta({ description: 'Quantity', readOnly: true })
                  .exactOptional(),
                unit: z.string().meta({ description: 'Unit', readOnly: true }).exactOptional(),
              })
              .meta({ description: 'Usage' }),
          )
          .exactOptional(),
      }),
    ),
  getEvent: oc
    .route({
      method: 'GET',
      path: '/event',
      tags: ['event'],
      summary: 'List Events',
      description:
        'Retrieve Mutation Events for a given date range. Defaults to retrieving Events for the past 24 hours.\n         Both a `from` and `to` arguments can be specified to filter Events over a specific period.\n         Events will be the the most descriptive possible but not all fields are mandatory',
      successDescription: '200',
    })
    .input(
      z.object({
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(EventSchema)),
  deleteSecurityGroupIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/security-group/{id}/rules/{rule-id}',
      tags: ['security-group'],
      summary: 'Delete a Security Group rule',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'rule-id': z.uuid() }))
    .output(OperationSchema),
  putDbaasGrafanaNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-grafana/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Grafana maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  postKmsKeyIdDisableKeyRotation: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/disable-key-rotation',
      tags: ['kms-key'],
      summary: 'Disable Key Rotation',
      description: 'Disable the periodic rotation of a KMS Key.',
      successDescription: 'Key rotation disabled',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DisableKmsKeyRotationResponseSchema),
  postDbaasPostgresServiceUpgradeCheck: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{service}/upgrade-check',
      tags: ['dbaas'],
      description: 'Check whether you can upgrade Postgres service to a newer version',
      successDescription: '200',
    })
    .input(
      z.object({ service: DbaasServiceNameSchema, 'target-version': DbaasPgTargetVersionsSchema }),
    )
    .output(DbaasTaskSchema),
  putDbaasMysqlServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-mysql/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS mysql user',
      description: 'If no password is provided one will be generated automatically.',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasMysqlUserPasswordSchema.exactOptional(),
        authentication: EnumMysqlAuthenticationPluginSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getAiHelpInferenceEngineParameters: oc
    .route({
      method: 'GET',
      path: '/ai/help/inference-engine-parameters',
      tags: ['deployment'],
      summary: 'Get inference-engine Help',
      description:
        'Get list of allowed inference engine parameters with their descriptions and allowed values',
    })
    .input(z.object({ version: z.string().exactOptional() }))
    .output(GetInferenceEngineHelpResponseSchema),
  getLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/load-balancer',
      tags: ['network-load-balancer'],
      summary: 'List Load Balancers',
      successDescription: '200',
    })
    .output(z.object({ 'load-balancers': z.array(LoadBalancerSchema).exactOptional() })),
  postLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/load-balancer',
      tags: ['network-load-balancer'],
      summary: 'Create a Load Balancer',
      successDescription: '200',
    })
    .input(
      z.object({
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer name' }),
        labels: LabelsSchema.meta({ description: 'Load balancer labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/security-group',
      tags: ['security-group'],
      summary: 'List Security Groups.',
      description:
        'Lists security groups. When visibility is set to public, lists public security groups.\nPublic security groups are objects maintained by Exoscale which contain source addresses for\nrelevant services hosted by Exoscale. They can be used a source in ingress rules and as a destination\nin egress rules.',
      successDescription: '200',
    })
    .input(z.object({ visibility: z.enum(['private', 'public']).exactOptional() }))
    .output(z.object({ 'security-groups': z.array(SecurityGroupSchema).exactOptional() })),
  postSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/security-group',
      tags: ['security-group'],
      summary: 'Create a Security Group',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Security Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Security Group description' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postDbaasPostgresServiceNameConnectionPool: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{service-name}/connection-pool',
      tags: ['dbaas'],
      summary: 'Create a DBaaS PostgreSQL connection pool',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        name: DbaasPgPoolNameSchema,
        'database-name': DbaasDatabaseNameSchema,
        mode: EnumPgPoolModeSchema.exactOptional(),
        size: DbaasPgPoolSizeSchema.exactOptional(),
        username: DbaasPgPoolUsernameSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasMysqlName: oc
    .route({
      method: 'GET',
      path: '/dbaas-mysql/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS MySQL service',
      description: 'Get a DBaaS MySQL service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceMysqlSchema),
  postDbaasMysqlName: oc
    .route({
      method: 'POST',
      path: '/dbaas-mysql/{name}',
      tags: ['dbaas'],
      summary: 'Create a DBaaS MySQL service',
      description: 'Create a DBaaS MySQL service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'backup-schedule': z
          .object({
            'backup-hour': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(23n))
              .nullable()
              .meta({
                description:
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
            'backup-minute': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(59n))
              .nullable()
              .meta({
                description:
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        integrations: z
          .array(
            z.object({
              type: z.literal('read_replica').meta({ description: 'Integration type' }),
              'source-service': DbaasServiceNameSchema.meta({
                description: 'A source service',
              }).exactOptional(),
              'dest-service': DbaasServiceNameSchema.meta({
                description: 'A destination service',
              }).exactOptional(),
              settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
            }),
          )
          .meta({ description: 'Service integrations to be enabled when creating the service.' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.exactOptional(),
        'recovery-backup-time': z
          .string()
          .min(1)
          .meta({
            description:
              'ISO time of a backup to recover from for services that support arbitrary times',
          })
          .exactOptional(),
        'mysql-settings': JsonSchemaMysqlSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'admin-username': z
          .string()
          .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Custom username for admin user. This must be set only when a new service is being created.',
          })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'MySQL major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'admin-password': DbaasMysqlUserPasswordSchema.exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
        'binlog-retention-period': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(600n).max(86400n))
          .meta({
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasMysqlName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-mysql/{name}',
      tags: ['dbaas'],
      summary: 'Update a DBaaS MySQL service',
      description: 'Update a DBaaS MySQL service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'backup-schedule': z
          .object({
            'backup-hour': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(23n))
              .nullable()
              .meta({
                description:
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
            'backup-minute': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(59n))
              .nullable()
              .meta({
                description:
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'mysql-settings': JsonSchemaMysqlSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        version: z.string().meta({ description: 'MySQL version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
        'binlog-retention-period': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(600n).max(86400n))
          .meta({
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasMysqlName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-mysql/{name}',
      tags: ['dbaas'],
      summary: 'Delete a MySQL service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  putPrivateNetworkIdAttach: oc
    .route({
      method: 'PUT',
      path: '/private-network/{id}:attach',
      tags: ['private-network'],
      summary: 'Attach a Compute instance to a Private Network',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z
          .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
          .meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema),
  postIamRoleIdAssume: oc
    .route({
      method: 'POST',
      path: '/iam-role/{id}/assume',
      tags: ['role'],
      summary: '[BETA] Request generation of key/secret that allow caller to assume target role',
      description:
        '[BETA] Request generation of key/secret that allow caller to assume target role',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({
            description:
              'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          }),
      }),
    )
    .output(
      z.object({
        key: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'org-id': z.string().exactOptional(),
        'role-id': z.string().exactOptional(),
        secret: z.string().exactOptional(),
        'expires-at': z.string().exactOptional(),
      }),
    ),
  putVpcVpcIdSubnetSubnetIdAttach: oc
    .route({
      method: 'PUT',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/attach',
      tags: ['vpc-subnet'],
      summary: '[BETA] Attach a Compute instance to a Subnet',
      successDescription: '200',
    })
    .input(
      z.object({
        'vpc-id': z.uuid(),
        'subnet-id': z.uuid(),
        instance: InstanceRefSchema,
        ipv4: z.ipv4().meta({ description: 'Instance IPv4' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getKmsKeyId: oc
    .route({
      method: 'GET',
      path: '/kms-key/{id}',
      tags: ['kms-key'],
      summary: 'Get KMS Key',
      description: 'Retrieve KMS Key details.',
      successDescription: 'KMS Key Details',
    })
    .input(z.object({ id: z.uuid() }))
    .output(GetKmsKeyResponseSchema),
  putDbaasThanosNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-thanos/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Thanos maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasExternalEndpointElasticsearchEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get ElasticSearch Logs external integration endpoint settings',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasEndpointElasticsearchOutputSchema),
  putDbaasExternalEndpointElasticsearchEndpointId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Update ElasticSearch Logs external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            url: z
              .string()
              .min(12)
              .max(2048)
              .meta({ description: 'Elasticsearch connection URL' })
              .exactOptional(),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'Elasticsearch index prefix' })
              .exactOptional(),
            'index-days-max': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(10000n))
              .meta({ description: 'Maximum number of days of logs to keep' })
              .exactOptional(),
            timeout: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(10n).max(120n))
              .meta({ description: 'Elasticsearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasExternalEndpointElasticsearchEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Delete ElasticSearch logs external integration endpoint',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema),
  getAiModel: oc
    .route({
      method: 'GET',
      path: '/ai/model',
      tags: ['model'],
      summary: 'List Models',
      description: 'List Models',
    })
    .output(ListModelsResponseSchema),
  postAiModel: oc
    .route({
      method: 'POST',
      path: '/ai/model',
      tags: ['model'],
      summary: 'Create Model',
      description:
        'Model files will be downloaded from Huggingface.\n\nName must be the exact name of the model on huggingface (ex: openai/gpt-oss-120b or ggml-org/gpt-oss-120b-GGUF).\n\nIf the model is under a license then you must provide a Huggingface access token for an account that signed the license agreement',
    })
    .input(CreateModelRequestSchema)
    .output(OperationSchema),
  postDbaasMysqlServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-mysql/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS MySQL user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        authentication: EnumMysqlAuthenticationPluginSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasServiceType: oc
    .route({
      method: 'GET',
      path: '/dbaas-service-type',
      tags: ['dbaas'],
      summary: 'DBaaS Service Types',
      description: 'List available service types for DBaaS',
      successDescription: '200',
    })
    .output(z.object({ 'dbaas-service-types': z.array(DbaasServiceTypeSchema).exactOptional() })),
  postAiDeploymentIdScale: oc
    .route({
      method: 'POST',
      path: '/ai/deployment/{id}/scale',
      tags: ['deployment'],
      summary: 'Scale Deployment',
      description: 'Scale Deployment',
    })
    .input(
      z.object({
        id: z.uuid(),
        replicas: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Number of replicas (>=0)' }),
      }),
    )
    .output(OperationSchema),
  getInstanceTypeId: oc
    .route({
      method: 'GET',
      path: '/instance-type/{id}',
      tags: ['instance-type'],
      summary: 'Retrieve Instance Type details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(InstanceTypeSchema),
  getDbaasClickhouseName: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{name}',
      tags: ['dbaas'],
      summary: '[BETA] Get a DBaaS ClickHouse service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceClickhouseSchema),
  postDbaasClickhouseName: oc
    .route({
      method: 'POST',
      path: '/dbaas-clickhouse/{name}',
      tags: ['dbaas'],
      summary: '[BETA] Create a DBaaS ClickHouse service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'ClickHouse major version' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'clickhouse-settings': JsonSchemaClickhouseSchema.exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasClickhouseName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-clickhouse/{name}',
      tags: ['dbaas'],
      summary: '[BETA] Update a DBaaS ClickHouse service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'ClickHouse major version' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'clickhouse-settings': JsonSchemaClickhouseSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasClickhouseName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{name}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a ClickHouse service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  getInstanceIdPassword: oc
    .route({
      method: 'GET',
      path: '/instance/{id}:password',
      tags: ['instance'],
      summary: 'Reveal the password used during instance creation or the latest password reset.',
      description:
        'Reveal the password used during instance creation or the latest password reset.\n            This is only available for VMs created against templates having the `password-enabled`\n            property set to `true`.\n\n            Passwords are transiently stored for at most 24 hours and intended to be retrieved shortly after\n            creation or resets.',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(InstancePasswordSchema),
  getSksTemplateKubeVersionVariant: oc
    .route({
      method: 'GET',
      path: '/sks-template/{kube-version}/{variant}',
      tags: ['nodepool-template'],
      description:
        'Get the active template for a given kube version and variant (standard | nvidia)',
      successDescription: '200',
    })
    .input(z.object({ 'kube-version': z.string(), variant: z.enum(['standard', 'nvidia']) }))
    .output(z.object({ 'active-template': z.uuid().exactOptional() })),
  putInstanceIdResizeDisk: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:resize-disk',
      tags: ['instance'],
      summary: 'Resize a Compute instance disk',
      description:
        "This operation resizes a Compute instance's disk volume. Note: the disk can only grow, cannot be shrunk.",
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' }),
      }),
    )
    .output(OperationSchema),
  getDbaasService: oc
    .route({
      method: 'GET',
      path: '/dbaas-service',
      tags: ['dbaas'],
      summary: 'List DBaaS services',
      description: 'List DBaaS services',
      successDescription: '200',
    })
    .output(z.object({ 'dbaas-services': z.array(DbaasServiceCommonSchema).exactOptional() })),
  getElasticIp: oc
    .route({
      method: 'GET',
      path: '/elastic-ip',
      tags: ['elastic-ip'],
      summary: 'List Elastic IPs',
      successDescription: '200',
    })
    .output(z.object({ 'elastic-ips': z.array(ElasticIpSchema).exactOptional() })),
  postElasticIp: oc
    .route({
      method: 'POST',
      path: '/elastic-ip',
      tags: ['elastic-ip'],
      summary: 'Create an Elastic IP',
      successDescription: '200',
    })
    .input(
      z.object({
        addressfamily: z
          .enum(['inet4', 'inet6'])
          .meta({ description: 'Elastic IP address family (default: :inet4)' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.meta({
          description: 'Elastic IP healthcheck',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getZone: oc
    .route({
      method: 'GET',
      path: '/zone',
      tags: ['zone'],
      summary: 'List Zones',
      successDescription: '200',
    })
    .output(z.object({ zones: z.array(ZoneSchema).exactOptional() })),
  getInstancePool: oc
    .route({
      method: 'GET',
      path: '/instance-pool',
      tags: ['instance-pool'],
      summary: 'List Instance Pools',
      successDescription: '200',
    })
    .output(z.object({ 'instance-pools': z.array(InstancePoolSchema).exactOptional() })),
  postInstancePool: oc
    .route({
      method: 'POST',
      path: '/instance-pool',
      tags: ['instance-pool'],
      summary: 'Create an Instance Pool',
      successDescription: '200',
    })
    .input(
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application consistent snapshots' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Pool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Instance Pool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual', 'none'])
          .meta({
            description:
              "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Instance Pool Labels' }).exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Pool Security Groups' })
          .exactOptional(),
        'elastic-ips': z
          .array(ElasticIpRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instances Elastic IPs' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Instance Pool name' }),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Instances type' }),
        'min-available': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Minimum number of running Instances' })
          .exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Pool Private Networks' })
          .exactOptional(),
        template: TemplateRefSchema.meta({ description: 'Instances template' }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Number of Instances' }),
        'ssh-key': SshKeyRefSchema.meta({ description: 'Instances SSH key' }).exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
          .exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instances Cloud-init user-data' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Deploy Target to deploy Instances on',
        }).exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instances disk size in GiB' }),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instances SSH Keys' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postDbaasExternalEndpointRsyslogName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-rsyslog/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create RSyslog external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }),
            key: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded client key' })
              .exactOptional(),
            logline: z
              .string()
              .regex(/^[ -~\t]+$/)
              .min(1)
              .max(512)
              .meta({ description: 'Custom syslog message format' })
              .exactOptional(),
            server: z
              .string()
              .min(4)
              .max(255)
              .meta({ description: 'Rsyslog server IP address or hostname' }),
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            cert: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded client certificate' })
              .exactOptional(),
            tls: z.boolean().meta({ description: 'Require TLS' }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Rsyslog server port' }),
            sd: z
              .string()
              .max(1024)
              .meta({ description: 'Structured data block for log message' })
              .exactOptional(),
            'max-message-size': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(2048n).max(2147483647n))
              .meta({ description: 'Rsyslog max message size' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postSksClusterKubeconfigId: oc
    .route({
      method: 'POST',
      path: '/sks-cluster-kubeconfig/{id}',
      tags: ['cluster'],
      summary: 'Generate a new Kubeconfig file for a SKS cluster',
      description: 'This operation returns a Kubeconfig file encoded in base64.',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({
            description:
              'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
          }),
        groups: z
          .array(z.string())
          .meta({
            description:
              'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
          }),
      }),
    )
    .output(z.object({ kubeconfig: z.string().exactOptional() })),
  getDnsDomainDomainIdRecord: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{domain-id}/record',
      tags: ['record'],
      summary: 'List DNS domain records',
      successDescription: '200',
    })
    .input(z.object({ 'domain-id': z.uuid() }))
    .output(z.object({ 'dns-domain-records': z.array(DnsDomainRecordSchema).exactOptional() })),
  postDnsDomainDomainIdRecord: oc
    .route({
      method: 'POST',
      path: '/dns-domain/{domain-id}/record',
      tags: ['record'],
      summary: 'Create DNS domain record',
      successDescription: '200',
    })
    .input(
      z.object({
        'domain-id': z.uuid(),
        name: z.string().meta({ description: 'DNS domain record name' }),
        type: z
          .enum([
            'NS',
            'CAA',
            'NAPTR',
            'POOL',
            'A',
            'HINFO',
            'CNAME',
            'SSHFP',
            'SRV',
            'AAAA',
            'MX',
            'TXT',
            'ALIAS',
            'URL',
          ])
          .meta({ description: 'DNS domain record type' }),
        content: z.string().meta({ description: 'DNS domain record content' }),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasCaCertificate: oc
    .route({
      method: 'GET',
      path: '/dbaas-ca-certificate',
      tags: ['dbaas'],
      summary: 'Get DBaaS CA Certificate',
      description:
        'Returns a CA Certificate required to reach a DBaaS service through a TLS-protected connection.',
      successDescription: '200',
    })
    .output(z.object({ certificate: z.string().exactOptional() })),
  getDbaasSettingsGrafana: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-grafana',
      tags: ['dbaas'],
      summary: 'Get DBaaS Grafana settings',
      description: 'Get DBaaS Grafana settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            grafana: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Grafana configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postEnvironmentalImpactEstimate: oc
    .route({
      method: 'POST',
      path: '/environmental-impact/estimate',
      summary: 'Return an estimate of the impact of a given usage',
      successDescription: 'Impact estimate',
    })
    .input(z.object({ sku: z.string(), metadata: z.object({}).exactOptional() }))
    .output(z.object({ impact: z.record(z.string(), ImpactValueWithUnitSchema) })),
  getDeployTarget: oc
    .route({
      method: 'GET',
      path: '/deploy-target',
      tags: ['deploy-target'],
      summary: 'List Deploy Targets',
      successDescription: '200',
    })
    .output(z.object({ 'deploy-targets': z.array(DeployTargetSchema).exactOptional() })),
  getInstanceType: oc
    .route({
      method: 'GET',
      path: '/instance-type',
      tags: ['instance-type'],
      summary: 'List Compute instance Types',
      successDescription: '200',
    })
    .output(z.object({ 'instance-types': z.array(InstanceTypeSchema).exactOptional() })),
  getAiDeployment: oc
    .route({
      method: 'GET',
      path: '/ai/deployment',
      tags: ['deployment'],
      summary: 'List Deployments',
      description: 'List Deployments',
    })
    .input(z.object({ visibility: z.string().exactOptional() }))
    .output(ListDeploymentsResponseSchema),
  postAiDeployment: oc
    .route({
      method: 'POST',
      path: '/ai/deployment',
      tags: ['deployment'],
      summary: 'Create Deployment',
      description: 'Deploy a model on an inference server',
    })
    .input(CreateDeploymentRequestSchema)
    .output(OperationSchema),
  getLiveBalance: oc
    .route({
      method: 'GET',
      path: '/live-balance',
      tags: ['organization'],
      summary: '[BETA] Retrieve the live-balance',
      description: '[BETA] Returns the live-balance of the current organization.',
      successDescription: '200',
    })
    .output(LiveBalanceSchema),
  deleteDbaasPostgresServiceNameDatabaseDatabaseName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-postgres/{service-name}/database/{database-name}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Postgres database',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasPgDatabaseNameSchema,
      }),
    )
    .output(OperationSchema),
  getDbaasClickhouseServiceNameRole: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/role',
      tags: ['dbaas'],
      summary: '[BETA] List DBaaS ClickHouse roles',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseRolesSchema),
  putBlockStorageIdAttach: oc
    .route({
      method: 'PUT',
      path: '/block-storage/{id}:attach',
      tags: ['block-storage'],
      summary: 'Attach block storage volume to an instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instance: InstanceRefSchema }))
    .output(OperationSchema),
  postKmsKeyIdEnable: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/enable',
      tags: ['kms-key'],
      summary: 'Enable KMS Key',
      description:
        'Enables a KMS Key by setting its state to "enabled". It restores the ability to fully use the KMS key for cryptographic operations and key lifecycle operations.',
      successDescription: 'Key enabled',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SuccessResponseSchema),
  postDbaasPostgresNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS PostgreSQL migration',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaName: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS Kafka service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceKafkaSchema),
  postDbaasKafkaName: oc
    .route({
      method: 'POST',
      path: '/dbaas-kafka/{name}',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Kafka service',
      description: 'Create a DBaaS Kafka service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': z
          .object({
            certificate: z
              .boolean()
              .meta({ description: 'Enable certificate/SSL authentication' })
              .exactOptional(),
            sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
          })
          .meta({ description: 'Kafka authentication methods' })
          .exactOptional(),
        'kafka-rest-enabled': z
          .boolean()
          .meta({ description: 'Enable Kafka-REST service' })
          .exactOptional(),
        'kafka-connect-enabled': z
          .boolean()
          .meta({
            description:
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'schema-registry-settings': JsonSchemaSchemaRegistrySchema.exactOptional(),
        'kafka-rest-settings': JsonSchemaKafkaRestSchema.exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'kafka-connect-settings': JsonSchemaKafkaConnectSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'kafka-settings': JsonSchemaKafkaSchema.exactOptional(),
        'schema-registry-enabled': z
          .boolean()
          .meta({ description: 'Enable Schema-Registry service' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
      }),
    )
    .output(OperationSchema),
  putDbaasKafkaName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-kafka/{name}',
      tags: ['dbaas'],
      summary: 'Update a DBaaS Kafka service',
      description: 'Update a DBaaS Kafka service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': z
          .object({
            certificate: z
              .boolean()
              .meta({ description: 'Enable certificate/SSL authentication' })
              .exactOptional(),
            sasl: z.boolean().meta({ description: 'Enable SASL authentication' }).exactOptional(),
          })
          .meta({ description: 'Kafka authentication methods' })
          .exactOptional(),
        'kafka-rest-enabled': z
          .boolean()
          .meta({ description: 'Enable Kafka-REST service' })
          .exactOptional(),
        'kafka-connect-enabled': z
          .boolean()
          .meta({
            description:
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'schema-registry-settings': JsonSchemaSchemaRegistrySchema.exactOptional(),
        'kafka-rest-settings': JsonSchemaKafkaRestSchema.exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'kafka-connect-settings': JsonSchemaKafkaConnectSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'kafka-settings': JsonSchemaKafkaSchema.exactOptional(),
        'schema-registry-enabled': z
          .boolean()
          .meta({ description: 'Enable Schema-Registry service' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Kafka major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasKafkaName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-kafka/{name}',
      tags: ['dbaas'],
      summary: 'Delete a Kafka service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  putInstanceIdResetPassword: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:reset-password',
      tags: ['instance'],
      summary: 'Reset a compute instance password',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postDbaasKafkaNameSchemaRegistryAclConfig: oc
    .route({
      method: 'POST',
      path: '/dbaas-kafka/{name}/schema-registry/acl-config',
      tags: ['dbaas'],
      summary: 'Add a Kafka Schema Registry ACL entry',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        id: DbaasKafkaAclIdSchema.exactOptional(),
        username: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'Kafka username or username pattern' }),
        resource: z
          .string()
          .min(1)
          .max(249)
          .meta({ description: 'Kafka Schema Registry name or pattern' }),
        permission: z
          .enum(['schema_registry_read', 'schema_registry_write'])
          .meta({ description: 'Kafka Schema Registry permission' }),
      }),
    )
    .output(OperationSchema),
  putPrivateNetworkIdUpdateIp: oc
    .route({
      method: 'PUT',
      path: '/private-network/{id}:update-ip',
      tags: ['private-network'],
      summary: 'Update the IP address of an instance attached to a managed private network',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z.object({ id: z.uuid().meta({ description: 'Instance ID' }) }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getVpcVpcIdRoute: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/route',
      tags: ['vpc-route'],
      summary: '[BETA] List VPC routes',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid() }))
    .output(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() })),
  getSksClusterIdNodepoolSksNodepoolId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
      tags: ['nodepool'],
      summary: 'Retrieve SKS Nodepool details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }))
    .output(SksNodepoolSchema),
  putSksClusterIdNodepoolSksNodepoolId: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
      tags: ['nodepool'],
      summary: 'Update an SKS Nodepool',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'sks-nodepool-id': z.uuid(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .max(8)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Nodepool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
          })
          .exactOptional(),
        labels: SksNodepoolLabelsSchema.exactOptional(),
        taints: SksNodepoolTaintsSchema.exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Security Groups' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Nodepool name, lowercase only' })
          .exactOptional(),
        'instance-type': InstanceTypeRefSchema.exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Private Networks' })
          .exactOptional(),
        'kubelet-image-gc': KubeletImageGcSchema.exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({
            description:
              'Prefix to apply to managed instances names (default: pool), lowercase only',
          })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(51200n))
          .meta({ description: 'Nodepool instances disk size in GiB' })
          .exactOptional(),
        'nvidia-mig-profiles': NvidiaMigProfilesSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteSksClusterIdNodepoolSksNodepoolId: oc
    .route({
      method: 'DELETE',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
      tags: ['nodepool'],
      summary: 'Delete an SKS Nodepool',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'sks-nodepool-id': z.uuid() }))
    .output(OperationSchema),
  getBlockStorageSnapshotId: oc
    .route({
      method: 'GET',
      path: '/block-storage-snapshot/{id}',
      tags: ['block-storage'],
      summary: 'Retrieve block storage snapshot details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(BlockStorageSnapshotSchema),
  putBlockStorageSnapshotId: oc
    .route({
      method: 'PUT',
      path: '/block-storage-snapshot/{id}',
      tags: ['block-storage'],
      summary: 'Update block storage volume snapshot',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().max(255).nullable().meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteBlockStorageSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/block-storage-snapshot/{id}',
      tags: ['block-storage'],
      summary: 'Delete a block storage snapshot, data will be unrecoverable',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getKmsKeyIdListKeyRotations: oc
    .route({
      method: 'GET',
      path: '/kms-key/{id}/list-key-rotations',
      tags: ['kms-key'],
      summary: 'List KMS Key Rotations',
      description: 'List all the key material versions of a KMS Key.',
      successDescription: 'The list of all historical rotations for the requested KMS key.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(ListKmsKeyRotationsResponseSchema),
  postDbaasPostgresServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Postgres user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication': z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasExternalIntegrationsServiceName: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-integrations/{service-name}',
      tags: ['dbaas'],
      description: '[BETA] List all DBaaS connections between services and external endpoints',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(
      z.object({
        'external-integrations': z.array(DbaasExternalIntegrationSchema).exactOptional(),
      }),
    ),
  getDbaasExternalIntegrationIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-integration/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS external integration',
      successDescription: '200',
    })
    .input(z.object({ 'integration-id': z.uuid() }))
    .output(DbaasExternalIntegrationSchema),
  getInstancePoolId: oc
    .route({
      method: 'GET',
      path: '/instance-pool/{id}',
      tags: ['instance-pool'],
      summary: 'Retrieve Instance Pool details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(InstancePoolSchema),
  putInstancePoolId: oc
    .route({
      method: 'PUT',
      path: '/instance-pool/{id}',
      tags: ['instance-pool'],
      summary: 'Update an Instance Pool',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application consistent snapshots' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instance Pool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Instance Pool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({ description: 'Determines public IP assignment of the Instances.' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instance Pool Security Groups' })
          .exactOptional(),
        'elastic-ips': z
          .array(ElasticIpRefSchema)
          .nullable()
          .meta({ description: 'Instances Elastic IPs' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Instance Pool name' })
          .exactOptional(),
        'instance-type': InstanceTypeRefSchema.exactOptional(),
        'min-available': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Minimum number of running Instances' })
          .exactOptional(),
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instance Pool Private Networks' })
          .exactOptional(),
        template: TemplateRefSchema.exactOptional(),
        'ssh-key': SshKeyRefSchema.exactOptional(),
        'instance-prefix': z
          .string()
          .nullable()
          .meta({ description: 'Prefix to apply to Instances names (default: pool)' })
          .exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instances Cloud-init user-data' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instances disk size in GiB' })
          .exactOptional(),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ description: 'Instances SSH keys' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteInstancePoolId: oc
    .route({
      method: 'DELETE',
      path: '/instance-pool/{id}',
      tags: ['instance-pool'],
      summary: 'Delete an Instance Pool',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getDbaasExternalEndpointTypes: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-types',
      tags: ['dbaas'],
      description:
        '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
      successDescription: '200',
    })
    .output(
      z.object({
        'endpoint-types': z
          .array(
            z.object({
              type: EnumExternalEndpointTypesSchema.exactOptional(),
              'service-types': z.array(z.string()).exactOptional(),
              title: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getAiApiKeyId: oc
    .route({
      method: 'GET',
      path: '/ai/api-key/{id}',
      tags: ['ai-api-key'],
      summary: '[BETA] Get AI API Key',
      description: 'Get AI API key metadata',
    })
    .input(z.object({ id: z.uuid() }))
    .output(GetAiApiKeyResponseSchema),
  deleteAiApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/ai/api-key/{id}',
      tags: ['ai-api-key'],
      summary: '[BETA] Delete AI API Key',
      description: 'Delete AI API key',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  patchAiApiKeyId: oc
    .route({
      method: 'PATCH',
      path: '/ai/api-key/{id}',
      tags: ['ai-api-key'],
      summary: '[BETA] Update AI API Key',
      description: 'Update AI API key name and/or scope',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
          .min(1)
          .max(50)
          .meta({ description: 'Human-readable name for the AI API key' })
          .exactOptional(),
        scope: z
          .string()
          .meta({
            description: "Key scope: 'public' for all deployments, or a specific deployment UUID",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAiApiKeyResponseSchema),
  getPrivateNetwork: oc
    .route({
      method: 'GET',
      path: '/private-network',
      tags: ['private-network'],
      summary: 'List Private Networks',
      successDescription: '200',
    })
    .output(z.object({ 'private-networks': z.array(PrivateNetworkSchema).exactOptional() })),
  postPrivateNetwork: oc
    .route({
      method: 'POST',
      path: '/private-network',
      tags: ['private-network'],
      summary: 'Create a Private Network',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Private Network name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getVpc: oc
    .route({
      method: 'GET',
      path: '/vpc',
      tags: ['vpc-management'],
      summary: '[BETA] List VPCs',
      successDescription: '200',
    })
    .output(z.object({ vpcs: z.array(ListVpcEntrySchema).exactOptional() })),
  postVpc: oc
    .route({
      method: 'POST',
      path: '/vpc',
      tags: ['vpc-management'],
      summary: '[BETA] Create a VPC',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'VPC name' }),
        description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  postAiApiKeyIdRotate: oc
    .route({
      method: 'POST',
      path: '/ai/api-key/{id}/rotate',
      tags: ['ai-api-key'],
      summary: '[BETA] Rotate AI API Key',
      description: 'Rotate AI API key value',
    })
    .input(z.object({ id: z.uuid() }))
    .output(RotateAiApiKeyResponseSchema),
  putInstanceIdStart: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:start',
      tags: ['instance'],
      summary: 'Start a Compute instance',
      description:
        'This operation starts a virtual machine, potentially using a rescue profile if specified',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'rescue-profile': z
          .enum(['netboot-efi', 'netboot'])
          .meta({
            description:
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postInstanceIdEnableTpm: oc
    .route({
      method: 'POST',
      path: '/instance/{id}:enable-tpm',
      tags: ['instance'],
      summary: 'Enable tpm for the instance.',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getOrganization: oc
    .route({
      method: 'GET',
      path: '/organization',
      tags: ['organization'],
      summary: 'Retrieve an organization',
      successDescription: '200',
    })
    .output(OrganizationSchema),
  getSecurityGroupId: oc
    .route({
      method: 'GET',
      path: '/security-group/{id}',
      tags: ['security-group'],
      summary: 'Retrieve Security Group details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SecurityGroupSchema),
  deleteSecurityGroupId: oc
    .route({
      method: 'DELETE',
      path: '/security-group/{id}',
      tags: ['security-group'],
      summary: 'Delete a Security Group',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{service-name}/role/{role-uuid}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, 'role-uuid': z.uuid() }))
    .output(OperationSchema),
  getSksClusterIdAuthorityAuthorityCert: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}/authority/{authority}/cert',
      tags: ['cluster'],
      summary: 'Get the certificate for a SKS cluster authority',
      description:
        'This operation returns the certificate for the given SKS cluster authority encoded in base64.',
      successDescription: '200',
    })
    .input(
      z.object({ id: z.uuid(), authority: z.enum(['control-plane', 'aggregation', 'kubelet']) }),
    )
    .output(z.object({ cacert: z.string().exactOptional() })),
  postSnapshotIdExport: oc
    .route({
      method: 'POST',
      path: '/snapshot/{id}:export',
      tags: ['snapshot'],
      summary: 'Export a Snapshot',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getAiDeploymentId: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Get Deployment',
      description: 'Get Deployment details',
    })
    .input(z.object({ id: z.uuid() }))
    .output(GetDeploymentResponseSchema),
  deleteAiDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Delete Deployment',
      description: 'Delete Deployment',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  patchAiDeploymentId: oc
    .route({
      method: 'PATCH',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Update Deployment',
      description: 'Update AI deployment',
    })
    .input(
      z.object({
        id: z.uuid(),
        'inference-engine-version': InferenceEngineVersionSchema.exactOptional(),
        name: z.string().min(1).meta({ description: 'Deployment name' }).exactOptional(),
        'inference-engine-parameters': z
          .array(z.string())
          .meta({ description: 'Optional extra inference engine server CLI args' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasKafkaServiceNameConnectPasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{service-name}/connect/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets for DBaaS Kafka Connect',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasUserKafkaConnectSecretsSchema),
  postKmsKeyIdEnableKeyRotation: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/enable-key-rotation',
      tags: ['kms-key'],
      summary: 'Enable Key Rotation',
      description: 'Enable the periodic rotation of a KMS Key.',
      successDescription: 'Periodic key rotation enabled',
    })
    .input(
      z.object({
        id: z.uuid(),
        'rotation-period': z
          .int()
          .min(90)
          .max(2560)
          .default(365)
          .meta({ description: 'The number of days between each automatic key rotation.' })
          .exactOptional(),
      }),
    )
    .output(EnableKmsKeyRotationResponseSchema),
  getVpcVpcIdSubnetSubnetIdRoute: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/route',
      tags: ['vpc-route'],
      summary: '[BETA] List Subnet routes',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }))
    .output(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() })),
  postVpcVpcIdSubnetSubnetIdRoute: oc
    .route({
      method: 'POST',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/route',
      tags: ['vpc-route'],
      summary: '[BETA] Create a route',
      successDescription: '200',
    })
    .input(
      z.object({
        'vpc-id': z.uuid(),
        'subnet-id': z.uuid(),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Route description' })
          .exactOptional(),
        destination: z.string().meta({ description: 'Route destination CIDR' }),
        target: z.string().meta({ description: 'Route target' }),
      }),
    )
    .output(RouteSchema),
  deleteElasticIpIdField: oc
    .route({
      method: 'DELETE',
      path: '/elastic-ip/{id}/{field}',
      tags: ['elastic-ip'],
      summary: 'Reset an Elastic IP field to its default value',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), field: z.literal('description') }))
    .output(OperationSchema),
  getQuotaEntity: oc
    .route({
      method: 'GET',
      path: '/quota/{entity}',
      tags: ['quotas'],
      summary: 'Retrieve Resource Quota',
      successDescription: '200',
    })
    .input(z.object({ entity: z.string() }))
    .output(QuotaSchema),
  getVpcVpcIdSubnet: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet',
      tags: ['vpc-subnet'],
      summary: '[BETA] List Subnets',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid() }))
    .output(z.object({ subnets: z.array(ListSubnetEntrySchema).exactOptional() })),
  postVpcVpcIdSubnet: oc
    .route({
      method: 'POST',
      path: '/vpc/{vpc-id}/subnet',
      tags: ['vpc-subnet'],
      summary: '[BETA] Create a Subnet',
      successDescription: '200',
    })
    .input(
      z.object({
        'vpc-id': z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Subnet name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
        addressfamily: z.literal('inet4').meta({ description: 'Subnet address family' }),
        'address-space': z.literal('private').meta({ description: 'Subnet address space' }),
        'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getSksClusterDeprecatedResourcesId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster-deprecated-resources/{id}',
      tags: ['cluster'],
      summary: 'Resources that are scheduled to be removed in future kubernetes releases',
      description: 'This operation returns the deprecated resources for a given cluster',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(SksClusterDeprecatedResourceSchema)),
  getBlockStorageId: oc
    .route({
      method: 'GET',
      path: '/block-storage/{id}',
      tags: ['block-storage'],
      summary: 'Retrieve block storage volume details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(BlockStorageVolumeSchema),
  putBlockStorageId: oc
    .route({
      method: 'PUT',
      path: '/block-storage/{id}',
      tags: ['block-storage'],
      summary: 'Update block storage volume',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().max(255).nullable().meta({ description: 'Volume name' }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteBlockStorageId: oc
    .route({
      method: 'DELETE',
      path: '/block-storage/{id}',
      tags: ['block-storage'],
      summary: 'Delete a block storage volume, data will be unrecoverable',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  deleteDbaasOpensearchServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-opensearch/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS OpenSearch user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  getDbaasExternalEndpointPrometheusEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get Prometheus external integration endpoint settings',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasEndpointExternalPrometheusOutputSchema),
  putDbaasExternalEndpointPrometheusEndpointId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Update Prometheus external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            'basic-auth-password': z
              .string()
              .min(8)
              .max(64)
              .meta({ description: 'Prometheus basic authentication password' })
              .exactOptional(),
            'basic-auth-username': z
              .string()
              .regex(/^[a-z0-9\-@_]{5,32}$/)
              .min(5)
              .max(32)
              .meta({ description: 'Prometheus basic authentication username' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasExternalEndpointPrometheusEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Delete Prometheus external integration endpoint',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema),
  postBlockStorageIdCreateSnapshot: oc
    .route({
      method: 'POST',
      path: '/block-storage/{id}:create-snapshot',
      tags: ['block-storage'],
      summary: 'Create a block storage snapshot',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  putPrivateNetworkIdDetach: oc
    .route({
      method: 'PUT',
      path: '/private-network/{id}:detach',
      tags: ['private-network'],
      summary: 'Detach a Compute instance from a Private Network',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instance: InstanceSchema }))
    .output(OperationSchema),
  getPrivateNetworkId: oc
    .route({
      method: 'GET',
      path: '/private-network/{id}',
      tags: ['private-network'],
      summary: 'Retrieve Private Network details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(PrivateNetworkSchema),
  putPrivateNetworkId: oc
    .route({
      method: 'PUT',
      path: '/private-network/{id}',
      tags: ['private-network'],
      summary: 'Update a Private Network',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Private Network name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        options: PrivateNetworkOptionsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deletePrivateNetworkId: oc
    .route({
      method: 'DELETE',
      path: '/private-network/{id}',
      tags: ['private-network'],
      summary: 'Delete a Private Network',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getAiInstanceType: oc
    .route({
      method: 'GET',
      path: '/ai/instance-type',
      tags: ['deployment'],
      summary: 'List Instance Types',
      description:
        'List available instance types with authorization status based on GPU availability',
    })
    .output(ListAiInstanceTypesResponseSchema),
  deleteLoadBalancerIdField: oc
    .route({
      method: 'DELETE',
      path: '/load-balancer/{id}/{field}',
      tags: ['network-load-balancer'],
      summary: 'Reset a Load Balancer field to its default value',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), field: z.enum(['description', 'labels']) }))
    .output(OperationSchema),
  putInstanceIdScale: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:scale',
      tags: ['instance'],
      summary: 'Scale a Compute instance to a new Instance Type',
      description:
        "This operation changes the Compute instance's type. Note: the new Instance Type must be within the same family (e.g. a standard instance cannot be scaled to gpu2 or storage).",
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'instance-type': InstanceTypeRefSchema }))
    .output(OperationSchema),
  getApiKey: oc
    .route({
      method: 'GET',
      path: '/api-key',
      tags: ['api-key'],
      summary: 'List API keys',
      successDescription: '200',
    })
    .output(z.object({ 'api-keys': z.array(IamApiKeySchema).exactOptional() })),
  postApiKey: oc
    .route({
      method: 'POST',
      path: '/api-key',
      tags: ['api-key'],
      summary: 'Create a new API key',
      successDescription: '200',
    })
    .input(
      z.object({
        'role-id': z.uuid().meta({ description: 'IAM API Key Role ID' }),
        name: z.string().min(1).max(255).meta({ description: 'IAM API Key Name' }),
      }),
    )
    .output(IamApiKeyCreatedSchema),
  getBlockStorageSnapshot: oc
    .route({
      method: 'GET',
      path: '/block-storage-snapshot',
      tags: ['block-storage'],
      summary: 'List block storage snapshots',
      successDescription: '200',
    })
    .output(
      z.object({ 'block-storage-snapshots': z.array(BlockStorageSnapshotSchema).exactOptional() }),
    ),
  getDnsDomain: oc
    .route({
      method: 'GET',
      path: '/dns-domain',
      tags: ['domain'],
      summary: 'List DNS domains',
      successDescription: '200',
    })
    .output(z.object({ 'dns-domains': z.array(DnsDomainSchema).exactOptional() })),
  postDnsDomain: oc
    .route({
      method: 'POST',
      path: '/dns-domain',
      tags: ['domain'],
      summary: 'Create DNS domain',
      successDescription: '200',
    })
    .input(
      z
        .object({ 'unicode-name': z.string().meta({ description: 'Domain name' }).exactOptional() })
        .meta({ description: 'DNS Domain' }),
    )
    .output(OperationSchema),
  putInstanceIdStop: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:stop',
      tags: ['instance'],
      summary: 'Stop a Compute instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getDnsDomainDomainIdRecordRecordId: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{domain-id}/record/{record-id}',
      tags: ['record'],
      summary: 'Retrieve DNS domain record details',
      successDescription: '200',
    })
    .input(z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }))
    .output(DnsDomainRecordSchema),
  putDnsDomainDomainIdRecordRecordId: oc
    .route({
      method: 'PUT',
      path: '/dns-domain/{domain-id}/record/{record-id}',
      tags: ['record'],
      summary: 'Update DNS domain record',
      successDescription: '200',
    })
    .input(
      z.object({
        'domain-id': z.uuid(),
        'record-id': z.uuid(),
        name: z.string().meta({ description: 'DNS domain record name' }).exactOptional(),
        content: z.string().meta({ description: 'DNS domain record content' }).exactOptional(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record TTL' })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'DNS domain record priority' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDnsDomainDomainIdRecordRecordId: oc
    .route({
      method: 'DELETE',
      path: '/dns-domain/{domain-id}/record/{record-id}',
      tags: ['record'],
      summary: 'Delete DNS domain record',
      successDescription: '200',
    })
    .input(z.object({ 'domain-id': z.uuid(), 'record-id': z.uuid() }))
    .output(OperationSchema),
  postDbaasKafkaServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-kafka/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Kafka user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  putDbaasValkeyServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-valkey/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Valkey user',
      description: 'If no password is provided one will be generated automatically.',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasExternalIntegrationSettingsDatadogIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-integration-settings-datadog/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Get Datadog integration settings',
      successDescription: '200',
    })
    .input(z.object({ 'integration-id': z.uuid() }))
    .output(z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() })),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-integration-settings-datadog/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Manage Datadog integration settings',
      successDescription: '200',
    })
    .input(
      z.object({
        'integration-id': z.uuid(),
        settings: DbaasIntegrationSettingsDatadogSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  putSecurityGroupIdAttach: oc
    .route({
      method: 'PUT',
      path: '/security-group/{id}:attach',
      tags: ['security-group'],
      summary: 'Attach a Compute instance to a Security Group',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instance: InstanceSchema }))
    .output(OperationSchema),
  getSnapshotId: oc
    .route({
      method: 'GET',
      path: '/snapshot/{id}',
      tags: ['snapshot'],
      summary: 'Retrieve Snapshot details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SnapshotSchema),
  deleteSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/snapshot/{id}',
      tags: ['snapshot'],
      summary: 'Delete a Snapshot',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putSksClusterIdNodepoolSksNodepoolIdScale: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}:scale',
      tags: ['nodepool'],
      summary: 'Scale a SKS Nodepool',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'sks-nodepool-id': z.uuid(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .meta({ description: 'Number of instances' }),
      }),
    )
    .output(OperationSchema),
  getDbaasSettingsMysql: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-mysql',
      tags: ['dbaas'],
      summary: 'Get DBaaS MySQL settings',
      description: 'Get DBaaS MySQL settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            mysql: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'mysql.conf configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  putSksClusterIdUpgradeServiceLevel: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/upgrade-service-level',
      tags: ['cluster'],
      summary: 'Upgrade a SKS cluster to pro',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getDbaasSettingsValkey: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-valkey',
      tags: ['dbaas'],
      summary: 'Get DBaaS Valkey settings',
      description: 'Returns the default settings for Valkey.',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            valkey: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Valkey configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getApiKeyId: oc
    .route({
      method: 'GET',
      path: '/api-key/{id}',
      tags: ['api-key'],
      summary: 'Get API key',
      successDescription: '200',
    })
    .input(z.object({ id: z.string() }))
    .output(IamApiKeySchema),
  deleteApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api-key/{id}',
      tags: ['api-key'],
      summary: 'Delete an API key',
      successDescription: '200',
    })
    .input(z.object({ id: z.string() }))
    .output(OperationSchema),
  deleteLoadBalancerIdServiceServiceIdField: oc
    .route({
      method: 'DELETE',
      path: '/load-balancer/{id}/service/{service-id}/{field}',
      tags: ['network-load-balancer', 'compute'],
      summary: 'Reset a Load Balancer Service field to its default value',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'service-id': z.uuid(), field: z.literal('description') }))
    .output(OperationSchema),
  postDbaasPostgresServiceNameDatabase: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{service-name}/database',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Postgres database',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasDatabaseNameSchema,
        'lc-collate': z
          .string()
          .max(128)
          .meta({ description: 'Default string sort order (LC_COLLATE) for PostgreSQL database' })
          .exactOptional(),
        'lc-ctype': z
          .string()
          .max(128)
          .meta({
            description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postKmsKeyIdRotate: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/rotate',
      tags: ['kms-key'],
      summary: 'Rotate Key',
      description: 'Performs an immediate rotation of the key material for a symmetric key.',
      successDescription: 'Key rotated',
    })
    .input(z.object({ id: z.uuid() }))
    .output(RotateKmsKeyResponseSchema),
  getDbaasSettingsThanos: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-thanos',
      tags: ['dbaas'],
      summary: 'Get DBaaS Thanos settings',
      description: 'Get DBaaS Thanos settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            thanos: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Thanos configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postSecurityGroupIdRules: oc
    .route({
      method: 'POST',
      path: '/security-group/{id}/rules',
      tags: ['security-group'],
      summary: 'Create a Security Group rule',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'flow-direction': z
          .enum(['ingress', 'egress'])
          .meta({ description: 'Network flow direction to match' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Security Group rule description' })
          .exactOptional(),
        network: z.string().meta({ description: 'CIDR-formatted network allowed' }).exactOptional(),
        'security-group': SecurityGroupResourceSchema.exactOptional(),
        protocol: z
          .enum(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6'])
          .meta({ description: 'Network protocol' }),
        icmp: z
          .object({
            code: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(254n))
              .nullable()
              .exactOptional(),
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(254n))
              .nullable()
              .exactOptional(),
          })
          .meta({ description: 'ICMP details (default: -1 (ANY))' })
          .exactOptional(),
        'start-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'Start port of the range' })
          .exactOptional(),
        'end-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: 'End port of the range' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasSettingsClickhouse: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-clickhouse',
      tags: ['dbaas'],
      summary: '[BETA] Get DBaaS ClickHouse settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            clickhouse: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'ClickHouse configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postDbaasOpensearchServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-opensearch/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  getDbaasIntegrationTypes: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration-types',
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration types',
      successDescription: '200',
    })
    .output(
      z.object({ 'dbaas-integration-types': z.array(DbaasIntegrationTypeSchema).exactOptional() }),
    ),
  getEnvImpactPeriod: oc
    .route({
      method: 'GET',
      path: '/env-impact/{period}',
      tags: ['organization'],
      summary: '[BETA] Retrieve organization environmental impact reports',
      description: '[BETA] Returns environmental impact reports for an organization',
      successDescription: '200',
    })
    .input(z.object({ period: z.string() }))
    .output(EnvImpactReportSchema),
  deleteDbaasPostgresServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-postgres/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Postgres user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  putInstanceIdAddProtection: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:add-protection',
      tags: ['instance'],
      summary: 'Set instance destruction protection',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putDbaasPostgresServiceNameUserUsernameAllowReplication: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{service-name}/user/{username}/allow-replication',
      tags: ['dbaas'],
      summary: 'Update access control for one service user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication': z.boolean().exactOptional(),
      }),
    )
    .output(DbaasPostgresUsersSchema),
  getIamRoleId: oc
    .route({
      method: 'GET',
      path: '/iam-role/{id}',
      tags: ['role'],
      summary: 'Retrieve IAM Role',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(IamRoleSchema),
  putIamRoleId: oc
    .route({
      method: 'PUT',
      path: '/iam-role/{id}',
      tags: ['role'],
      summary: 'Update IAM Role',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'IAM Role description' })
          .exactOptional(),
        permissions: z
          .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'IAM Role permissions' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
        'max-session-ttl': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
          .exactOptional(),
        'assume-role-policy': IamAssumeRolePolicySchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteIamRoleId: oc
    .route({
      method: 'DELETE',
      path: '/iam-role/{id}',
      tags: ['role'],
      summary: 'Delete IAM Role',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  deleteInstanceIdField: oc
    .route({
      method: 'DELETE',
      path: '/instance/{id}/{field}',
      tags: ['instance'],
      summary: 'Reset Instance field',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), field: z.literal('labels') }))
    .output(OperationSchema),
  deleteInstancePoolIdField: oc
    .route({
      method: 'DELETE',
      path: '/instance-pool/{id}/{field}',
      tags: ['instance-pool'],
      summary: 'Reset an Instance Pool field to its default value',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        field: z.enum([
          'anti-affinity-groups',
          'description',
          'labels',
          'security-groups',
          'elastic-ips',
          'private-networks',
          'ssh-key',
          'user-data',
          'deploy-target',
          'ipv6-enabled',
        ]),
      }),
    )
    .output(OperationSchema),
  putInstanceIdRemoveProtection: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:remove-protection',
      tags: ['instance'],
      summary: 'Remove instance destruction protection',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postDbaasKafkaNameTopicAclConfig: oc
    .route({
      method: 'POST',
      path: '/dbaas-kafka/{name}/topic/acl-config',
      tags: ['dbaas'],
      summary: 'Add a Kafka topic ACL entry',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        id: DbaasKafkaAclIdSchema.exactOptional(),
        username: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'Kafka username or username pattern' }),
        topic: z.string().min(1).max(249).meta({ description: 'Kafka topic name or pattern' }),
        permission: z
          .enum(['admin', 'read', 'readwrite', 'write'])
          .meta({ description: 'Kafka permission' }),
      }),
    )
    .output(OperationSchema),
  getSnapshot: oc
    .route({
      method: 'GET',
      path: '/snapshot',
      tags: ['snapshot'],
      summary: 'List Snapshots',
      successDescription: '200',
    })
    .output(z.object({ snapshots: z.array(SnapshotSchema).exactOptional() })),
  getOperationId: oc
    .route({
      method: 'GET',
      path: '/operation/{id}',
      tags: ['operation'],
      summary: 'Retrieve Operation details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getDnsDomainIdZone: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{id}/zone',
      tags: ['domain'],
      summary: 'Retrieve DNS domain zone file',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ 'zone-file': z.string().exactOptional() })),
  postDbaasExternalEndpointOpensearchName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-opensearch/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create OpenSearch Logs external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            url: z.string().min(12).max(2048).meta({ description: 'OpenSearch connection URL' }),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'OpenSearch index prefix' }),
            'index-days-max': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(10000n))
              .meta({ description: 'Maximum number of days of logs to keep' })
              .exactOptional(),
            timeout: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(10n).max(120n))
              .meta({ description: 'OpenSearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasMysqlServiceNameDatabaseDatabaseName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-mysql/{service-name}/database/{database-name}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS MySQL database',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasMysqlDatabaseNameSchema,
      }),
    )
    .output(OperationSchema),
  putSecurityGroupIdRemoveSource: oc
    .route({
      method: 'PUT',
      path: '/security-group/{id}:remove-source',
      tags: ['security-group'],
      summary: 'Remove an external source from a Security Group',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        cidr: z.string().meta({ description: 'CIDR-formatted network to remove' }),
      }),
    )
    .output(OperationSchema),
  getIamOrganizationPolicy: oc
    .route({
      method: 'GET',
      path: '/iam-organization-policy',
      tags: ['organization-policy'],
      summary: 'Retrieve IAM Organization Policy',
      successDescription: '200',
    })
    .output(IamPolicySchema),
  putIamOrganizationPolicy: oc
    .route({
      method: 'PUT',
      path: '/iam-organization-policy',
      tags: ['organization-policy'],
      summary: 'Update IAM Organization Policy',
      successDescription: '200',
    })
    .input(IamPolicySchema)
    .output(OperationSchema),
  postDbaasServiceLogsServiceName: oc
    .route({
      method: 'POST',
      path: '/dbaas-service-logs/{service-name}',
      tags: ['dbaas'],
      summary: 'Get logs of DBaaS service',
      description: 'Get logs of DBaaS service',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
          .meta({
            description: 'How many log entries to receive at most, up to 500 (default: 100)',
          })
          .exactOptional(),
        'sort-order': EnumSortOrderSchema.exactOptional(),
        offset: z.string().meta({ description: 'Opaque offset identifier' }).exactOptional(),
      }),
    )
    .output(DbaasServiceLogsSchema),
  postKmsKeyIdDecrypt: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/decrypt',
      tags: ['crypto'],
      summary: 'Decrypt',
      description: 'Decrypts a ciphertext.',
      successDescription: 'Base64 encoded plaintext.',
    })
    .input(
      z.object({
        id: z.uuid(),
        'encryption-context': z
          .string()
          .nullable()
          .meta({
            description:
              'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
          })
          .exactOptional(),
        ciphertext: z
          .string()
          .meta({ description: 'The Base64-encoded ciphertext payload to be decrypted.' }),
      }),
    )
    .output(DecryptResponseSchema),
  getTemplateId: oc
    .route({
      method: 'GET',
      path: '/template/{id}',
      tags: ['template'],
      summary: 'Retrieve Template details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(TemplateSchema),
  postTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/{id}',
      tags: ['template'],
      summary: 'Copy a Template from a zone to another',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'target-zone': ZoneSchema }))
    .output(OperationSchema),
  putTemplateId: oc
    .route({
      method: 'PUT',
      path: '/template/{id}',
      tags: ['template'],
      summary: 'Update template attributes',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template Description' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/template/{id}',
      tags: ['template'],
      summary: 'Delete a Template',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putDbaasPostgresNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate PostgreSQL maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasGrafanaServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-grafana/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Grafana user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserGrafanaSecretsSchema),
  putUserId: oc
    .route({
      method: 'PUT',
      path: '/user/{id}',
      tags: ['user'],
      summary: "Update a User's IAM role",
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), role: IamRoleSchema.exactOptional() }))
    .output(OperationSchema),
  deleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{id}',
      tags: ['user'],
      summary: 'Delete User',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getReverseDnsInstanceId: oc
    .route({
      method: 'GET',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(ReverseDnsRecordSchema),
  postReverseDnsInstanceId: oc
    .route({
      method: 'POST',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Update/Create the PTR DNS record for an instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), 'domain-name': z.string().min(1).max(253).exactOptional() }))
    .output(OperationSchema),
  deleteReverseDnsInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Delete the PTR DNS record for an instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putInstancePoolIdEvict: oc
    .route({
      method: 'PUT',
      path: '/instance-pool/{id}:evict',
      tags: ['instance-pool'],
      summary: 'Evict Instance Pool members',
      description:
        'This operation evicts the specified Compute instances member from the Instance Pool, shrinking it to `&lt;current pool size&gt; - &lt;# evicted members&gt;`.',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instances: z.array(z.uuid()).exactOptional() }))
    .output(OperationSchema),
  putSksClusterIdRotateCsiCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-csi-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale CSI credentials',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putDbaasGrafanaServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-grafana/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Grafana user',
      description: 'If no password is provided one will be generated automatically.',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasClickhouseServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-clickhouse/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: '[BETA] Reset the credentials of a DBaaS ClickHouse user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema),
  putSecurityGroupIdDetach: oc
    .route({
      method: 'PUT',
      path: '/security-group/{id}:detach',
      tags: ['security-group'],
      summary: 'Detach a Compute instance from a Security Group',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instance: InstanceSchema }))
    .output(OperationSchema),
  getDbaasClickhouseServiceNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/acl-config',
      tags: ['dbaas'],
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseAclConfigSchema),
  getDbaasClickhouseServiceNameUser: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/user',
      tags: ['dbaas'],
      summary: '[BETA] List DBaaS ClickHouse users',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseUsersSchema),
  postDbaasClickhouseServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-clickhouse/{service-name}/user',
      tags: ['dbaas'],
      summary: '[BETA] Create a DBaaS ClickHouse user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
        roles: z
          .array(DbaasClickhouseUserRoleInputSchema)
          .meta({ description: 'ClickHouse roles to grant to the user' })
          .exactOptional(),
      }),
    )
    .output(DbaasUserClickhouseSecretsSchema),
  putSksClusterIdNodepoolSksNodepoolIdEvict: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}:evict',
      tags: ['nodepool'],
      summary: 'Evict Nodepool members',
      description:
        'This operation evicts the specified Compute instances member from the Nodepool, shrinking it to `&lt;current nodepool size&gt; - &lt;# evicted members&gt;`.',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'sks-nodepool-id': z.uuid(),
        instances: z
          .array(z.uuid())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasValkeyServiceNameUserUsername: oc
    .route({
      method: 'PUT',
      path: '/dbaas-valkey/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Update access control for one DBaaS Valkey service user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasValkeyServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-valkey/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Valkey user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  postKmsKeyIdDisable: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/disable',
      tags: ['kms-key'],
      summary: 'Disable KMS Key',
      description:
        'Disables a KMS Key by setting its state to "disabled". This prevents the use of the KMS key for cryptographic and key lifecycle operations.',
      successDescription: 'Key disabled',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SuccessResponseSchema),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
      tags: ['dbaas'],
      summary: 'Delete a Kafka ACL entry',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema),
  getDnsDomainId: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{id}',
      tags: ['domain'],
      summary: 'Retrieve DNS domain details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DnsDomainSchema),
  deleteDnsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/dns-domain/{id}',
      tags: ['domain'],
      summary: 'Delete DNS Domain',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putBlockStorageIdResizeVolume: oc
    .route({
      method: 'PUT',
      path: '/block-storage/{id}:resize-volume',
      tags: ['block-storage'],
      summary: 'Resize a block storage volume',
      description:
        'This operation resizes a Block storage volume. Note: the volume can only grow, cannot be shrunk. Only detached volumes or volumes attached to stopped instances can be resized.',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Volume size in GiB' }),
      }),
    )
    .output(BlockStorageVolumeSchema),
  deleteDbaasKafkaServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-kafka/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS kafka user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  getDbaasServiceTypeServiceTypeName: oc
    .route({
      method: 'GET',
      path: '/dbaas-service-type/{service-type-name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS service type',
      description: 'Get a DBaaS service type',
      successDescription: '200',
    })
    .input(z.object({ 'service-type-name': z.string() }))
    .output(DbaasServiceTypeSchema),
  putSecurityGroupIdAddSource: oc
    .route({
      method: 'PUT',
      path: '/security-group/{id}:add-source',
      tags: ['security-group'],
      summary: 'Add an external source as a member of a Security Group',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        cidr: z.string().meta({ description: 'CIDR-formatted network to add' }),
      }),
    )
    .output(OperationSchema),
  postDbaasExternalEndpointDatadogName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-datadog/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create DataDog external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            'datadog-api-key': z
              .string()
              .regex(/^[A-Za-z0-9]{1,256}$/)
              .min(1)
              .max(256)
              .meta({ description: 'Datadog API key' }),
            site: EnumDatadogSiteSchema.meta({
              description: 'Datadog intake site. Defaults to datadoghq.com',
            }),
            'datadog-tags': z
              .array(DbaasDatadogTagSchema)
              .meta({ description: 'Custom tags provided by user' })
              .exactOptional(),
            'disable-consumer-stats': z
              .boolean()
              .meta({
                description:
                  'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
              })
              .exactOptional(),
            'kafka-consumer-check-instances': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(100n))
              .meta({
                description:
                  'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
              })
              .exactOptional(),
            'kafka-consumer-stats-timeout': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(2n).max(300n))
              .meta({
                description:
                  'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
              })
              .exactOptional(),
            'max-partition-contexts': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(200n).max(200000n))
              .meta({
                description:
                  'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasMysqlNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-mysql/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate MySQL maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  putDbaasOpensearchServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-opensearch/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS OpenSearch user',
      description: 'If no password is provided one will be generated automatically.',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getAiModelId: oc
    .route({
      method: 'GET',
      path: '/ai/model/{id}',
      tags: ['model'],
      summary: 'Get Model',
      description: 'Get Model details',
    })
    .input(z.object({ id: z.uuid() }))
    .output(GetModelResponseSchema),
  deleteAiModelId: oc
    .route({
      method: 'DELETE',
      path: '/ai/model/{id}',
      tags: ['model'],
      summary: 'Delete Model',
      description: 'Delete Model',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getSosBucketsUsage: oc
    .route({
      method: 'GET',
      path: '/sos-buckets-usage',
      tags: ['sos'],
      summary: 'List SOS Buckets Usage',
      successDescription: '200',
    })
    .output(z.object({ 'sos-buckets-usage': z.array(SosBucketUsageSchema).exactOptional() })),
  putInstanceIdReset: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:reset',
      tags: ['instance'],
      summary: 'Reset a Compute instance to a base/target template',
      description:
        'This operation re-installs a Compute instance to a base template. If target template is provided it will be used to recreated instance from. Warning: the operation wipes all data stored on the disk.',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        template: TemplateRefSchema.exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasMysqlServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-mysql/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS MySQL user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserMysqlSecretsSchema),
  getSshKeyName: oc
    .route({
      method: 'GET',
      path: '/ssh-key/{name}',
      tags: ['ssh-key'],
      summary: 'Retrieve SSH key details',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(SshKeySchema),
  deleteSshKeyName: oc
    .route({
      method: 'DELETE',
      path: '/ssh-key/{name}',
      tags: ['ssh-key'],
      summary: 'Delete a SSH key',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  postDbaasServiceMetricsServiceName: oc
    .route({
      method: 'POST',
      path: '/dbaas-service-metrics/{service-name}',
      tags: ['dbaas'],
      summary: 'Get metrics of DBaaS service',
      description: 'Get metrics of DBaaS service',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': z.string(),
        period: z
          .enum(['hour', 'week', 'year', 'month', 'day'])
          .meta({ description: 'Metrics time period (default: hour)' })
          .exactOptional(),
      }),
    )
    .output(z.object({ metrics: z.object({}).exactOptional() })),
  getDeployTargetId: oc
    .route({
      method: 'GET',
      path: '/deploy-target/{id}',
      tags: ['deploy-target'],
      summary: 'Retrieve Deploy Target details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DeployTargetSchema),
  putElasticIpIdDetach: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}:detach',
      tags: ['elastic-ip'],
      summary: 'Detach a Compute instance from an Elastic IP',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instance: InstanceRefSchema }))
    .output(OperationSchema),
  putDbaasMysqlNameEnableWrites: oc
    .route({
      method: 'PUT',
      path: '/dbaas-mysql/{name}/enable/writes',
      tags: ['dbaas'],
      summary:
        'Temporarily enable writes for MySQL services in read-only mode due to filled up storage',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Kafka user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserKafkaSecretsSchema),
  deleteVpcVpcIdSubnetSubnetIdRouteId: oc
    .route({
      method: 'DELETE',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/route/{id}',
      tags: ['vpc-route'],
      summary: '[BETA] Delete a route',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), id: z.uuid() }))
    .output(EmptySchema),
  postKmsKeyIdEncrypt: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/encrypt',
      tags: ['crypto'],
      summary: 'Encrypt',
      description: 'Encrypts a plaintext.',
      successDescription: 'Base64 encoded ciphertext',
    })
    .input(
      z.object({
        id: z.uuid(),
        'encryption-context': z
          .string()
          .nullable()
          .meta({
            description:
              'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
          })
          .exactOptional(),
        plaintext: z
          .string()
          .meta({ description: 'The Base64-encoded plaintext data you wish to encrypt.' }),
      }),
    )
    .output(EncryptResponseSchema),
  postDbaasTaskMigrationCheckService: oc
    .route({
      method: 'POST',
      path: '/dbaas-task-migration-check/{service}',
      tags: ['dbaas'],
      description: 'Create a DBaaS task to check migration',
      successDescription: '200',
    })
    .input(
      z.object({
        service: DbaasServiceNameSchema,
        'source-service-uri': z
          .string()
          .min(1)
          .max(512)
          .meta({
            description:
              'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
          }),
        method: EnumMigrationMethodSchema.exactOptional(),
        'ignore-dbs': z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasExternalEndpointDatadogEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-datadog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get DataDog external endpoint settings',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasExternalEndpointDatadogOutputSchema),
  putDbaasExternalEndpointDatadogEndpointId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint-datadog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Update DataDog external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            'datadog-api-key': z
              .string()
              .regex(/^[A-Za-z0-9]{1,256}$/)
              .min(1)
              .max(256)
              .meta({ description: 'Datadog API key' }),
            site: EnumDatadogSiteSchema.meta({
              description: 'Datadog intake site. Defaults to datadoghq.com',
            }).exactOptional(),
            'datadog-tags': z
              .array(DbaasDatadogTagSchema)
              .meta({ description: 'Custom tags provided by user' })
              .exactOptional(),
            'disable-consumer-stats': z
              .boolean()
              .meta({
                description:
                  'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
              })
              .exactOptional(),
            'kafka-consumer-check-instances': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(100n))
              .meta({
                description:
                  'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
              })
              .exactOptional(),
            'kafka-consumer-stats-timeout': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(2n).max(300n))
              .meta({
                description:
                  'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
              })
              .exactOptional(),
            'max-partition-contexts': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(200n).max(200000n))
              .meta({
                description:
                  'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasExternalEndpointDatadogEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-external-endpoint-datadog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Delete DataDog external integration endpoint',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema),
  postLoadBalancerIdService: oc
    .route({
      method: 'POST',
      path: '/load-balancer/{id}/service',
      tags: ['network-load-balancer'],
      summary: 'Add a Load Balancer Service',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Load Balancer Service name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer Service description' })
          .exactOptional(),
        'instance-pool': InstancePoolSchema,
        protocol: z.enum(['tcp', 'udp']).meta({ description: 'Network traffic protocol' }),
        strategy: z
          .enum(['round-robin', 'maglev-hash', 'source-hash'])
          .meta({ description: 'Load balancing strategy' }),
        port: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({ description: "Port exposed on the Load Balancer's public IP" }),
        'target-port': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(65535n))
          .meta({
            description:
              'Port on which the network traffic will be forwarded to on the receiving instance',
          }),
        healthcheck: LoadBalancerServiceHealthcheckSchema,
      }),
    )
    .output(OperationSchema),
  getSshKey: oc
    .route({
      method: 'GET',
      path: '/ssh-key',
      tags: ['ssh-key'],
      summary: 'List SSH keys',
      successDescription: '200',
    })
    .output(z.object({ 'ssh-keys': z.array(SshKeySchema).exactOptional() })),
  postSshKey: oc
    .route({
      method: 'POST',
      path: '/ssh-key',
      tags: ['ssh-key'],
      summary: 'Import SSH key',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
          .meta({ description: 'SSH key name' }),
        'public-key': z.string().meta({ description: 'Public key value' }),
      }),
    )
    .output(OperationSchema),
  postSnapshotIdPromote: oc
    .route({
      method: 'POST',
      path: '/snapshot/{id}:promote',
      tags: ['snapshot', 'template'],
      summary: 'Promote a Snapshot to a Template',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        'ssh-key-enabled': z
          .boolean()
          .meta({ description: 'Enable SSH key-based login in the template' })
          .exactOptional(),
        'password-enabled': z
          .boolean()
          .meta({ description: 'Enable password-based login in the template' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasClickhouseServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: '[BETA] Reveal the secrets of a DBaaS ClickHouse user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserClickhouseSecretsSchema),
  getSksCluster: oc
    .route({
      method: 'GET',
      path: '/sks-cluster',
      tags: ['cluster'],
      summary: 'List SKS clusters',
      successDescription: '200',
    })
    .output(z.object({ 'sks-clusters': z.array(SksClusterSchema).exactOptional() })),
  postSksCluster: oc
    .route({
      method: 'POST',
      path: '/sks-cluster',
      tags: ['cluster'],
      summary: 'Create an SKS cluster',
      successDescription: '200',
    })
    .input(
      z.object({
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Cluster description' })
          .exactOptional(),
        labels: SksClusterLabelsSchema.meta({ description: 'Cluster Labels' }).exactOptional(),
        cni: z.enum(['calico', 'cilium']).meta({ description: 'Cluster CNI' }).exactOptional(),
        'auto-upgrade': z
          .boolean()
          .meta({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          })
          .exactOptional(),
        networking: NetworkingSchema.meta({
          description: 'Cluster networking configuration',
        }).exactOptional(),
        oidc: SksOidcSchema.meta({ description: 'Cluster OpenID configmap' }).exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Cluster name' }),
        'create-default-security-group': z
          .boolean()
          .nullable()
          .meta({
            description: 'Creates an ad-hoc security group based on the choice of the selected CNI',
          })
          .exactOptional(),
        'enable-kube-proxy': z
          .boolean()
          .meta({
            description:
              'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
          })
          .exactOptional(),
        level: z.enum(['starter', 'pro']).meta({ description: 'Cluster service level' }),
        'feature-gates': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          })
          .exactOptional(),
        addons: z
          .array(
            z.enum([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Cluster addons' })
          .exactOptional(),
        audit: SksAuditCreateSchema.meta({
          description: 'Kubernetes Audit Log Configuration',
        }).exactOptional(),
        version: z.string().meta({ description: 'Control plane Kubernetes version' }),
      }),
    )
    .output(OperationSchema),
  putBlockStorageIdDetach: oc
    .route({
      method: 'PUT',
      path: '/block-storage/{id}:detach',
      tags: ['block-storage'],
      summary: 'Detach block storage volume',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postDbaasExternalEndpointPrometheusName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-prometheus/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create Prometheus external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            'basic-auth-password': z
              .string()
              .min(8)
              .max(64)
              .meta({ description: 'Prometheus basic authentication password' })
              .exactOptional(),
            'basic-auth-username': z
              .string()
              .regex(/^[a-z0-9\-@_]{5,32}$/)
              .min(5)
              .max(32)
              .meta({ description: 'Prometheus basic authentication username' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getConsoleId: oc
    .route({
      method: 'GET',
      path: '/console/{id}',
      tags: ['instance'],
      summary:
        'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        url: z.string().exactOptional(),
        host: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    ),
  getDbaasIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS Integration',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DbaasIntegrationSchema),
  putDbaasIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Update a existing DBaaS integration',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        settings: z.object({}).meta({ description: 'Integration settings' }),
      }),
    )
    .output(OperationSchema),
  deleteDbaasIntegrationId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Delete a DBaaS Integration',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putElasticIpIdAttach: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}:attach',
      tags: ['elastic-ip'],
      summary: 'Attach a Compute instance to an Elastic IP',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), instance: InstanceRefSchema }))
    .output(OperationSchema),
  getSksClusterId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}',
      tags: ['cluster'],
      summary: 'Retrieve SKS cluster details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SksClusterSchema),
  putSksClusterId: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}',
      tags: ['cluster'],
      summary: 'Update an SKS cluster',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Cluster description' })
          .exactOptional(),
        labels: SksClusterLabelsSchema.exactOptional(),
        'auto-upgrade': z
          .boolean()
          .meta({
            description:
              'Enable auto upgrade of the control plane to the latest patch version available',
          })
          .exactOptional(),
        oidc: SksOidcSchema.exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Cluster name' }).exactOptional(),
        'enable-operators-ca': z
          .boolean()
          .meta({
            description:
              'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
          })
          .exactOptional(),
        'feature-gates': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({
            description:
              'A list of Kubernetes-only Alpha features to enable for API server component',
          })
          .exactOptional(),
        addons: z
          .array(
            z.enum([
              'exoscale-cloud-controller',
              'exoscale-container-storage-interface',
              'metrics-server',
              'karpenter',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Cluster addons' })
          .exactOptional(),
        audit: SksAuditUpdateSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteSksClusterId: oc
    .route({
      method: 'DELETE',
      path: '/sks-cluster/{id}',
      tags: ['cluster'],
      summary: 'Delete an SKS cluster',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getQuota: oc
    .route({
      method: 'GET',
      path: '/quota',
      tags: ['quotas', 'ccm'],
      summary: 'List Organization Quotas',
      successDescription: '200',
    })
    .output(z.object({ quotas: z.array(QuotaSchema).exactOptional() })),
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration settings',
      successDescription: '200',
    })
    .input(
      z.object({
        'integration-type': z.string(),
        'source-type': z.string(),
        'dest-type': z.string(),
      }),
    )
    .output(
      z.object({
        settings: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({
            description:
              'The JSON schema representing the settings for the given integration type, source, and destination service types.',
          })
          .exactOptional(),
      }),
    ),
  getDbaasThanosServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-thanos/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Thanos user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserThanosSecretsSchema),
  deleteDbaasClickhouseServiceNameUserUserUuid: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{service-name}/user/{user-uuid}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, 'user-uuid': z.uuid() }))
    .output(OperationSchema),
  getDbaasSettingsPg: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-pg',
      tags: ['dbaas'],
      summary: 'Get DBaaS PostgreSQL settings',
      description: 'Get DBaaS PostgreSQL settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            pg: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'postgresql.conf configuration values' })
              .exactOptional(),
            pglookout: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'PGLookout settings' })
              .exactOptional(),
            pgbouncer: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'PGBouncer connection pooling settings' })
              .exactOptional(),
            timescaledb: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'TimescaleDB extension configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getElasticIpId: oc
    .route({
      method: 'GET',
      path: '/elastic-ip/{id}',
      tags: ['elastic-ip'],
      summary: 'Retrieve Elastic IP details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(ElasticIpSchema),
  putElasticIpId: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}',
      tags: ['elastic-ip'],
      summary: 'Update an Elastic IP',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Elastic IP description' })
          .exactOptional(),
        healthcheck: ElasticIpHealthcheckSchema.exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteElasticIpId: oc
    .route({
      method: 'DELETE',
      path: '/elastic-ip/{id}',
      tags: ['elastic-ip'],
      summary: 'Delete an Elastic IP',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getSksClusterIdInspection: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}/inspection',
      tags: ['cluster'],
      summary: 'Get the latest inspection result',
      description:
        'Helps troubleshoot common problems when deploying a kubernetes cluster. Inspections run every couple of minutes.',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.record(z.string(), z.any())),
  getDbaasValkeyName: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{name}',
      tags: ['dbaas'],
      description: 'Get a DBaaS Valkey service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceValkeySchema),
  postDbaasValkeyName: oc
    .route({
      method: 'POST',
      path: '/dbaas-valkey/{name}',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Valkey service',
      description: 'Create a DBaaS Valkey service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'valkey-settings': JsonSchemaValkeySchema.exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasValkeyName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-valkey/{name}',
      tags: ['dbaas'],
      description: 'Update a DBaaS Valkey service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
        version: z.string().min(1).meta({ description: 'Valkey major version' }).exactOptional(),
        'valkey-settings': JsonSchemaValkeySchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasValkeyName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-valkey/{name}',
      tags: ['dbaas'],
      summary: 'Delete a Valkey service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  getInstanceId: oc
    .route({
      method: 'GET',
      path: '/instance/{id}',
      tags: ['instance'],
      summary: 'Retrieve Compute instance details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(InstanceSchema),
  putInstanceId: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}',
      tags: ['instance'],
      summary: 'Update a Compute instance',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
          .exactOptional(),
        'public-ip-assignment': PublicIpAssignmentSchema.exactOptional(),
        labels: LabelsSchema.exactOptional(),
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable/Disable Application Consistent Snapshot for Instance' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/instance/{id}',
      tags: ['instance'],
      summary: 'Delete a Compute instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postDbaasMysqlNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-mysql/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS MySQL migration',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getVpcVpcIdSubnetId: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet/{id}',
      tags: ['vpc-subnet'],
      summary: '[BETA] Retrieve Subnet details',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid(), id: z.uuid() }))
    .output(SubnetSchema),
  putVpcVpcIdSubnetId: oc
    .route({
      method: 'PUT',
      path: '/vpc/{vpc-id}/subnet/{id}',
      tags: ['vpc-subnet'],
      summary: '[BETA] Update a Subnet',
      successDescription: '200',
    })
    .input(
      z.object({
        'vpc-id': z.uuid(),
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'Subnet name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
        'ipv4-block': z.string().nullable().meta({ description: 'Subnet CIDR' }).exactOptional(),
      }),
    )
    .output(SubnetSchema),
  deleteVpcVpcIdSubnetId: oc
    .route({
      method: 'DELETE',
      path: '/vpc/{vpc-id}/subnet/{id}',
      tags: ['vpc-subnet'],
      summary: '[BETA] Delete a Subnet',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid(), id: z.uuid() }))
    .output(EmptySchema),
  getDbaasExternalEndpoints: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoints',
      tags: ['dbaas'],
      description: '[BETA] List available external endpoints for integrations',
      successDescription: '200',
    })
    .output(z.object({ 'dbaas-endpoints': z.array(DbaasExternalEndpointSchema).exactOptional() })),
  putDbaasKafkaNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-kafka/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Kafka maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  putSksClusterIdRotateCcmCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-ccm-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale CCM credentials',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  putDbaasPostgresServiceNameConnectionPoolConnectionPoolName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
      tags: ['dbaas'],
      summary: 'Update a DBaaS PostgreSQL connection pool',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
        'database-name': DbaasDatabaseNameSchema.exactOptional(),
        mode: EnumPgPoolModeSchema.exactOptional(),
        size: DbaasPgPoolSizeSchema.exactOptional(),
        username: DbaasPgPoolUsernameSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-postgres/{service-name}/connection-pool/{connection-pool-name}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS PostgreSQL connection pool',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    )
    .output(OperationSchema),
  getKmsKey: oc
    .route({
      method: 'GET',
      path: '/kms-key',
      tags: ['kms-key'],
      summary: 'List KMS Keys',
      description: 'Lists all KMS Keys in your organization in a given zone.',
      successDescription: 'A list of all KMS keys in the target zone',
    })
    .output(ListKmsKeysResponseSchema),
  postKmsKey: oc
    .route({
      method: 'POST',
      path: '/kms-key',
      tags: ['kms-key'],
      summary: 'Create KMS Key',
      description:
        'Create a customer-managed unique KMS Key in your organization. A KMS Key is a logical representation of a cryptographic key material. It also includes metadata such as a UUID, a name and its state.',
      successDescription: 'Created new KMS key',
    })
    .input(CreateKmsKeyRequestSchema)
    .output(CreateKmsKeyResponseSchema),
  getDbaasThanosName: oc
    .route({
      method: 'GET',
      path: '/dbaas-thanos/{name}',
      tags: ['dbaas'],
      description: 'Get a DBaaS Thanos service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceThanosSchema),
  postDbaasThanosName: oc
    .route({
      method: 'POST',
      path: '/dbaas-thanos/{name}',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Thanos service',
      description: 'Create a DBaaS Thanos service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
        'thanos-settings': JsonSchemaThanosSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasThanosName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-thanos/{name}',
      tags: ['dbaas'],
      description: 'Update a DBaaS Thanos service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
        'thanos-settings': JsonSchemaThanosSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasThanosName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-thanos/{name}',
      tags: ['dbaas'],
      summary: 'Delete a Thanos service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  putIamRoleIdPolicy: oc
    .route({
      method: 'PUT',
      path: '/iam-role/{id}:policy',
      tags: ['role'],
      summary: 'Update IAM Role Policy',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'default-service-strategy': z
          .enum(['allow', 'deny'])
          .meta({ description: 'IAM default service strategy' }),
        services: z
          .record(z.string(), IamServicePolicySchema)
          .meta({ description: 'IAM services' }),
      }),
    )
    .output(OperationSchema),
  getDbaasMigrationStatusName: oc
    .route({
      method: 'GET',
      path: '/dbaas-migration-status/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS migration status',
      description: 'Get a DBaaS migration status',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasMigrationStatusSchema),
  deleteDbaasMysqlServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-mysql/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS MySQL user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  putSksClusterIdGenerateKarpenterNodepool: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/generate-karpenter-nodepool',
      tags: ['cluster'],
      summary:
        'Generate a Karpenter NodePool manifest with minimal configuration for an SKS cluster',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ nodepool: z.string().exactOptional() })),
  getLoadBalancerId: oc
    .route({
      method: 'GET',
      path: '/load-balancer/{id}',
      tags: ['network-load-balancer'],
      summary: 'Retrieve Load Balancer details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(LoadBalancerSchema),
  putLoadBalancerId: oc
    .route({
      method: 'PUT',
      path: '/load-balancer/{id}',
      tags: ['network-load-balancer'],
      summary: 'Update a Load Balancer',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Load Balancer name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Load Balancer description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteLoadBalancerId: oc
    .route({
      method: 'DELETE',
      path: '/load-balancer/{id}',
      tags: ['network-load-balancer'],
      summary: 'Delete a Load Balancer',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  deleteDbaasServiceName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-service/{name}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS service',
      description: 'Delete a DBaaS service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  putVpcVpcIdSubnetSubnetIdDetach: oc
    .route({
      method: 'PUT',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/detach',
      tags: ['vpc-subnet'],
      summary: '[BETA] Detach a Compute instance from a Subnet',
      successDescription: '200',
    })
    .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), instance: InstanceRefSchema }))
    .output(OperationSchema),
  postDbaasMysqlServiceNameDatabase: oc
    .route({
      method: 'POST',
      path: '/dbaas-mysql/{service-name}/database',
      tags: ['dbaas'],
      summary: 'Create a DBaaS MySQL database',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasDatabaseNameSchema,
      }),
    )
    .output(OperationSchema),
  getTemplate: oc
    .route({
      method: 'GET',
      path: '/template',
      tags: ['template'],
      summary: 'List Templates',
      successDescription: '200',
    })
    .input(
      z.object({
        visibility: z.enum(['private', 'public']).exactOptional(),
        family: z.string().exactOptional(),
      }),
    )
    .output(z.object({ templates: z.array(TemplateSchema).exactOptional() })),
  postTemplate: oc
    .route({
      method: 'POST',
      path: '/template',
      tags: ['template'],
      summary: 'Register a Template',
      successDescription: '200',
    })
    .input(
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Template with support for Application Consistent Snapshots' })
          .exactOptional(),
        maintainer: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template maintainer' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'ssh-key-enabled': z.boolean().meta({ description: 'Enable SSH key-based login' }),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Template size' })
          .exactOptional(),
        'password-enabled': z.boolean().meta({ description: 'Enable password-based login' }),
        build: z.string().min(1).max(255).meta({ description: 'Template build' }).exactOptional(),
        checksum: z.string().min(1).meta({ description: 'Template MD5 checksum' }),
        'boot-mode': z
          .enum(['legacy', 'uefi'])
          .meta({ description: 'Boot mode (default: legacy)' })
          .exactOptional(),
        url: z.string().min(1).meta({ description: 'Template source URL' }),
        version: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template version' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putInstanceIdReboot: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:reboot',
      tags: ['instance'],
      summary: 'Reboot a Compute instance',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getEnvironmentalImpactReport: oc
    .route({
      method: 'GET',
      path: '/environmental-impact/report',
      summary: 'Return an environmental impact report for the given period',
      successDescription: 'Environmental impact report',
    })
    .input(z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }))
    .output(ImpactBreakdownSchema),
  getDbaasSettingsKafka: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-kafka',
      tags: ['dbaas'],
      summary: 'Get DBaaS Kafka settings',
      description: 'Get DBaaS Kafka settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            kafka: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Kafka broker configuration values' })
              .exactOptional(),
            'kafka-connect': z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Kafka Connect configuration values' })
              .exactOptional(),
            'kafka-rest': z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Kafka REST configuration' })
              .exactOptional(),
            'schema-registry': z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Schema Registry configuration' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getDbaasPostgresServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-postgres/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Postgres user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserPostgresSecretsSchema),
  postIamOrganizationPolicyReset: oc
    .route({
      method: 'POST',
      path: '/iam-organization-policy:reset',
      tags: ['organization-policy'],
      summary: 'Reset IAM Organization Policy',
      successDescription: '200',
    })
    .output(OperationSchema),
  getDbaasSettingsOpensearch: oc
    .route({
      method: 'GET',
      path: '/dbaas-settings-opensearch',
      tags: ['dbaas'],
      summary: 'Get DBaaS OpenSearch settings',
      description: 'Get DBaaS OpenSearch settings',
      successDescription: '200',
    })
    .output(
      z.object({
        settings: z
          .object({
            opensearch: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'OpenSearch configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  putDbaasExternalEndpointSourceServiceNameAttach: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint/{source-service-name}/attach',
      tags: ['dbaas'],
      description:
        '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
      successDescription: '200',
    })
    .input(
      z.object({
        'source-service-name': DbaasServiceNameSchema,
        'dest-endpoint-id': z.uuid().meta({ description: 'External endpoint id' }),
        type: EnumExternalEndpointTypesSchema,
      }),
    )
    .output(OperationSchema),
  postKmsKeyIdScheduleDeletion: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/schedule-deletion',
      tags: ['kms-key'],
      summary: 'Schedule KMS Key Deletion',
      description:
        'Schedules a KMS key for deletion after a delay. You can specify a delay of 7-30 days.',
      successDescription: 'Key deletion scheduled',
    })
    .input(
      z.object({
        id: z.uuid(),
        'delay-days': z
          .int()
          .min(7)
          .max(30)
          .default(30)
          .meta({ description: 'Number of days to wait until deletion is final.' })
          .exactOptional(),
      }),
    )
    .output(ScheduleKmsKeyDeletionResponseSchema),
  getDbaasGrafanaName: oc
    .route({
      method: 'GET',
      path: '/dbaas-grafana/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS Grafana service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceGrafanaSchema),
  postDbaasGrafanaName: oc
    .route({
      method: 'POST',
      path: '/dbaas-grafana/{name}',
      tags: ['dbaas'],
      description: 'Create a DBaaS Grafana service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.exactOptional(),
        'grafana-settings': JsonSchemaGrafanaSchema.exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasGrafanaName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-grafana/{name}',
      tags: ['dbaas'],
      summary: 'Update a DBaaS Grafana service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'grafana-settings': JsonSchemaGrafanaSchema.exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasGrafanaName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-grafana/{name}',
      tags: ['dbaas'],
      summary: 'Delete a Grafana service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  getDbaasExternalEndpointRsyslogEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get RSyslog external integration endpoint settings',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasExternalEndpointRsyslogOutputSchema),
  putDbaasExternalEndpointRsyslogEndpointId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Update RSyslog external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }).exactOptional(),
            key: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded client key' })
              .exactOptional(),
            logline: z
              .string()
              .regex(/^[ -~\t]+$/)
              .min(1)
              .max(512)
              .meta({ description: 'Custom syslog message format' })
              .exactOptional(),
            server: z
              .string()
              .min(4)
              .max(255)
              .meta({ description: 'Rsyslog server IP address or hostname' })
              .exactOptional(),
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            cert: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded client certificate' })
              .exactOptional(),
            tls: z.boolean().meta({ description: 'Require TLS' }).exactOptional(),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Rsyslog server port' })
              .exactOptional(),
            sd: z
              .string()
              .max(1024)
              .meta({ description: 'Structured data block for log message' })
              .exactOptional(),
            'max-message-size': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(2048n).max(2147483647n))
              .meta({ description: 'Rsyslog max message size' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasExternalEndpointRsyslogEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Delete RSyslog external integration endpoint',
      successDescription: '200',
    })
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema),
  putSksClusterIdGenerateKarpenterExoscaleNodeclass: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/generate-karpenter-exoscale-nodeclass',
      tags: ['cluster'],
      summary:
        'Generate a Karpenter ExoscaleNodeClass manifest for an SKS cluster, including its default security group and feature flags if present',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ 'exoscale-nodeclass': z.string().exactOptional() })),
  postSksClusterIdNodepool: oc
    .route({
      method: 'POST',
      path: '/sks-cluster/{id}/nodepool',
      tags: ['nodepool'],
      summary: 'Create a new SKS Nodepool',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .max(8)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Anti-affinity Groups' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Nodepool description' })
          .exactOptional(),
        'public-ip-assignment': z
          .enum(['inet4', 'dual'])
          .meta({
            description:
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
          })
          .exactOptional(),
        labels: SksNodepoolLabelsSchema.exactOptional(),
        taints: SksNodepoolTaintsSchema.exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Security Groups' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Nodepool name, lowercase only' }),
        'instance-type': InstanceTypeRefSchema,
        'private-networks': z
          .array(PrivateNetworkRefSchema)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool Private Networks' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Number of instances' }),
        'kubelet-image-gc': KubeletImageGcSchema.exactOptional(),
        'instance-prefix': z
          .string()
          .min(1)
          .max(30)
          .meta({
            description: 'Prefix to apply to instances names (default: pool), lowercase only',
          })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.exactOptional(),
        addons: z
          .array(z.literal('storage-lvm'))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Nodepool addons' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(51200n))
          .meta({ description: 'Nodepool instances disk size in GiB' }),
        'nvidia-mig-profiles': NvidiaMigProfilesSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  postDbaasExternalEndpointElasticsearchName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-elasticsearch/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create ElasticSearch Logs external integration endpoint',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            url: z.string().min(12).max(2048).meta({ description: 'Elasticsearch connection URL' }),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'Elasticsearch index prefix' }),
            'index-days-max': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(10000n))
              .meta({ description: 'Maximum number of days of logs to keep' })
              .exactOptional(),
            timeout: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(10n).max(120n))
              .meta({ description: 'Elasticsearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getAiApiKeyIdReveal: oc
    .route({
      method: 'GET',
      path: '/ai/api-key/{id}/reveal',
      tags: ['ai-api-key'],
      summary: '[BETA] Reveal AI API Key',
      description: 'Reveal AI API key plaintext value',
    })
    .input(z.object({ id: z.uuid() }))
    .output(RevealAiApiKeyResponseSchema),
  putDbaasOpensearchNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-opensearch/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate OpenSearch maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Get DBaaS kafka ACL configuration',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasKafkaAclsSchema),
  putDbaasKafkaServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-kafka/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Kafka user',
      description: 'If no password is provided one will be generated automatically.',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getAiApiKey: oc
    .route({
      method: 'GET',
      path: '/ai/api-key',
      tags: ['ai-api-key'],
      summary: '[BETA] List AI API Keys',
      description: 'List AI API keys for an organization',
    })
    .output(ListAiApiKeysResponseSchema),
  postAiApiKey: oc
    .route({
      method: 'POST',
      path: '/ai/api-key',
      tags: ['ai-api-key'],
      summary: '[BETA] Create AI API Key',
      description: 'Create a new AI API key',
    })
    .input(CreateAiApiKeyRequestSchema)
    .output(CreateAiApiKeyResponseSchema),
  postKmsKeyIdReEncrypt: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/re-encrypt',
      tags: ['crypto'],
      summary: 'Re-encrypt',
      description:
        'Decrypts an existing ciphertext using its original key material and re-encrypts the underlying plaintext using a specified KMS key or the latest key material of the same KMS Key.',
      successDescription: 'Base64 encoded ciphertext',
    })
    .input(
      z.object({
        id: z.uuid(),
        source: z.object({
          key: z
            .uuid()
            .meta({
              description: 'The ID of the source key currently protecting the data payload.',
            }),
          'encryption-context': z
            .string()
            .nullable()
            .meta({
              description:
                'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
            })
            .exactOptional(),
          ciphertext: z
            .string()
            .meta({
              description:
                'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
            }),
        }),
        destination: z.object({
          key: z
            .uuid()
            .meta({
              description:
                'The ID of the target key chosen to encapsulate the newly shifted data translation.',
            }),
          'encryption-context': z
            .string()
            .nullable()
            .meta({
              description:
                'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(ReEncryptResponseSchema),
  getDbaasOpensearchServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-opensearch/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS OpenSearch user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserOpensearchSecretsSchema),
  putDbaasValkeyNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-valkey/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Valkey maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasOpensearchName: oc
    .route({
      method: 'GET',
      path: '/dbaas-opensearch/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS OpenSearch service',
      description: 'Get a DBaaS OpenSearch service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServiceOpensearchSchema),
  postDbaasOpensearchName: oc
    .route({
      method: 'POST',
      path: '/dbaas-opensearch/{name}',
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch service',
      description: 'Create a DBaaS OpenSearch service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'max-index-count': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
          .exactOptional(),
        'keep-index-refresh-interval': z
          .boolean()
          .meta({
            description:
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.exactOptional(),
        'index-patterns': z
          .array(
            z.object({
              'max-index-count': z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().nonnegative())
                .nullable()
                .meta({ description: 'Maximum number of indexes to keep' })
                .exactOptional(),
              'sorting-algorithm': z
                .enum(['alphabetical', 'creation_date'])
                .meta({ description: 'Deletion sorting algorithm' })
                .exactOptional(),
              pattern: z
                .string()
                .max(1024)
                .meta({ description: 'fnmatch pattern' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          })
          .exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'index-template': z
          .object({
            'mapping-nested-objects-limit': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(100000n))
              .nullable()
              .meta({
                description:
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              })
              .exactOptional(),
            'number-of-replicas': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(29n))
              .nullable()
              .meta({ description: 'The number of replicas each primary shard has.' })
              .exactOptional(),
            'number-of-shards': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(1024n))
              .meta({ description: 'The number of primary shards that an index should have.' })
              .exactOptional(),
          })
          .meta({ description: 'Template settings for all new indexes' })
          .exactOptional(),
        'opensearch-settings': JsonSchemaOpensearchSchema.exactOptional(),
        version: z
          .string()
          .min(1)
          .meta({ description: 'OpenSearch major version' })
          .exactOptional(),
        'recovery-backup-name': z
          .string()
          .min(1)
          .meta({
            description: 'Name of a backup to recover from for services that support backup names',
          })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'opensearch-dashboards': z
          .object({
            'opensearch-request-timeout': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(5000n).max(120000n))
              .meta({
                description:
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
              .exactOptional(),
            'max-old-space-size': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(64n).max(1024n))
              .meta({
                description:
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              })
              .exactOptional(),
          })
          .meta({ description: 'OpenSearch Dashboards settings' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasOpensearchName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-opensearch/{name}',
      tags: ['dbaas'],
      summary: 'Update a DBaaS OpenSearch service',
      description: 'Update a DBaaS OpenSearch service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'max-index-count': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().nonnegative())
          .nullable()
          .meta({ description: 'Maximum number of indexes to keep before deleting the oldest one' })
          .exactOptional(),
        'keep-index-refresh-interval': z
          .boolean()
          .meta({
            description:
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
          })
          .exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'index-patterns': z
          .array(
            z.object({
              'max-index-count': z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().nonnegative())
                .nullable()
                .meta({ description: 'Maximum number of indexes to keep' })
                .exactOptional(),
              'sorting-algorithm': z
                .enum(['alphabetical', 'creation_date'])
                .meta({ description: 'Deletion sorting algorithm' })
                .exactOptional(),
              pattern: z
                .string()
                .max(1024)
                .meta({ description: 'fnmatch pattern' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          })
          .exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'index-template': z
          .object({
            'mapping-nested-objects-limit': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(100000n))
              .nullable()
              .meta({
                description:
                  'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
              })
              .exactOptional(),
            'number-of-replicas': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(29n))
              .nullable()
              .meta({ description: 'The number of replicas each primary shard has.' })
              .exactOptional(),
            'number-of-shards': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(1024n))
              .meta({ description: 'The number of primary shards that an index should have.' })
              .exactOptional(),
          })
          .meta({ description: 'Template settings for all new indexes' })
          .exactOptional(),
        'opensearch-settings': JsonSchemaOpensearchSchema.exactOptional(),
        version: z.string().meta({ description: 'Version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'opensearch-dashboards': z
          .object({
            'opensearch-request-timeout': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(5000n).max(120000n))
              .meta({
                description:
                  'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
              })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Enable or disable OpenSearch Dashboards (default: true)' })
              .exactOptional(),
            'max-old-space-size': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(64n).max(1024n))
              .meta({
                description:
                  'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
              })
              .exactOptional(),
          })
          .meta({ description: 'OpenSearch Dashboards settings' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasOpensearchName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-opensearch/{name}',
      tags: ['dbaas'],
      summary: 'Delete a OpenSearch service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  putDbaasExternalEndpointSourceServiceNameDetach: oc
    .route({
      method: 'PUT',
      path: '/dbaas-external-endpoint/{source-service-name}/detach',
      tags: ['dbaas'],
      description: '[BETA] Detach a DBaaS external integration from a service',
      successDescription: '200',
    })
    .input(
      z.object({
        'source-service-name': DbaasServiceNameSchema,
        'integration-id': z.uuid().meta({ description: 'External Integration ID' }),
      }),
    )
    .output(OperationSchema),
  getDbaasValkeyServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Valkey user',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserValkeySecretsSchema),
  getAiQuota: oc
    .route({
      method: 'GET',
      path: '/ai/quota',
      tags: ['ai-api-key'],
      summary: '[BETA] Get Organization Consumption Quota',
      description:
        'Get per-org Unit Of Measurement (UOM) consumption quota (UOM/min). Null means unlimited. UOM represents weighted units across different AI workloads (e.g., tokens for LLMs, minutes for TTS, pages for OCR).',
    })
    .output(OrgConsumptionQuotaResponseSchema),
  getDbaasPostgresName: oc
    .route({
      method: 'GET',
      path: '/dbaas-postgres/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS PostgreSQL service',
      description: 'Get a DBaaS PostgreSQL service',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(DbaasServicePgSchema),
  postDbaasPostgresName: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{name}',
      tags: ['dbaas'],
      summary: 'Create a DBaaS PostgreSQL service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': JsonSchemaPgbouncerSchema.exactOptional(),
        'backup-schedule': z
          .object({
            'backup-hour': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(23n))
              .nullable()
              .meta({
                description:
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
            'backup-minute': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(59n))
              .nullable()
              .meta({
                description:
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        variant: EnumPgVariantSchema.exactOptional(),
        integrations: z
          .array(
            z.object({
              type: z.literal('read_replica').meta({ description: 'Integration type' }),
              'source-service': DbaasServiceNameSchema.meta({
                description: 'A source service',
              }).exactOptional(),
              'dest-service': DbaasServiceNameSchema.meta({
                description: 'A destination service',
              }).exactOptional(),
              settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
            }),
          )
          .meta({ description: 'Service integrations to be enabled when creating the service.' })
          .exactOptional(),
        'timescaledb-settings': JsonSchemaTimescaledbSchema.exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'pgaudit-settings': JsonSchemaPgauditSchema.exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.exactOptional(),
        'synchronous-replication': EnumPgSynchronousReplicationSchema.exactOptional(),
        'recovery-backup-time': z
          .string()
          .min(1)
          .meta({
            description:
              'ISO time of a backup to recover from for services that support arbitrary times',
          })
          .exactOptional(),
        'pglookout-settings': JsonSchemaPglookoutSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'admin-username': z
          .string()
          .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Custom username for admin user. This must be set only when a new service is being created.',
          })
          .exactOptional(),
        version: DbaasPgTargetVersionsSchema.exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'work-mem': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1024n))
          .meta({
            description:
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          })
          .exactOptional(),
        'shared-buffers-percentage': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(60n))
          .meta({
            description:
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          })
          .exactOptional(),
        'pg-settings': JsonSchemaPgSchema.exactOptional(),
        'admin-password': z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(8)
          .max(256)
          .meta({
            description:
              'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
          })
          .exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasPostgresName: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{name}',
      tags: ['dbaas'],
      summary: 'Update a DBaaS PostgreSQL service',
      description: 'Update a DBaaS PostgreSQL service',
      successDescription: '200',
    })
    .input(
      z.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': JsonSchemaPgbouncerSchema.exactOptional(),
        'backup-schedule': z
          .object({
            'backup-hour': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(23n))
              .nullable()
              .meta({
                description:
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
            'backup-minute': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(59n))
              .nullable()
              .meta({
                description:
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        variant: EnumPgVariantSchema.exactOptional(),
        'timescaledb-settings': JsonSchemaTimescaledbSchema.exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'pgaudit-settings': JsonSchemaPgauditSchema.exactOptional(),
        'synchronous-replication': EnumPgSynchronousReplicationSchema.exactOptional(),
        'pglookout-settings': JsonSchemaPglookoutSchema.exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        version: z.string().meta({ description: 'Version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'work-mem': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1024n))
          .meta({
            description:
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          })
          .exactOptional(),
        'shared-buffers-percentage': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(60n))
          .meta({
            description:
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          })
          .exactOptional(),
        'pg-settings': JsonSchemaPgSchema.exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasPostgresName: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-postgres/{name}',
      tags: ['dbaas'],
      summary: 'Delete a Postgres service',
      successDescription: '200',
    })
    .input(z.object({ name: z.string() }))
    .output(OperationSchema),
  getDbaasValkeyServiceNameUser: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{service-name}/user',
      tags: ['dbaas'],
      summary: 'List DBaaS Valkey users with ACL configuration',
      successDescription: '200',
    })
    .input(z.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasValkeyUsersSchema),
  postDbaasValkeyServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-valkey/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Valkey user',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control': DbaasValkeyUserAccessControlSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  putSksClusterIdRotateKarpenterCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-karpenter-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale Karpenter credentials',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postDbaasIntegration: oc
    .route({
      method: 'POST',
      path: '/dbaas-integration',
      tags: ['dbaas'],
      description: '[BETA] Create a new DBaaS integration between two services',
      successDescription: '200',
    })
    .input(
      z.object({
        'integration-type': EnumIntegrationTypesSchema.meta({ description: 'Integration type' }),
        'source-service': DbaasServiceNameSchema.meta({ description: 'A source service' }),
        'dest-service': DbaasServiceNameSchema.meta({ description: 'A destination service' }),
        settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  getDbaasTaskServiceId: oc
    .route({
      method: 'GET',
      path: '/dbaas-task/{service}/{id}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS task',
      description: 'Get a DBaaS task',
      successDescription: '200',
    })
    .input(z.object({ service: DbaasServiceNameSchema, id: z.uuid() }))
    .output(DbaasTaskSchema),
  getSosBucketPresignedUrl: oc
    .route({
      method: 'GET',
      path: '/sos/{bucket}/presigned-url',
      tags: ['sos'],
      summary: 'Retrieve Presigned Download URL for SOS object',
      description: 'Generates Presigned Download URL for SOS object',
      successDescription: '200',
    })
    .input(z.object({ bucket: z.string(), key: z.string().exactOptional() }))
    .output(z.object({ url: z.string().exactOptional() })),
  putSksClusterIdRotateOperatorsCa: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-operators-ca',
      tags: ['cluster'],
      summary: 'Rotate operators certificate authority',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  getAiDeploymentIdApiKey: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}/api-key',
      tags: ['deployment'],
      summary: 'Reveal Deployment API Key',
      description: 'Get Deployment API Key',
    })
    .input(z.object({ id: z.uuid() }))
    .output(RevealDeploymentApiKeyResponseSchema),
  getAntiAffinityGroupId: oc
    .route({
      method: 'GET',
      path: '/anti-affinity-group/{id}',
      tags: ['anti-affinity-group'],
      summary: 'Retrieve Anti-affinity Group details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(AntiAffinityGroupSchema),
  deleteAntiAffinityGroupId: oc
    .route({
      method: 'DELETE',
      path: '/anti-affinity-group/{id}',
      tags: ['anti-affinity-group'],
      summary: 'Delete an Anti-affinity Group',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema),
  postKmsKeyIdReplicate: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/replicate',
      tags: ['kms-key'],
      summary: 'Replicate KMS Key',
      description: 'Replicate a KMS key to a target zone.',
      successDescription: 'Key replication target registered',
    })
    .input(
      z.object({
        id: z.uuid(),
        zone: z
          .string()
          .meta({ description: 'The targeted cloud zone where the KMS key should be replicated.' }),
      }),
    )
    .output(SuccessResponseSchema),
  getSksClusterVersion: oc
    .route({
      method: 'GET',
      path: '/sks-cluster-version',
      tags: ['cluster'],
      summary: 'List available versions for SKS clusters',
      successDescription: '200',
    })
    .input(z.object({ 'include-deprecated': z.string().exactOptional() }))
    .output(z.object({ 'sks-cluster-versions': z.array(z.string()).exactOptional() })),
  getInstance: oc
    .route({
      method: 'GET',
      path: '/instance',
      tags: ['instance'],
      summary: 'List Compute instances',
      successDescription: '200',
    })
    .input(
      z.object({
        'manager-id': z.uuid().exactOptional(),
        'manager-type': z.literal('instance-pool').exactOptional(),
        'ip-address': z.string().exactOptional(),
        labels: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        instances: z
          .array(
            z
              .object({
                'public-ip-assignment': PublicIpAssignmentSchema.meta({
                  description: 'Instance public IP assignment',
                }).exactOptional(),
                labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
                'security-groups': z
                  .array(SecurityGroupSchema)
                  .meta({ description: 'Instance Security Groups' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(1)
                  .max(255)
                  .meta({ description: 'Instance name' })
                  .exactOptional(),
                'instance-type': InstanceTypeSchema.meta({
                  description: 'Instance Type',
                }).exactOptional(),
                'private-networks': z
                  .array(
                    z
                      .object({
                        id: z.uuid().meta({ description: 'Private Network ID' }).exactOptional(),
                        'mac-address': z
                          .string()
                          .meta({ description: 'Private Network MAC address' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Private Network' }),
                  )
                  .meta({ description: 'Instance Private Networks' })
                  .exactOptional(),
                template: TemplateSchema.meta({ description: 'Instance Template' }).exactOptional(),
                state: InstanceStateSchema.meta({ description: 'Instance state' }).exactOptional(),
                'ssh-key': SshKeySchema.meta({ description: 'Instance SSH Key' }).exactOptional(),
                'mac-address': z
                  .string()
                  .meta({ description: 'Instance MAC address' })
                  .exactOptional(),
                manager: ManagerSchema.meta({ description: 'Instance manager' }).exactOptional(),
                'ipv6-address': z
                  .string()
                  .meta({ description: 'Instance IPv6 address' })
                  .exactOptional(),
                id: z.uuid().meta({ description: 'Instance ID' }).exactOptional(),
                'ssh-keys': z
                  .array(SshKeySchema)
                  .meta({ description: 'Instance SSH Keys' })
                  .exactOptional(),
                'created-at': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Instance creation date' })
                  .exactOptional(),
                'public-ip': z
                  .ipv4()
                  .meta({ description: 'Instance public IPv4 address' })
                  .exactOptional(),
              })
              .meta({ description: 'Instance' }),
          )
          .exactOptional(),
      }),
    ),
  postInstance: oc
    .route({
      method: 'POST',
      path: '/instance',
      tags: ['instance'],
      summary: 'Create a Compute instance',
      successDescription: '200',
    })
    .input(
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application-consistent snapshot for the instance' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Anti-affinity Groups' })
          .exactOptional(),
        'public-ip-assignment': PublicIpAssignmentSchema.meta({
          description: 'Assign public IP to the Instance',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        'auto-start': z
          .boolean()
          .meta({ description: 'Start Instance on creation (default: true)' })
          .exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Security Groups' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }),
        template: TemplateRefSchema.meta({ description: 'Instance Template' }),
        'secureboot-enabled': z
          .boolean()
          .meta({ description: 'Enable secure boot' })
          .exactOptional(),
        'ssh-key': SshKeyRefSchema.meta({
          description: 'Instance SSH Key',
          deprecated: true,
        }).exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
          .exactOptional(),
        'tpm-enabled': z
          .boolean()
          .meta({ description: 'Enable Trusted Platform Module (TPM)' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Instance Deploy Target',
        }).exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' }),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance SSH Keys' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getIamRole: oc
    .route({
      method: 'GET',
      path: '/iam-role',
      tags: ['role'],
      summary: 'List IAM Roles',
      successDescription: '200',
    })
    .output(z.object({ 'iam-roles': z.array(IamRoleSchema).exactOptional() })),
  postIamRole: oc
    .route({
      method: 'POST',
      path: '/iam-role',
      tags: ['role'],
      summary: 'Create IAM Role',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string().min(1).max(191).meta({ description: 'IAM Role name' }),
        description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'IAM Role description' })
          .exactOptional(),
        permissions: z
          .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'IAM Role permissions' })
          .exactOptional(),
        editable: z
          .boolean()
          .meta({
            description:
              'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
        policy: IamPolicySchema.meta({ description: 'IAM Role policy' }).exactOptional(),
        'assume-role-policy': IamAssumeRolePolicySchema.meta({
          description: 'IAM Assume role policy',
        }).exactOptional(),
        'max-session-ttl': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deletePrivateNetworkIdField: oc
    .route({
      method: 'DELETE',
      path: '/private-network/{id}/{field}',
      tags: ['private-network'],
      summary: 'Reset Private Network field',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid(), field: z.literal('labels') }))
    .output(OperationSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      summary: 'List Users',
      successDescription: '200',
    })
    .output(z.object({ users: z.array(UserSchema).exactOptional() })),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['user'],
      summary: 'Create a User',
      successDescription: '200',
    })
    .input(
      z.object({
        email: z.string().meta({ description: 'User Email' }),
        role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  putDbaasClickhouseNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-clickhouse/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: '[BETA] Initiate ClickHouse maintenance update',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getAiDeploymentIdLogs: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}/logs',
      tags: ['deployment'],
      summary: 'Get Deployment Logs',
      description:
        'Return logs for the vLLM deployment (deploy/<release-name>--deployment-vllm). Optional ?stream=true to request streaming (may not be supported).',
    })
    .input(
      z.object({
        id: z.uuid(),
        stream: z.stringbool().exactOptional(),
        tail: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(GetDeploymentLogsResponseSchema),
  putSksClusterIdUpgrade: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/upgrade',
      tags: ['cluster'],
      summary: 'Upgrade an SKS cluster',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        version: z.string().meta({ description: 'Control plane Kubernetes version' }),
      }),
    )
    .output(OperationSchema),
  postKmsKeyIdCancelDeletion: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/cancel-deletion',
      tags: ['kms-key'],
      summary: 'Cancel KMS Key Deletion',
      description: 'Cancels the scheduled deletion of a KMS Key.',
      successDescription: 'Key deletion cancelled',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SuccessResponseSchema),
  postKmsKeyIdGenerateDataKey: oc
    .route({
      method: 'POST',
      path: '/kms-key/{id}/generate-data-key',
      tags: ['crypto'],
      summary: 'Generate Data Encryption Key',
      description: 'Generate a Data Encryption Key from a given KMS Key.',
      successDescription:
        'Data Encryption Key in the clear and in its base64 encoded encrypted format.',
    })
    .input(
      z.object({
        id: z.uuid(),
        'key-spec': z.literal('AES-256').exactOptional(),
        'bytes-count': z.int().min(1).max(1024).exactOptional(),
        'encryption-context': z
          .string()
          .nullable()
          .meta({
            description:
              'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
          })
          .exactOptional(),
      }),
    )
    .output(GenerateDataKeyResponseSchema),
  getVpcId: oc
    .route({
      method: 'GET',
      path: '/vpc/{id}',
      tags: ['vpc-management'],
      summary: '[BETA] Retrieve VPC details',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(VpcSchema),
  putVpcId: oc
    .route({
      method: 'PUT',
      path: '/vpc/{id}',
      tags: ['vpc-management'],
      summary: '[BETA] Update a VPC',
      successDescription: '200',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'VPC name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'VPC description' })
          .exactOptional(),
        labels: LabelsSchema.exactOptional(),
      }),
    )
    .output(VpcSchema),
  deleteVpcId: oc
    .route({
      method: 'DELETE',
      path: '/vpc/{id}',
      tags: ['vpc-management'],
      summary: '[BETA] Delete a VPC',
      successDescription: '200',
    })
    .input(z.object({ id: z.uuid() }))
    .output(EmptySchema),
  getBlockStorage: oc
    .route({
      method: 'GET',
      path: '/block-storage',
      tags: ['block-storage'],
      summary: 'List block storage volumes',
      successDescription: '200',
    })
    .input(z.object({ 'instance-id': z.uuid().exactOptional() }))
    .output(
      z.object({ 'block-storage-volumes': z.array(BlockStorageVolumeSchema).exactOptional() }),
    ),
  postBlockStorage: oc
    .route({
      method: 'POST',
      path: '/block-storage',
      tags: ['block-storage'],
      summary: 'Create a block storage volume',
      successDescription: '200',
    })
    .input(
      z.object({
        name: z.string().max(255).meta({ description: 'Volume name' }).exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        'block-storage-snapshot': BlockStorageSnapshotRefSchema.meta({
          description: 'Block storage snapshot',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteDbaasKafkaNameTopicAclConfigAclId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-kafka/{name}/topic/acl-config/{acl-id}',
      tags: ['dbaas'],
      summary: 'Delete a Kafka ACL entry',
      successDescription: '200',
    })
    .input(z.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema),
  postInstanceInstanceIdRevertSnapshot: oc
    .route({
      method: 'POST',
      path: '/instance/{instance-id}:revert-snapshot',
      tags: ['instance'],
      summary: 'Revert a snapshot for an instance',
      description:
        'This operation reverts the snapshot to the Compute instance volume, restoring stored data as it was at the time of the snapshot.\nThe Compute instance must be previously stopped.',
      successDescription: '200',
    })
    .input(z.object({ 'instance-id': z.uuid(), id: z.uuid().meta({ description: 'Snapshot ID' }) }))
    .output(OperationSchema),
  putDbaasPostgresServiceNameUserUsernamePasswordReset: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{service-name}/user/{username}/password/reset',
      tags: ['dbaas'],
      summary: 'Reset the credentials of a DBaaS Postgres user',
      description: 'If no password is provided one will be generated automatically.',
      successDescription: '200',
    })
    .input(
      z.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: DbaasUserPasswordSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
}

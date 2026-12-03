import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ id: type('string.uuid'), 'service-id': type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'service-id': type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service description'),
        'protocol?': type("'tcp' | 'udp'").describe('Network traffic protocol'),
        'strategy?': type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
          'Load balancing strategy',
        ),
        'port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe("Port exposed on the Load Balancer's public IP"),
        'target-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
        'healthcheck?': LoadBalancerServiceHealthcheckSchema,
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
    .input(type({ id: type('string.uuid'), 'service-id': type('string.uuid') }))
    .output(OperationSchema),
  getDbaasExternalEndpointOpensearchEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
      successDescription: '200',
    })
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        'endpoint-id': type('string.uuid'),
        'settings?': type({
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'url?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('OpenSearch connection URL'),
          'index-prefix?': type('string')
            .and(/^[a-z0-9][a-z0-9-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('OpenSearch index prefix'),
          'index-days-max?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
            .describe('Maximum number of days of logs to keep'),
          'timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
            .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
            .describe('OpenSearch request timeout limit'),
        }),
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
    .input(type({ 'endpoint-id': type('string.uuid') }))
    .output(OperationSchema),
  getDbaasOpensearchNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-opensearch/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Get DBaaS OpenSearch ACL configuration',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'acls?': type(
          type({
            'rules?': type(
              type({
                index: type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'),
                  )
                  .describe('OpenSearch index pattern'),
                'permission?': EnumOpensearchRulePermissionSchema.describe('OpenSearch permission'),
              }),
            ).array(),
            'username?': DbaasUserUsernameSchema,
          }),
        )
          .array()
          .describe('List of OpenSearch ACLs'),
        'acl-enabled?': type('boolean').describe(
          'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
        ),
        'extended-acl-enabled?': type('boolean').describe(
          'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
        ),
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
      type({
        id: type('string.uuid'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Number of managed Instances'),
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  postDbaasValkeyNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-valkey/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS Valkey migration',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getReverseDnsElasticIpId: oc
    .route({
      method: 'GET',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an elastic IP',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(ReverseDnsRecordSchema),
  postReverseDnsElasticIpId: oc
    .route({
      method: 'POST',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Update/Create the PTR DNS record for an elastic IP',
      successDescription: '200',
    })
    .input(
      type({
        id: type('string.uuid'),
        'domain-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
      }),
    )
    .output(OperationSchema),
  deleteReverseDnsElasticIpId: oc
    .route({
      method: 'DELETE',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Delete the PTR DNS record for an elastic IP',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getAntiAffinityGroup: oc
    .route({
      method: 'GET',
      path: '/anti-affinity-group',
      tags: ['anti-affinity-group'],
      summary: 'List Anti-affinity Groups',
      successDescription: '200',
    })
    .output(type({ 'anti-affinity-groups?': type(AntiAffinityGroupSchema).array() })),
  postAntiAffinityGroup: oc
    .route({
      method: 'POST',
      path: '/anti-affinity-group',
      tags: ['anti-affinity-group'],
      summary: 'Create an Anti-affinity Group',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group description'),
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
    .input(type({ 'period?': type('string') }))
    .output(
      type({
        'usage?': type(
          type({
            'from?': type('string').describe('Period Start Date'),
            'to?': type('string').describe('Period End Date'),
            'product?': type('string').describe('Product'),
            'variable?': type('string').describe('Variable'),
            'description?': type('string').describe('Description'),
            'quantity?': type('string').describe('Quantity'),
            'unit?': type('string').describe('Unit'),
          }).describe('Usage'),
        ).array(),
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
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(EventSchema).array()),
  deleteSecurityGroupIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/security-group/{id}/rules/{rule-id}',
      tags: ['security-group'],
      summary: 'Delete a Security Group rule',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), 'rule-id': type('string.uuid') }))
    .output(OperationSchema),
  putDbaasGrafanaNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-grafana/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Grafana maintenance update',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
    .input(type({ id: type('string.uuid') }))
    .output(DisableKmsKeyRotationResponseSchema),
  postDbaasPostgresServiceUpgradeCheck: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{service}/upgrade-check',
      tags: ['dbaas'],
      description: 'Check whether you can upgrade Postgres service to a newer version',
      successDescription: '200',
    })
    .input(type({ service: DbaasServiceNameSchema, 'target-version': DbaasPgTargetVersionsSchema }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasMysqlUserPasswordSchema,
        'authentication?': EnumMysqlAuthenticationPluginSchema,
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
    .input(type({ 'version?': type('string') }))
    .output(GetInferenceEngineHelpResponseSchema),
  getLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/load-balancer',
      tags: ['network-load-balancer'],
      summary: 'List Load Balancers',
      successDescription: '200',
    })
    .output(type({ 'load-balancers?': type(LoadBalancerSchema).array() })),
  postLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/load-balancer',
      tags: ['network-load-balancer'],
      summary: 'Create a Load Balancer',
      successDescription: '200',
    })
    .input(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'labels?': LabelsSchema.describe('Load balancer labels'),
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
    .input(type({ 'visibility?': type("'private' | 'public'") }))
    .output(type({ 'security-groups?': type(SecurityGroupSchema).array() })),
  postSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/security-group',
      tags: ['security-group'],
      summary: 'Create a Security Group',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group description'),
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
      type({
        'service-name': DbaasServiceNameSchema,
        name: DbaasPgPoolNameSchema,
        'database-name': DbaasDatabaseNameSchema,
        'mode?': EnumPgPoolModeSchema,
        'size?': DbaasPgPoolSizeSchema,
        'username?': DbaasPgPoolUsernameSchema,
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'backup-schedule?': type({
          'backup-hour?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
          )
            .or('null')
            .describe(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          'backup-minute?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
          )
            .or('null')
            .describe(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
        }),
        'integrations?': type(
          type({
            type: type("'read_replica'").describe('Integration type'),
            'source-service?': DbaasServiceNameSchema.describe('A source service'),
            'dest-service?': DbaasServiceNameSchema.describe('A destination service'),
            'settings?': type({}).describe('Integration settings'),
          }),
        )
          .array()
          .describe('Service integrations to be enabled when creating the service.'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'fork-from-service?': DbaasServiceNameSchema,
        'recovery-backup-time?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'ISO time of a backup to recover from for services that support arbitrary times',
          ),
        'mysql-settings?': JsonSchemaMysqlSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'admin-username?': type('string')
          .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Custom username for admin user. This must be set only when a new service is being created.',
          ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('MySQL major version'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'admin-password?': DbaasMysqlUserPasswordSchema,
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
        'binlog-retention-period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 600n || ctx.mustBe('at least 600'))
          .narrow((data, ctx) => data <= 86400n || ctx.mustBe('at most 86400'))
          .describe(
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          ),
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
      type({
        name: DbaasServiceNameSchema,
        'backup-schedule?': type({
          'backup-hour?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
          )
            .or('null')
            .describe(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          'backup-minute?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
          )
            .or('null')
            .describe(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
        }),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'mysql-settings?': JsonSchemaMysqlSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'version?': type('string').describe('MySQL version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
        'binlog-retention-period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 600n || ctx.mustBe('at least 600'))
          .narrow((data, ctx) => data <= 86400n || ctx.mustBe('at most 86400'))
          .describe(
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          ),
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
    .input(type({ name: type('string') }))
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
      type({
        id: type('string.uuid'),
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        instance: type({ 'id?': type('string.uuid').describe('Instance ID') }).describe(
          'Compute instance',
        ),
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
      type({
        id: type('string.uuid'),
        ttl: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe(
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          ),
      }),
    )
    .output(
      type({
        'key?': 'string',
        'name?': 'string',
        'org-id?': 'string',
        'role-id?': 'string',
        'secret?': 'string',
        'expires-at?': 'string',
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
      type({
        'vpc-id': type('string.uuid'),
        'subnet-id': type('string.uuid'),
        instance: InstanceRefSchema,
        'ipv4?': type('string.ip.v4').describe('Instance IPv4'),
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
    .input(type({ id: type('string.uuid') }))
    .output(GetKmsKeyResponseSchema),
  putDbaasThanosNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-thanos/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Thanos maintenance update',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasExternalEndpointElasticsearchEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get ElasticSearch Logs external integration endpoint settings',
      successDescription: '200',
    })
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        'endpoint-id': type('string.uuid'),
        'settings?': type({
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'url?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Elasticsearch connection URL'),
          'index-prefix?': type('string')
            .and(/^[a-z0-9][a-z0-9-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Elasticsearch index prefix'),
          'index-days-max?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
            .describe('Maximum number of days of logs to keep'),
          'timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
            .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
            .describe('Elasticsearch request timeout limit'),
        }),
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
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'authentication?': EnumMysqlAuthenticationPluginSchema,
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
    .output(type({ 'dbaas-service-types?': type(DbaasServiceTypeSchema).array() })),
  postAiDeploymentIdScale: oc
    .route({
      method: 'POST',
      path: '/ai/deployment/{id}/scale',
      tags: ['deployment'],
      summary: 'Scale Deployment',
      description: 'Scale Deployment',
    })
    .input(
      type({
        id: type('string.uuid'),
        replicas: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Number of replicas (>=0)'),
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
    .input(type({ id: type('string.uuid') }))
    .output(InstanceTypeSchema),
  getDbaasClickhouseName: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{name}',
      tags: ['dbaas'],
      summary: '[BETA] Get a DBaaS ClickHouse service',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ClickHouse major version'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'clickhouse-settings?': JsonSchemaClickhouseSchema,
        'fork-from-service?': DbaasServiceNameSchema,
        'recovery-backup-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of a backup to recover from for services that support backup names'),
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ClickHouse major version'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'clickhouse-settings?': JsonSchemaClickhouseSchema,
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
    .input(type({ name: type('string') }))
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ 'kube-version': type('string'), variant: type("'standard' | 'nvidia'") }))
    .output(type({ 'active-template?': 'string.uuid' })),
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
      type({
        id: type('string.uuid'),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instance disk size in GiB'),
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
    .output(type({ 'dbaas-services?': type(DbaasServiceCommonSchema).array() })),
  getElasticIp: oc
    .route({
      method: 'GET',
      path: '/elastic-ip',
      tags: ['elastic-ip'],
      summary: 'List Elastic IPs',
      successDescription: '200',
    })
    .output(type({ 'elastic-ips?': type(ElasticIpSchema).array() })),
  postElasticIp: oc
    .route({
      method: 'POST',
      path: '/elastic-ip',
      tags: ['elastic-ip'],
      summary: 'Create an Elastic IP',
      successDescription: '200',
    })
    .input(
      type({
        'addressfamily?': type("'inet4' | 'inet6'").describe(
          'Elastic IP address family (default: :inet4)',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema.describe('Elastic IP healthcheck'),
        'labels?': LabelsSchema.describe('Resource labels'),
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
    .output(type({ 'zones?': type(ZoneSchema).array() })),
  getInstancePool: oc
    .route({
      method: 'GET',
      path: '/instance-pool',
      tags: ['instance-pool'],
      summary: 'List Instance Pools',
      successDescription: '200',
    })
    .output(type({ 'instance-pools?': type(InstancePoolSchema).array() })),
  postInstancePool: oc
    .route({
      method: 'POST',
      path: '/instance-pool',
      tags: ['instance-pool'],
      summary: 'Create an Instance Pool',
      successDescription: '200',
    })
    .input(
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable application consistent snapshots',
        ),
        'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Pool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool description'),
        'public-ip-assignment?': type("'inet4' | 'dual' | 'none'").describe(
          "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
        ),
        'labels?': LabelsSchema.describe('Instance Pool Labels'),
        'security-groups?': type(SecurityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Pool Security Groups'),
        'elastic-ips?': type(ElasticIpRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instances Elastic IPs'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool name'),
        'instance-type': InstanceTypeRefSchema.describe('Instances type'),
        'min-available?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Minimum number of running Instances'),
        'private-networks?': type(PrivateNetworkRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Pool Private Networks'),
        template: TemplateRefSchema.describe('Instances template'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Number of Instances'),
        'ssh-key?': SshKeyRefSchema.describe('Instances SSH key'),
        'instance-prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Prefix to apply to Instances names (default: pool)'),
        'user-data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe('Instances Cloud-init user-data'),
        'deploy-target?': DeployTargetRefSchema.describe('Deploy Target to deploy Instances on'),
        'ipv6-enabled?': type('boolean').describe(
          'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        ),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instances disk size in GiB'),
        'ssh-keys?': type(SshKeyRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instances SSH Keys'),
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
      type({
        name: type('string'),
        'settings?': type({
          format: EnumRsyslogFormatSchema.describe('Message format'),
          'key?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client key'),
          'logline?': type('string')
            .and(/^[ -~\t]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
            .describe('Custom syslog message format'),
          server: type('string')
            .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Rsyslog server IP address or hostname'),
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'cert?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client certificate'),
          tls: type('boolean').describe('Require TLS'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Rsyslog server port'),
          'sd?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Structured data block for log message'),
          'max-message-size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('Rsyslog max message size'),
        }),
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
      type({
        id: type('string.uuid'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Validity in seconds of the Kubeconfig user certificate (default: 30 days)'),
        user: type('string').describe(
          'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
        ),
        groups: type('string[]').describe(
          'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
        ),
      }),
    )
    .output(type({ 'kubeconfig?': 'string' })),
  getDnsDomainDomainIdRecord: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{domain-id}/record',
      tags: ['record'],
      summary: 'List DNS domain records',
      successDescription: '200',
    })
    .input(type({ 'domain-id': type('string.uuid') }))
    .output(type({ 'dns-domain-records?': type(DnsDomainRecordSchema).array() })),
  postDnsDomainDomainIdRecord: oc
    .route({
      method: 'POST',
      path: '/dns-domain/{domain-id}/record',
      tags: ['record'],
      summary: 'Create DNS domain record',
      successDescription: '200',
    })
    .input(
      type({
        'domain-id': type('string.uuid'),
        name: type('string').describe('DNS domain record name'),
        type: type(
          "'NS' | 'CAA' | 'NAPTR' | 'POOL' | 'A' | 'HINFO' | 'CNAME' | 'SSHFP' | 'SRV' | 'AAAA' | 'MX' | 'TXT' | 'ALIAS' | 'URL'",
        ).describe('DNS domain record type'),
        content: type('string').describe('DNS domain record content'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('DNS domain record TTL'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('DNS domain record priority'),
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
    .output(type({ 'certificate?': 'string' })),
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
      type({
        'settings?': type({
          'grafana?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Grafana configuration values'),
        }),
      }),
    ),
  postEnvironmentalImpactEstimate: oc
    .route({
      method: 'POST',
      path: '/environmental-impact/estimate',
      summary: 'Return an estimate of the impact of a given usage',
      successDescription: 'Impact estimate',
    })
    .input(type({ sku: 'string', 'metadata?': type({}) }))
    .output(type({ impact: type({ '[string]': ImpactValueWithUnitSchema }) })),
  getDeployTarget: oc
    .route({
      method: 'GET',
      path: '/deploy-target',
      tags: ['deploy-target'],
      summary: 'List Deploy Targets',
      successDescription: '200',
    })
    .output(type({ 'deploy-targets?': type(DeployTargetSchema).array() })),
  getInstanceType: oc
    .route({
      method: 'GET',
      path: '/instance-type',
      tags: ['instance-type'],
      summary: 'List Compute instance Types',
      successDescription: '200',
    })
    .output(type({ 'instance-types?': type(InstanceTypeSchema).array() })),
  getAiDeployment: oc
    .route({
      method: 'GET',
      path: '/ai/deployment',
      tags: ['deployment'],
      summary: 'List Deployments',
      description: 'List Deployments',
    })
    .input(type({ 'visibility?': type('string') }))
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
      type({ 'service-name': DbaasServiceNameSchema, 'database-name': DbaasPgDatabaseNameSchema }),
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
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseRolesSchema),
  putBlockStorageIdAttach: oc
    .route({
      method: 'PUT',
      path: '/block-storage/{id}:attach',
      tags: ['block-storage'],
      summary: 'Attach block storage volume to an instance',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), instance: InstanceRefSchema }))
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
    .input(type({ id: type('string.uuid') }))
    .output(SuccessResponseSchema),
  postDbaasPostgresNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS PostgreSQL migration',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaName: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS Kafka service',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'authentication-methods?': type({
          'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
          'sasl?': type('boolean').describe('Enable SASL authentication'),
        }).describe('Kafka authentication methods'),
        'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
        'kafka-connect-enabled?': type('boolean').describe(
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'schema-registry-settings?': JsonSchemaSchemaRegistrySchema,
        'kafka-rest-settings?': JsonSchemaKafkaRestSchema,
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'kafka-connect-settings?': JsonSchemaKafkaConnectSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'kafka-settings?': JsonSchemaKafkaSchema,
        'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kafka major version'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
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
      type({
        name: DbaasServiceNameSchema,
        'authentication-methods?': type({
          'certificate?': type('boolean').describe('Enable certificate/SSL authentication'),
          'sasl?': type('boolean').describe('Enable SASL authentication'),
        }).describe('Kafka authentication methods'),
        'kafka-rest-enabled?': type('boolean').describe('Enable Kafka-REST service'),
        'kafka-connect-enabled?': type('boolean').describe(
          'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'schema-registry-settings?': JsonSchemaSchemaRegistrySchema,
        'kafka-rest-settings?': JsonSchemaKafkaRestSchema,
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'kafka-connect-settings?': JsonSchemaKafkaConnectSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'kafka-settings?': JsonSchemaKafkaSchema,
        'schema-registry-enabled?': type('boolean').describe('Enable Schema-Registry service'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Kafka major version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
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
    .input(type({ name: type('string') }))
    .output(OperationSchema),
  putInstanceIdResetPassword: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:reset-password',
      tags: ['instance'],
      summary: 'Reset a compute instance password',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        name: DbaasServiceNameSchema,
        'id?': DbaasKafkaAclIdSchema,
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Kafka username or username pattern'),
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Kafka Schema Registry name or pattern'),
        permission: type("'schema_registry_read' | 'schema_registry_write'").describe(
          'Kafka Schema Registry permission',
        ),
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
      type({
        id: type('string.uuid'),
        'ip?': type('string.ip.v4').describe(
          'Static IP address lease for the corresponding network interface',
        ),
        'instance?': type({ id: type('string.uuid').describe('Instance ID') }),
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
    .input(type({ 'vpc-id': type('string.uuid') }))
    .output(type({ 'routes?': type(ListRouteEntrySchema).array() })),
  getSksClusterIdNodepoolSksNodepoolId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
      tags: ['nodepool'],
      summary: 'Retrieve SKS Nodepool details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), 'sks-nodepool-id': type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'sks-nodepool-id': type('string.uuid'),
        'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
          .and(type('unknown[] <= 8'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool description'),
        'public-ip-assignment?': type("'inet4' | 'dual'").describe(
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
        ),
        'labels?': SksNodepoolLabelsSchema,
        'taints?': SksNodepoolTaintsSchema,
        'security-groups?': type(type(SecurityGroupRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Security Groups'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool name, lowercase only'),
        'instance-type?': InstanceTypeRefSchema,
        'private-networks?': type(type(PrivateNetworkRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Private Networks'),
        'kubelet-image-gc?': KubeletImageGcSchema,
        'instance-prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Prefix to apply to managed instances names (default: pool), lowercase only'),
        'deploy-target?': DeployTargetRefSchema,
        'disk-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Nodepool instances disk size in GiB'),
        'nvidia-mig-profiles?': NvidiaMigProfilesSchema,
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
    .input(type({ id: type('string.uuid'), 'sks-nodepool-id': type('string.uuid') }))
    .output(OperationSchema),
  getBlockStorageSnapshotId: oc
    .route({
      method: 'GET',
      path: '/block-storage-snapshot/{id}',
      tags: ['block-storage'],
      summary: 'Retrieve block storage snapshot details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Snapshot name'),
        'labels?': LabelsSchema,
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication?': type('boolean'),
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
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(type({ 'external-integrations?': type(DbaasExternalIntegrationSchema).array() })),
  getDbaasExternalIntegrationIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-integration/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS external integration',
      successDescription: '200',
    })
    .input(type({ 'integration-id': type('string.uuid') }))
    .output(DbaasExternalIntegrationSchema),
  getInstancePoolId: oc
    .route({
      method: 'GET',
      path: '/instance-pool/{id}',
      tags: ['instance-pool'],
      summary: 'Retrieve Instance Pool details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable application consistent snapshots',
        ),
        'anti-affinity-groups?': type(
          type(AntiAffinityGroupRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instance Pool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool description'),
        'public-ip-assignment?': type("'inet4' | 'dual'").describe(
          'Determines public IP assignment of the Instances.',
        ),
        'labels?': LabelsSchema,
        'security-groups?': type(
          type(SecurityGroupRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instance Pool Security Groups'),
        'elastic-ips?': type(type(ElasticIpRefSchema).array())
          .or('null')
          .describe('Instances Elastic IPs'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance Pool name'),
        'instance-type?': InstanceTypeRefSchema,
        'min-available?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Minimum number of running Instances'),
        'private-networks?': type(
          type(PrivateNetworkRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instance Pool Private Networks'),
        'template?': TemplateRefSchema,
        'ssh-key?': SshKeyRefSchema,
        'instance-prefix?': type('string | null').describe(
          'Prefix to apply to Instances names (default: pool)',
        ),
        'user-data?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('Instances Cloud-init user-data'),
        'deploy-target?': DeployTargetRefSchema,
        'ipv6-enabled?': type('boolean').describe(
          'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        ),
        'disk-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instances disk size in GiB'),
        'ssh-keys?': type(
          type(SshKeyRefSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('Instances SSH keys'),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'endpoint-types?': type(
          type({
            'type?': EnumExternalEndpointTypesSchema,
            'service-types?': 'string[]',
            'title?': 'string',
          }),
        ).array(),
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
    .input(type({ id: type('string.uuid') }))
    .output(GetAiApiKeyResponseSchema),
  deleteAiApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/ai/api-key/{id}',
      tags: ['ai-api-key'],
      summary: '[BETA] Delete AI API Key',
      description: 'Delete AI API key',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .and(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Human-readable name for the AI API key'),
        'scope?': type('string').describe(
          "Key scope: 'public' for all deployments, or a specific deployment UUID",
        ),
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
    .output(type({ 'private-networks?': type(PrivateNetworkSchema).array() })),
  postPrivateNetwork: oc
    .route({
      method: 'POST',
      path: '/private-network',
      tags: ['private-network'],
      summary: 'Create a Private Network',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema.describe('Resource labels'),
        'options?': PrivateNetworkOptionsSchema.describe('DHCP options'),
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
    .output(type({ 'vpcs?': type(ListVpcEntrySchema).array() })),
  postVpc: oc
    .route({
      method: 'POST',
      path: '/vpc',
      tags: ['vpc-management'],
      summary: '[BETA] Create a VPC',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('VPC name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('VPC description'),
        'labels?': LabelsSchema.describe('Resource labels'),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'rescue-profile?': type("'netboot-efi' | 'netboot'").describe(
          'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
        ),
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid') }))
    .output(SecurityGroupSchema),
  deleteSecurityGroupId: oc
    .route({
      method: 'DELETE',
      path: '/security-group/{id}',
      tags: ['security-group'],
      summary: 'Delete a Security Group',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{service-name}/role/{role-uuid}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, 'role-uuid': type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        authority: type("'control-plane' | 'aggregation' | 'kubelet'"),
      }),
    )
    .output(type({ 'cacert?': 'string' })),
  postSnapshotIdExport: oc
    .route({
      method: 'POST',
      path: '/snapshot/{id}:export',
      tags: ['snapshot'],
      summary: 'Export a Snapshot',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getAiDeploymentId: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Get Deployment',
      description: 'Get Deployment details',
    })
    .input(type({ id: type('string.uuid') }))
    .output(GetDeploymentResponseSchema),
  deleteAiDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Delete Deployment',
      description: 'Delete Deployment',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'inference-engine-version?': InferenceEngineVersionSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Deployment name'),
        'inference-engine-parameters?': type('string[]').describe(
          'Optional extra inference engine server CLI args',
        ),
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
    .input(type({ 'service-name': DbaasServiceNameSchema }))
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
      type({
        id: type('string.uuid'),
        'rotation-period?': type('number.integer >= 90 & number.integer <= 2560').describe(
          'The number of days between each automatic key rotation.',
        ),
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
    .input(type({ 'vpc-id': type('string.uuid'), 'subnet-id': type('string.uuid') }))
    .output(type({ 'routes?': type(ListRouteEntrySchema).array() })),
  postVpcVpcIdSubnetSubnetIdRoute: oc
    .route({
      method: 'POST',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/route',
      tags: ['vpc-route'],
      summary: '[BETA] Create a route',
      successDescription: '200',
    })
    .input(
      type({
        'vpc-id': type('string.uuid'),
        'subnet-id': type('string.uuid'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Route description'),
        destination: type('string').describe('Route destination CIDR'),
        target: type('string').describe('Route target'),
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
    .input(type({ id: type('string.uuid'), field: type("'description'") }))
    .output(OperationSchema),
  getQuotaEntity: oc
    .route({
      method: 'GET',
      path: '/quota/{entity}',
      tags: ['quotas'],
      summary: 'Retrieve Resource Quota',
      successDescription: '200',
    })
    .input(type({ entity: type('string') }))
    .output(QuotaSchema),
  getVpcVpcIdSubnet: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet',
      tags: ['vpc-subnet'],
      summary: '[BETA] List Subnets',
      successDescription: '200',
    })
    .input(type({ 'vpc-id': type('string.uuid') }))
    .output(type({ 'subnets?': type(ListSubnetEntrySchema).array() })),
  postVpcVpcIdSubnet: oc
    .route({
      method: 'POST',
      path: '/vpc/{vpc-id}/subnet',
      tags: ['vpc-subnet'],
      summary: '[BETA] Create a Subnet',
      successDescription: '200',
    })
    .input(
      type({
        'vpc-id': type('string.uuid'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Subnet name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Subnet description'),
        'labels?': LabelsSchema,
        addressfamily: type("'inet4'").describe('Subnet address family'),
        'address-space': type("'private'").describe('Subnet address space'),
        'ipv4-block?': type('string').describe('Subnet ipv4 CIDR'),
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
    .input(type({ id: type('string.uuid') }))
    .output(type(SksClusterDeprecatedResourceSchema).array()),
  getBlockStorageId: oc
    .route({
      method: 'GET',
      path: '/block-storage/{id}',
      tags: ['block-storage'],
      summary: 'Retrieve block storage volume details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Volume name'),
        'labels?': LabelsSchema,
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  deleteDbaasOpensearchServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-opensearch/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS OpenSearch user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  getDbaasExternalEndpointPrometheusEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get Prometheus external integration endpoint settings',
      successDescription: '200',
    })
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        'endpoint-id': type('string.uuid'),
        'settings?': type({
          'basic-auth-password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Prometheus basic authentication password'),
          'basic-auth-username?': type('string')
            .and(/^[a-z0-9\-@_]{5,32}$/)
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe('Prometheus basic authentication username'),
        }),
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
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Snapshot name'),
        'labels?': LabelsSchema,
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
    .input(type({ id: type('string.uuid'), instance: InstanceSchema }))
    .output(OperationSchema),
  getPrivateNetworkId: oc
    .route({
      method: 'GET',
      path: '/private-network/{id}',
      tags: ['private-network'],
      summary: 'Retrieve Private Network details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Private Network description'),
        'netmask?': type('string.ip.v4').describe('Private Network netmask'),
        'start-ip?': type('string.ip.v4').describe('Private Network start IP address'),
        'end-ip?': type('string.ip.v4').describe('Private Network end IP address'),
        'labels?': LabelsSchema,
        'options?': PrivateNetworkOptionsSchema,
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid'), field: type("'description' | 'labels'") }))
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
    .input(type({ id: type('string.uuid'), 'instance-type': InstanceTypeRefSchema }))
    .output(OperationSchema),
  getApiKey: oc
    .route({
      method: 'GET',
      path: '/api-key',
      tags: ['api-key'],
      summary: 'List API keys',
      successDescription: '200',
    })
    .output(type({ 'api-keys?': type(IamApiKeySchema).array() })),
  postApiKey: oc
    .route({
      method: 'POST',
      path: '/api-key',
      tags: ['api-key'],
      summary: 'Create a new API key',
      successDescription: '200',
    })
    .input(
      type({
        'role-id': type('string.uuid').describe('IAM API Key Role ID'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM API Key Name'),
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
    .output(type({ 'block-storage-snapshots?': type(BlockStorageSnapshotSchema).array() })),
  getDnsDomain: oc
    .route({
      method: 'GET',
      path: '/dns-domain',
      tags: ['domain'],
      summary: 'List DNS domains',
      successDescription: '200',
    })
    .output(type({ 'dns-domains?': type(DnsDomainSchema).array() })),
  postDnsDomain: oc
    .route({
      method: 'POST',
      path: '/dns-domain',
      tags: ['domain'],
      summary: 'Create DNS domain',
      successDescription: '200',
    })
    .input(type({ 'unicode-name?': type('string').describe('Domain name') }).describe('DNS Domain'))
    .output(OperationSchema),
  putInstanceIdStop: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:stop',
      tags: ['instance'],
      summary: 'Stop a Compute instance',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getDnsDomainDomainIdRecordRecordId: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{domain-id}/record/{record-id}',
      tags: ['record'],
      summary: 'Retrieve DNS domain record details',
      successDescription: '200',
    })
    .input(type({ 'domain-id': type('string.uuid'), 'record-id': type('string.uuid') }))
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
      type({
        'domain-id': type('string.uuid'),
        'record-id': type('string.uuid'),
        'name?': type('string').describe('DNS domain record name'),
        'content?': type('string').describe('DNS domain record content'),
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('DNS domain record TTL'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('DNS domain record priority'),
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
    .input(type({ 'domain-id': type('string.uuid'), 'record-id': type('string.uuid') }))
    .output(OperationSchema),
  postDbaasKafkaServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-kafka/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Kafka user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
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
    .input(type({ 'integration-id': type('string.uuid') }))
    .output(type({ 'settings?': DbaasIntegrationSettingsDatadogSchema })),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-integration-settings-datadog/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Manage Datadog integration settings',
      successDescription: '200',
    })
    .input(
      type({
        'integration-id': type('string.uuid'),
        'settings?': DbaasIntegrationSettingsDatadogSchema,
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
    .input(type({ id: type('string.uuid'), instance: InstanceSchema }))
    .output(OperationSchema),
  getSnapshotId: oc
    .route({
      method: 'GET',
      path: '/snapshot/{id}',
      tags: ['snapshot'],
      summary: 'Retrieve Snapshot details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SnapshotSchema),
  deleteSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/snapshot/{id}',
      tags: ['snapshot'],
      summary: 'Delete a Snapshot',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'sks-nodepool-id': type('string.uuid'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Number of instances'),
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
      type({
        'settings?': type({
          'mysql?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('mysql.conf configuration values'),
        }),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'settings?': type({
          'valkey?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Valkey configuration values'),
        }),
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
    .input(type({ id: type('string') }))
    .output(IamApiKeySchema),
  deleteApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api-key/{id}',
      tags: ['api-key'],
      summary: 'Delete an API key',
      successDescription: '200',
    })
    .input(type({ id: type('string') }))
    .output(OperationSchema),
  deleteLoadBalancerIdServiceServiceIdField: oc
    .route({
      method: 'DELETE',
      path: '/load-balancer/{id}/service/{service-id}/{field}',
      tags: ['network-load-balancer', 'compute'],
      summary: 'Reset a Load Balancer Service field to its default value',
      successDescription: '200',
    })
    .input(
      type({
        id: type('string.uuid'),
        'service-id': type('string.uuid'),
        field: type("'description'"),
      }),
    )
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
      type({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasDatabaseNameSchema,
        'lc-collate?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Default string sort order (LC_COLLATE) for PostgreSQL database'),
        'lc-ctype?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Default character classification (LC_CTYPE) for PostgreSQL database'),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'settings?': type({
          'thanos?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Thanos configuration values'),
        }),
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
      type({
        id: type('string.uuid'),
        'flow-direction': type("'ingress' | 'egress'").describe('Network flow direction to match'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Security Group rule description'),
        'network?': type('string').describe('CIDR-formatted network allowed'),
        'security-group?': SecurityGroupResourceSchema,
        protocol: type(
          "'tcp' | 'esp' | 'icmp' | 'udp' | 'gre' | 'ah' | 'ipip' | 'icmpv6'",
        ).describe('Network protocol'),
        'icmp?': type({
          'code?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
          'type?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 254n || ctx.mustBe('at most 254')),
          ).or('null'),
        }).describe('ICMP details (default: -1 (ANY))'),
        'start-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Start port of the range'),
        'end-port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('End port of the range'),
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
      type({
        'settings?': type({
          'clickhouse?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('ClickHouse configuration values'),
        }),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  getDbaasIntegrationTypes: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration-types',
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration types',
      successDescription: '200',
    })
    .output(type({ 'dbaas-integration-types?': type(DbaasIntegrationTypeSchema).array() })),
  getEnvImpactPeriod: oc
    .route({
      method: 'GET',
      path: '/env-impact/{period}',
      tags: ['organization'],
      summary: '[BETA] Retrieve organization environmental impact reports',
      description: '[BETA] Returns environmental impact reports for an organization',
      successDescription: '200',
    })
    .input(type({ period: type('string') }))
    .output(EnvImpactReportSchema),
  deleteDbaasPostgresServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-postgres/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Postgres user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  putInstanceIdAddProtection: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:add-protection',
      tags: ['instance'],
      summary: 'Set instance destruction protection',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication?': type('boolean'),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM Role description'),
        'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('IAM Role permissions'),
        'labels?': LabelsSchema,
        'max-session-ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
        'assume-role-policy?': IamAssumeRolePolicySchema,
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  deleteInstanceIdField: oc
    .route({
      method: 'DELETE',
      path: '/instance/{id}/{field}',
      tags: ['instance'],
      summary: 'Reset Instance field',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), field: type("'labels'") }))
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
      type({
        id: type('string.uuid'),
        field: type(
          "'anti-affinity-groups' | 'description' | 'labels' | 'security-groups' | 'elastic-ips' | 'private-networks' | 'ssh-key' | 'user-data' | 'deploy-target' | 'ipv6-enabled'",
        ),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        name: DbaasServiceNameSchema,
        'id?': DbaasKafkaAclIdSchema,
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Kafka username or username pattern'),
        topic: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 249 || ctx.mustBe('at most 249 characters'))
          .describe('Kafka topic name or pattern'),
        permission: type("'admin' | 'read' | 'readwrite' | 'write'").describe('Kafka permission'),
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
    .output(type({ 'snapshots?': type(SnapshotSchema).array() })),
  getOperationId: oc
    .route({
      method: 'GET',
      path: '/operation/{id}',
      tags: ['operation'],
      summary: 'Retrieve Operation details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getDnsDomainIdZone: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{id}/zone',
      tags: ['domain'],
      summary: 'Retrieve DNS domain zone file',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'zone-file?': 'string' })),
  postDbaasExternalEndpointOpensearchName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-opensearch/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create OpenSearch Logs external integration endpoint',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string'),
        'settings?': type({
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          url: type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('OpenSearch connection URL'),
          'index-prefix': type('string')
            .and(/^[a-z0-9][a-z0-9-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('OpenSearch index prefix'),
          'index-days-max?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
            .describe('Maximum number of days of logs to keep'),
          'timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
            .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
            .describe('OpenSearch request timeout limit'),
        }),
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
      type({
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
      type({
        id: type('string.uuid'),
        cidr: type('string').describe('CIDR-formatted network to remove'),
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
      type({
        'service-name': type('string'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500'))
          .describe('How many log entries to receive at most, up to 500 (default: 100)'),
        'sort-order?': EnumSortOrderSchema,
        'offset?': type('string').describe('Opaque offset identifier'),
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
      type({
        id: type('string.uuid'),
        'encryption-context?': type('string | null').describe(
          'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
        ),
        ciphertext: type('string').describe(
          'The Base64-encoded ciphertext payload to be decrypted.',
        ),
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
    .input(type({ id: type('string.uuid') }))
    .output(TemplateSchema),
  postTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/{id}',
      tags: ['template'],
      summary: 'Copy a Template from a zone to another',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), 'target-zone': ZoneSchema }))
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
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template Description'),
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  putDbaasPostgresNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate PostgreSQL maintenance update',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasGrafanaServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-grafana/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Grafana user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserGrafanaSecretsSchema),
  putUserId: oc
    .route({
      method: 'PUT',
      path: '/user/{id}',
      tags: ['user'],
      summary: "Update a User's IAM role",
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), 'role?': IamRoleSchema }))
    .output(OperationSchema),
  deleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{id}',
      tags: ['user'],
      summary: 'Delete User',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getReverseDnsInstanceId: oc
    .route({
      method: 'GET',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an instance',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(ReverseDnsRecordSchema),
  postReverseDnsInstanceId: oc
    .route({
      method: 'POST',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Update/Create the PTR DNS record for an instance',
      successDescription: '200',
    })
    .input(
      type({
        id: type('string.uuid'),
        'domain-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
      }),
    )
    .output(OperationSchema),
  deleteReverseDnsInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Delete the PTR DNS record for an instance',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid'), 'instances?': type('string.uuid[]') }))
    .output(OperationSchema),
  putSksClusterIdRotateCsiCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-csi-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale CSI credentials',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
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
    .input(type({ id: type('string.uuid'), instance: InstanceSchema }))
    .output(OperationSchema),
  getDbaasClickhouseServiceNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/acl-config',
      tags: ['dbaas'],
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseAclConfigSchema),
  getDbaasClickhouseServiceNameUser: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/user',
      tags: ['dbaas'],
      summary: '[BETA] List DBaaS ClickHouse users',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
        'roles?': type(DbaasClickhouseUserRoleInputSchema)
          .array()
          .describe('ClickHouse roles to grant to the user'),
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
      type({
        id: type('string.uuid'),
        'sks-nodepool-id': type('string.uuid'),
        'instances?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control?': DbaasValkeyUserAccessControlSchema,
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(type({ id: type('string.uuid') }))
    .output(SuccessResponseSchema),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
      tags: ['dbaas'],
      summary: 'Delete a Kafka ACL entry',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema),
  getDnsDomainId: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{id}',
      tags: ['domain'],
      summary: 'Retrieve DNS domain details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(DnsDomainSchema),
  deleteDnsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/dns-domain/{id}',
      tags: ['domain'],
      summary: 'Delete DNS Domain',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Volume size in GiB'),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(type({ 'service-type-name': type('string') }))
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
      type({
        id: type('string.uuid'),
        cidr: type('string').describe('CIDR-formatted network to add'),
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
      type({
        name: type('string'),
        'settings?': type({
          'datadog-api-key': type('string')
            .and(/^[A-Za-z0-9]{1,256}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Datadog API key'),
          site: EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
          'datadog-tags?': type(DbaasDatadogTagSchema)
            .array()
            .describe('Custom tags provided by user'),
          'disable-consumer-stats?': type('boolean').describe(
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          ),
          'kafka-consumer-check-instances?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            ),
          'kafka-consumer-stats-timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
            .describe(
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            ),
          'max-partition-contexts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
            .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
            .describe(
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            ),
        }),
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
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
    .input(type({ id: type('string.uuid') }))
    .output(GetModelResponseSchema),
  deleteAiModelId: oc
    .route({
      method: 'DELETE',
      path: '/ai/model/{id}',
      tags: ['model'],
      summary: 'Delete Model',
      description: 'Delete Model',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getSosBucketsUsage: oc
    .route({
      method: 'GET',
      path: '/sos-buckets-usage',
      tags: ['sos'],
      summary: 'List SOS Buckets Usage',
      successDescription: '200',
    })
    .output(type({ 'sos-buckets-usage?': type(SosBucketUsageSchema).array() })),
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
      type({
        id: type('string.uuid'),
        'template?': TemplateRefSchema,
        'disk-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instance disk size in GiB'),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserMysqlSecretsSchema),
  getSshKeyName: oc
    .route({
      method: 'GET',
      path: '/ssh-key/{name}',
      tags: ['ssh-key'],
      summary: 'Retrieve SSH key details',
      successDescription: '200',
    })
    .input(type({ name: type('string') }))
    .output(SshKeySchema),
  deleteSshKeyName: oc
    .route({
      method: 'DELETE',
      path: '/ssh-key/{name}',
      tags: ['ssh-key'],
      summary: 'Delete a SSH key',
      successDescription: '200',
    })
    .input(type({ name: type('string') }))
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
      type({
        'service-name': type('string'),
        'period?': type("'hour' | 'week' | 'year' | 'month' | 'day'").describe(
          'Metrics time period (default: hour)',
        ),
      }),
    )
    .output(type({ 'metrics?': type({}) })),
  getDeployTargetId: oc
    .route({
      method: 'GET',
      path: '/deploy-target/{id}',
      tags: ['deploy-target'],
      summary: 'Retrieve Deploy Target details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(DeployTargetSchema),
  putElasticIpIdDetach: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}:detach',
      tags: ['elastic-ip'],
      summary: 'Detach a Compute instance from an Elastic IP',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), instance: InstanceRefSchema }))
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
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Kafka user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserKafkaSecretsSchema),
  deleteVpcVpcIdSubnetSubnetIdRouteId: oc
    .route({
      method: 'DELETE',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/route/{id}',
      tags: ['vpc-route'],
      summary: '[BETA] Delete a route',
      successDescription: '200',
    })
    .input(
      type({
        'vpc-id': type('string.uuid'),
        'subnet-id': type('string.uuid'),
        id: type('string.uuid'),
      }),
    )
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
      type({
        id: type('string.uuid'),
        'encryption-context?': type('string | null').describe(
          'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
        ),
        plaintext: type('string').describe(
          'The Base64-encoded plaintext data you wish to encrypt.',
        ),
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
      type({
        service: DbaasServiceNameSchema,
        'source-service-uri': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
          ),
        'method?': EnumMigrationMethodSchema,
        'ignore-dbs?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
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
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        'endpoint-id': type('string.uuid'),
        'settings?': type({
          'datadog-api-key': type('string')
            .and(/^[A-Za-z0-9]{1,256}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Datadog API key'),
          'site?': EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
          'datadog-tags?': type(DbaasDatadogTagSchema)
            .array()
            .describe('Custom tags provided by user'),
          'disable-consumer-stats?': type('boolean').describe(
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          ),
          'kafka-consumer-check-instances?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            ),
          'kafka-consumer-stats-timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
            .describe(
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            ),
          'max-partition-contexts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
            .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
            .describe(
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            ),
        }),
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
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer Service description'),
        'instance-pool': InstancePoolSchema,
        protocol: type("'tcp' | 'udp'").describe('Network traffic protocol'),
        strategy: type("'round-robin' | 'maglev-hash' | 'source-hash'").describe(
          'Load balancing strategy',
        ),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe("Port exposed on the Load Balancer's public IP"),
        'target-port': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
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
    .output(type({ 'ssh-keys?': type(SshKeySchema).array() })),
  postSshKey: oc
    .route({
      method: 'POST',
      path: '/ssh-key',
      tags: ['ssh-key'],
      summary: 'Import SSH key',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string')
          .and(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
          .describe('SSH key name'),
        'public-key': type('string').describe('Public key value'),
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
      type({
        id: type('string.uuid'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Template description'),
        'default-user?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template default user'),
        'ssh-key-enabled?': type('boolean').describe('Enable SSH key-based login in the template'),
        'password-enabled?': type('boolean').describe(
          'Enable password-based login in the template',
        ),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserClickhouseSecretsSchema),
  getSksCluster: oc
    .route({
      method: 'GET',
      path: '/sks-cluster',
      tags: ['cluster'],
      summary: 'List SKS clusters',
      successDescription: '200',
    })
    .output(type({ 'sks-clusters?': type(SksClusterSchema).array() })),
  postSksCluster: oc
    .route({
      method: 'POST',
      path: '/sks-cluster',
      tags: ['cluster'],
      summary: 'Create an SKS cluster',
      successDescription: '200',
    })
    .input(
      type({
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Cluster description'),
        'labels?': SksClusterLabelsSchema.describe('Cluster Labels'),
        'cni?': type("'calico' | 'cilium'").describe('Cluster CNI'),
        'auto-upgrade?': type('boolean').describe(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
        'networking?': NetworkingSchema.describe('Cluster networking configuration'),
        'oidc?': SksOidcSchema.describe('Cluster OpenID configmap'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Cluster name'),
        'create-default-security-group?': type('boolean | null').describe(
          'Creates an ad-hoc security group based on the choice of the selected CNI',
        ),
        'enable-kube-proxy?': type('boolean').describe(
          'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
        ),
        level: type("'starter' | 'pro'").describe('Cluster service level'),
        'feature-gates?': type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
        'addons?': type(
          "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Cluster addons'),
        'audit?': SksAuditCreateSchema.describe('Kubernetes Audit Log Configuration'),
        version: type('string').describe('Control plane Kubernetes version'),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        name: type('string'),
        'settings?': type({
          'basic-auth-password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Prometheus basic authentication password'),
          'basic-auth-username?': type('string')
            .and(/^[a-z0-9\-@_]{5,32}$/)
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe('Prometheus basic authentication username'),
        }),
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'url?': 'string', 'host?': 'string', 'path?': 'string' })),
  getDbaasIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS Integration',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(DbaasIntegrationSchema),
  putDbaasIntegrationId: oc
    .route({
      method: 'PUT',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Update a existing DBaaS integration',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), settings: type({}).describe('Integration settings') }))
    .output(OperationSchema),
  deleteDbaasIntegrationId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Delete a DBaaS Integration',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  putElasticIpIdAttach: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}:attach',
      tags: ['elastic-ip'],
      summary: 'Attach a Compute instance to an Elastic IP',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid'), instance: InstanceRefSchema }))
    .output(OperationSchema),
  getSksClusterId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}',
      tags: ['cluster'],
      summary: 'Retrieve SKS cluster details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Cluster description'),
        'labels?': SksClusterLabelsSchema,
        'auto-upgrade?': type('boolean').describe(
          'Enable auto upgrade of the control plane to the latest patch version available',
        ),
        'oidc?': SksOidcSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Cluster name'),
        'enable-operators-ca?': type('boolean').describe(
          'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
        ),
        'feature-gates?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
          .or('null')
          .describe('A list of Kubernetes-only Alpha features to enable for API server component'),
        'addons?': type(
          "'exoscale-cloud-controller' | 'exoscale-container-storage-interface' | 'metrics-server' | 'karpenter'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Cluster addons'),
        'audit?': SksAuditUpdateSchema,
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getQuota: oc
    .route({
      method: 'GET',
      path: '/quota',
      tags: ['quotas', 'ccm'],
      summary: 'List Organization Quotas',
      successDescription: '200',
    })
    .output(type({ 'quotas?': type(QuotaSchema).array() })),
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration settings',
      successDescription: '200',
    })
    .input(
      type({
        'integration-type': type('string'),
        'source-type': type('string'),
        'dest-type': type('string'),
      }),
    )
    .output(
      type({
        'settings?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe(
          'The JSON schema representing the settings for the given integration type, source, and destination service types.',
        ),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserThanosSecretsSchema),
  deleteDbaasClickhouseServiceNameUserUserUuid: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{service-name}/user/{user-uuid}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, 'user-uuid': type('string.uuid') }))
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
      type({
        'settings?': type({
          'pg?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('postgresql.conf configuration values'),
          'pglookout?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('PGLookout settings'),
          'pgbouncer?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('PGBouncer connection pooling settings'),
          'timescaledb?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('TimescaleDB extension configuration values'),
        }),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Elastic IP description'),
        'healthcheck?': ElasticIpHealthcheckSchema,
        'labels?': LabelsSchema,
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ '[string]': 'unknown' })),
  getDbaasValkeyName: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{name}',
      tags: ['dbaas'],
      description: 'Get a DBaaS Valkey service',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'valkey-settings?': JsonSchemaValkeySchema,
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'fork-from-service?': DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Valkey major version'),
        'recovery-backup-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of a backup to recover from for services that support backup names'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Valkey major version'),
        'valkey-settings?': JsonSchemaValkeySchema,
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
    .input(type({ name: type('string') }))
    .output(OperationSchema),
  getInstanceId: oc
    .route({
      method: 'GET',
      path: '/instance/{id}',
      tags: ['instance'],
      summary: 'Retrieve Compute instance details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance name'),
        'user-data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe('Instance Cloud-init user-data (base64 encoded)'),
        'public-ip-assignment?': PublicIpAssignmentSchema,
        'labels?': LabelsSchema,
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable/Disable Application Consistent Snapshot for Instance',
        ),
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  postDbaasMysqlNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-mysql/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS MySQL migration',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getVpcVpcIdSubnetId: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet/{id}',
      tags: ['vpc-subnet'],
      summary: '[BETA] Retrieve Subnet details',
      successDescription: '200',
    })
    .input(type({ 'vpc-id': type('string.uuid'), id: type('string.uuid') }))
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
      type({
        'vpc-id': type('string.uuid'),
        id: type('string.uuid'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('Subnet name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('Subnet description'),
        'labels?': LabelsSchema,
        'ipv4-block?': type('string | null').describe('Subnet CIDR'),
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
    .input(type({ 'vpc-id': type('string.uuid'), id: type('string.uuid') }))
    .output(EmptySchema),
  getDbaasExternalEndpoints: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoints',
      tags: ['dbaas'],
      description: '[BETA] List available external endpoints for integrations',
      successDescription: '200',
    })
    .output(type({ 'dbaas-endpoints?': type(DbaasExternalEndpointSchema).array() })),
  putDbaasKafkaNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-kafka/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Kafka maintenance update',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  putSksClusterIdRotateCcmCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-ccm-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale CCM credentials',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
        'database-name?': DbaasDatabaseNameSchema,
        'mode?': EnumPgPoolModeSchema,
        'size?': DbaasPgPoolSizeSchema,
        'username?': DbaasPgPoolUsernameSchema,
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
      type({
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema,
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema,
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
    .input(type({ name: type('string') }))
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
      type({
        id: type('string.uuid'),
        'default-service-strategy': type("'allow' | 'deny'").describe(
          'IAM default service strategy',
        ),
        services: type({ '[string]': IamServicePolicySchema }).describe('IAM services'),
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
    .input(type({ name: DbaasServiceNameSchema }))
    .output(DbaasMigrationStatusSchema),
  deleteDbaasMysqlServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-mysql/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS MySQL user',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'nodepool?': 'string' })),
  getLoadBalancerId: oc
    .route({
      method: 'GET',
      path: '/load-balancer/{id}',
      tags: ['network-load-balancer'],
      summary: 'Retrieve Load Balancer details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Load Balancer description'),
        'labels?': LabelsSchema,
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
    .input(type({ id: type('string.uuid') }))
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
    .input(type({ name: type('string') }))
    .output(OperationSchema),
  putVpcVpcIdSubnetSubnetIdDetach: oc
    .route({
      method: 'PUT',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/detach',
      tags: ['vpc-subnet'],
      summary: '[BETA] Detach a Compute instance from a Subnet',
      successDescription: '200',
    })
    .input(
      type({
        'vpc-id': type('string.uuid'),
        'subnet-id': type('string.uuid'),
        instance: InstanceRefSchema,
      }),
    )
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
      type({ 'service-name': DbaasServiceNameSchema, 'database-name': DbaasDatabaseNameSchema }),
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
    .input(type({ 'visibility?': type("'private' | 'public'"), 'family?': type('string') }))
    .output(type({ 'templates?': type(TemplateSchema).array() })),
  postTemplate: oc
    .route({
      method: 'POST',
      path: '/template',
      tags: ['template'],
      summary: 'Register a Template',
      successDescription: '200',
    })
    .input(
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Template with support for Application Consistent Snapshots',
        ),
        'maintainer?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template maintainer'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template description'),
        'ssh-key-enabled': type('boolean').describe('Enable SSH key-based login'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'default-user?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template default user'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Template size'),
        'password-enabled': type('boolean').describe('Enable password-based login'),
        'build?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template build'),
        checksum: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Template MD5 checksum'),
        'boot-mode?': type("'legacy' | 'uefi'").describe('Boot mode (default: legacy)'),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Template source URL'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template version'),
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
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getEnvironmentalImpactReport: oc
    .route({
      method: 'GET',
      path: '/environmental-impact/report',
      summary: 'Return an environmental impact report for the given period',
      successDescription: 'Environmental impact report',
    })
    .input(type({ 'from?': type('string'), 'to?': type('string') }))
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
      type({
        'settings?': type({
          'kafka?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Kafka broker configuration values'),
          'kafka-connect?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Kafka Connect configuration values'),
          'kafka-rest?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Kafka REST configuration'),
          'schema-registry?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Schema Registry configuration'),
        }),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
      type({
        'settings?': type({
          'opensearch?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('OpenSearch configuration values'),
        }),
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
      type({
        'source-service-name': DbaasServiceNameSchema,
        'dest-endpoint-id': type('string.uuid').describe('External endpoint id'),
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
      type({
        id: type('string.uuid'),
        'delay-days?': type('number.integer >= 7 & number.integer <= 30').describe(
          'Number of days to wait until deletion is final.',
        ),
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'fork-from-service?': DbaasServiceNameSchema,
        'grafana-settings?': JsonSchemaGrafanaSchema,
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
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
      type({
        name: DbaasServiceNameSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'grafana-settings?': JsonSchemaGrafanaSchema,
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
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
    .input(type({ name: type('string') }))
    .output(OperationSchema),
  getDbaasExternalEndpointRsyslogEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get RSyslog external integration endpoint settings',
      successDescription: '200',
    })
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
      type({
        'endpoint-id': type('string.uuid'),
        'settings?': type({
          'format?': EnumRsyslogFormatSchema.describe('Message format'),
          'key?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client key'),
          'logline?': type('string')
            .and(/^[ -~\t]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
            .describe('Custom syslog message format'),
          'server?': type('string')
            .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Rsyslog server IP address or hostname'),
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'cert?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded client certificate'),
          'tls?': type('boolean').describe('Require TLS'),
          'port?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Rsyslog server port'),
          'sd?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            )
            .describe('Structured data block for log message'),
          'max-message-size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
            .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
            .describe('Rsyslog max message size'),
        }),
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
    .input(type({ 'endpoint-id': type('string.uuid') }))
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
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'exoscale-nodeclass?': 'string' })),
  postSksClusterIdNodepool: oc
    .route({
      method: 'POST',
      path: '/sks-cluster/{id}/nodepool',
      tags: ['nodepool'],
      summary: 'Create a new SKS Nodepool',
      successDescription: '200',
    })
    .input(
      type({
        id: type('string.uuid'),
        'anti-affinity-groups?': type(type(AntiAffinityGroupRefSchema).array())
          .and(type('unknown[] <= 8'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Anti-affinity Groups'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool description'),
        'public-ip-assignment?': type("'inet4' | 'dual'").describe(
          'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
        ),
        'labels?': SksNodepoolLabelsSchema,
        'taints?': SksNodepoolTaintsSchema,
        'security-groups?': type(type(SecurityGroupRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Security Groups'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Nodepool name, lowercase only'),
        'instance-type': InstanceTypeRefSchema,
        'private-networks?': type(type(PrivateNetworkRefSchema).array())
          .and(type('unknown[] <= 16'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool Private Networks'),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Number of instances'),
        'kubelet-image-gc?': KubeletImageGcSchema,
        'instance-prefix?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Prefix to apply to instances names (default: pool), lowercase only'),
        'deploy-target?': DeployTargetRefSchema,
        'addons?': type("'storage-lvm'[]")
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Nodepool addons'),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Nodepool instances disk size in GiB'),
        'nvidia-mig-profiles?': NvidiaMigProfilesSchema,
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
      type({
        name: type('string'),
        'settings?': type({
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          url: type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Elasticsearch connection URL'),
          'index-prefix': type('string')
            .and(/^[a-z0-9][a-z0-9-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Elasticsearch index prefix'),
          'index-days-max?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
            .describe('Maximum number of days of logs to keep'),
          'timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
            .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
            .describe('Elasticsearch request timeout limit'),
        }),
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
    .input(type({ id: type('string.uuid') }))
    .output(RevealAiApiKeyResponseSchema),
  putDbaasOpensearchNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-opensearch/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate OpenSearch maintenance update',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Get DBaaS kafka ACL configuration',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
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
      type({
        id: type('string.uuid'),
        source: type({
          key: type('string.uuid').describe(
            'The ID of the source key currently protecting the data payload.',
          ),
          'encryption-context?': type('string | null').describe(
            'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
          ),
          ciphertext: type('string').describe(
            'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
          ),
        }),
        destination: type({
          key: type('string.uuid').describe(
            'The ID of the target key chosen to encapsulate the newly shifted data translation.',
          ),
          'encryption-context?': type('string | null').describe(
            'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
          ),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserOpensearchSecretsSchema),
  putDbaasValkeyNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-valkey/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Valkey maintenance update',
      successDescription: '200',
    })
    .input(type({ name: DbaasServiceNameSchema }))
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'max-index-count?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Maximum number of indexes to keep before deleting the oldest one'),
        'keep-index-refresh-interval?': type('boolean').describe(
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'fork-from-service?': DbaasServiceNameSchema,
        'index-patterns?': type(
          type({
            'max-index-count?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            )
              .or('null')
              .describe('Maximum number of indexes to keep'),
            'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
              'Deletion sorting algorithm',
            ),
            'pattern?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('fnmatch pattern'),
          }),
        )
          .array()
          .describe(
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          ),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'index-template?': type({
          'mapping-nested-objects-limit?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000')),
          )
            .or('null')
            .describe(
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
            ),
          'number-of-replicas?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29')),
          )
            .or('null')
            .describe('The number of replicas each primary shard has.'),
          'number-of-shards?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
            .describe('The number of primary shards that an index should have.'),
        }).describe('Template settings for all new indexes'),
        'opensearch-settings?': JsonSchemaOpensearchSchema,
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('OpenSearch major version'),
        'recovery-backup-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of a backup to recover from for services that support backup names'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'opensearch-dashboards?': type({
          'opensearch-request-timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
            .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
            .describe(
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
            ),
          'enabled?': type('boolean').describe(
            'Enable or disable OpenSearch Dashboards (default: true)',
          ),
          'max-old-space-size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
            .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
            .describe(
              'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
            ),
        }).describe('OpenSearch Dashboards settings'),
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
      type({
        name: DbaasServiceNameSchema,
        'max-index-count?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Maximum number of indexes to keep before deleting the oldest one'),
        'keep-index-refresh-interval?': type('boolean').describe(
          "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'index-patterns?': type(
          type({
            'max-index-count?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            )
              .or('null')
              .describe('Maximum number of indexes to keep'),
            'sorting-algorithm?': type("'alphabetical' | 'creation_date'").describe(
              'Deletion sorting algorithm',
            ),
            'pattern?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('fnmatch pattern'),
          }),
        )
          .array()
          .describe(
            "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
          ),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'index-template?': type({
          'mapping-nested-objects-limit?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 100000n || ctx.mustBe('at most 100000')),
          )
            .or('null')
            .describe(
              'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
            ),
          'number-of-replicas?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 29n || ctx.mustBe('at most 29')),
          )
            .or('null')
            .describe('The number of replicas each primary shard has.'),
          'number-of-shards?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
            .describe('The number of primary shards that an index should have.'),
        }).describe('Template settings for all new indexes'),
        'opensearch-settings?': JsonSchemaOpensearchSchema,
        'version?': type('string').describe('Version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'opensearch-dashboards?': type({
          'opensearch-request-timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 5000n || ctx.mustBe('at least 5000'))
            .narrow((data, ctx) => data <= 120000n || ctx.mustBe('at most 120000'))
            .describe(
              'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
            ),
          'enabled?': type('boolean').describe(
            'Enable or disable OpenSearch Dashboards (default: true)',
          ),
          'max-old-space-size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 64n || ctx.mustBe('at least 64'))
            .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
            .describe(
              'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
            ),
        }).describe('OpenSearch Dashboards settings'),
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
    .input(type({ name: type('string') }))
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
      type({
        'source-service-name': DbaasServiceNameSchema,
        'integration-id': type('string.uuid').describe('External Integration ID'),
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
    .input(type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings?': JsonSchemaPgbouncerSchema,
        'backup-schedule?': type({
          'backup-hour?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
          )
            .or('null')
            .describe(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          'backup-minute?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
          )
            .or('null')
            .describe(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
        }),
        'variant?': EnumPgVariantSchema,
        'integrations?': type(
          type({
            type: type("'read_replica'").describe('Integration type'),
            'source-service?': DbaasServiceNameSchema.describe('A source service'),
            'dest-service?': DbaasServiceNameSchema.describe('A destination service'),
            'settings?': type({}).describe('Integration settings'),
          }),
        )
          .array()
          .describe('Service integrations to be enabled when creating the service.'),
        'timescaledb-settings?': JsonSchemaTimescaledbSchema,
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'pgaudit-settings?': JsonSchemaPgauditSchema,
        'fork-from-service?': DbaasServiceNameSchema,
        'synchronous-replication?': EnumPgSynchronousReplicationSchema,
        'recovery-backup-time?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'ISO time of a backup to recover from for services that support arbitrary times',
          ),
        'pglookout-settings?': JsonSchemaPglookoutSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'admin-username?': type('string')
          .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Custom username for admin user. This must be set only when a new service is being created.',
          ),
        'version?': DbaasPgTargetVersionsSchema,
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'work-mem?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          ),
        'shared-buffers-percentage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
          .describe(
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          ),
        'pg-settings?': JsonSchemaPgSchema,
        'admin-password?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
          ),
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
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
      type({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings?': JsonSchemaPgbouncerSchema,
        'backup-schedule?': type({
          'backup-hour?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
          )
            .or('null')
            .describe(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          'backup-minute?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
          )
            .or('null')
            .describe(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
        }),
        'variant?': EnumPgVariantSchema,
        'timescaledb-settings?': JsonSchemaTimescaledbSchema,
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'pgaudit-settings?': JsonSchemaPgauditSchema,
        'synchronous-replication?': EnumPgSynchronousReplicationSchema,
        'pglookout-settings?': JsonSchemaPglookoutSchema,
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'version?': type('string').describe('Version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'work-mem?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          ),
        'shared-buffers-percentage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
          .describe(
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          ),
        'pg-settings?': JsonSchemaPgSchema,
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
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
    .input(type({ name: type('string') }))
    .output(OperationSchema),
  getDbaasValkeyServiceNameUser: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{service-name}/user',
      tags: ['dbaas'],
      summary: 'List DBaaS Valkey users with ACL configuration',
      successDescription: '200',
    })
    .input(type({ 'service-name': DbaasServiceNameSchema }))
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control?': DbaasValkeyUserAccessControlSchema,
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'integration-type': EnumIntegrationTypesSchema.describe('Integration type'),
        'source-service': DbaasServiceNameSchema.describe('A source service'),
        'dest-service': DbaasServiceNameSchema.describe('A destination service'),
        'settings?': type({}).describe('Integration settings'),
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
    .input(type({ service: DbaasServiceNameSchema, id: type('string.uuid') }))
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
    .input(type({ bucket: type('string'), 'key?': type('string') }))
    .output(type({ 'url?': 'string' })),
  putSksClusterIdRotateOperatorsCa: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-operators-ca',
      tags: ['cluster'],
      summary: 'Rotate operators certificate authority',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(OperationSchema),
  getAiDeploymentIdApiKey: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}/api-key',
      tags: ['deployment'],
      summary: 'Reveal Deployment API Key',
      description: 'Get Deployment API Key',
    })
    .input(type({ id: type('string.uuid') }))
    .output(RevealDeploymentApiKeyResponseSchema),
  getAntiAffinityGroupId: oc
    .route({
      method: 'GET',
      path: '/anti-affinity-group/{id}',
      tags: ['anti-affinity-group'],
      summary: 'Retrieve Anti-affinity Group details',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
    .output(AntiAffinityGroupSchema),
  deleteAntiAffinityGroupId: oc
    .route({
      method: 'DELETE',
      path: '/anti-affinity-group/{id}',
      tags: ['anti-affinity-group'],
      summary: 'Delete an Anti-affinity Group',
      successDescription: '200',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        zone: type('string').describe(
          'The targeted cloud zone where the KMS key should be replicated.',
        ),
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
    .input(type({ 'include-deprecated?': type('string') }))
    .output(type({ 'sks-cluster-versions?': 'string[]' })),
  getInstance: oc
    .route({
      method: 'GET',
      path: '/instance',
      tags: ['instance'],
      summary: 'List Compute instances',
      successDescription: '200',
    })
    .input(
      type({
        'manager-id?': type('string.uuid'),
        'manager-type?': type("'instance-pool'"),
        'ip-address?': type('string'),
        'labels?': type('string'),
      }),
    )
    .output(
      type({
        'instances?': type(
          type({
            'public-ip-assignment?': PublicIpAssignmentSchema.describe(
              'Instance public IP assignment',
            ),
            'labels?': LabelsSchema.describe('Resource labels'),
            'security-groups?': type(SecurityGroupSchema)
              .array()
              .describe('Instance Security Groups'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Instance name'),
            'instance-type?': InstanceTypeSchema.describe('Instance Type'),
            'private-networks?': type(
              type({
                'id?': type('string.uuid').describe('Private Network ID'),
                'mac-address?': type('string').describe('Private Network MAC address'),
              }).describe('Private Network'),
            )
              .array()
              .describe('Instance Private Networks'),
            'template?': TemplateSchema.describe('Instance Template'),
            'state?': InstanceStateSchema.describe('Instance state'),
            'ssh-key?': SshKeySchema.describe('Instance SSH Key'),
            'mac-address?': type('string').describe('Instance MAC address'),
            'manager?': ManagerSchema.describe('Instance manager'),
            'ipv6-address?': type('string').describe('Instance IPv6 address'),
            'id?': type('string.uuid').describe('Instance ID'),
            'ssh-keys?': type(SshKeySchema).array().describe('Instance SSH Keys'),
            'created-at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Instance creation date'),
            'public-ip?': type('string.ip.v4').describe('Instance public IPv4 address'),
          }).describe('Instance'),
        ).array(),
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
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable application-consistent snapshot for the instance',
        ),
        'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Anti-affinity Groups'),
        'public-ip-assignment?': PublicIpAssignmentSchema.describe(
          'Assign public IP to the Instance',
        ),
        'labels?': LabelsSchema.describe('Resource labels'),
        'auto-start?': type('boolean').describe('Start Instance on creation (default: true)'),
        'security-groups?': type(SecurityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Security Groups'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance name'),
        'instance-type': InstanceTypeRefSchema.describe('Instance Type'),
        template: TemplateRefSchema.describe('Instance Template'),
        'secureboot-enabled?': type('boolean').describe('Enable secure boot'),
        'ssh-key?': SshKeyRefSchema.describe('Instance SSH Key'),
        'user-data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe('Instance Cloud-init user-data (base64 encoded)'),
        'tpm-enabled?': type('boolean').describe('Enable Trusted Platform Module (TPM)'),
        'deploy-target?': DeployTargetRefSchema.describe('Instance Deploy Target'),
        'ipv6-enabled?': type('boolean').describe(
          'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        ),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instance disk size in GiB'),
        'ssh-keys?': type(SshKeyRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance SSH Keys'),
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
    .output(type({ 'iam-roles?': type(IamRoleSchema).array() })),
  postIamRole: oc
    .route({
      method: 'POST',
      path: '/iam-role',
      tags: ['role'],
      summary: 'Create IAM Role',
      successDescription: '200',
    })
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
          .describe('IAM Role name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('IAM Role description'),
        'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('IAM Role permissions'),
        'editable?': type('boolean').describe(
          'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
        ),
        'labels?': LabelsSchema.describe('IAM Role labels'),
        'policy?': IamPolicySchema.describe('IAM Role policy'),
        'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
        'max-session-ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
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
    .input(type({ id: type('string.uuid'), field: type("'labels'") }))
    .output(OperationSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      summary: 'List Users',
      successDescription: '200',
    })
    .output(type({ 'users?': type(UserSchema).array() })),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['user'],
      summary: 'Create a User',
      successDescription: '200',
    })
    .input(
      type({
        email: type('string').describe('User Email'),
        'role?': IamRoleSchema.describe('IAM Role'),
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
    .input(type({ name: DbaasServiceNameSchema }))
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
      type({
        id: type('string.uuid'),
        'stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tail?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      type({
        id: type('string.uuid'),
        version: type('string').describe('Control plane Kubernetes version'),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'key-spec?': type("'AES-256'"),
        'bytes-count?': type('number.integer >= 1 & number.integer <= 1024'),
        'encryption-context?': type('string | null').describe(
          'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
        ),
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        id: type('string.uuid'),
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('VPC name'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe('VPC description'),
        'labels?': LabelsSchema,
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
    .input(type({ id: type('string.uuid') }))
    .output(EmptySchema),
  getBlockStorage: oc
    .route({
      method: 'GET',
      path: '/block-storage',
      tags: ['block-storage'],
      summary: 'List block storage volumes',
      successDescription: '200',
    })
    .input(type({ 'instance-id?': type('string.uuid') }))
    .output(type({ 'block-storage-volumes?': type(BlockStorageVolumeSchema).array() })),
  postBlockStorage: oc
    .route({
      method: 'POST',
      path: '/block-storage',
      tags: ['block-storage'],
      summary: 'Create a block storage volume',
      successDescription: '200',
    })
    .input(
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Volume name'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
          ),
        'labels?': LabelsSchema.describe('Resource labels'),
        'block-storage-snapshot?': BlockStorageSnapshotRefSchema.describe('Block storage snapshot'),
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
    .input(type({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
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
    .input(
      type({ 'instance-id': type('string.uuid'), id: type('string.uuid').describe('Snapshot ID') }),
    )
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
      type({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'password?': DbaasUserPasswordSchema,
      }),
    )
    .output(OperationSchema),
}

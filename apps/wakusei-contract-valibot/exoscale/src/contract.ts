import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'service-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'service-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Load Balancer Service name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Load Balancer Service description'),
          ),
        ),
        protocol: v.optional(
          v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
        ),
        strategy: v.optional(
          v.pipe(
            v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
            v.description('Load balancing strategy'),
          ),
        ),
        port: v.optional(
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
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description("Port exposed on the Load Balancer's public IP"),
          ),
        ),
        'target-port': v.optional(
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
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description(
              'Port on which the network traffic will be forwarded to on the receiving instance',
            ),
          ),
        ),
        healthcheck: v.optional(LoadBalancerServiceHealthcheckSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'service-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getDbaasExternalEndpointOpensearchEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
      successDescription: '200',
    })
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.partial(
            v.object({
              ca: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
                v.description('OpenSearch connection URL'),
              ),
              'index-prefix': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(1000),
                ),
                v.description('OpenSearch index prefix'),
              ),
              'index-days-max': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(10000n),
                ),
                v.description('Maximum number of days of logs to keep'),
              ),
              timeout: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(10n),
                  v.maxValue(120n),
                ),
                v.description('OpenSearch request timeout limit'),
              ),
            }),
          ),
        ),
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
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getDbaasOpensearchNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-opensearch/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Get DBaaS OpenSearch ACL configuration',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        acls: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  rules: v.array(
                    v.object({
                      index: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(249)),
                        v.description('OpenSearch index pattern'),
                      ),
                      permission: v.optional(
                        v.pipe(
                          EnumOpensearchRulePermissionSchema,
                          v.description('OpenSearch permission'),
                        ),
                      ),
                    }),
                  ),
                  username: DbaasUserUsernameSchema,
                }),
              ),
            ),
            v.description('List of OpenSearch ACLs'),
          ),
        ),
        'acl-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable OpenSearch ACLs. When disabled authenticated service users have unrestricted access.',
            ),
          ),
        ),
        'extended-acl-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable to enforce index rules in a limited fashion for requests that use the _mget, _msearch, and _bulk APIs',
            ),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        size: v.pipe(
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
          ),
          v.description('Number of managed Instances'),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postDbaasValkeyNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-valkey/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS Valkey migration',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getReverseDnsElasticIpId: oc
    .route({
      method: 'GET',
      path: '/reverse-dns/elastic-ip/{id}',
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an elastic IP',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'domain-name': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getAntiAffinityGroup: oc
    .route({
      method: 'GET',
      path: '/anti-affinity-group',
      tags: ['anti-affinity-group'],
      summary: 'List Anti-affinity Groups',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'anti-affinity-groups': v.array(AntiAffinityGroupSchema) }))),
  postAntiAffinityGroup: oc
    .route({
      method: 'POST',
      path: '/anti-affinity-group',
      tags: ['anti-affinity-group'],
      summary: 'Create an Anti-affinity Group',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Anti-affinity Group name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Anti-affinity Group description'),
          ),
        ),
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
    .input(v.object({ period: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          usage: v.array(
            v.pipe(
              v.partial(
                v.object({
                  from: v.pipe(
                    v.string(),
                    v.description('Period Start Date'),
                    v.metadata({ readOnly: true }),
                  ),
                  to: v.pipe(
                    v.string(),
                    v.description('Period End Date'),
                    v.metadata({ readOnly: true }),
                  ),
                  product: v.pipe(
                    v.string(),
                    v.description('Product'),
                    v.metadata({ readOnly: true }),
                  ),
                  variable: v.pipe(
                    v.string(),
                    v.description('Variable'),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('Description'),
                    v.metadata({ readOnly: true }),
                  ),
                  quantity: v.pipe(
                    v.string(),
                    v.description('Quantity'),
                    v.metadata({ readOnly: true }),
                  ),
                  unit: v.pipe(v.string(), v.description('Unit'), v.metadata({ readOnly: true })),
                }),
              ),
              v.description('Usage'),
            ),
          ),
        }),
      ),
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
      v.object({
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(EventSchema)),
  deleteSecurityGroupIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/security-group/{id}/rules/{rule-id}',
      tags: ['security-group'],
      summary: 'Delete a Security Group rule',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'rule-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  putDbaasGrafanaNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-grafana/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Grafana maintenance update',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({ service: DbaasServiceNameSchema, 'target-version': DbaasPgTargetVersionsSchema }),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasMysqlUserPasswordSchema),
        authentication: v.optional(EnumMysqlAuthenticationPluginSchema),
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
    .input(v.object({ version: v.optional(v.string()) }))
    .output(GetInferenceEngineHelpResponseSchema),
  getLoadBalancer: oc
    .route({
      method: 'GET',
      path: '/load-balancer',
      tags: ['network-load-balancer'],
      summary: 'List Load Balancers',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'load-balancers': v.array(LoadBalancerSchema) }))),
  postLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/load-balancer',
      tags: ['network-load-balancer'],
      summary: 'Create a Load Balancer',
      successDescription: '200',
    })
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Load Balancer description'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Load Balancer name'),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Load balancer labels'))),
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
    .input(v.object({ visibility: v.optional(v.picklist(['private', 'public'])) }))
    .output(v.partial(v.object({ 'security-groups': v.array(SecurityGroupSchema) }))),
  postSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/security-group',
      tags: ['security-group'],
      summary: 'Create a Security Group',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Security Group name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Security Group description'),
          ),
        ),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        name: DbaasPgPoolNameSchema,
        'database-name': DbaasDatabaseNameSchema,
        mode: v.optional(EnumPgPoolModeSchema),
        size: v.optional(DbaasPgPoolSizeSchema),
        username: v.optional(DbaasPgPoolUsernameSchema),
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        'backup-schedule': v.optional(
          v.partial(
            v.object({
              'backup-hour': v.pipe(
                v.nullable(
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
                    v.maxValue(23n),
                  ),
                ),
                v.description(
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
              'backup-minute': v.pipe(
                v.nullable(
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
                    v.maxValue(59n),
                  ),
                ),
                v.description(
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
            }),
          ),
        ),
        integrations: v.optional(
          v.pipe(
            v.array(
              v.object({
                type: v.pipe(v.literal('read_replica'), v.description('Integration type')),
                'source-service': v.optional(
                  v.pipe(DbaasServiceNameSchema, v.description('A source service')),
                ),
                'dest-service': v.optional(
                  v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
                ),
                settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
              }),
            ),
            v.description('Service integrations to be enabled when creating the service.'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'fork-from-service': v.optional(DbaasServiceNameSchema),
        'recovery-backup-time': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'ISO time of a backup to recover from for services that support arbitrary times',
            ),
          ),
        ),
        'mysql-settings': v.optional(JsonSchemaMysqlSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'admin-username': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Custom username for admin user. This must be set only when a new service is being created.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('MySQL major version')),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'admin-password': v.optional(DbaasMysqlUserPasswordSchema),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
        'binlog-retention-period': v.optional(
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
              v.minValue(600n),
              v.maxValue(86400n),
            ),
            v.description(
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
            ),
          ),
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
      v.object({
        name: DbaasServiceNameSchema,
        'backup-schedule': v.optional(
          v.partial(
            v.object({
              'backup-hour': v.pipe(
                v.nullable(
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
                    v.maxValue(23n),
                  ),
                ),
                v.description(
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
              'backup-minute': v.pipe(
                v.nullable(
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
                    v.maxValue(59n),
                  ),
                ),
                v.description(
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
            }),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'mysql-settings': v.optional(JsonSchemaMysqlSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('MySQL version'))),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
        'binlog-retention-period': v.optional(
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
              v.minValue(600n),
              v.maxValue(86400n),
            ),
            v.description(
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
            ),
          ),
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Static IP address lease for the corresponding network interface'),
          ),
        ),
        instance: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Instance ID'),
              ),
            }),
          ),
          v.description('Compute instance'),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ttl: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description(
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          key: v.string(),
          name: v.string(),
          'org-id': v.string(),
          'role-id': v.string(),
          secret: v.string(),
          'expires-at': v.string(),
        }),
      ),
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
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'subnet-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceRefSchema,
        ipv4: v.optional(v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Instance IPv4'))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetKmsKeyResponseSchema),
  putDbaasThanosNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-thanos/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Thanos maintenance update',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasExternalEndpointElasticsearchEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get ElasticSearch Logs external integration endpoint settings',
      successDescription: '200',
    })
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.partial(
            v.object({
              ca: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
                v.description('Elasticsearch connection URL'),
              ),
              'index-prefix': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(1000),
                ),
                v.description('Elasticsearch index prefix'),
              ),
              'index-days-max': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(10000n),
                ),
                v.description('Maximum number of days of logs to keep'),
              ),
              timeout: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(10n),
                  v.maxValue(120n),
                ),
                v.description('Elasticsearch request timeout limit'),
              ),
            }),
          ),
        ),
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
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        authentication: v.optional(EnumMysqlAuthenticationPluginSchema),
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
    .output(v.partial(v.object({ 'dbaas-service-types': v.array(DbaasServiceTypeSchema) }))),
  postAiDeploymentIdScale: oc
    .route({
      method: 'POST',
      path: '/ai/deployment/{id}/scale',
      tags: ['deployment'],
      summary: 'Scale Deployment',
      description: 'Scale Deployment',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        replicas: v.pipe(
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
          ),
          v.description('Number of replicas (>=0)'),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InstanceTypeSchema),
  getDbaasClickhouseName: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{name}',
      tags: ['dbaas'],
      summary: '[BETA] Get a DBaaS ClickHouse service',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'clickhouse-settings': v.optional(JsonSchemaClickhouseSchema),
        'fork-from-service': v.optional(DbaasServiceNameSchema),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
          ),
        ),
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'clickhouse-settings': v.optional(JsonSchemaClickhouseSchema),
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
    .input(v.object({ name: v.string() }))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(v.object({ 'kube-version': v.string(), variant: v.picklist(['standard', 'nvidia']) }))
    .output(
      v.partial(
        v.object({
          'active-template': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instance disk size in GiB'),
        ),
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
    .output(v.partial(v.object({ 'dbaas-services': v.array(DbaasServiceCommonSchema) }))),
  getElasticIp: oc
    .route({
      method: 'GET',
      path: '/elastic-ip',
      tags: ['elastic-ip'],
      summary: 'List Elastic IPs',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'elastic-ips': v.array(ElasticIpSchema) }))),
  postElasticIp: oc
    .route({
      method: 'POST',
      path: '/elastic-ip',
      tags: ['elastic-ip'],
      summary: 'Create an Elastic IP',
      successDescription: '200',
    })
    .input(
      v.partial(
        v.object({
          addressfamily: v.pipe(
            v.picklist(['inet4', 'inet6']),
            v.description('Elastic IP address family (default: :inet4)'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Elastic IP description'),
          ),
          healthcheck: v.pipe(ElasticIpHealthcheckSchema, v.description('Elastic IP healthcheck')),
          labels: v.pipe(LabelsSchema, v.description('Resource labels')),
        }),
      ),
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
    .output(v.partial(v.object({ zones: v.array(ZoneSchema) }))),
  getInstancePool: oc
    .route({
      method: 'GET',
      path: '/instance-pool',
      tags: ['instance-pool'],
      summary: 'List Instance Pools',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'instance-pools': v.array(InstancePoolSchema) }))),
  postInstancePool: oc
    .route({
      method: 'POST',
      path: '/instance-pool',
      tags: ['instance-pool'],
      summary: 'Create an Instance Pool',
      successDescription: '200',
    })
    .input(
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable application consistent snapshots')),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Instance Pool description'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual', 'none']),
            v.description(
              "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
            ),
          ),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Instance Pool Labels'))),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Security Groups'),
          ),
        ),
        'elastic-ips': v.optional(
          v.pipe(
            v.pipe(
              v.array(ElasticIpRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instances Elastic IPs'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Instance Pool name'),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instances type')),
        'min-available': v.optional(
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
              v.minValue(0n),
            ),
            v.description('Minimum number of running Instances'),
          ),
        ),
        'private-networks': v.optional(
          v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Pool Private Networks'),
          ),
        ),
        template: v.pipe(TemplateRefSchema, v.description('Instances template')),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Number of Instances'),
        ),
        'ssh-key': v.optional(v.pipe(SshKeyRefSchema, v.description('Instances SSH key'))),
        'instance-prefix': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description('Prefix to apply to Instances names (default: pool)'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instances Cloud-init user-data'),
          ),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Deploy Target to deploy Instances on')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instances disk size in GiB'),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.pipe(
              v.array(SshKeyRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instances SSH Keys'),
          ),
        ),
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
      v.object({
        name: v.string(),
        settings: v.optional(
          v.object({
            format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
            key: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded client key'),
              ),
            ),
            logline: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
                v.description('Custom syslog message format'),
              ),
            ),
            server: v.pipe(
              v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
              v.description('Rsyslog server IP address or hostname'),
            ),
            ca: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
            ),
            cert: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded client certificate'),
              ),
            ),
            tls: v.pipe(v.boolean(), v.description('Require TLS')),
            port: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(65535n),
              ),
              v.description('Rsyslog server port'),
            ),
            sd: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description('Structured data block for log message'),
              ),
            ),
            'max-message-size': v.optional(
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
                  v.minValue(2048n),
                  v.maxValue(2147483647n),
                ),
                v.description('Rsyslog max message size'),
              ),
            ),
          }),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ttl: v.optional(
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
              v.gtValue(0n),
            ),
            v.description(
              'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
            ),
          ),
        ),
        user: v.pipe(
          v.string(),
          v.description(
            'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
          ),
        ),
        groups: v.pipe(
          v.array(v.string()),
          v.description(
            'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ kubeconfig: v.string() }))),
  getDnsDomainDomainIdRecord: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{domain-id}/record',
      tags: ['record'],
      summary: 'List DNS domain records',
      successDescription: '200',
    })
    .input(
      v.object({
        'domain-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ 'dns-domain-records': v.array(DnsDomainRecordSchema) }))),
  postDnsDomainDomainIdRecord: oc
    .route({
      method: 'POST',
      path: '/dns-domain/{domain-id}/record',
      tags: ['record'],
      summary: 'Create DNS domain record',
      successDescription: '200',
    })
    .input(
      v.object({
        'domain-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.description('DNS domain record name')),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('DNS domain record type'),
        ),
        content: v.pipe(v.string(), v.description('DNS domain record content')),
        ttl: v.optional(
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
              v.minValue(0n),
            ),
            v.description('DNS domain record TTL'),
          ),
        ),
        priority: v.optional(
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
              v.minValue(0n),
            ),
            v.description('DNS domain record priority'),
          ),
        ),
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
    .output(v.partial(v.object({ certificate: v.string() }))),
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              grafana: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Grafana configuration values'),
              ),
            }),
          ),
        }),
      ),
    ),
  postEnvironmentalImpactEstimate: oc
    .route({
      method: 'POST',
      path: '/environmental-impact/estimate',
      summary: 'Return an estimate of the impact of a given usage',
      successDescription: 'Impact estimate',
    })
    .input(v.object({ sku: v.string(), metadata: v.optional(v.object({})) }))
    .output(v.object({ impact: v.record(v.string(), ImpactValueWithUnitSchema) })),
  getDeployTarget: oc
    .route({
      method: 'GET',
      path: '/deploy-target',
      tags: ['deploy-target'],
      summary: 'List Deploy Targets',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'deploy-targets': v.array(DeployTargetSchema) }))),
  getInstanceType: oc
    .route({
      method: 'GET',
      path: '/instance-type',
      tags: ['instance-type'],
      summary: 'List Compute instance Types',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'instance-types': v.array(InstanceTypeSchema) }))),
  getAiDeployment: oc
    .route({
      method: 'GET',
      path: '/ai/deployment',
      tags: ['deployment'],
      summary: 'List Deployments',
      description: 'List Deployments',
    })
    .input(v.object({ visibility: v.optional(v.string()) }))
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
      v.object({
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseRolesSchema),
  putBlockStorageIdAttach: oc
    .route({
      method: 'PUT',
      path: '/block-storage/{id}:attach',
      tags: ['block-storage'],
      summary: 'Attach block storage volume to an instance',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceRefSchema,
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SuccessResponseSchema),
  postDbaasPostgresNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-postgres/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS PostgreSQL migration',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaName: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{name}',
      tags: ['dbaas'],
      summary: 'Get a DBaaS Kafka service',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificate: v.pipe(
                  v.boolean(),
                  v.description('Enable certificate/SSL authentication'),
                ),
                sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
              }),
            ),
            v.description('Kafka authentication methods'),
          ),
        ),
        'kafka-rest-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
        ),
        'kafka-connect-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'schema-registry-settings': v.optional(JsonSchemaSchemaRegistrySchema),
        'kafka-rest-settings': v.optional(JsonSchemaKafkaRestSchema),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'kafka-connect-settings': v.optional(JsonSchemaKafkaConnectSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'kafka-settings': v.optional(JsonSchemaKafkaSchema),
        'schema-registry-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Schema-Registry service')),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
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
      v.object({
        name: DbaasServiceNameSchema,
        'authentication-methods': v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificate: v.pipe(
                  v.boolean(),
                  v.description('Enable certificate/SSL authentication'),
                ),
                sasl: v.pipe(v.boolean(), v.description('Enable SASL authentication')),
              }),
            ),
            v.description('Kafka authentication methods'),
          ),
        ),
        'kafka-rest-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Kafka-REST service')),
        ),
        'kafka-connect-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow clients to connect to kafka_connect from the public internet for service nodes that are in a project VPC or another type of private network',
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'schema-registry-settings': v.optional(JsonSchemaSchemaRegistrySchema),
        'kafka-rest-settings': v.optional(JsonSchemaKafkaRestSchema),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'kafka-connect-settings': v.optional(JsonSchemaKafkaConnectSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'kafka-settings': v.optional(JsonSchemaKafkaSchema),
        'schema-registry-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Schema-Registry service')),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Kafka major version')),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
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
    .input(v.object({ name: v.string() }))
    .output(OperationSchema),
  putInstanceIdResetPassword: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:reset-password',
      tags: ['instance'],
      summary: 'Reset a compute instance password',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        name: DbaasServiceNameSchema,
        id: v.optional(DbaasKafkaAclIdSchema),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Kafka username or username pattern'),
        ),
        resource: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Kafka Schema Registry name or pattern'),
        ),
        permission: v.pipe(
          v.picklist(['schema_registry_read', 'schema_registry_write']),
          v.description('Kafka Schema Registry permission'),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Static IP address lease for the corresponding network interface'),
          ),
        ),
        instance: v.optional(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Instance ID'),
            ),
          }),
        ),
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
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ routes: v.array(ListRouteEntrySchema) }))),
  getSksClusterIdNodepoolSksNodepoolId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}/nodepool/{sks-nodepool-id}',
      tags: ['nodepool'],
      summary: 'Retrieve SKS Nodepool details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.maxLength(8),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Nodepool description')),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description(
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
            ),
          ),
        ),
        labels: v.optional(SksNodepoolLabelsSchema),
        taints: v.optional(SksNodepoolTaintsSchema),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Security Groups'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Nodepool name, lowercase only'),
          ),
        ),
        'instance-type': v.optional(InstanceTypeRefSchema),
        'private-networks': v.optional(
          v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Private Networks'),
          ),
        ),
        'kubelet-image-gc': v.optional(KubeletImageGcSchema),
        'instance-prefix': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description(
              'Prefix to apply to managed instances names (default: pool), lowercase only',
            ),
          ),
        ),
        'deploy-target': v.optional(DeployTargetRefSchema),
        'disk-size': v.optional(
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
              v.minValue(20n),
              v.maxValue(51200n),
            ),
            v.description('Nodepool instances disk size in GiB'),
          ),
        ),
        'nvidia-mig-profiles': v.optional(NvidiaMigProfilesSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getBlockStorageSnapshotId: oc
    .route({
      method: 'GET',
      path: '/block-storage-snapshot/{id}',
      tags: ['block-storage'],
      summary: 'Retrieve block storage snapshot details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Snapshot name'),
          ),
        ),
        labels: v.optional(LabelsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication': v.optional(v.boolean()),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(
      v.partial(v.object({ 'external-integrations': v.array(DbaasExternalIntegrationSchema) })),
    ),
  getDbaasExternalIntegrationIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-integration/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS external integration',
      successDescription: '200',
    })
    .input(
      v.object({
        'integration-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DbaasExternalIntegrationSchema),
  getInstancePoolId: oc
    .route({
      method: 'GET',
      path: '/instance-pool/{id}',
      tags: ['instance-pool'],
      summary: 'Retrieve Instance Pool details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable application consistent snapshots')),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(AntiAffinityGroupRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Instance Pool description'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description('Determines public IP assignment of the Instances.'),
          ),
        ),
        labels: v.optional(LabelsSchema),
        'security-groups': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(SecurityGroupRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Security Groups'),
          ),
        ),
        'elastic-ips': v.optional(
          v.pipe(v.nullable(v.array(ElasticIpRefSchema)), v.description('Instances Elastic IPs')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance Pool name'),
          ),
        ),
        'instance-type': v.optional(InstanceTypeRefSchema),
        'min-available': v.optional(
          v.pipe(
            v.nullable(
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
              ),
            ),
            v.description('Minimum number of running Instances'),
          ),
        ),
        'private-networks': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(PrivateNetworkRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instance Pool Private Networks'),
          ),
        ),
        template: v.optional(TemplateRefSchema),
        'ssh-key': v.optional(SshKeyRefSchema),
        'instance-prefix': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Prefix to apply to Instances names (default: pool)'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instances Cloud-init user-data'),
          ),
        ),
        'deploy-target': v.optional(DeployTargetRefSchema),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
        'disk-size': v.optional(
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
              v.minValue(10n),
              v.maxValue(51200n),
            ),
            v.description('Instances disk size in GiB'),
          ),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(SshKeyRefSchema),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description('Instances SSH keys'),
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.partial(
        v.object({
          'endpoint-types': v.array(
            v.partial(
              v.object({
                type: EnumExternalEndpointTypesSchema,
                'service-types': v.array(v.string()),
                title: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
  getAiApiKeyId: oc
    .route({
      method: 'GET',
      path: '/ai/api-key/{id}',
      tags: ['ai-api-key'],
      summary: '[BETA] Get AI API Key',
      description: 'Get AI API key metadata',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetAiApiKeyResponseSchema),
  deleteAiApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/ai/api-key/{id}',
      tags: ['ai-api-key'],
      summary: '[BETA] Delete AI API Key',
      description: 'Delete AI API key',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9](?:[A-Za-z0-9 _'()-]*[A-Za-z0-9])?$/),
              v.minCodePoints(1),
              v.maxCodePoints(50),
            ),
            v.description('Human-readable name for the AI API key'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description("Key scope: 'public' for all deployments, or a specific deployment UUID"),
          ),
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
    .output(v.partial(v.object({ 'private-networks': v.array(PrivateNetworkSchema) }))),
  postPrivateNetwork: oc
    .route({
      method: 'POST',
      path: '/private-network',
      tags: ['private-network'],
      summary: 'Create a Private Network',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Private Network name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Private Network description'),
          ),
        ),
        netmask: v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
        ),
        'start-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
        ),
        'end-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        options: v.optional(v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options'))),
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
    .output(v.partial(v.object({ vpcs: v.array(ListVpcEntrySchema) }))),
  postVpc: oc
    .route({
      method: 'POST',
      path: '/vpc',
      tags: ['vpc-management'],
      summary: '[BETA] Create a VPC',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('VPC name'),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('VPC description')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'rescue-profile': v.optional(
          v.pipe(
            v.picklist(['netboot-efi', 'netboot']),
            v.description(
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SecurityGroupSchema),
  deleteSecurityGroupId: oc
    .route({
      method: 'DELETE',
      path: '/security-group/{id}',
      tags: ['security-group'],
      summary: 'Delete a Security Group',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteDbaasClickhouseServiceNameRoleRoleUuid: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{service-name}/role/{role-uuid}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      successDescription: '200',
    })
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'role-uuid': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        authority: v.picklist(['control-plane', 'aggregation', 'kubelet']),
      }),
    )
    .output(v.partial(v.object({ cacert: v.string() }))),
  postSnapshotIdExport: oc
    .route({
      method: 'POST',
      path: '/snapshot/{id}:export',
      tags: ['snapshot'],
      summary: 'Export a Snapshot',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getAiDeploymentId: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Get Deployment',
      description: 'Get Deployment details',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetDeploymentResponseSchema),
  deleteAiDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/ai/deployment/{id}',
      tags: ['deployment'],
      summary: 'Delete Deployment',
      description: 'Delete Deployment',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'inference-engine-version': v.optional(InferenceEngineVersionSchema),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Deployment name')),
        ),
        'inference-engine-parameters': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Optional extra inference engine server CLI args'),
          ),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'rotation-period': v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(90), v.maxValue(2560)), 365),
            v.description('The number of days between each automatic key rotation.'),
          ),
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
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'subnet-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ routes: v.array(ListRouteEntrySchema) }))),
  postVpcVpcIdSubnetSubnetIdRoute: oc
    .route({
      method: 'POST',
      path: '/vpc/{vpc-id}/subnet/{subnet-id}/route',
      tags: ['vpc-route'],
      summary: '[BETA] Create a route',
      successDescription: '200',
    })
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'subnet-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Route description')),
        ),
        destination: v.pipe(v.string(), v.description('Route destination CIDR')),
        target: v.pipe(v.string(), v.description('Route target')),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('description'),
      }),
    )
    .output(OperationSchema),
  getQuotaEntity: oc
    .route({
      method: 'GET',
      path: '/quota/{entity}',
      tags: ['quotas'],
      summary: 'Retrieve Resource Quota',
      successDescription: '200',
    })
    .input(v.object({ entity: v.string() }))
    .output(QuotaSchema),
  getVpcVpcIdSubnet: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet',
      tags: ['vpc-subnet'],
      summary: '[BETA] List Subnets',
      successDescription: '200',
    })
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ subnets: v.array(ListSubnetEntrySchema) }))),
  postVpcVpcIdSubnet: oc
    .route({
      method: 'POST',
      path: '/vpc/{vpc-id}/subnet',
      tags: ['vpc-subnet'],
      summary: '[BETA] Create a Subnet',
      successDescription: '200',
    })
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Subnet name'),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Subnet description')),
        ),
        labels: v.optional(LabelsSchema),
        addressfamily: v.pipe(v.literal('inet4'), v.description('Subnet address family')),
        'address-space': v.pipe(v.literal('private'), v.description('Subnet address space')),
        'ipv4-block': v.optional(v.pipe(v.string(), v.description('Subnet ipv4 CIDR'))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(SksClusterDeprecatedResourceSchema)),
  getBlockStorageId: oc
    .route({
      method: 'GET',
      path: '/block-storage/{id}',
      tags: ['block-storage'],
      summary: 'Retrieve block storage volume details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Volume name'),
          ),
        ),
        labels: v.optional(LabelsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteDbaasOpensearchServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-opensearch/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS OpenSearch user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  getDbaasExternalEndpointPrometheusEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-prometheus/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get Prometheus external integration endpoint settings',
      successDescription: '200',
    })
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.partial(
            v.object({
              'basic-auth-password': v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
                v.description('Prometheus basic authentication password'),
              ),
              'basic-auth-username': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9\-@_]{5,32}$/),
                  v.minCodePoints(5),
                  v.maxCodePoints(32),
                ),
                v.description('Prometheus basic authentication username'),
              ),
            }),
          ),
        ),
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
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Snapshot name'),
          ),
        ),
        labels: v.optional(LabelsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceSchema,
      }),
    )
    .output(OperationSchema),
  getPrivateNetworkId: oc
    .route({
      method: 'GET',
      path: '/private-network/{id}',
      tags: ['private-network'],
      summary: 'Retrieve Private Network details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Private Network name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Private Network description'),
          ),
        ),
        netmask: v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
        ),
        'start-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
        ),
        'end-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
        ),
        labels: v.optional(LabelsSchema),
        options: v.optional(PrivateNetworkOptionsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.picklist(['description', 'labels']),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'instance-type': InstanceTypeRefSchema,
      }),
    )
    .output(OperationSchema),
  getApiKey: oc
    .route({
      method: 'GET',
      path: '/api-key',
      tags: ['api-key'],
      summary: 'List API keys',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'api-keys': v.array(IamApiKeySchema) }))),
  postApiKey: oc
    .route({
      method: 'POST',
      path: '/api-key',
      tags: ['api-key'],
      summary: 'Create a new API key',
      successDescription: '200',
    })
    .input(
      v.object({
        'role-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('IAM API Key Role ID'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('IAM API Key Name'),
        ),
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
      v.partial(v.object({ 'block-storage-snapshots': v.array(BlockStorageSnapshotSchema) })),
    ),
  getDnsDomain: oc
    .route({
      method: 'GET',
      path: '/dns-domain',
      tags: ['domain'],
      summary: 'List DNS domains',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'dns-domains': v.array(DnsDomainSchema) }))),
  postDnsDomain: oc
    .route({
      method: 'POST',
      path: '/dns-domain',
      tags: ['domain'],
      summary: 'Create DNS domain',
      successDescription: '200',
    })
    .input(
      v.pipe(
        v.partial(v.object({ 'unicode-name': v.pipe(v.string(), v.description('Domain name')) })),
        v.description('DNS Domain'),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getDnsDomainDomainIdRecordRecordId: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{domain-id}/record/{record-id}',
      tags: ['record'],
      summary: 'Retrieve DNS domain record details',
      successDescription: '200',
    })
    .input(
      v.object({
        'domain-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'record-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'domain-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'record-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('DNS domain record name'))),
        content: v.optional(v.pipe(v.string(), v.description('DNS domain record content'))),
        ttl: v.optional(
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
              v.gtValue(0n),
            ),
            v.description('DNS domain record TTL'),
          ),
        ),
        priority: v.optional(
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
              v.gtValue(0n),
            ),
            v.description('DNS domain record priority'),
          ),
        ),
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
    .input(
      v.object({
        'domain-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'record-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postDbaasKafkaServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-kafka/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS Kafka user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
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
    .input(
      v.object({
        'integration-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ settings: DbaasIntegrationSettingsDatadogSchema }))),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-integration-settings-datadog/{integration-id}',
      tags: ['dbaas'],
      description: '[BETA] Manage Datadog integration settings',
      successDescription: '200',
    })
    .input(
      v.object({
        'integration-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(DbaasIntegrationSettingsDatadogSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceSchema,
      }),
    )
    .output(OperationSchema),
  getSnapshotId: oc
    .route({
      method: 'GET',
      path: '/snapshot/{id}',
      tags: ['snapshot'],
      summary: 'Retrieve Snapshot details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SnapshotSchema),
  deleteSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/snapshot/{id}',
      tags: ['snapshot'],
      summary: 'Delete a Snapshot',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        size: v.pipe(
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
          ),
          v.description('Number of instances'),
        ),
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              mysql: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('mysql.conf configuration values'),
              ),
            }),
          ),
        }),
      ),
    ),
  putSksClusterIdUpgradeServiceLevel: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/upgrade-service-level',
      tags: ['cluster'],
      summary: 'Upgrade a SKS cluster to pro',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              valkey: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Valkey configuration values'),
              ),
            }),
          ),
        }),
      ),
    ),
  getApiKeyId: oc
    .route({
      method: 'GET',
      path: '/api-key/{id}',
      tags: ['api-key'],
      summary: 'Get API key',
      successDescription: '200',
    })
    .input(v.object({ id: v.string() }))
    .output(IamApiKeySchema),
  deleteApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api-key/{id}',
      tags: ['api-key'],
      summary: 'Delete an API key',
      successDescription: '200',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'service-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('description'),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasDatabaseNameSchema,
        'lc-collate': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Default string sort order (LC_COLLATE) for PostgreSQL database'),
          ),
        ),
        'lc-ctype': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('Default character classification (LC_CTYPE) for PostgreSQL database'),
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              thanos: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Thanos configuration values'),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'flow-direction': v.pipe(
          v.picklist(['ingress', 'egress']),
          v.description('Network flow direction to match'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Security Group rule description'),
          ),
        ),
        network: v.optional(v.pipe(v.string(), v.description('CIDR-formatted network allowed'))),
        'security-group': v.optional(SecurityGroupResourceSchema),
        protocol: v.pipe(
          v.picklist(['tcp', 'esp', 'icmp', 'udp', 'gre', 'ah', 'ipip', 'icmpv6']),
          v.description('Network protocol'),
        ),
        icmp: v.optional(
          v.pipe(
            v.partial(
              v.object({
                code: v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(-1n),
                    v.maxValue(254n),
                  ),
                ),
                type: v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(-1n),
                    v.maxValue(254n),
                  ),
                ),
              }),
            ),
            v.description('ICMP details (default: -1 (ANY))'),
          ),
        ),
        'start-port': v.optional(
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
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('Start port of the range'),
          ),
        ),
        'end-port': v.optional(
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
              v.minValue(1n),
              v.maxValue(65535n),
            ),
            v.description('End port of the range'),
          ),
        ),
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              clickhouse: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('ClickHouse configuration values'),
              ),
            }),
          ),
        }),
      ),
    ),
  postDbaasOpensearchServiceNameUser: oc
    .route({
      method: 'POST',
      path: '/dbaas-opensearch/{service-name}/user',
      tags: ['dbaas'],
      summary: 'Create a DBaaS OpenSearch user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
      v.partial(v.object({ 'dbaas-integration-types': v.array(DbaasIntegrationTypeSchema) })),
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
    .input(v.object({ period: v.string() }))
    .output(EnvImpactReportSchema),
  deleteDbaasPostgresServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-postgres/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS Postgres user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(OperationSchema),
  putInstanceIdAddProtection: oc
    .route({
      method: 'PUT',
      path: '/instance/{id}:add-protection',
      tags: ['instance'],
      summary: 'Set instance destruction protection',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'allow-replication': v.optional(v.boolean()),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('IAM Role description'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('IAM Role permissions'),
          ),
        ),
        labels: v.optional(LabelsSchema),
        'max-session-ttl': v.optional(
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
              v.gtValue(0n),
            ),
            v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
          ),
        ),
        'assume-role-policy': v.optional(IamAssumeRolePolicySchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteInstanceIdField: oc
    .route({
      method: 'DELETE',
      path: '/instance/{id}/{field}',
      tags: ['instance'],
      summary: 'Reset Instance field',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('labels'),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.picklist([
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        name: DbaasServiceNameSchema,
        id: v.optional(DbaasKafkaAclIdSchema),
        username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Kafka username or username pattern'),
        ),
        topic: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(249)),
          v.description('Kafka topic name or pattern'),
        ),
        permission: v.pipe(
          v.picklist(['admin', 'read', 'readwrite', 'write']),
          v.description('Kafka permission'),
        ),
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
    .output(v.partial(v.object({ snapshots: v.array(SnapshotSchema) }))),
  getOperationId: oc
    .route({
      method: 'GET',
      path: '/operation/{id}',
      tags: ['operation'],
      summary: 'Retrieve Operation details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getDnsDomainIdZone: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{id}/zone',
      tags: ['domain'],
      summary: 'Retrieve DNS domain zone file',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ 'zone-file': v.string() }))),
  postDbaasExternalEndpointOpensearchName: oc
    .route({
      method: 'POST',
      path: '/dbaas-external-endpoint-opensearch/{name}',
      tags: ['dbaas'],
      description: '[BETA] Create OpenSearch Logs external integration endpoint',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.string(),
        settings: v.optional(
          v.object({
            ca: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
              v.description('OpenSearch connection URL'),
            ),
            'index-prefix': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(1000),
              ),
              v.description('OpenSearch index prefix'),
            ),
            'index-days-max': v.optional(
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
                  v.minValue(1n),
                  v.maxValue(10000n),
                ),
                v.description('Maximum number of days of logs to keep'),
              ),
            ),
            timeout: v.optional(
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
                  v.minValue(10n),
                  v.maxValue(120n),
                ),
                v.description('OpenSearch request timeout limit'),
              ),
            ),
          }),
        ),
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
      v.object({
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cidr: v.pipe(v.string(), v.description('CIDR-formatted network to remove')),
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
      v.object({
        'service-name': v.string(),
        limit: v.optional(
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
              v.minValue(1n),
              v.maxValue(500n),
            ),
            v.description('How many log entries to receive at most, up to 500 (default: 100)'),
          ),
        ),
        'sort-order': v.optional(EnumSortOrderSchema),
        offset: v.optional(v.pipe(v.string(), v.description('Opaque offset identifier'))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'encryption-context': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The exact Base64-encoded Additional Authenticated Data (AAD) used during encryption to verify data integrity.',
            ),
          ),
        ),
        ciphertext: v.pipe(
          v.string(),
          v.description('The Base64-encoded ciphertext payload to be decrypted.'),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TemplateSchema),
  postTemplateId: oc
    .route({
      method: 'POST',
      path: '/template/{id}',
      tags: ['template'],
      summary: 'Copy a Template from a zone to another',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'target-zone': ZoneSchema,
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template name'),
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Template Description')),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  putDbaasPostgresNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-postgres/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate PostgreSQL maintenance update',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasGrafanaServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-grafana/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Grafana user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserGrafanaSecretsSchema),
  putUserId: oc
    .route({
      method: 'PUT',
      path: '/user/{id}',
      tags: ['user'],
      summary: "Update a User's IAM role",
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        role: v.optional(IamRoleSchema),
      }),
    )
    .output(OperationSchema),
  deleteUserId: oc
    .route({
      method: 'DELETE',
      path: '/user/{id}',
      tags: ['user'],
      summary: 'Delete User',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getReverseDnsInstanceId: oc
    .route({
      method: 'GET',
      path: '/reverse-dns/instance/{id}',
      tags: ['reverse-dns'],
      summary: 'Query the PTR DNS records for an instance',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'domain-name': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253))),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instances: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  putSksClusterIdRotateCsiCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-csi-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale CSI credentials',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceSchema,
      }),
    )
    .output(OperationSchema),
  getDbaasClickhouseServiceNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/acl-config',
      tags: ['dbaas'],
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
    .output(DbaasClickhouseAclConfigSchema),
  getDbaasClickhouseServiceNameUser: oc
    .route({
      method: 'GET',
      path: '/dbaas-clickhouse/{service-name}/user',
      tags: ['dbaas'],
      summary: '[BETA] List DBaaS ClickHouse users',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
        roles: v.optional(
          v.pipe(
            v.array(DbaasClickhouseUserRoleInputSchema),
            v.description('ClickHouse roles to grant to the user'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'sks-nodepool-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instances: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SuccessResponseSchema),
  deleteDbaasKafkaNameSchemaRegistryAclConfigAclId: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-kafka/{name}/schema-registry/acl-config/{acl-id}',
      tags: ['dbaas'],
      summary: 'Delete a Kafka ACL entry',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
    .output(OperationSchema),
  getDnsDomainId: oc
    .route({
      method: 'GET',
      path: '/dns-domain/{id}',
      tags: ['domain'],
      summary: 'Retrieve DNS domain details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DnsDomainSchema),
  deleteDnsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/dns-domain/{id}',
      tags: ['domain'],
      summary: 'Delete DNS Domain',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Volume size in GiB'),
        ),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(v.object({ 'service-type-name': v.string() }))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cidr: v.pipe(v.string(), v.description('CIDR-formatted network to add')),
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
      v.object({
        name: v.string(),
        settings: v.optional(
          v.object({
            'datadog-api-key': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9]{1,256}$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
              v.description('Datadog API key'),
            ),
            site: v.pipe(
              EnumDatadogSiteSchema,
              v.description('Datadog intake site. Defaults to datadoghq.com'),
            ),
            'datadog-tags': v.optional(
              v.pipe(v.array(DbaasDatadogTagSchema), v.description('Custom tags provided by user')),
            ),
            'disable-consumer-stats': v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-check-instances': v.optional(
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
                  v.minValue(1n),
                  v.maxValue(100n),
                ),
                v.description(
                  'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-stats-timeout': v.optional(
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
                  v.minValue(2n),
                  v.maxValue(300n),
                ),
                v.description(
                  'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'max-partition-contexts': v.optional(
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
                  v.minValue(200n),
                  v.maxValue(200000n),
                ),
                v.description(
                  'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
                ),
              ),
            ),
          }),
        ),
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetModelResponseSchema),
  deleteAiModelId: oc
    .route({
      method: 'DELETE',
      path: '/ai/model/{id}',
      tags: ['model'],
      summary: 'Delete Model',
      description: 'Delete Model',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getSosBucketsUsage: oc
    .route({
      method: 'GET',
      path: '/sos-buckets-usage',
      tags: ['sos'],
      summary: 'List SOS Buckets Usage',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'sos-buckets-usage': v.array(SosBucketUsageSchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        template: v.optional(TemplateRefSchema),
        'disk-size': v.optional(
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
              v.minValue(10n),
              v.maxValue(51200n),
            ),
            v.description('Instance disk size in GiB'),
          ),
        ),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserMysqlSecretsSchema),
  getSshKeyName: oc
    .route({
      method: 'GET',
      path: '/ssh-key/{name}',
      tags: ['ssh-key'],
      summary: 'Retrieve SSH key details',
      successDescription: '200',
    })
    .input(v.object({ name: v.string() }))
    .output(SshKeySchema),
  deleteSshKeyName: oc
    .route({
      method: 'DELETE',
      path: '/ssh-key/{name}',
      tags: ['ssh-key'],
      summary: 'Delete a SSH key',
      successDescription: '200',
    })
    .input(v.object({ name: v.string() }))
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
      v.object({
        'service-name': v.string(),
        period: v.optional(
          v.pipe(
            v.picklist(['hour', 'week', 'year', 'month', 'day']),
            v.description('Metrics time period (default: hour)'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ metrics: v.object({}) }))),
  getDeployTargetId: oc
    .route({
      method: 'GET',
      path: '/deploy-target/{id}',
      tags: ['deploy-target'],
      summary: 'Retrieve Deploy Target details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeployTargetSchema),
  putElasticIpIdDetach: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}:detach',
      tags: ['elastic-ip'],
      summary: 'Detach a Compute instance from an Elastic IP',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceRefSchema,
      }),
    )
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
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Kafka user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'subnet-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'encryption-context': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Base64-encoded bytes to be used as the Additional Authenticated Data (AAD) for encryption integrity.',
            ),
          ),
        ),
        plaintext: v.pipe(
          v.string(),
          v.description('The Base64-encoded plaintext data you wish to encrypt.'),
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
      v.object({
        service: DbaasServiceNameSchema,
        'source-service-uri': v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
          ),
        ),
        method: v.optional(EnumMigrationMethodSchema),
        'ignore-dbs': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          ),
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
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.object({
            'datadog-api-key': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9]{1,256}$/),
                v.minCodePoints(1),
                v.maxCodePoints(256),
              ),
              v.description('Datadog API key'),
            ),
            site: v.optional(
              v.pipe(
                EnumDatadogSiteSchema,
                v.description('Datadog intake site. Defaults to datadoghq.com'),
              ),
            ),
            'datadog-tags': v.optional(
              v.pipe(v.array(DbaasDatadogTagSchema), v.description('Custom tags provided by user')),
            ),
            'disable-consumer-stats': v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-check-instances': v.optional(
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
                  v.minValue(1n),
                  v.maxValue(100n),
                ),
                v.description(
                  'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'kafka-consumer-stats-timeout': v.optional(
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
                  v.minValue(2n),
                  v.maxValue(300n),
                ),
                v.description(
                  'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
                ),
              ),
            ),
            'max-partition-contexts': v.optional(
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
                  v.minValue(200n),
                  v.maxValue(200000n),
                ),
                v.description(
                  'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
                ),
              ),
            ),
          }),
        ),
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
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Load Balancer Service name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Load Balancer Service description'),
          ),
        ),
        'instance-pool': InstancePoolSchema,
        protocol: v.pipe(v.picklist(['tcp', 'udp']), v.description('Network traffic protocol')),
        strategy: v.pipe(
          v.picklist(['round-robin', 'maglev-hash', 'source-hash']),
          v.description('Load balancing strategy'),
        ),
        port: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description("Port exposed on the Load Balancer's public IP"),
        ),
        'target-port': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(65535n),
          ),
          v.description(
            'Port on which the network traffic will be forwarded to on the receiving instance',
          ),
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
    .output(v.partial(v.object({ 'ssh-keys': v.array(SshKeySchema) }))),
  postSshKey: oc
    .route({
      method: 'POST',
      path: '/ssh-key',
      tags: ['ssh-key'],
      summary: 'Import SSH key',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)),
          v.description('SSH key name'),
        ),
        'public-key': v.pipe(v.string(), v.description('Public key value')),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template name'),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Template description')),
        ),
        'default-user': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template default user'),
          ),
        ),
        'ssh-key-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable SSH key-based login in the template')),
        ),
        'password-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable password-based login in the template')),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserClickhouseSecretsSchema),
  getSksCluster: oc
    .route({
      method: 'GET',
      path: '/sks-cluster',
      tags: ['cluster'],
      summary: 'List SKS clusters',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'sks-clusters': v.array(SksClusterSchema) }))),
  postSksCluster: oc
    .route({
      method: 'POST',
      path: '/sks-cluster',
      tags: ['cluster'],
      summary: 'Create an SKS cluster',
      successDescription: '200',
    })
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Cluster description'),
          ),
        ),
        labels: v.optional(v.pipe(SksClusterLabelsSchema, v.description('Cluster Labels'))),
        cni: v.optional(v.pipe(v.picklist(['calico', 'cilium']), v.description('Cluster CNI'))),
        'auto-upgrade': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable auto upgrade of the control plane to the latest patch version available',
            ),
          ),
        ),
        networking: v.optional(
          v.pipe(NetworkingSchema, v.description('Cluster networking configuration')),
        ),
        oidc: v.optional(v.pipe(SksOidcSchema, v.description('Cluster OpenID configmap'))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Cluster name'),
        ),
        'create-default-security-group': v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Creates an ad-hoc security group based on the choice of the selected CNI',
            ),
          ),
        ),
        'enable-kube-proxy': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
            ),
          ),
        ),
        level: v.pipe(v.picklist(['starter', 'pro']), v.description('Cluster service level')),
        'feature-gates': v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'A list of Kubernetes-only Alpha features to enable for API server component',
            ),
          ),
        ),
        addons: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'exoscale-cloud-controller',
                  'exoscale-container-storage-interface',
                  'metrics-server',
                  'karpenter',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Cluster addons'),
          ),
        ),
        audit: v.optional(
          v.pipe(SksAuditCreateSchema, v.description('Kubernetes Audit Log Configuration')),
        ),
        version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        name: v.string(),
        settings: v.optional(
          v.partial(
            v.object({
              'basic-auth-password': v.pipe(
                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(64)),
                v.description('Prometheus basic authentication password'),
              ),
              'basic-auth-username': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[a-z0-9\-@_]{5,32}$/),
                  v.minCodePoints(5),
                  v.maxCodePoints(32),
                ),
                v.description('Prometheus basic authentication username'),
              ),
            }),
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ url: v.string(), host: v.string(), path: v.string() }))),
  getDbaasIntegrationId: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration/{id}',
      tags: ['dbaas'],
      description: '[BETA] Get a DBaaS Integration',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.pipe(v.object({}), v.description('Integration settings')),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  putElasticIpIdAttach: oc
    .route({
      method: 'PUT',
      path: '/elastic-ip/{id}:attach',
      tags: ['elastic-ip'],
      summary: 'Attach a Compute instance to an Elastic IP',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: InstanceRefSchema,
      }),
    )
    .output(OperationSchema),
  getSksClusterId: oc
    .route({
      method: 'GET',
      path: '/sks-cluster/{id}',
      tags: ['cluster'],
      summary: 'Retrieve SKS cluster details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Cluster description'),
          ),
        ),
        labels: v.optional(SksClusterLabelsSchema),
        'auto-upgrade': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable auto upgrade of the control plane to the latest patch version available',
            ),
          ),
        ),
        oidc: v.optional(SksOidcSchema),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Cluster name'),
          ),
        ),
        'enable-operators-ca': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
            ),
          ),
        ),
        'feature-gates': v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description(
              'A list of Kubernetes-only Alpha features to enable for API server component',
            ),
          ),
        ),
        addons: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'exoscale-cloud-controller',
                  'exoscale-container-storage-interface',
                  'metrics-server',
                  'karpenter',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Cluster addons'),
          ),
        ),
        audit: v.optional(SksAuditUpdateSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getQuota: oc
    .route({
      method: 'GET',
      path: '/quota',
      tags: ['quotas', 'ccm'],
      summary: 'List Organization Quotas',
      successDescription: '200',
    })
    .output(v.partial(v.object({ quotas: v.array(QuotaSchema) }))),
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: oc
    .route({
      method: 'GET',
      path: '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
      tags: ['dbaas'],
      description: '[BETA] Get DBaaS integration settings',
      successDescription: '200',
    })
    .input(
      v.object({
        'integration-type': v.string(),
        'source-type': v.string(),
        'dest-type': v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          settings: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description(
              'The JSON schema representing the settings for the given integration type, source, and destination service types.',
            ),
          ),
        }),
      ),
    ),
  getDbaasThanosServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-thanos/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Thanos user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserThanosSecretsSchema),
  deleteDbaasClickhouseServiceNameUserUserUuid: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-clickhouse/{service-name}/user/{user-uuid}',
      tags: ['dbaas'],
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      successDescription: '200',
    })
    .input(
      v.object({
        'service-name': DbaasServiceNameSchema,
        'user-uuid': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              pg: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('postgresql.conf configuration values'),
              ),
              pglookout: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('PGLookout settings'),
              ),
              pgbouncer: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('PGBouncer connection pooling settings'),
              ),
              timescaledb: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('TimescaleDB extension configuration values'),
              ),
            }),
          ),
        }),
      ),
    ),
  getElasticIpId: oc
    .route({
      method: 'GET',
      path: '/elastic-ip/{id}',
      tags: ['elastic-ip'],
      summary: 'Retrieve Elastic IP details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Elastic IP description')),
        ),
        healthcheck: v.optional(ElasticIpHealthcheckSchema),
        labels: v.optional(LabelsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.record(v.string(), v.any())),
  getDbaasValkeyName: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{name}',
      tags: ['dbaas'],
      description: 'Get a DBaaS Valkey service',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        'valkey-settings': v.optional(JsonSchemaValkeySchema),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'fork-from-service': v.optional(DbaasServiceNameSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
        ),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Valkey major version')),
        ),
        'valkey-settings': v.optional(JsonSchemaValkeySchema),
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
    .input(v.object({ name: v.string() }))
    .output(OperationSchema),
  getInstanceId: oc
    .route({
      method: 'GET',
      path: '/instance/{id}',
      tags: ['instance'],
      summary: 'Retrieve Compute instance details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance name'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instance Cloud-init user-data (base64 encoded)'),
          ),
        ),
        'public-ip-assignment': v.optional(PublicIpAssignmentSchema),
        labels: v.optional(LabelsSchema),
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable/Disable Application Consistent Snapshot for Instance'),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postDbaasMysqlNameMigrationStop: oc
    .route({
      method: 'POST',
      path: '/dbaas-mysql/{name}/migration/stop',
      tags: ['dbaas'],
      summary: 'Stop a DBaaS MySQL migration',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getVpcVpcIdSubnetId: oc
    .route({
      method: 'GET',
      path: '/vpc/{vpc-id}/subnet/{id}',
      tags: ['vpc-subnet'],
      summary: '[BETA] Retrieve Subnet details',
      successDescription: '200',
    })
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description('Subnet name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
            v.description('Subnet description'),
          ),
        ),
        labels: v.optional(LabelsSchema),
        'ipv4-block': v.optional(v.pipe(v.nullable(v.string()), v.description('Subnet CIDR'))),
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
    .input(
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EmptySchema),
  getDbaasExternalEndpoints: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoints',
      tags: ['dbaas'],
      description: '[BETA] List available external endpoints for integrations',
      successDescription: '200',
    })
    .output(v.partial(v.object({ 'dbaas-endpoints': v.array(DbaasExternalEndpointSchema) }))),
  putDbaasKafkaNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-kafka/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Kafka maintenance update',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  putSksClusterIdRotateCcmCredentials: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-ccm-credentials',
      tags: ['cluster'],
      summary: 'Rotate Exoscale CCM credentials',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
        'database-name': v.optional(DbaasDatabaseNameSchema),
        mode: v.optional(EnumPgPoolModeSchema),
        size: v.optional(DbaasPgPoolSizeSchema),
        username: v.optional(DbaasPgPoolUsernameSchema),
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
      v.object({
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
        'thanos-settings': v.optional(JsonSchemaThanosSchema),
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
        ),
        'thanos-settings': v.optional(JsonSchemaThanosSchema),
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'default-service-strategy': v.pipe(
          v.picklist(['allow', 'deny']),
          v.description('IAM default service strategy'),
        ),
        services: v.pipe(
          v.record(v.string(), IamServicePolicySchema),
          v.description('IAM services'),
        ),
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
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(DbaasMigrationStatusSchema),
  deleteDbaasMysqlServiceNameUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/dbaas-mysql/{service-name}/user/{username}',
      tags: ['dbaas'],
      summary: 'Delete a DBaaS MySQL user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ nodepool: v.string() }))),
  getLoadBalancerId: oc
    .route({
      method: 'GET',
      path: '/load-balancer/{id}',
      tags: ['network-load-balancer'],
      summary: 'Retrieve Load Balancer details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Load Balancer name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Load Balancer description'),
          ),
        ),
        labels: v.optional(LabelsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        'vpc-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'subnet-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
      v.object({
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
      v.object({
        visibility: v.optional(v.picklist(['private', 'public'])),
        family: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ templates: v.array(TemplateSchema) }))),
  postTemplate: oc
    .route({
      method: 'POST',
      path: '/template',
      tags: ['template'],
      summary: 'Register a Template',
      successDescription: '200',
    })
    .input(
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Template with support for Application Consistent Snapshots'),
          ),
        ),
        maintainer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template maintainer'),
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Template description')),
        ),
        'ssh-key-enabled': v.pipe(v.boolean(), v.description('Enable SSH key-based login')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template name'),
        ),
        'default-user': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template default user'),
          ),
        ),
        size: v.optional(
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
              v.gtValue(0n),
            ),
            v.description('Template size'),
          ),
        ),
        'password-enabled': v.pipe(v.boolean(), v.description('Enable password-based login')),
        build: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template build'),
          ),
        ),
        checksum: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Template MD5 checksum'),
        ),
        'boot-mode': v.optional(
          v.pipe(v.picklist(['legacy', 'uefi']), v.description('Boot mode (default: legacy)')),
        ),
        url: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Template source URL')),
        version: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template version'),
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getEnvironmentalImpactReport: oc
    .route({
      method: 'GET',
      path: '/environmental-impact/report',
      summary: 'Return an environmental impact report for the given period',
      successDescription: 'Environmental impact report',
    })
    .input(v.object({ from: v.optional(v.string()), to: v.optional(v.string()) }))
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              kafka: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Kafka broker configuration values'),
              ),
              'kafka-connect': v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Kafka Connect configuration values'),
              ),
              'kafka-rest': v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Kafka REST configuration'),
              ),
              'schema-registry': v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('Schema Registry configuration'),
              ),
            }),
          ),
        }),
      ),
    ),
  getDbaasPostgresServiceNameUserUsernamePasswordReveal: oc
    .route({
      method: 'GET',
      path: '/dbaas-postgres/{service-name}/user/{username}/password/reveal',
      tags: ['dbaas'],
      summary: 'Reveal the secrets of a DBaaS Postgres user',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
      v.partial(
        v.object({
          settings: v.partial(
            v.object({
              opensearch: v.pipe(
                v.partial(
                  v.object({
                    properties: v.object({}),
                    additionalProperties: v.boolean(),
                    type: v.string(),
                    title: v.string(),
                  }),
                ),
                v.description('OpenSearch configuration values'),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        'source-service-name': DbaasServiceNameSchema,
        'dest-endpoint-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('External endpoint id'),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'delay-days': v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(7), v.maxValue(30)), 30),
            v.description('Number of days to wait until deletion is final.'),
          ),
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'fork-from-service': v.optional(DbaasServiceNameSchema),
        'grafana-settings': v.optional(JsonSchemaGrafanaSchema),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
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
      v.object({
        name: DbaasServiceNameSchema,
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'grafana-settings': v.optional(JsonSchemaGrafanaSchema),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Allowed CIDR address blocks for incoming connections'),
          ),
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
    .input(v.object({ name: v.string() }))
    .output(OperationSchema),
  getDbaasExternalEndpointRsyslogEndpointId: oc
    .route({
      method: 'GET',
      path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
      tags: ['dbaas'],
      description: '[BETA] Get RSyslog external integration endpoint settings',
      successDescription: '200',
    })
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(
          v.partial(
            v.object({
              format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
              key: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded client key'),
              ),
              logline: v.pipe(
                v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
                v.description('Custom syslog message format'),
              ),
              server: v.pipe(
                v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
                v.description('Rsyslog server IP address or hostname'),
              ),
              ca: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
              cert: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded client certificate'),
              ),
              tls: v.pipe(v.boolean(), v.description('Require TLS')),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Rsyslog server port'),
              ),
              sd: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1024)),
                v.description('Structured data block for log message'),
              ),
              'max-message-size': v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(2048n),
                  v.maxValue(2147483647n),
                ),
                v.description('Rsyslog max message size'),
              ),
            }),
          ),
        ),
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
    .input(
      v.object({
        'endpoint-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ 'exoscale-nodeclass': v.string() }))),
  postSksClusterIdNodepool: oc
    .route({
      method: 'POST',
      path: '/sks-cluster/{id}/nodepool',
      tags: ['nodepool'],
      summary: 'Create a new SKS Nodepool',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.maxLength(8),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Anti-affinity Groups'),
          ),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Nodepool description')),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(
            v.picklist(['inet4', 'dual']),
            v.description(
              'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
            ),
          ),
        ),
        labels: v.optional(SksNodepoolLabelsSchema),
        taints: v.optional(SksNodepoolTaintsSchema),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Security Groups'),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Nodepool name, lowercase only'),
        ),
        'instance-type': InstanceTypeRefSchema,
        'private-networks': v.optional(
          v.pipe(
            v.pipe(
              v.array(PrivateNetworkRefSchema),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool Private Networks'),
          ),
        ),
        size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Number of instances'),
        ),
        'kubelet-image-gc': v.optional(KubeletImageGcSchema),
        'instance-prefix': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
            v.description('Prefix to apply to instances names (default: pool), lowercase only'),
          ),
        ),
        'deploy-target': v.optional(DeployTargetRefSchema),
        addons: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.literal('storage-lvm')),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Nodepool addons'),
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(20n),
            v.maxValue(51200n),
          ),
          v.description('Nodepool instances disk size in GiB'),
        ),
        'nvidia-mig-profiles': v.optional(NvidiaMigProfilesSchema),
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
      v.object({
        name: v.string(),
        settings: v.optional(
          v.object({
            ca: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(16384)),
                v.description('PEM encoded CA certificate'),
              ),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
              v.description('Elasticsearch connection URL'),
            ),
            'index-prefix': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(1000),
              ),
              v.description('Elasticsearch index prefix'),
            ),
            'index-days-max': v.optional(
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
                  v.minValue(1n),
                  v.maxValue(10000n),
                ),
                v.description('Maximum number of days of logs to keep'),
              ),
            ),
            timeout: v.optional(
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
                  v.minValue(10n),
                  v.maxValue(120n),
                ),
                v.description('Elasticsearch request timeout limit'),
              ),
            ),
          }),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RevealAiApiKeyResponseSchema),
  putDbaasOpensearchNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-opensearch/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate OpenSearch maintenance update',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
    .output(OperationSchema),
  getDbaasKafkaNameAclConfig: oc
    .route({
      method: 'GET',
      path: '/dbaas-kafka/{name}/acl-config',
      tags: ['dbaas'],
      summary: 'Get DBaaS kafka ACL configuration',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        source: v.object({
          key: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The ID of the source key currently protecting the data payload.'),
          ),
          'encryption-context': v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Optional Base64-encoded encryption context originally appended to the AAD to confirm package validation rules.',
              ),
            ),
          ),
          ciphertext: v.pipe(
            v.string(),
            v.description(
              'The Base64-encoded encrypted payload package ready to undergo source-side key decryption.',
            ),
          ),
        }),
        destination: v.object({
          key: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the target key chosen to encapsulate the newly shifted data translation.',
            ),
          ),
          'encryption-context': v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Optional new Base64-encoded encryption context to apply under the target destination envelope.',
              ),
            ),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
    .output(DbaasUserOpensearchSecretsSchema),
  putDbaasValkeyNameMaintenanceStart: oc
    .route({
      method: 'PUT',
      path: '/dbaas-valkey/{name}/maintenance/start',
      tags: ['dbaas'],
      summary: 'Initiate Valkey maintenance update',
      successDescription: '200',
    })
    .input(v.object({ name: DbaasServiceNameSchema }))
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        'max-index-count': v.optional(
          v.pipe(
            v.nullable(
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
              ),
            ),
            v.description('Maximum number of indexes to keep before deleting the oldest one'),
          ),
        ),
        'keep-index-refresh-interval': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'fork-from-service': v.optional(DbaasServiceNameSchema),
        'index-patterns': v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  'max-index-count': v.pipe(
                    v.nullable(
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
                      ),
                    ),
                    v.description('Maximum number of indexes to keep'),
                  ),
                  'sorting-algorithm': v.pipe(
                    v.picklist(['alphabetical', 'creation_date']),
                    v.description('Deletion sorting algorithm'),
                  ),
                  pattern: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('fnmatch pattern'),
                  ),
                }),
              ),
            ),
            v.description(
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
            ),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'index-template': v.optional(
          v.pipe(
            v.partial(
              v.object({
                'mapping-nested-objects-limit': v.pipe(
                  v.nullable(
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
                      v.maxValue(100000n),
                    ),
                  ),
                  v.description(
                    'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                  ),
                ),
                'number-of-replicas': v.pipe(
                  v.nullable(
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
                      v.maxValue(29n),
                    ),
                  ),
                  v.description('The number of replicas each primary shard has.'),
                ),
                'number-of-shards': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(1024n),
                  ),
                  v.description('The number of primary shards that an index should have.'),
                ),
              }),
            ),
            v.description('Template settings for all new indexes'),
          ),
        ),
        'opensearch-settings': v.optional(JsonSchemaOpensearchSchema),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('OpenSearch major version')),
        ),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
          ),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'opensearch-dashboards': v.optional(
          v.pipe(
            v.partial(
              v.object({
                'opensearch-request-timeout': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(5000n),
                    v.maxValue(120000n),
                  ),
                  v.description(
                    'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable OpenSearch Dashboards (default: true)'),
                ),
                'max-old-space-size': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(64n),
                    v.maxValue(1024n),
                  ),
                  v.description(
                    'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                  ),
                ),
              }),
            ),
            v.description('OpenSearch Dashboards settings'),
          ),
        ),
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
      v.object({
        name: DbaasServiceNameSchema,
        'max-index-count': v.optional(
          v.pipe(
            v.nullable(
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
              ),
            ),
            v.description('Maximum number of indexes to keep before deleting the oldest one'),
          ),
        ),
        'keep-index-refresh-interval': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Aiven automation resets index.refresh_interval to default value for every index to be sure that indices are always visible to search. If it doesn't fit your case, you can disable this by setting up this flag to true.",
            ),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'index-patterns': v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  'max-index-count': v.pipe(
                    v.nullable(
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
                      ),
                    ),
                    v.description('Maximum number of indexes to keep'),
                  ),
                  'sorting-algorithm': v.pipe(
                    v.picklist(['alphabetical', 'creation_date']),
                    v.description('Deletion sorting algorithm'),
                  ),
                  pattern: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('fnmatch pattern'),
                  ),
                }),
              ),
            ),
            v.description(
              "Allows you to create glob style patterns and set a max number of indexes matching this pattern you want to keep. Creating indexes exceeding this value will cause the oldest one to get deleted. You could for example create a pattern looking like 'logs.?' and then create index logs.1, logs.2 etc, it will delete logs.1 once you create logs.6. Do note 'logs.?' does not apply to logs.10. Note: Setting max_index_count to 0 will do nothing and the pattern gets ignored.",
            ),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'index-template': v.optional(
          v.pipe(
            v.partial(
              v.object({
                'mapping-nested-objects-limit': v.pipe(
                  v.nullable(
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
                      v.maxValue(100000n),
                    ),
                  ),
                  v.description(
                    'The maximum number of nested JSON objects that a single document can contain across all nested types. This limit helps to prevent out of memory errors when a document contains too many nested objects. Default is 10000.',
                  ),
                ),
                'number-of-replicas': v.pipe(
                  v.nullable(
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
                      v.maxValue(29n),
                    ),
                  ),
                  v.description('The number of replicas each primary shard has.'),
                ),
                'number-of-shards': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                    v.maxValue(1024n),
                  ),
                  v.description('The number of primary shards that an index should have.'),
                ),
              }),
            ),
            v.description('Template settings for all new indexes'),
          ),
        ),
        'opensearch-settings': v.optional(JsonSchemaOpensearchSchema),
        version: v.optional(v.pipe(v.string(), v.description('Version'))),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'opensearch-dashboards': v.optional(
          v.pipe(
            v.partial(
              v.object({
                'opensearch-request-timeout': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(5000n),
                    v.maxValue(120000n),
                  ),
                  v.description(
                    'Timeout in milliseconds for requests made by OpenSearch Dashboards towards OpenSearch (default: 30000)',
                  ),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Enable or disable OpenSearch Dashboards (default: true)'),
                ),
                'max-old-space-size': v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(64n),
                    v.maxValue(1024n),
                  ),
                  v.description(
                    'Limits the maximum amount of memory (in MiB) the OpenSearch Dashboards process can use. This sets the max_old_space_size option of the nodejs running the OpenSearch Dashboards. Note: the memory reserved by OpenSearch Dashboards is not available for OpenSearch. (default: 128)',
                  ),
                ),
              }),
            ),
            v.description('OpenSearch Dashboards settings'),
          ),
        ),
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
    .input(v.object({ name: v.string() }))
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
      v.object({
        'source-service-name': DbaasServiceNameSchema,
        'integration-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('External Integration ID'),
        ),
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
    .input(v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }))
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': v.optional(JsonSchemaPgbouncerSchema),
        'backup-schedule': v.optional(
          v.partial(
            v.object({
              'backup-hour': v.pipe(
                v.nullable(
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
                    v.maxValue(23n),
                  ),
                ),
                v.description(
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
              'backup-minute': v.pipe(
                v.nullable(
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
                    v.maxValue(59n),
                  ),
                ),
                v.description(
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
            }),
          ),
        ),
        variant: v.optional(EnumPgVariantSchema),
        integrations: v.optional(
          v.pipe(
            v.array(
              v.object({
                type: v.pipe(v.literal('read_replica'), v.description('Integration type')),
                'source-service': v.optional(
                  v.pipe(DbaasServiceNameSchema, v.description('A source service')),
                ),
                'dest-service': v.optional(
                  v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
                ),
                settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
              }),
            ),
            v.description('Service integrations to be enabled when creating the service.'),
          ),
        ),
        'timescaledb-settings': v.optional(JsonSchemaTimescaledbSchema),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'pgaudit-settings': v.optional(JsonSchemaPgauditSchema),
        'fork-from-service': v.optional(DbaasServiceNameSchema),
        'synchronous-replication': v.optional(EnumPgSynchronousReplicationSchema),
        'recovery-backup-time': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'ISO time of a backup to recover from for services that support arbitrary times',
            ),
          ),
        ),
        'pglookout-settings': v.optional(JsonSchemaPglookoutSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'admin-username': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Custom username for admin user. This must be set only when a new service is being created.',
            ),
          ),
        ),
        version: v.optional(DbaasPgTargetVersionsSchema),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'work-mem': v.optional(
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
              v.minValue(1n),
              v.maxValue(1024n),
            ),
            v.description(
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
            ),
          ),
        ),
        'shared-buffers-percentage': v.optional(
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
              v.minValue(20n),
              v.maxValue(60n),
            ),
            v.description(
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
            ),
          ),
        ),
        'pg-settings': v.optional(JsonSchemaPgSchema),
        'admin-password': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(8),
              v.maxCodePoints(256),
            ),
            v.description(
              'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
            ),
          ),
        ),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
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
      v.object({
        name: DbaasServiceNameSchema,
        'pgbouncer-settings': v.optional(JsonSchemaPgbouncerSchema),
        'backup-schedule': v.optional(
          v.partial(
            v.object({
              'backup-hour': v.pipe(
                v.nullable(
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
                    v.maxValue(23n),
                  ),
                ),
                v.description(
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
              'backup-minute': v.pipe(
                v.nullable(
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
                    v.maxValue(59n),
                  ),
                ),
                v.description(
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
            }),
          ),
        ),
        variant: v.optional(EnumPgVariantSchema),
        'timescaledb-settings': v.optional(JsonSchemaTimescaledbSchema),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'pgaudit-settings': v.optional(JsonSchemaPgauditSchema),
        'synchronous-replication': v.optional(EnumPgSynchronousReplicationSchema),
        'pglookout-settings': v.optional(JsonSchemaPglookoutSchema),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Version'))),
        plan: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
        ),
        'work-mem': v.optional(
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
              v.minValue(1n),
              v.maxValue(1024n),
            ),
            v.description(
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
            ),
          ),
        ),
        'shared-buffers-percentage': v.optional(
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
              v.minValue(20n),
              v.maxValue(60n),
            ),
            v.description(
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
            ),
          ),
        ),
        'pg-settings': v.optional(JsonSchemaPgSchema),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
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
    .input(v.object({ name: v.string() }))
    .output(OperationSchema),
  getDbaasValkeyServiceNameUser: oc
    .route({
      method: 'GET',
      path: '/dbaas-valkey/{service-name}/user',
      tags: ['dbaas'],
      summary: 'List DBaaS Valkey users with ACL configuration',
      successDescription: '200',
    })
    .input(v.object({ 'service-name': DbaasServiceNameSchema }))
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        'access-control': v.optional(DbaasValkeyUserAccessControlSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        'integration-type': v.pipe(EnumIntegrationTypesSchema, v.description('Integration type')),
        'source-service': v.pipe(DbaasServiceNameSchema, v.description('A source service')),
        'dest-service': v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
        settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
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
    .input(
      v.object({
        service: DbaasServiceNameSchema,
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(v.object({ bucket: v.string(), key: v.optional(v.string()) }))
    .output(v.partial(v.object({ url: v.string() }))),
  putSksClusterIdRotateOperatorsCa: oc
    .route({
      method: 'PUT',
      path: '/sks-cluster/{id}/rotate-operators-ca',
      tags: ['cluster'],
      summary: 'Rotate operators certificate authority',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getAiDeploymentIdApiKey: oc
    .route({
      method: 'GET',
      path: '/ai/deployment/{id}/api-key',
      tags: ['deployment'],
      summary: 'Reveal Deployment API Key',
      description: 'Get Deployment API Key',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RevealDeploymentApiKeyResponseSchema),
  getAntiAffinityGroupId: oc
    .route({
      method: 'GET',
      path: '/anti-affinity-group/{id}',
      tags: ['anti-affinity-group'],
      summary: 'Retrieve Anti-affinity Group details',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AntiAffinityGroupSchema),
  deleteAntiAffinityGroupId: oc
    .route({
      method: 'DELETE',
      path: '/anti-affinity-group/{id}',
      tags: ['anti-affinity-group'],
      summary: 'Delete an Anti-affinity Group',
      successDescription: '200',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        zone: v.pipe(
          v.string(),
          v.description('The targeted cloud zone where the KMS key should be replicated.'),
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
    .input(v.object({ 'include-deprecated': v.optional(v.string()) }))
    .output(v.partial(v.object({ 'sks-cluster-versions': v.array(v.string()) }))),
  getInstance: oc
    .route({
      method: 'GET',
      path: '/instance',
      tags: ['instance'],
      summary: 'List Compute instances',
      successDescription: '200',
    })
    .input(
      v.object({
        'manager-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'manager-type': v.optional(v.literal('instance-pool')),
        'ip-address': v.optional(v.string()),
        labels: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          instances: v.array(
            v.pipe(
              v.partial(
                v.object({
                  'public-ip-assignment': v.pipe(
                    PublicIpAssignmentSchema,
                    v.description('Instance public IP assignment'),
                  ),
                  labels: v.pipe(LabelsSchema, v.description('Resource labels')),
                  'security-groups': v.pipe(
                    v.array(SecurityGroupSchema),
                    v.description('Instance Security Groups'),
                  ),
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                    v.description('Instance name'),
                  ),
                  'instance-type': v.pipe(InstanceTypeSchema, v.description('Instance Type')),
                  'private-networks': v.pipe(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Private Network ID'),
                            ),
                            'mac-address': v.pipe(
                              v.string(),
                              v.description('Private Network MAC address'),
                            ),
                          }),
                        ),
                        v.description('Private Network'),
                      ),
                    ),
                    v.description('Instance Private Networks'),
                  ),
                  template: v.pipe(TemplateSchema, v.description('Instance Template')),
                  state: v.pipe(InstanceStateSchema, v.description('Instance state')),
                  'ssh-key': v.pipe(SshKeySchema, v.description('Instance SSH Key')),
                  'mac-address': v.pipe(v.string(), v.description('Instance MAC address')),
                  manager: v.pipe(ManagerSchema, v.description('Instance manager')),
                  'ipv6-address': v.pipe(v.string(), v.description('Instance IPv6 address')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Instance ID'),
                  ),
                  'ssh-keys': v.pipe(v.array(SshKeySchema), v.description('Instance SSH Keys')),
                  'created-at': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Instance creation date'),
                  ),
                  'public-ip': v.pipe(
                    v.pipe(v.string(), v.ipv4()),
                    v.description('Instance public IPv4 address'),
                  ),
                }),
              ),
              v.description('Instance'),
            ),
          ),
        }),
      ),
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
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable application-consistent snapshot for the instance'),
          ),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Anti-affinity Groups'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(PublicIpAssignmentSchema, v.description('Assign public IP to the Instance')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        'auto-start': v.optional(
          v.pipe(v.boolean(), v.description('Start Instance on creation (default: true)')),
        ),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Security Groups'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance name'),
          ),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')),
        template: v.pipe(TemplateRefSchema, v.description('Instance Template')),
        'secureboot-enabled': v.optional(v.pipe(v.boolean(), v.description('Enable secure boot'))),
        'ssh-key': v.optional(
          v.pipe(
            SshKeyRefSchema,
            v.description('Instance SSH Key'),
            v.metadata({ deprecated: true }),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instance Cloud-init user-data (base64 encoded)'),
          ),
        ),
        'tpm-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Trusted Platform Module (TPM)')),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Instance Deploy Target')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instance disk size in GiB'),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.pipe(
              v.array(SshKeyRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance SSH Keys'),
          ),
        ),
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
    .output(v.partial(v.object({ 'iam-roles': v.array(IamRoleSchema) }))),
  postIamRole: oc
    .route({
      method: 'POST',
      path: '/iam-role',
      tags: ['role'],
      summary: 'Create IAM Role',
      successDescription: '200',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(191)),
          v.description('IAM Role name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('IAM Role description'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('IAM Role permissions'),
          ),
        ),
        editable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
            ),
          ),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('IAM Role labels'))),
        policy: v.optional(v.pipe(IamPolicySchema, v.description('IAM Role policy'))),
        'assume-role-policy': v.optional(
          v.pipe(IamAssumeRolePolicySchema, v.description('IAM Assume role policy')),
        ),
        'max-session-ttl': v.optional(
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
              v.gtValue(0n),
            ),
            v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('labels'),
      }),
    )
    .output(OperationSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      summary: 'List Users',
      successDescription: '200',
    })
    .output(v.partial(v.object({ users: v.array(UserSchema) }))),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      tags: ['user'],
      summary: 'Create a User',
      successDescription: '200',
    })
    .input(
      v.object({
        email: v.pipe(v.string(), v.description('User Email')),
        role: v.optional(v.pipe(IamRoleSchema, v.description('IAM Role'))),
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
    .input(v.object({ name: DbaasServiceNameSchema }))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tail: v.optional(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version: v.pipe(v.string(), v.description('Control plane Kubernetes version')),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'key-spec': v.optional(v.literal('AES-256')),
        'bytes-count': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))),
        'encryption-context': v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Base64-encoded Additional Authenticated Data binding key generation parameters securely to operational scope.',
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description('VPC name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
            v.description('VPC description'),
          ),
        ),
        labels: v.optional(LabelsSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EmptySchema),
  getBlockStorage: oc
    .route({
      method: 'GET',
      path: '/block-storage',
      tags: ['block-storage'],
      summary: 'List block storage volumes',
      successDescription: '200',
    })
    .input(
      v.object({
        'instance-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ 'block-storage-volumes': v.array(BlockStorageVolumeSchema) }))),
  postBlockStorage: oc
    .route({
      method: 'POST',
      path: '/block-storage',
      tags: ['block-storage'],
      summary: 'Create a block storage volume',
      successDescription: '200',
    })
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Volume name')),
          size: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'Volume size in GiB.\n                            When a snapshot ID is supplied, this defaults to the size of the source volume, but can be set to a larger value.',
            ),
          ),
          labels: v.pipe(LabelsSchema, v.description('Resource labels')),
          'block-storage-snapshot': v.pipe(
            BlockStorageSnapshotRefSchema,
            v.description('Block storage snapshot'),
          ),
        }),
      ),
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
    .input(v.object({ name: DbaasServiceNameSchema, 'acl-id': DbaasKafkaAclIdSchema }))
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
      v.object({
        'instance-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Snapshot ID'),
        ),
      }),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        username: DbaasUserUsernameSchema,
        password: v.optional(DbaasUserPasswordSchema),
      }),
    )
    .output(OperationSchema),
}

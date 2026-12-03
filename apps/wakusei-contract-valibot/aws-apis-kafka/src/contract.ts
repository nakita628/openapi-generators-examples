import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchAssociateScramSecretResponseSchema,
  BatchDisassociateScramSecretResponseSchema,
  BooleanSchema,
  BrokerAZDistributionSchema,
  BrokerEBSVolumeInfoSchema,
  BrokerLogsSchema,
  BrokerNodeGroupInfoSchema,
  ClientAuthenticationSchema,
  ConfigurationInfoSchema,
  ConnectivityInfoSchema,
  CreateClusterResponseSchema,
  CreateClusterV2ResponseSchema,
  CreateConfigurationResponseSchema,
  CreateVpcConnectionResponseSchema,
  DeleteClusterPolicyResponseSchema,
  DeleteClusterResponseSchema,
  DeleteConfigurationResponseSchema,
  DeleteVpcConnectionResponseSchema,
  DescribeClusterOperationResponseSchema,
  DescribeClusterOperationV2ResponseSchema,
  DescribeClusterResponseSchema,
  DescribeClusterV2ResponseSchema,
  DescribeConfigurationResponseSchema,
  DescribeConfigurationRevisionResponseSchema,
  DescribeVpcConnectionResponseSchema,
  EncryptionAtRestSchema,
  EncryptionInTransitSchema,
  EncryptionInfoSchema,
  EnhancedMonitoringSchema,
  GetBootstrapBrokersResponseSchema,
  GetClusterPolicyResponseSchema,
  GetCompatibleKafkaVersionsResponseSchema,
  IntegerMin1Max15Schema,
  IntegerSchema,
  ListClientVpcConnectionsResponseSchema,
  ListClusterOperationsResponseSchema,
  ListClusterOperationsV2ResponseSchema,
  ListClustersResponseSchema,
  ListClustersV2ResponseSchema,
  ListConfigurationRevisionsResponseSchema,
  ListConfigurationsResponseSchema,
  ListKafkaVersionsResponseSchema,
  ListNodesResponseSchema,
  ListOfStringSchema,
  ListOfVpcConfigSchema,
  ListScramSecretsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListVpcConnectionsResponseSchema,
  LoggingInfoSchema,
  LongSchema,
  OpenMonitoringInfoSchema,
  PrometheusInfoSchema,
  PublicAccessSchema,
  PutClusterPolicyResponseSchema,
  RebootBrokerResponseSchema,
  RejectClientVpcConnectionResponseSchema,
  SaslSchema,
  ServerlessClientAuthenticationSchema,
  StorageInfoSchema,
  StorageModeSchema,
  StringMin1Max128Schema,
  StringMin5Max32Schema,
  StringSchema,
  TlsSchema,
  UnauthenticatedSchema,
  UpdateBrokerCountResponseSchema,
  UpdateBrokerStorageResponseSchema,
  UpdateBrokerTypeResponseSchema,
  UpdateClusterConfigurationResponseSchema,
  UpdateClusterKafkaVersionResponseSchema,
  UpdateConfigurationResponseSchema,
  UpdateConnectivityResponseSchema,
  UpdateMonitoringResponseSchema,
  UpdateSecurityResponseSchema,
  UpdateStorageResponseSchema,
  VpcConnectivitySchema,
} from './components'

export const contract = {
  getV1ClustersClusterArnScramSecrets: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}/scram-secrets',
      description:
        '\n            <p>Returns a list of the Scram Secrets associated with an Amazon MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListScramSecretsResponseSchema),
  postV1ClustersClusterArnScramSecrets: oc
    .route({
      method: 'POST',
      path: '/v1/clusters/{clusterArn}/scram-secrets',
      description:
        '\n            <p>Associates one or more Scram Secrets with an Amazon MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        secretArnList: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
        ),
      }),
    )
    .output(BatchAssociateScramSecretResponseSchema),
  patchV1ClustersClusterArnScramSecrets: oc
    .route({
      method: 'PATCH',
      path: '/v1/clusters/{clusterArn}/scram-secrets',
      description:
        '\n            <p>Disassociates one or more Scram Secrets from an Amazon MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        secretArnList: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         '),
        ),
      }),
    )
    .output(BatchDisassociateScramSecretResponseSchema),
  getV1Clusters: oc
    .route({
      method: 'GET',
      path: '/v1/clusters',
      description:
        '\n            <p>Returns a list of all the MSK clusters in the current Region.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterNameFilter: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListClustersResponseSchema),
  postV1Clusters: oc
    .route({
      method: 'POST',
      path: '/v1/clusters',
      description: '\n            <p>Creates a new MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        brokerNodeGroupInfo: v.pipe(
          v.partial(
            v.object({
              BrokerAZDistribution: v.intersect([
                BrokerAZDistributionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
                  ),
                ),
              ]),
              ClientSubnets: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
                  ),
                ),
              ]),
              InstanceType: v.intersect([
                StringMin5Max32Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
                  ),
                ),
              ]),
              SecurityGroups: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
                  ),
                ),
              ]),
              StorageInfo: v.intersect([
                StorageInfoSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
                  ),
                ),
              ]),
              ConnectivityInfo: v.intersect([
                ConnectivityInfoSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>Information about the broker access configuration.</p>\n         ',
                  ),
                ),
              ]),
              ZoneIds: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
          ),
        ),
        clientAuthentication: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Sasl: v.intersect([
                  SaslSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
                    ),
                  ),
                ]),
                Tls: v.intersect([
                  TlsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
                    ),
                  ),
                ]),
                Unauthenticated: v.intersect([
                  UnauthenticatedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ),
        clusterName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('\n            <p>The name of the cluster.</p>\n         '),
        ),
        configurationInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Arn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>ARN of the configuration to use.</p>\n         ',
                    ),
                  ),
                ]),
                Revision: v.intersect([
                  LongSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The revision of the configuration to use.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            ),
          ),
        ),
        encryptionInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EncryptionAtRest: v.intersect([
                  EncryptionAtRestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                    ),
                  ),
                ]),
                EncryptionInTransit: v.intersect([
                  EncryptionInTransitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            ),
          ),
        ),
        enhancedMonitoring: v.optional(
          v.pipe(
            v.picklist([
              'DEFAULT',
              'PER_BROKER',
              'PER_TOPIC_PER_BROKER',
              'PER_TOPIC_PER_PARTITION',
            ]),
            v.description(
              '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            ),
          ),
        ),
        openMonitoring: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Prometheus: v.intersect([
                  PrometheusInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description('\n            <p>Prometheus settings.</p>\n         '),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            ),
          ),
        ),
        kafkaVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('\n            <p>The version of Apache Kafka.</p>\n         '),
        ),
        loggingInfo: v.optional(
          v.pipe(
            v.partial(v.object({ BrokerLogs: v.intersect([BrokerLogsSchema, v.any()]) })),
            v.description(''),
          ),
        ),
        numberOfBrokerNodes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
          v.description(
            '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('\n            <p>Create tags when creating the cluster.</p>\n         '),
          ),
        ),
        storageMode: v.optional(
          v.pipe(
            v.picklist(['LOCAL', 'TIERED']),
            v.description('Controls storage mode for various supported storage tiers.'),
          ),
        ),
      }),
    )
    .output(CreateClusterResponseSchema),
  getApiV2Clusters: oc
    .route({
      method: 'GET',
      path: '/api/v2/clusters',
      description:
        '\n            <p>Returns a list of all the MSK clusters in the current Region.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterNameFilter: v.optional(v.string()),
        clusterTypeFilter: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListClustersV2ResponseSchema),
  postApiV2Clusters: oc
    .route({
      method: 'POST',
      path: '/api/v2/clusters',
      description: '\n            <p>Creates a new MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('\n            <p>The name of the cluster.</p>\n         '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
            ),
          ),
        ),
        provisioned: v.optional(
          v.pipe(
            v.partial(
              v.object({
                BrokerNodeGroupInfo: v.intersect([
                  BrokerNodeGroupInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description('\n            <p>Information about the brokers.</p>\n         '),
                  ),
                ]),
                ClientAuthentication: v.intersect([
                  ClientAuthenticationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                    ),
                  ),
                ]),
                ConfigurationInfo: v.intersect([
                  ConfigurationInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
                    ),
                  ),
                ]),
                EncryptionInfo: v.intersect([
                  EncryptionInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Includes all encryption-related information.</p>\n         ',
                    ),
                  ),
                ]),
                EnhancedMonitoring: v.intersect([
                  EnhancedMonitoringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
                    ),
                  ),
                ]),
                OpenMonitoring: v.intersect([
                  OpenMonitoringInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The settings for open monitoring.</p>\n         ',
                    ),
                  ),
                ]),
                KafkaVersion: v.intersect([
                  StringMin1Max128Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                LoggingInfo: v.intersect([
                  LoggingInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Log delivery information for the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                NumberOfBrokerNodes: v.intersect([
                  IntegerMin1Max15Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                StorageMode: v.intersect([
                  StorageModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('\n            <p>Provisioned cluster request.</p>\n         '),
          ),
        ),
        serverless: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcConfigs: v.intersect([
                  ListOfVpcConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
                    ),
                  ),
                ]),
                ClientAuthentication: v.intersect([
                  ServerlessClientAuthenticationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('\n            <p>Serverless cluster request.</p>\n         '),
          ),
        ),
      }),
    )
    .output(CreateClusterV2ResponseSchema),
  getV1Configurations: oc
    .route({
      method: 'GET',
      path: '/v1/configurations',
      description:
        '\n            <p>Returns a list of all the MSK configurations in this Region.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListConfigurationsResponseSchema),
  postV1Configurations: oc
    .route({
      method: 'POST',
      path: '/v1/configurations',
      description: '\n            <p>Creates a new MSK configuration.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('\n            <p>The description of the configuration.</p>\n         '),
          ),
        ),
        kafkaVersions: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('\n            <p>The name of the configuration.</p>\n         '),
        ),
        serverProperties: v.pipe(
          v.string(),
          v.description(
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          ),
        ),
      }),
    )
    .output(CreateConfigurationResponseSchema),
  postV1VpcConnection: oc
    .route({
      method: 'POST',
      path: '/v1/vpc-connection',
      description: '\n            <p>Creates a new MSK VPC connection.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        targetClusterArn: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
          ),
        ),
        authentication: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The authentication type of VPC connection.</p>\n         ',
          ),
        ),
        vpcId: v.pipe(
          v.string(),
          v.description('\n            <p>The VPC ID of VPC connection.</p>\n         '),
        ),
        clientSubnets: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>The list of client subnets.</p>\n         '),
        ),
        securityGroups: v.pipe(
          v.array(StringSchema),
          v.description('\n            <p>The list of security groups.</p>\n         '),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('\n            <p>A map of tags for the VPC connection.</p>\n         '),
          ),
        ),
      }),
    )
    .output(CreateVpcConnectionResponseSchema),
  getV1ClustersClusterArn: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}',
      description:
        '\n            <p>Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.string() }))
    .output(DescribeClusterResponseSchema),
  deleteV1ClustersClusterArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/clusters/{clusterArn}',
      description:
        '\n            <p>Deletes the MSK cluster specified by the Amazon Resource Name (ARN) in the request.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.string(), currentVersion: v.optional(v.string()) }))
    .output(DeleteClusterResponseSchema),
  getV1ClustersClusterArnPolicy: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}/policy',
      description:
        '\n            <p>Get the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.string() }))
    .output(GetClusterPolicyResponseSchema),
  putV1ClustersClusterArnPolicy: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/policy',
      description:
        '\n            <p>Creates or updates the MSK cluster policy specified by the cluster Amazon Resource Name (ARN) in the request.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        currentVersion: v.optional(
          v.pipe(v.string(), v.description('\n            <p>The policy version.</p>\n         ')),
        ),
        policy: v.pipe(v.string(), v.description('\n            <p>The policy.</p>\n         ')),
      }),
    )
    .output(PutClusterPolicyResponseSchema),
  deleteV1ClustersClusterArnPolicy: oc
    .route({
      method: 'DELETE',
      path: '/v1/clusters/{clusterArn}/policy',
      description:
        '\n            <p>Deletes the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.string() }))
    .output(DeleteClusterPolicyResponseSchema),
  getV1ConfigurationsArn: oc
    .route({
      method: 'GET',
      path: '/v1/configurations/{arn}',
      description:
        '\n            <p>Returns a description of this MSK configuration.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ arn: v.string() }))
    .output(DescribeConfigurationResponseSchema),
  putV1ConfigurationsArn: oc
    .route({
      method: 'PUT',
      path: '/v1/configurations/{arn}',
      description: '\n            <p>Updates an MSK configuration.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '\n            <p>The description of the configuration revision.</p>\n         ',
            ),
          ),
        ),
        serverProperties: v.pipe(
          v.string(),
          v.description(
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          ),
        ),
      }),
    )
    .output(UpdateConfigurationResponseSchema),
  deleteV1ConfigurationsArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/configurations/{arn}',
      description: '\n            <p>Deletes an MSK Configuration.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ arn: v.string() }))
    .output(DeleteConfigurationResponseSchema),
  getV1VpcConnectionArn: oc
    .route({
      method: 'GET',
      path: '/v1/vpc-connection/{arn}',
      description:
        '\n            <p>Returns a description of this MSK VPC connection.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ arn: v.string() }))
    .output(DescribeVpcConnectionResponseSchema),
  deleteV1VpcConnectionArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/vpc-connection/{arn}',
      description: '\n            <p>Deletes a MSK VPC connection.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ arn: v.string() }))
    .output(DeleteVpcConnectionResponseSchema),
  getApiV2ClustersClusterArn: oc
    .route({
      method: 'GET',
      path: '/api/v2/clusters/{clusterArn}',
      description:
        '\n            <p>Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.string() }))
    .output(DescribeClusterV2ResponseSchema),
  getV1OperationsClusterOperationArn: oc
    .route({
      method: 'GET',
      path: '/v1/operations/{clusterOperationArn}',
      description:
        '\n            <p>Returns a description of the cluster operation specified by the ARN.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterOperationArn: v.string() }))
    .output(DescribeClusterOperationResponseSchema),
  getApiV2OperationsClusterOperationArn: oc
    .route({
      method: 'GET',
      path: '/api/v2/operations/{clusterOperationArn}',
      description:
        '\n            <p>Returns a description of the cluster operation specified by the ARN.</p>\n',
      successDescription: 'Success',
    })
    .input(v.object({ clusterOperationArn: v.string() }))
    .output(DescribeClusterOperationV2ResponseSchema),
  getV1ConfigurationsArnRevisionsRevision: oc
    .route({
      method: 'GET',
      path: '/v1/configurations/{arn}/revisions/{revision}',
      description:
        '\n            <p>Returns a description of this revision of the configuration.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.string(),
        revision: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DescribeConfigurationRevisionResponseSchema),
  getV1ClustersClusterArnBootstrapBrokers: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}/bootstrap-brokers',
      description:
        '\n            <p>A list of brokers that a client application can use to bootstrap.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.string() }))
    .output(GetBootstrapBrokersResponseSchema),
  getV1CompatibleKafkaVersions: oc
    .route({
      method: 'GET',
      path: '/v1/compatible-kafka-versions',
      description:
        '\n            <p>Gets the Apache Kafka versions to which you can update the MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ clusterArn: v.optional(v.string()) }))
    .output(GetCompatibleKafkaVersionsResponseSchema),
  getV1ClustersClusterArnOperations: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}/operations',
      description:
        '\n            <p>Returns a list of all the operations that have been performed on the specified MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListClusterOperationsResponseSchema),
  getApiV2ClustersClusterArnOperations: oc
    .route({
      method: 'GET',
      path: '/api/v2/clusters/{clusterArn}/operations',
      description:
        '\n            <p>Returns a list of all the operations that have been performed on the specified MSK cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListClusterOperationsV2ResponseSchema),
  getV1ConfigurationsArnRevisions: oc
    .route({
      method: 'GET',
      path: '/v1/configurations/{arn}/revisions',
      description:
        '\n            <p>Returns a list of all the MSK configurations in this Region.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListConfigurationRevisionsResponseSchema),
  getV1KafkaVersions: oc
    .route({
      method: 'GET',
      path: '/v1/kafka-versions',
      description: '\n            <p>Returns a list of Apache Kafka versions.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListKafkaVersionsResponseSchema),
  getV1ClustersClusterArnNodes: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}/nodes',
      description:
        '\n            <p>Returns a list of the broker nodes in the cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListNodesResponseSchema),
  getV1TagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/v1/tags/{resourceArn}',
      description:
        '\n            <p>Returns a list of the tags associated with the specified resource.</p>\n         ',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postV1TagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/v1/tags/{resourceArn}',
      description: '\n            <p>Adds tags to the specified MSK resource.</p>\n         ',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('\n            <p>The key-value pair for the resource tag.</p>\n         '),
        ),
      }),
    ),
  getV1ClustersClusterArnClientVpcConnections: oc
    .route({
      method: 'GET',
      path: '/v1/clusters/{clusterArn}/client-vpc-connections',
      description:
        '\n            <p>Returns a list of all the VPC connections in this Region.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListClientVpcConnectionsResponseSchema),
  getV1VpcConnections: oc
    .route({
      method: 'GET',
      path: '/v1/vpc-connections',
      description:
        '\n            <p>Returns a list of all the VPC connections in this Region.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListVpcConnectionsResponseSchema),
  putV1ClustersClusterArnClientVpcConnection: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/client-vpc-connection',
      description: '\n            <p>Returns empty response.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        vpcConnectionArn: v.pipe(
          v.string(),
          v.description('\n            <p>The VPC connection ARN.</p>\n         '),
        ),
      }),
    )
    .output(RejectClientVpcConnectionResponseSchema),
  putV1ClustersClusterArnRebootBroker: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/reboot-broker',
      description: 'Reboots brokers.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        brokerIds: v.pipe(
          v.array(StringSchema),
          v.description(
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
          ),
        ),
      }),
    )
    .output(RebootBrokerResponseSchema),
  deleteV1TagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/v1/tags/{resourceArn}#tagKeys',
      description:
        '\n            <p>Removes the tags associated with the keys that are provided in the query.</p>\n         ',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
  putV1ClustersClusterArnNodesCount: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/nodes/count',
      description:
        '\n            <p>Updates the number of broker nodes in the cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
        targetNumberOfBrokerNodes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(15)),
          v.description(
            '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
          ),
        ),
      }),
    )
    .output(UpdateBrokerCountResponseSchema),
  putV1ClustersClusterArnNodesType: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/nodes/type',
      description: '\n            <p>Updates EC2 instance type.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
          ),
        ),
        targetInstanceType: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
          ),
        ),
      }),
    )
    .output(UpdateBrokerTypeResponseSchema),
  putV1ClustersClusterArnNodesStorage: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/nodes/storage',
      description:
        '\n            <p>Updates the EBS storage associated with MSK brokers.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
        targetBrokerEBSVolumeInfo: v.pipe(
          v.array(BrokerEBSVolumeInfoSchema),
          v.description(
            '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
          ),
        ),
      }),
    )
    .output(UpdateBrokerStorageResponseSchema),
  putV1ClustersClusterArnConnectivity: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/connectivity',
      description:
        "\n            <p>Updates the cluster's connectivity configuration.</p>\n         ",
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        connectivityInfo: v.pipe(
          v.partial(
            v.object({
              PublicAccess: v.intersect([
                PublicAccessSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>Public access control for brokers.</p>\n         ',
                  ),
                ),
              ]),
              VpcConnectivity: v.intersect([
                VpcConnectivitySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '\n            <p>Information about the broker access configuration.</p>\n         ',
          ),
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
      }),
    )
    .output(UpdateConnectivityResponseSchema),
  putV1ClustersClusterArnConfiguration: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/configuration',
      description:
        '\n            <p>Updates the cluster with the configuration that is specified in the request body.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        configurationInfo: v.pipe(
          v.partial(
            v.object({
              Arn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('\n            <p>ARN of the configuration to use.</p>\n         '),
                ),
              ]),
              Revision: v.intersect([
                LongSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '\n            <p>The revision of the configuration to use.</p>\n         ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
          ),
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
          ),
        ),
      }),
    )
    .output(UpdateClusterConfigurationResponseSchema),
  putV1ClustersClusterArnVersion: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/version',
      description:
        '\n            <p>Updates the Apache Kafka version for the cluster.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        configurationInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Arn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>ARN of the configuration to use.</p>\n         ',
                    ),
                  ),
                ]),
                Revision: v.intersect([
                  LongSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The revision of the configuration to use.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            ),
          ),
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description('\n            <p>Current cluster version.</p>\n            '),
        ),
        targetKafkaVersion: v.pipe(
          v.string(),
          v.description('\n            <p>Target Kafka version.</p>\n            '),
        ),
      }),
    )
    .output(UpdateClusterKafkaVersionResponseSchema),
  putV1ClustersClusterArnMonitoring: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/monitoring',
      description:
        '\n            <p>Updates the monitoring settings for the cluster. You can use this operation to specify which Apache Kafka metrics you want Amazon MSK to send to Amazon CloudWatch. You can also specify settings for open monitoring with Prometheus.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
        enhancedMonitoring: v.optional(
          v.pipe(
            v.picklist([
              'DEFAULT',
              'PER_BROKER',
              'PER_TOPIC_PER_BROKER',
              'PER_TOPIC_PER_PARTITION',
            ]),
            v.description(
              '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            ),
          ),
        ),
        openMonitoring: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Prometheus: v.intersect([
                  PrometheusInfoSchema,
                  v.pipe(
                    v.any(),
                    v.description('\n            <p>Prometheus settings.</p>\n         '),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            ),
          ),
        ),
        loggingInfo: v.optional(
          v.pipe(
            v.partial(v.object({ BrokerLogs: v.intersect([BrokerLogsSchema, v.any()]) })),
            v.description(''),
          ),
        ),
      }),
    )
    .output(UpdateMonitoringResponseSchema),
  patchV1ClustersClusterArnSecurity: oc
    .route({
      method: 'PATCH',
      path: '/v1/clusters/{clusterArn}/security',
      description:
        '\n            <p>Updates the security settings for the cluster. You can use this operation to specify encryption and authentication on existing clusters.</p>\n         ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        clientAuthentication: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Sasl: v.intersect([
                  SaslSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
                    ),
                  ),
                ]),
                Tls: v.intersect([
                  TlsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
                    ),
                  ),
                ]),
                Unauthenticated: v.intersect([
                  UnauthenticatedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Includes all client authentication information.</p>\n         ',
            ),
          ),
        ),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          ),
        ),
        encryptionInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EncryptionAtRest: v.intersect([
                  EncryptionAtRestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                    ),
                  ),
                ]),
                EncryptionInTransit: v.intersect([
                  EncryptionInTransitSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            ),
          ),
        ),
      }),
    )
    .output(UpdateSecurityResponseSchema),
  putV1ClustersClusterArnStorage: oc
    .route({
      method: 'PUT',
      path: '/v1/clusters/{clusterArn}/storage',
      description: 'Updates cluster broker volume size (or) sets cluster storage mode to TIERED.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clusterArn: v.string(),
        currentVersion: v.pipe(
          v.string(),
          v.description(
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          ),
        ),
        provisionedThroughput: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
                    ),
                  ),
                ]),
                VolumeThroughput: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
            ),
          ),
        ),
        storageMode: v.optional(
          v.pipe(
            v.picklist(['LOCAL', 'TIERED']),
            v.description('Controls storage mode for various supported storage tiers.'),
          ),
        ),
        volumeSizeGB: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('\n            <p>size of the EBS volume to update.</p>\n         '),
          ),
        ),
      }),
    )
    .output(UpdateStorageResponseSchema),
}

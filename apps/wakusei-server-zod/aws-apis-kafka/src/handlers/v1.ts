import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchAssociateScramSecretResponseSchema,
  BatchDisassociateScramSecretResponseSchema,
  BooleanSchema,
  BrokerAZDistributionSchema,
  BrokerEBSVolumeInfoSchema,
  BrokerLogsSchema,
  ConnectivityInfoSchema,
  CreateClusterResponseSchema,
  CreateConfigurationResponseSchema,
  CreateVpcConnectionResponseSchema,
  DeleteClusterPolicyResponseSchema,
  DeleteClusterResponseSchema,
  DeleteConfigurationResponseSchema,
  DeleteVpcConnectionResponseSchema,
  DescribeClusterOperationResponseSchema,
  DescribeClusterResponseSchema,
  DescribeConfigurationResponseSchema,
  DescribeConfigurationRevisionResponseSchema,
  DescribeVpcConnectionResponseSchema,
  EncryptionAtRestSchema,
  EncryptionInTransitSchema,
  GetBootstrapBrokersResponseSchema,
  GetClusterPolicyResponseSchema,
  GetCompatibleKafkaVersionsResponseSchema,
  IntegerSchema,
  ListClientVpcConnectionsResponseSchema,
  ListClusterOperationsResponseSchema,
  ListClustersResponseSchema,
  ListConfigurationRevisionsResponseSchema,
  ListConfigurationsResponseSchema,
  ListKafkaVersionsResponseSchema,
  ListNodesResponseSchema,
  ListOfStringSchema,
  ListScramSecretsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListVpcConnectionsResponseSchema,
  LongSchema,
  PrometheusInfoSchema,
  PublicAccessSchema,
  PutClusterPolicyResponseSchema,
  RebootBrokerResponseSchema,
  RejectClientVpcConnectionResponseSchema,
  SaslSchema,
  StorageInfoSchema,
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
} from '../components'

export const getV1ClustersClusterArnScramSecrets = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}/scram-secrets',
    description:
      '\n            <p>Returns a list of the Scram Secrets associated with an Amazon MSK cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListScramSecretsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ClustersClusterArnScramSecrets = os
  .route({
    method: 'POST',
    path: '/v1/clusters/{clusterArn}/scram-secrets',
    description:
      '\n            <p>Associates one or more Scram Secrets with an Amazon MSK cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      secretArnList: z
        .array(StringSchema)
        .meta({
          description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
        }),
    }),
  )
  .output(BatchAssociateScramSecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ClustersClusterArnScramSecrets = os
  .route({
    method: 'PATCH',
    path: '/v1/clusters/{clusterArn}/scram-secrets',
    description:
      '\n            <p>Disassociates one or more Scram Secrets from an Amazon MSK cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      secretArnList: z
        .array(StringSchema)
        .meta({
          description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
        }),
    }),
  )
  .output(BatchDisassociateScramSecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Clusters = os
  .route({
    method: 'GET',
    path: '/v1/clusters',
    description:
      '\n            <p>Returns a list of all the MSK clusters in the current Region.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterNameFilter: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Clusters = os
  .route({
    method: 'POST',
    path: '/v1/clusters',
    description: '\n            <p>Creates a new MSK cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      brokerNodeGroupInfo: z
        .object({
          BrokerAZDistribution: z
            .intersection(
              BrokerAZDistributionSchema,
              z
                .any()
                .meta({
                  description:
                    "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
                }),
            )
            .exactOptional(),
          ClientSubnets: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
                }),
            )
            .exactOptional(),
          InstanceType: z
            .intersection(
              StringMin5Max32Schema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
                }),
            )
            .exactOptional(),
          SecurityGroups: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
                }),
            )
            .exactOptional(),
          StorageInfo: z
            .intersection(
              StorageInfoSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
                }),
            )
            .exactOptional(),
          ConnectivityInfo: z
            .intersection(
              ConnectivityInfoSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Information about the broker access configuration.</p>\n         ',
                }),
            )
            .exactOptional(),
          ZoneIds: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
        }),
      clientAuthentication: z
        .object({
          Sasl: z
            .intersection(
              SaslSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
                }),
            )
            .exactOptional(),
          Tls: z
            .intersection(
              TlsSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
                }),
            )
            .exactOptional(),
          Unauthenticated: z
            .intersection(
              UnauthenticatedSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        })
        .exactOptional(),
      clusterName: z
        .string()
        .min(1)
        .max(64)
        .meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
      configurationInfo: z
        .object({
          Arn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                }),
            )
            .exactOptional(),
          Revision: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The revision of the configuration to use.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        })
        .exactOptional(),
      encryptionInfo: z
        .object({
          EncryptionAtRest: z
            .intersection(
              EncryptionAtRestSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The data-volume encryption details.</p>\n         ',
                }),
            )
            .exactOptional(),
          EncryptionInTransit: z
            .intersection(
              EncryptionInTransitSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The details for encryption in transit.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
        })
        .exactOptional(),
      enhancedMonitoring: z
        .enum(['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION'])
        .meta({
          description:
            '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        })
        .exactOptional(),
      openMonitoring: z
        .object({
          Prometheus: z
            .intersection(
              PrometheusInfoSchema,
              z.any().meta({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
        })
        .exactOptional(),
      kafkaVersion: z
        .string()
        .min(1)
        .max(128)
        .meta({ description: '\n            <p>The version of Apache Kafka.</p>\n         ' }),
      loggingInfo: z
        .object({ BrokerLogs: z.intersection(BrokerLogsSchema, z.any()).exactOptional() })
        .meta({ description: '' })
        .exactOptional(),
      numberOfBrokerNodes: z
        .int()
        .min(1)
        .max(15)
        .meta({
          description: '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
        }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description: '\n            <p>Create tags when creating the cluster.</p>\n         ',
        })
        .exactOptional(),
      storageMode: z
        .enum(['LOCAL', 'TIERED'])
        .meta({ description: 'Controls storage mode for various supported storage tiers.' })
        .exactOptional(),
    }),
  )
  .output(CreateClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Configurations = os
  .route({
    method: 'GET',
    path: '/v1/configurations',
    description:
      '\n            <p>Returns a list of all the MSK configurations in this Region.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Configurations = os
  .route({
    method: 'POST',
    path: '/v1/configurations',
    description: '\n            <p>Creates a new MSK configuration.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      description: z
        .string()
        .meta({
          description: '\n            <p>The description of the configuration.</p>\n         ',
        })
        .exactOptional(),
      kafkaVersions: z
        .array(StringSchema)
        .meta({
          description:
            '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: '\n            <p>The name of the configuration.</p>\n         ' }),
      serverProperties: z
        .string()
        .meta({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
    }),
  )
  .output(CreateConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VpcConnection = os
  .route({
    method: 'POST',
    path: '/v1/vpc-connection',
    description: '\n            <p>Creates a new MSK VPC connection.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      targetClusterArn: z
        .string()
        .meta({
          description:
            '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
        }),
      authentication: z
        .string()
        .meta({
          description: '\n            <p>The authentication type of VPC connection.</p>\n         ',
        }),
      vpcId: z
        .string()
        .meta({ description: '\n            <p>The VPC ID of VPC connection.</p>\n         ' }),
      clientSubnets: z
        .array(StringSchema)
        .meta({ description: '\n            <p>The list of client subnets.</p>\n         ' }),
      securityGroups: z
        .array(StringSchema)
        .meta({ description: '\n            <p>The list of security groups.</p>\n         ' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
        })
        .exactOptional(),
    }),
  )
  .output(CreateVpcConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ClustersClusterArn = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}',
    description:
      '\n            <p>Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterArn: z.string() }))
  .output(DescribeClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ClustersClusterArn = os
  .route({
    method: 'DELETE',
    path: '/v1/clusters/{clusterArn}',
    description:
      '\n            <p>Deletes the MSK cluster specified by the Amazon Resource Name (ARN) in the request.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterArn: z.string(), currentVersion: z.string().exactOptional() }))
  .output(DeleteClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ClustersClusterArnPolicy = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}/policy',
    description:
      '\n            <p>Get the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterArn: z.string() }))
  .output(GetClusterPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnPolicy = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/policy',
    description:
      '\n            <p>Creates or updates the MSK cluster policy specified by the cluster Amazon Resource Name (ARN) in the request.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      currentVersion: z
        .string()
        .meta({ description: '\n            <p>The policy version.</p>\n         ' })
        .exactOptional(),
      policy: z.string().meta({ description: '\n            <p>The policy.</p>\n         ' }),
    }),
  )
  .output(PutClusterPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ClustersClusterArnPolicy = os
  .route({
    method: 'DELETE',
    path: '/v1/clusters/{clusterArn}/policy',
    description:
      '\n            <p>Deletes the MSK cluster policy specified by the Amazon Resource Name (ARN) in the request.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterArn: z.string() }))
  .output(DeleteClusterPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurationsArn = os
  .route({
    method: 'GET',
    path: '/v1/configurations/{arn}',
    description: '\n            <p>Returns a description of this MSK configuration.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ arn: z.string() }))
  .output(DescribeConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConfigurationsArn = os
  .route({
    method: 'PUT',
    path: '/v1/configurations/{arn}',
    description: '\n            <p>Updates an MSK configuration.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z.string(),
      description: z
        .string()
        .meta({
          description:
            '\n            <p>The description of the configuration revision.</p>\n         ',
        })
        .exactOptional(),
      serverProperties: z
        .string()
        .meta({
          description:
            '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
        }),
    }),
  )
  .output(UpdateConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConfigurationsArn = os
  .route({
    method: 'DELETE',
    path: '/v1/configurations/{arn}',
    description: '\n            <p>Deletes an MSK Configuration.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ arn: z.string() }))
  .output(DeleteConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VpcConnectionArn = os
  .route({
    method: 'GET',
    path: '/v1/vpc-connection/{arn}',
    description:
      '\n            <p>Returns a description of this MSK VPC connection.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ arn: z.string() }))
  .output(DescribeVpcConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1VpcConnectionArn = os
  .route({
    method: 'DELETE',
    path: '/v1/vpc-connection/{arn}',
    description: '\n            <p>Deletes a MSK VPC connection.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ arn: z.string() }))
  .output(DeleteVpcConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OperationsClusterOperationArn = os
  .route({
    method: 'GET',
    path: '/v1/operations/{clusterOperationArn}',
    description:
      '\n            <p>Returns a description of the cluster operation specified by the ARN.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterOperationArn: z.string() }))
  .output(DescribeClusterOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurationsArnRevisionsRevision = os
  .route({
    method: 'GET',
    path: '/v1/configurations/{arn}/revisions/{revision}',
    description:
      '\n            <p>Returns a description of this revision of the configuration.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z.string(),
      revision: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DescribeConfigurationRevisionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ClustersClusterArnBootstrapBrokers = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}/bootstrap-brokers',
    description:
      '\n            <p>A list of brokers that a client application can use to bootstrap.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterArn: z.string() }))
  .output(GetBootstrapBrokersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CompatibleKafkaVersions = os
  .route({
    method: 'GET',
    path: '/v1/compatible-kafka-versions',
    description:
      '\n            <p>Gets the Apache Kafka versions to which you can update the MSK cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ clusterArn: z.string().exactOptional() }))
  .output(GetCompatibleKafkaVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ClustersClusterArnOperations = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}/operations',
    description:
      '\n            <p>Returns a list of all the operations that have been performed on the specified MSK cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListClusterOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConfigurationsArnRevisions = os
  .route({
    method: 'GET',
    path: '/v1/configurations/{arn}/revisions',
    description:
      '\n            <p>Returns a list of all the MSK configurations in this Region.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListConfigurationRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1KafkaVersions = os
  .route({
    method: 'GET',
    path: '/v1/kafka-versions',
    description: '\n            <p>Returns a list of Apache Kafka versions.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListKafkaVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ClustersClusterArnNodes = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}/nodes',
    description:
      '\n            <p>Returns a list of the broker nodes in the cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListNodesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TagsResourceArn = os
  .route({
    method: 'GET',
    path: '/v1/tags/{resourceArn}',
    description:
      '\n            <p>Returns a list of the tags associated with the specified resource.</p>\n         ',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsResourceArn = os
  .route({
    method: 'POST',
    path: '/v1/tags/{resourceArn}',
    description: '\n            <p>Adds tags to the specified MSK resource.</p>\n         ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ClustersClusterArnClientVpcConnections = os
  .route({
    method: 'GET',
    path: '/v1/clusters/{clusterArn}/client-vpc-connections',
    description:
      '\n            <p>Returns a list of all the VPC connections in this Region.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListClientVpcConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VpcConnections = os
  .route({
    method: 'GET',
    path: '/v1/vpc-connections',
    description:
      '\n            <p>Returns a list of all the VPC connections in this Region.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListVpcConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnClientVpcConnection = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/client-vpc-connection',
    description: '\n            <p>Returns empty response.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      vpcConnectionArn: z
        .string()
        .meta({ description: '\n            <p>The VPC connection ARN.</p>\n         ' }),
    }),
  )
  .output(RejectClientVpcConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnRebootBroker = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/reboot-broker',
    description: 'Reboots brokers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      brokerIds: z
        .array(StringSchema)
        .meta({
          description:
            '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
        }),
    }),
  )
  .output(RebootBrokerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/v1/tags/{resourceArn}#tagKeys',
    description:
      '\n            <p>Removes the tags associated with the keys that are provided in the query.</p>\n         ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnNodesCount = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/nodes/count',
    description:
      '\n            <p>Updates the number of broker nodes in the cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      currentVersion: z
        .string()
        .meta({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
      targetNumberOfBrokerNodes: z
        .int()
        .min(1)
        .max(15)
        .meta({
          description:
            '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
        }),
    }),
  )
  .output(UpdateBrokerCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnNodesType = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/nodes/type',
    description: '\n            <p>Updates EC2 instance type.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      currentVersion: z
        .string()
        .meta({
          description:
            '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
        }),
      targetInstanceType: z
        .string()
        .meta({
          description:
            '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
        }),
    }),
  )
  .output(UpdateBrokerTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnNodesStorage = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/nodes/storage',
    description:
      '\n            <p>Updates the EBS storage associated with MSK brokers.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      currentVersion: z
        .string()
        .meta({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
      targetBrokerEBSVolumeInfo: z
        .array(BrokerEBSVolumeInfoSchema)
        .meta({
          description:
            '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
        }),
    }),
  )
  .output(UpdateBrokerStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnConnectivity = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/connectivity',
    description:
      "\n            <p>Updates the cluster's connectivity configuration.</p>\n         ",
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      connectivityInfo: z
        .object({
          PublicAccess: z
            .intersection(
              PublicAccessSchema,
              z
                .any()
                .meta({
                  description: '\n            <p>Public access control for brokers.</p>\n         ',
                }),
            )
            .exactOptional(),
          VpcConnectivity: z
            .intersection(
              VpcConnectivitySchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Information about the broker access configuration.</p>\n         ',
        }),
      currentVersion: z
        .string()
        .meta({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
    }),
  )
  .output(UpdateConnectivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnConfiguration = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/configuration',
    description:
      '\n            <p>Updates the cluster with the configuration that is specified in the request body.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      configurationInfo: z
        .object({
          Arn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                }),
            )
            .exactOptional(),
          Revision: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The revision of the configuration to use.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        }),
      currentVersion: z
        .string()
        .meta({
          description:
            '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
        }),
    }),
  )
  .output(UpdateClusterConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnVersion = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/version',
    description:
      '\n            <p>Updates the Apache Kafka version for the cluster.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      configurationInfo: z
        .object({
          Arn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                }),
            )
            .exactOptional(),
          Revision: z
            .intersection(
              LongSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The revision of the configuration to use.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
        })
        .exactOptional(),
      currentVersion: z
        .string()
        .meta({ description: '\n            <p>Current cluster version.</p>\n            ' }),
      targetKafkaVersion: z
        .string()
        .meta({ description: '\n            <p>Target Kafka version.</p>\n            ' }),
    }),
  )
  .output(UpdateClusterKafkaVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnMonitoring = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/monitoring',
    description:
      '\n            <p>Updates the monitoring settings for the cluster. You can use this operation to specify which Apache Kafka metrics you want Amazon MSK to send to Amazon CloudWatch. You can also specify settings for open monitoring with Prometheus.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      currentVersion: z
        .string()
        .meta({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
      enhancedMonitoring: z
        .enum(['DEFAULT', 'PER_BROKER', 'PER_TOPIC_PER_BROKER', 'PER_TOPIC_PER_PARTITION'])
        .meta({
          description:
            '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
        })
        .exactOptional(),
      openMonitoring: z
        .object({
          Prometheus: z
            .intersection(
              PrometheusInfoSchema,
              z.any().meta({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
        })
        .exactOptional(),
      loggingInfo: z
        .object({ BrokerLogs: z.intersection(BrokerLogsSchema, z.any()).exactOptional() })
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(UpdateMonitoringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ClustersClusterArnSecurity = os
  .route({
    method: 'PATCH',
    path: '/v1/clusters/{clusterArn}/security',
    description:
      '\n            <p>Updates the security settings for the cluster. You can use this operation to specify encryption and authentication on existing clusters.</p>\n         ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      clientAuthentication: z
        .object({
          Sasl: z
            .intersection(
              SaslSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
                }),
            )
            .exactOptional(),
          Tls: z
            .intersection(
              TlsSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
                }),
            )
            .exactOptional(),
          Unauthenticated: z
            .intersection(
              UnauthenticatedSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Includes all client authentication information.</p>\n         ',
        })
        .exactOptional(),
      currentVersion: z
        .string()
        .meta({
          description:
            "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
        }),
      encryptionInfo: z
        .object({
          EncryptionAtRest: z
            .intersection(
              EncryptionAtRestSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The data-volume encryption details.</p>\n         ',
                }),
            )
            .exactOptional(),
          EncryptionInTransit: z
            .intersection(
              EncryptionInTransitSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>The details for encryption in transit.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateSecurityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ClustersClusterArnStorage = os
  .route({
    method: 'PUT',
    path: '/v1/clusters/{clusterArn}/storage',
    description: 'Updates cluster broker volume size (or) sets cluster storage mode to TIERED.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      clusterArn: z.string(),
      currentVersion: z
        .string()
        .meta({
          description:
            '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
        }),
      provisionedThroughput: z
        .object({
          Enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
                }),
            )
            .exactOptional(),
          VolumeThroughput: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
        })
        .exactOptional(),
      storageMode: z
        .enum(['LOCAL', 'TIERED'])
        .meta({ description: 'Controls storage mode for various supported storage tiers.' })
        .exactOptional(),
      volumeSizeGB: z
        .int()
        .meta({ description: '\n            <p>size of the EBS volume to update.</p>\n         ' })
        .exactOptional(),
    }),
  )
  .output(UpdateStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

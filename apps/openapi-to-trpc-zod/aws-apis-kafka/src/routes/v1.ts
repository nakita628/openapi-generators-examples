import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ClustersClusterArnScramSecrets: t.procedure
    .input(
      z.object({
        clusterArn: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListScramSecretsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterArnScramSecrets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterArnScramSecrets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Clusters: t.procedure
    .input(
      z.object({
        clusterNameFilter: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Clusters: t.procedure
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
                z
                  .any()
                  .meta({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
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
            description:
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Configurations: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Configurations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VpcConnection: t.procedure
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
            description:
              '\n            <p>The authentication type of VPC connection.</p>\n         ',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArn: t.procedure
    .input(z.object({ clusterArn: z.string() }))
    .output(DescribeClusterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterArn: t.procedure
    .input(z.object({ clusterArn: z.string(), currentVersion: z.string().exactOptional() }))
    .output(DeleteClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnPolicy: t.procedure
    .input(z.object({ clusterArn: z.string() }))
    .output(GetClusterPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnPolicy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterArnPolicy: t.procedure
    .input(z.object({ clusterArn: z.string() }))
    .output(DeleteClusterPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArn: t.procedure
    .input(z.object({ arn: z.string() }))
    .output(DescribeConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurationsArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurationsArn: t.procedure
    .input(z.object({ arn: z.string() }))
    .output(DeleteConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VpcConnectionArn: t.procedure
    .input(z.object({ arn: z.string() }))
    .output(DescribeVpcConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VpcConnectionArn: t.procedure
    .input(z.object({ arn: z.string() }))
    .output(DeleteVpcConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OperationsClusterOperationArn: t.procedure
    .input(z.object({ clusterOperationArn: z.string() }))
    .output(DescribeClusterOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArnRevisionsRevision: t.procedure
    .input(z.object({ arn: z.string(), revision: z.int() }))
    .output(DescribeConfigurationRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnBootstrapBrokers: t.procedure
    .input(z.object({ clusterArn: z.string() }))
    .output(GetBootstrapBrokersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompatibleKafkaVersions: t.procedure
    .input(z.object({ clusterArn: z.string().exactOptional() }))
    .output(GetCompatibleKafkaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnOperations: t.procedure
    .input(
      z.object({
        clusterArn: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListClusterOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArnRevisions: t.procedure
    .input(
      z.object({
        arn: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListConfigurationRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KafkaVersions: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListKafkaVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnNodes: t.procedure
    .input(
      z.object({
        clusterArn: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListNodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsResourceArn: t.procedure
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnClientVpcConnections: t.procedure
    .input(
      z.object({
        clusterArn: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListClientVpcConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VpcConnections: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVpcConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnClientVpcConnection: t.procedure
    .input(
      z.object({
        clusterArn: z.string(),
        vpcConnectionArn: z
          .string()
          .meta({ description: '\n            <p>The VPC connection ARN.</p>\n         ' }),
      }),
    )
    .output(RejectClientVpcConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnRebootBroker: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsResourceArnTagKeys: t.procedure
    .input(z.object({ resourceArn: z.string(), tagKeys: z.array(StringSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesCount: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesStorage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnConnectivity: t.procedure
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
                    description:
                      '\n            <p>Public access control for brokers.</p>\n         ',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnConfiguration: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnVersion: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnMonitoring: t.procedure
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
                z
                  .any()
                  .meta({ description: '\n            <p>Prometheus settings.</p>\n         ' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterArnSecurity: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnStorage: t.procedure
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
          .meta({
            description: '\n            <p>size of the EBS volume to update.</p>\n         ',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

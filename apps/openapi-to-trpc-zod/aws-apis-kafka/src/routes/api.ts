import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BrokerNodeGroupInfoSchema,
  ClientAuthenticationSchema,
  ConfigurationInfoSchema,
  CreateClusterV2ResponseSchema,
  DescribeClusterOperationV2ResponseSchema,
  DescribeClusterV2ResponseSchema,
  EncryptionInfoSchema,
  EnhancedMonitoringSchema,
  IntegerMin1Max15Schema,
  ListClusterOperationsV2ResponseSchema,
  ListClustersV2ResponseSchema,
  ListOfVpcConfigSchema,
  LoggingInfoSchema,
  OpenMonitoringInfoSchema,
  ServerlessClientAuthenticationSchema,
  StorageModeSchema,
  StringMin1Max128Schema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2Clusters: t.procedure
    .input(
      z.object({
        clusterNameFilter: z.string().exactOptional(),
        clusterTypeFilter: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListClustersV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Clusters: t.procedure
    .input(
      z.object({
        clusterName: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '\n            <p>A map of tags that you want the cluster to have.</p>\n         ',
          })
          .exactOptional(),
        provisioned: z
          .object({
            BrokerNodeGroupInfo: z
              .intersection(
                BrokerNodeGroupInfoSchema,
                z
                  .any()
                  .meta({
                    description: '\n            <p>Information about the brokers.</p>\n         ',
                  }),
              )
              .exactOptional(),
            ClientAuthentication: z
              .intersection(
                ClientAuthenticationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                  }),
              )
              .exactOptional(),
            ConfigurationInfo: z
              .intersection(
                ConfigurationInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Represents the configuration that you want Amazon MSK to use for the brokers in a cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            EncryptionInfo: z
              .intersection(
                EncryptionInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Includes all encryption-related information.</p>\n         ',
                  }),
              )
              .exactOptional(),
            EnhancedMonitoring: z
              .intersection(
                EnhancedMonitoringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Specifies the level of monitoring for the MSK cluster. The possible values are DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION.</p>\n         ',
                  }),
              )
              .exactOptional(),
            OpenMonitoring: z
              .intersection(
                OpenMonitoringInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The settings for open monitoring.</p>\n         ',
                  }),
              )
              .exactOptional(),
            KafkaVersion: z
              .intersection(
                StringMin1Max128Schema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The Apache Kafka version that you want for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            LoggingInfo: z
              .intersection(
                LoggingInfoSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Log delivery information for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            NumberOfBrokerNodes: z
              .intersection(
                IntegerMin1Max15Schema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            StorageMode: z
              .intersection(
                StorageModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>This controls storage mode for supported storage tiers.</p>\n         ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: '\n            <p>Provisioned cluster request.</p>\n         ' })
          .exactOptional(),
        serverless: z
          .object({
            VpcConfigs: z
              .intersection(
                ListOfVpcConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>The configuration of the Amazon VPCs for the cluster.</p>\n         ',
                  }),
              )
              .exactOptional(),
            ClientAuthentication: z
              .intersection(
                ServerlessClientAuthenticationSchema,
                z
                  .any()
                  .meta({
                    description:
                      '\n            <p>Includes all client authentication information.</p>\n         ',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: '\n            <p>Serverless cluster request.</p>\n         ' })
          .exactOptional(),
      }),
    )
    .output(CreateClusterV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClustersClusterArn: t.procedure
    .input(z.object({ clusterArn: z.string() }))
    .output(DescribeClusterV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OperationsClusterOperationArn: t.procedure
    .input(z.object({ clusterOperationArn: z.string() }))
    .output(DescribeClusterOperationV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClustersClusterArnOperations: t.procedure
    .input(
      z.object({
        clusterArn: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListClusterOperationsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          clusterNameFilter: v.string(),
          clusterTypeFilter: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListClustersV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Clusters: t.procedure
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
    .output(CreateClusterV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClustersClusterArn: t.procedure
    .input(v.object({ clusterArn: v.string() }))
    .output(DescribeClusterV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2OperationsClusterOperationArn: t.procedure
    .input(v.object({ clusterOperationArn: v.string() }))
    .output(DescribeClusterOperationV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ClustersClusterArnOperations: t.procedure
    .input(
      v.object({
        clusterArn: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListClusterOperationsV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

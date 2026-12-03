import { os } from '@orpc/server'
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

export const getApiV2Clusters = os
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
  .output(ListClustersV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Clusters = os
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
  .output(CreateClusterV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClustersClusterArn = os
  .route({
    method: 'GET',
    path: '/api/v2/clusters/{clusterArn}',
    description:
      '\n            <p>Returns a description of the MSK cluster whose Amazon Resource Name (ARN) is specified in the request.</p>\n         ',
    successDescription: 'Success',
  })
  .input(v.object({ clusterArn: v.string() }))
  .output(DescribeClusterV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2OperationsClusterOperationArn = os
  .route({
    method: 'GET',
    path: '/api/v2/operations/{clusterOperationArn}',
    description:
      '\n            <p>Returns a description of the cluster operation specified by the ARN.</p>\n',
    successDescription: 'Success',
  })
  .input(v.object({ clusterOperationArn: v.string() }))
  .output(DescribeClusterOperationV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ClustersClusterArnOperations = os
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
  .output(ListClusterOperationsV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

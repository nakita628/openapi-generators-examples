import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScramSecretsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClustersClusterArnScramSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          secretArnList: Schema.Array(StringSchema).annotate({
            description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchAssociateScramSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterArnScramSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          secretArnList: Schema.Array(StringSchema).annotate({
            description: '\n            <p>List of AWS Secrets Manager secret ARNs.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDisassociateScramSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Clusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterNameFilter: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClustersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Clusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brokerNodeGroupInfo: Schema.Struct({
            BrokerAZDistribution: Schema.optionalKey(
              (() => {
                const M0 = BrokerAZDistributionSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    "\n            <p>The distribution of broker nodes across Availability Zones. This is an optional parameter. If you don't specify it, Amazon MSK gives it the value DEFAULT. You can also explicitly set this parameter to the value DEFAULT. No other values are currently allowed.</p>\n         <p>Amazon MSK distributes the broker nodes evenly across the Availability Zones that correspond to the subnets you provide when you create the cluster.</p>\n         ",
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            ClientSubnets: Schema.optionalKey(
              (() => {
                const M0 = ListOfStringSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    "\n            <p>The list of subnets to connect to in the client virtual private cloud (VPC). AWS creates elastic network interfaces inside these subnets. Client applications use elastic network interfaces to produce and consume data. Client subnets can't occupy the Availability Zone with ID use use1-az3.</p>\n         ",
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            InstanceType: Schema.optionalKey(
              (() => {
                const M0 = StringMin5Max32Schema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '\n            <p>The type of Amazon EC2 instances to use for Apache Kafka brokers. The following instance types are allowed: kafka.m5.large, kafka.m5.xlarge, kafka.m5.2xlarge,\nkafka.m5.4xlarge, kafka.m5.12xlarge, and kafka.m5.24xlarge.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            SecurityGroups: Schema.optionalKey(
              (() => {
                const M0 = ListOfStringSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    "\n            <p>The AWS security groups to associate with the elastic network interfaces in order to specify who can connect to and communicate with the Amazon MSK cluster. If you don't specify a security group, Amazon MSK uses the default security group associated with the VPC.</p>\n         ",
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            StorageInfo: Schema.optionalKey(
              (() => {
                const M0 = StorageInfoSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '\n            <p>Contains information about storage volumes attached to MSK broker nodes.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            ConnectivityInfo: Schema.optionalKey(
              (() => {
                const M0 = ConnectivityInfoSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '\n            <p>Information about the broker access configuration.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            ZoneIds: Schema.optionalKey(
              (() => {
                const M0 = ListOfStringSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '\n            <p>The list of zoneIds for the cluster in the virtual private cloud (VPC).</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              '\n            <p>Describes the setup to be used for Apache Kafka broker nodes in the cluster.</p>\n         ',
          }),
          clientAuthentication: Schema.optionalKey(
            Schema.Struct({
              Sasl: Schema.optionalKey(
                (() => {
                  const M0 = SaslSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Tls: Schema.optionalKey(
                (() => {
                  const M0 = TlsSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Unauthenticated: Schema.optionalKey(
                (() => {
                  const M0 = UnauthenticatedSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Includes all client authentication information.</p>\n         ',
            }),
          ),
          clusterName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: '\n            <p>The name of the cluster.</p>\n         ' }),
          configurationInfo: Schema.optionalKey(
            Schema.Struct({
              Arn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Revision: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>The revision of the configuration to use.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            }),
          ),
          encryptionInfo: Schema.optionalKey(
            Schema.Struct({
              EncryptionAtRest: Schema.optionalKey(
                (() => {
                  const M0 = EncryptionAtRestSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              EncryptionInTransit: Schema.optionalKey(
                (() => {
                  const M0 = EncryptionInTransitSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            }),
          ),
          enhancedMonitoring: Schema.optionalKey(
            Schema.Literals([
              'DEFAULT',
              'PER_BROKER',
              'PER_TOPIC_PER_BROKER',
              'PER_TOPIC_PER_PARTITION',
            ]).annotate({
              description:
                '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            }),
          ),
          openMonitoring: Schema.optionalKey(
            Schema.Struct({
              Prometheus: Schema.optionalKey(
                (() => {
                  const M0 = PrometheusInfoSchema
                  const M1 = Schema.Unknown.annotate({
                    description: '\n            <p>Prometheus settings.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            }),
          ),
          kafkaVersion: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description: '\n            <p>The version of Apache Kafka.</p>\n         ',
          }),
          loggingInfo: Schema.optionalKey(
            Schema.Struct({
              BrokerLogs: Schema.optionalKey(
                (() => {
                  const M0 = BrokerLogsSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: '' }),
          ),
          numberOfBrokerNodes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(15),
          ).annotate({
            description:
              '\n            <p>The number of broker nodes in the cluster.</p>\n         ',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: '\n            <p>Create tags when creating the cluster.</p>\n         ',
            }),
          ),
          storageMode: Schema.optionalKey(
            Schema.Literals(['LOCAL', 'TIERED']).annotate({
              description: 'Controls storage mode for various supported storage tiers.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Configurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConfigurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Configurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: '\n            <p>The description of the configuration.</p>\n         ',
            }),
          ),
          kafkaVersions: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description:
                '\n            <p>The versions of Apache Kafka with which you can use this MSK configuration.</p>\n         ',
            }),
          ),
          name: Schema.String.annotate({
            description: '\n            <p>The name of the configuration.</p>\n         ',
          }),
          serverProperties: Schema.String.annotate({
            description:
              '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VpcConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          targetClusterArn: Schema.String.annotate({
            description:
              '\n            <p>The cluster Amazon Resource Name (ARN) for the VPC connection.</p>\n         ',
          }),
          authentication: Schema.String.annotate({
            description:
              '\n            <p>The authentication type of VPC connection.</p>\n         ',
          }),
          vpcId: Schema.String.annotate({
            description: '\n            <p>The VPC ID of VPC connection.</p>\n         ',
          }),
          clientSubnets: Schema.Array(StringSchema).annotate({
            description: '\n            <p>The list of client subnets.</p>\n         ',
          }),
          securityGroups: Schema.Array(StringSchema).annotate({
            description: '\n            <p>The list of security groups.</p>\n         ',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: '\n            <p>A map of tags for the VPC connection.</p>\n         ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateVpcConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clusterArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeClusterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clusterArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetClusterPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: '\n            <p>The policy version.</p>\n         ',
            }),
          ),
          policy: Schema.String.annotate({
            description: '\n            <p>The policy.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutClusterPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ClustersClusterArnPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clusterArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteClusterPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ arn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConfigurationsArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '\n            <p>The description of the configuration revision.</p>\n         ',
            }),
          ),
          serverProperties: Schema.String.annotate({
            description:
              '\n            <p>Contents of the <filename>server.properties</filename> file. When using the API, you must ensure that the contents of the file are base64 encoded. \n               When using the AWS Management Console, the SDK, or the AWS CLI, the contents of <filename>server.properties</filename> can be in plaintext.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConfigurationsArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ arn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VpcConnectionArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ arn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeVpcConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VpcConnectionArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ arn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteVpcConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OperationsClusterOperationArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clusterOperationArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeClusterOperationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArnRevisionsRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ arn: Schema.String, revision: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeConfigurationRevisionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnBootstrapBrokers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ clusterArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBootstrapBrokersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CompatibleKafkaVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterArn: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetCompatibleKafkaVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClusterOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConfigurationsArnRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConfigurationRevisionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KafkaVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListKafkaVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNodesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsResourceArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          tags: Schema.Record(Schema.String, StringSchema).annotate({
            description: '\n            <p>The key-value pair for the resource tag.</p>\n         ',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ClustersClusterArnClientVpcConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClientVpcConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VpcConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVpcConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnClientVpcConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          vpcConnectionArn: Schema.String.annotate({
            description: '\n            <p>The VPC connection ARN.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RejectClientVpcConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnRebootBroker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          brokerIds: Schema.Array(StringSchema).annotate({
            description:
              '\n            <p>The list of broker IDs to be rebooted. The reboot-broker operation supports rebooting one broker at a time.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RebootBrokerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ resourceArn: Schema.String, tagKeys: Schema.Array(StringSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.String.annotate({
            description:
              '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          }),
          targetNumberOfBrokerNodes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(15),
          ).annotate({
            description:
              '\n            <p>The number of broker nodes that you want the cluster to have after this operation completes successfully.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBrokerCountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.String.annotate({
            description:
              '\n            <p>The cluster version that you want to change. After this operation completes successfully, the cluster will have a new version.</p>\n         ',
          }),
          targetInstanceType: Schema.String.annotate({
            description:
              '\n            <p>The Amazon MSK broker type that you want all of the brokers in this cluster to be.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBrokerTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnNodesStorage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.String.annotate({
            description:
              '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          }),
          targetBrokerEBSVolumeInfo: Schema.Array(BrokerEBSVolumeInfoSchema).annotate({
            description:
              '\n            <p>Describes the target volume size and the ID of the broker to apply the update to.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBrokerStorageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnConnectivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          connectivityInfo: Schema.Struct({
            PublicAccess: Schema.optionalKey(
              (() => {
                const M0 = PublicAccessSchema
                const M1 = Schema.Unknown.annotate({
                  description: '\n            <p>Public access control for brokers.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            VpcConnectivity: Schema.optionalKey(
              (() => {
                const M0 = VpcConnectivitySchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '\n            <p>VPC connectivity access control for brokers.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              '\n            <p>Information about the broker access configuration.</p>\n         ',
          }),
          currentVersion: Schema.String.annotate({
            description:
              "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConnectivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          configurationInfo: Schema.Struct({
            Arn: Schema.optionalKey(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown.annotate({
                  description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            Revision: Schema.optionalKey(
              (() => {
                const M0 = LongSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '\n            <p>The revision of the configuration to use.</p>\n         ',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
          }),
          currentVersion: Schema.String.annotate({
            description:
              '\n            <p>The version of the cluster that needs to be updated.</p>\n         ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateClusterConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          configurationInfo: Schema.optionalKey(
            Schema.Struct({
              Arn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: '\n            <p>ARN of the configuration to use.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Revision: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>The revision of the configuration to use.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Specifies the configuration to use for the brokers.</p>\n         ',
            }),
          ),
          currentVersion: Schema.String.annotate({
            description: '\n            <p>Current cluster version.</p>\n            ',
          }),
          targetKafkaVersion: Schema.String.annotate({
            description: '\n            <p>Target Kafka version.</p>\n            ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateClusterKafkaVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnMonitoring: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.String.annotate({
            description:
              "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          }),
          enhancedMonitoring: Schema.optionalKey(
            Schema.Literals([
              'DEFAULT',
              'PER_BROKER',
              'PER_TOPIC_PER_BROKER',
              'PER_TOPIC_PER_PARTITION',
            ]).annotate({
              description:
                '\n            <p>Specifies which metrics are gathered for the MSK cluster. This property has the following possible values: DEFAULT, PER_BROKER, PER_TOPIC_PER_BROKER, and PER_TOPIC_PER_PARTITION. For a list of the metrics associated with each of these levels of monitoring, see <a href="https://docs.aws.amazon.com/msk/latest/developerguide/monitoring.html">Monitoring</a>.</p>\n         ',
            }),
          ),
          openMonitoring: Schema.optionalKey(
            Schema.Struct({
              Prometheus: Schema.optionalKey(
                (() => {
                  const M0 = PrometheusInfoSchema
                  const M1 = Schema.Unknown.annotate({
                    description: '\n            <p>Prometheus settings.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>JMX and Node monitoring for the MSK cluster.</p>\n         ',
            }),
          ),
          loggingInfo: Schema.optionalKey(
            Schema.Struct({
              BrokerLogs: Schema.optionalKey(
                (() => {
                  const M0 = BrokerLogsSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMonitoringResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ClustersClusterArnSecurity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          clientAuthentication: Schema.optionalKey(
            Schema.Struct({
              Sasl: Schema.optionalKey(
                (() => {
                  const M0 = SaslSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Details for ClientAuthentication using SASL.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Tls: Schema.optionalKey(
                (() => {
                  const M0 = TlsSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Details for ClientAuthentication using TLS.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Unauthenticated: Schema.optionalKey(
                (() => {
                  const M0 = UnauthenticatedSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Contains information about unauthenticated traffic to the cluster.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Includes all client authentication information.</p>\n         ',
            }),
          ),
          currentVersion: Schema.String.annotate({
            description:
              "\n            <p>The version of the MSK cluster to update. Cluster versions aren't simple numbers. You can describe an MSK cluster to find its version. When this update operation is successful, it generates a new cluster version.</p>\n         ",
          }),
          encryptionInfo: Schema.optionalKey(
            Schema.Struct({
              EncryptionAtRest: Schema.optionalKey(
                (() => {
                  const M0 = EncryptionAtRestSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>The data-volume encryption details.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              EncryptionInTransit: Schema.optionalKey(
                (() => {
                  const M0 = EncryptionInTransitSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>The details for encryption in transit.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Includes encryption-related information, such as the AWS KMS key used for encrypting data at rest and whether you want MSK to encrypt your data in transit.</p>\n         ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSecurityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ClustersClusterArnStorage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterArn: Schema.String,
          currentVersion: Schema.String.annotate({
            description:
              '\n            <p>The version of cluster to update from. A successful operation will then generate a new version.</p>\n         ',
          }),
          provisionedThroughput: Schema.optionalKey(
            Schema.Struct({
              Enabled: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Provisioned throughput is enabled or not.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              VolumeThroughput: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '\n            <p>Throughput value of the EBS volumes for the data drive on each kafka broker node in MiB per second.</p>\n         ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                '\n            <p>Contains information about provisioned throughput for EBS storage volumes attached to kafka broker nodes.</p>\n         ',
            }),
          ),
          storageMode: Schema.optionalKey(
            Schema.Literals(['LOCAL', 'TIERED']).annotate({
              description: 'Controls storage mode for various supported storage tiers.',
            }),
          ),
          volumeSizeGB: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: '\n            <p>size of the EBS volume to update.</p>\n         ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateStorageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

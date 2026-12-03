import * as z from 'zod'

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const AddLayerVersionPermissionResponseSchema = z.object({
  Statement: z
    .intersection(StringSchema, z.any().meta({ description: 'The permission statement.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the current revision of the policy.' }),
    )
    .exactOptional(),
})

export type AddLayerVersionPermissionResponseSchema = z.infer<
  typeof AddLayerVersionPermissionResponseSchema
>

export const ServiceExceptionSchema = z.any()

export type ServiceExceptionSchema = z.infer<typeof ServiceExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceConflictExceptionSchema = z.any()

export type ResourceConflictExceptionSchema = z.infer<typeof ResourceConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueExceptionSchema = z.infer<
  typeof InvalidParameterValueExceptionSchema
>

export const PolicyLengthExceededExceptionSchema = z.any()

export type PolicyLengthExceededExceptionSchema = z.infer<
  typeof PolicyLengthExceededExceptionSchema
>

export const PreconditionFailedExceptionSchema = z.any()

export type PreconditionFailedExceptionSchema = z.infer<typeof PreconditionFailedExceptionSchema>

export const AddPermissionResponseSchema = z.object({
  Statement: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: "The permission statement that's added to the function policy." }),
    )
    .exactOptional(),
})

export type AddPermissionResponseSchema = z.infer<typeof AddPermissionResponseSchema>

export const FunctionArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )

export type FunctionArnSchema = z.infer<typeof FunctionArnSchema>

export const AliasSchema = z
  .string()
  .regex(/(?!^[0-9]+$)([a-zA-Z0-9-_]+)/)
  .min(1)
  .max(128)

export type AliasSchema = z.infer<typeof AliasSchema>

export const VersionSchema = z
  .string()
  .regex(/(\$LATEST|[0-9]+)/)
  .min(1)
  .max(1024)

export type VersionSchema = z.infer<typeof VersionSchema>

export const DescriptionSchema = z.string().min(0).max(256)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const WeightSchema = z.number().min(0).max(1)

export type WeightSchema = z.infer<typeof WeightSchema>

export const AdditionalVersionWeightsSchema = z.record(z.string(), WeightSchema)

export type AdditionalVersionWeightsSchema = z.infer<typeof AdditionalVersionWeightsSchema>

export const AliasRoutingConfigurationSchema = z
  .object({
    AdditionalVersionWeights: z
      .intersection(
        AdditionalVersionWeightsSchema,
        z
          .any()
          .meta({
            description: "The second version, and the percentage of traffic that's routed to it.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">traffic-shifting</a> configuration of a Lambda function alias.',
  })

export type AliasRoutingConfigurationSchema = z.infer<typeof AliasRoutingConfigurationSchema>

export const AliasConfigurationSchema = z
  .object({
    AliasArn: z
      .intersection(
        FunctionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the alias.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(AliasSchema, z.any().meta({ description: 'The name of the alias.' }))
      .exactOptional(),
    FunctionVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The function version that the alias invokes.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the alias.' }))
      .exactOptional(),
    RoutingConfig: z
      .intersection(
        AliasRoutingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-traffic-shifting-using-aliases.html">routing configuration</a> of the alias.',
          }),
      )
      .exactOptional(),
    RevisionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A unique identifier that changes when you update the alias.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides configuration information about a Lambda function <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html">alias</a>.',
  })

export type AliasConfigurationSchema = z.infer<typeof AliasConfigurationSchema>

export const CodeSigningConfigIdSchema = z.string().regex(/csc-[a-zA-Z0-9-_\.]{17}/)

export type CodeSigningConfigIdSchema = z.infer<typeof CodeSigningConfigIdSchema>

export const CodeSigningConfigArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:code-signing-config:csc-[a-z0-9]{17}/,
  )
  .max(200)

export type CodeSigningConfigArnSchema = z.infer<typeof CodeSigningConfigArnSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/)

export type ArnSchema = z.infer<typeof ArnSchema>

export const SigningProfileVersionArnsSchema = z.array(ArnSchema).min(1).max(20)

export type SigningProfileVersionArnsSchema = z.infer<typeof SigningProfileVersionArnsSchema>

export const AllowedPublishersSchema = z
  .object({
    SigningProfileVersionArns: z.intersection(
      SigningProfileVersionArnsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for each of the signing profiles. A signing profile defines a trusted user who can sign a code package. ',
        }),
    ),
  })
  .meta({ description: 'List of signing profiles that can sign a code package. ' })

export type AllowedPublishersSchema = z.infer<typeof AllowedPublishersSchema>

export const CodeSigningPolicySchema = z.enum(['Warn', 'Enforce'])

export type CodeSigningPolicySchema = z.infer<typeof CodeSigningPolicySchema>

export const CodeSigningPoliciesSchema = z
  .object({
    UntrustedArtifactOnDeployment: z
      .intersection(
        CodeSigningPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Code signing configuration policy for deployment validation failure. If you set the policy to <code>Enforce</code>, Lambda blocks the deployment request if signature validation checks fail. If you set the policy to <code>Warn</code>, Lambda allows the deployment and creates a CloudWatch log. </p> <p>Default value: <code>Warn</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Code signing configuration <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html#config-codesigning-policies">policies</a> specify the validation failure action for signature mismatch or expiry.',
  })

export type CodeSigningPoliciesSchema = z.infer<typeof CodeSigningPoliciesSchema>

export const TimestampSchema = z.string()

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const CodeSigningConfigSchema = z
  .object({
    CodeSigningConfigId: z.intersection(
      CodeSigningConfigIdSchema,
      z.any().meta({ description: 'Unique identifer for the Code signing configuration.' }),
    ),
    CodeSigningConfigArn: z.intersection(
      CodeSigningConfigArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the Code signing configuration.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Code signing configuration description.' }),
      )
      .exactOptional(),
    AllowedPublishers: z.intersection(
      AllowedPublishersSchema,
      z.any().meta({ description: 'List of allowed publishers.' }),
    ),
    CodeSigningPolicies: z.intersection(
      CodeSigningPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'The code signing policy controls the validation failure action for signature mismatch or expiry.',
        }),
    ),
    LastModified: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the Code signing configuration was last modified, in ISO-8601 format (YYYY-MM-DDThh:mm:ss.sTZD). ',
        }),
    ),
  })
  .meta({
    description:
      'Details about a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">Code signing configuration</a>. ',
  })

export type CodeSigningConfigSchema = z.infer<typeof CodeSigningConfigSchema>

export const CreateCodeSigningConfigResponseSchema = z.object({
  CodeSigningConfig: z.intersection(
    CodeSigningConfigSchema,
    z.any().meta({ description: 'The code signing configuration.' }),
  ),
})

export type CreateCodeSigningConfigResponseSchema = z.infer<
  typeof CreateCodeSigningConfigResponseSchema
>

export const EventSourcePositionSchema = z.enum(['TRIM_HORIZON', 'LATEST', 'AT_TIMESTAMP'])

export type EventSourcePositionSchema = z.infer<typeof EventSourcePositionSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type DateSchema = z.infer<typeof DateSchema>

export const BatchSizeSchema = z.int().min(1).max(10000)

export type BatchSizeSchema = z.infer<typeof BatchSizeSchema>

export const MaximumBatchingWindowInSecondsSchema = z.int().min(0).max(300)

export type MaximumBatchingWindowInSecondsSchema = z.infer<
  typeof MaximumBatchingWindowInSecondsSchema
>

export const ParallelizationFactorSchema = z.int().min(1).max(10)

export type ParallelizationFactorSchema = z.infer<typeof ParallelizationFactorSchema>

export const PatternSchema = z.string().regex(/.*/).min(0).max(4096)

export type PatternSchema = z.infer<typeof PatternSchema>

export const FilterSchema = z
  .object({
    Pattern: z
      .intersection(
        PatternSchema,
        z
          .any()
          .meta({
            description:
              ' A filter pattern. For more information on the syntax of a filter pattern, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html#filtering-syntax"> Filter rule syntax</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A structure within a <code>FilterCriteria</code> object that defines an event filtering pattern. ',
  })

export type FilterSchema = z.infer<typeof FilterSchema>

export const FilterListSchema = z.array(FilterSchema)

export type FilterListSchema = z.infer<typeof FilterListSchema>

export const FilterCriteriaSchema = z
  .object({
    Filters: z
      .intersection(FilterListSchema, z.any().meta({ description: ' A list of filters. ' }))
      .exactOptional(),
  })
  .meta({ description: ' An object that contains the filters for an event source. ' })

export type FilterCriteriaSchema = z.infer<typeof FilterCriteriaSchema>

export const DestinationArnSchema = z
  .string()
  .regex(
    /^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\-])+:([a-z]{2}(-gov)?-[a-z]+-\d{1})?:(\d{12})?:(.*)/,
  )
  .min(0)
  .max(350)

export type DestinationArnSchema = z.infer<typeof DestinationArnSchema>

export const OnSuccessSchema = z
  .object({
    Destination: z
      .intersection(
        DestinationArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the destination resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A destination for events that were processed successfully.' })

export type OnSuccessSchema = z.infer<typeof OnSuccessSchema>

export const OnFailureSchema = z
  .object({
    Destination: z
      .intersection(
        DestinationArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the destination resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A destination for events that failed processing.' })

export type OnFailureSchema = z.infer<typeof OnFailureSchema>

export const DestinationConfigSchema = z
  .object({
    OnSuccess: z
      .intersection(
        OnSuccessSchema,
        z.any().meta({ description: 'The destination configuration for successful invocations.' }),
      )
      .exactOptional(),
    OnFailure: z
      .intersection(
        OnFailureSchema,
        z.any().meta({ description: 'The destination configuration for failed invocations.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration object that specifies the destination of an event after Lambda processes it.',
  })

export type DestinationConfigSchema = z.infer<typeof DestinationConfigSchema>

export const TopicSchema = z
  .string()
  .regex(/^[^.]([a-zA-Z0-9\-_.]+)/)
  .min(1)
  .max(249)

export type TopicSchema = z.infer<typeof TopicSchema>

export const TopicsSchema = z.array(TopicSchema).length(1)

export type TopicsSchema = z.infer<typeof TopicsSchema>

export const QueueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(1000)

export type QueueSchema = z.infer<typeof QueueSchema>

export const QueuesSchema = z.array(QueueSchema).length(1)

export type QueuesSchema = z.infer<typeof QueuesSchema>

export const SourceAccessTypeSchema = z.enum([
  'BASIC_AUTH',
  'VPC_SUBNET',
  'VPC_SECURITY_GROUP',
  'SASL_SCRAM_512_AUTH',
  'SASL_SCRAM_256_AUTH',
  'VIRTUAL_HOST',
  'CLIENT_CERTIFICATE_TLS_AUTH',
  'SERVER_ROOT_CA_CERTIFICATE',
])

export type SourceAccessTypeSchema = z.infer<typeof SourceAccessTypeSchema>

export const URISchema = z
  .string()
  .regex(/[a-zA-Z0-9-\/*:_+=.@-]*/)
  .min(1)
  .max(200)

export type URISchema = z.infer<typeof URISchema>

export const SourceAccessConfigurationSchema = z
  .object({
    Type: z
      .intersection(
        SourceAccessTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of authentication protocol, VPC components, or virtual host for your event source. For example: <code>"Type":"SASL_SCRAM_512_AUTH"</code>.</p> <ul> <li> <p> <code>BASIC_AUTH</code> – (Amazon MQ) The Secrets Manager secret that stores your broker credentials.</p> </li> <li> <p> <code>BASIC_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL/PLAIN authentication of your Apache Kafka brokers.</p> </li> <li> <p> <code>VPC_SUBNET</code> – (Self-managed Apache Kafka) The subnets associated with your VPC. Lambda connects to these subnets to fetch data from your self-managed Apache Kafka cluster.</p> </li> <li> <p> <code>VPC_SECURITY_GROUP</code> – (Self-managed Apache Kafka) The VPC security group used to manage access to your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_256_AUTH</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-256 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>SASL_SCRAM_512_AUTH</code> – (Amazon MSK, Self-managed Apache Kafka) The Secrets Manager ARN of your secret key used for SASL SCRAM-512 authentication of your self-managed Apache Kafka brokers.</p> </li> <li> <p> <code>VIRTUAL_HOST</code> –- (RabbitMQ) The name of the virtual host in your RabbitMQ broker. Lambda uses this RabbitMQ host as the event source. This property cannot be specified in an UpdateEventSourceMapping API call.</p> </li> <li> <p> <code>CLIENT_CERTIFICATE_TLS_AUTH</code> – (Amazon MSK, self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the certificate chain (X.509 PEM), private key (PKCS#8 PEM), and private key password (optional) used for mutual TLS authentication of your MSK/Apache Kafka brokers.</p> </li> <li> <p> <code>SERVER_ROOT_CA_CERTIFICATE</code> – (Self-managed Apache Kafka) The Secrets Manager ARN of your secret key containing the root CA certificate (X.509 PEM) used for TLS encryption of your Apache Kafka brokers. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    URI: z
      .intersection(
        URISchema,
        z
          .any()
          .meta({
            description:
              'The value for your chosen configuration in <code>Type</code>. For example: <code>"URI": "arn:aws:secretsmanager:us-east-1:01234567890:secret:MyBrokerSecretName"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'To secure and define access to your event source, you can specify the authentication protocol, VPC components, or virtual host.',
  })

export type SourceAccessConfigurationSchema = z.infer<typeof SourceAccessConfigurationSchema>

export const SourceAccessConfigurationsSchema = z
  .array(SourceAccessConfigurationSchema)
  .min(0)
  .max(22)

export type SourceAccessConfigurationsSchema = z.infer<typeof SourceAccessConfigurationsSchema>

export const EndpointSchema = z
  .string()
  .regex(
    /^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\-]*[A-Za-z0-9]):[0-9]{1,5}/,
  )
  .min(1)
  .max(300)

export type EndpointSchema = z.infer<typeof EndpointSchema>

export const EndpointListsSchema = z.array(EndpointSchema).min(1).max(10)

export type EndpointListsSchema = z.infer<typeof EndpointListsSchema>

export const EndpointsSchema = z.record(z.string(), EndpointListsSchema)

export type EndpointsSchema = z.infer<typeof EndpointsSchema>

export const SelfManagedEventSourceSchema = z
  .object({
    Endpoints: z
      .intersection(
        EndpointsSchema,
        z
          .any()
          .meta({
            description:
              'The list of bootstrap servers for your Kafka brokers in the following format: <code>"KAFKA_BOOTSTRAP_SERVERS": ["abc.xyz.com:xxxx","abc2.xyz.com:xxxx"]</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The self-managed Apache Kafka cluster for your event source.' })

export type SelfManagedEventSourceSchema = z.infer<typeof SelfManagedEventSourceSchema>

export const MaximumRecordAgeInSecondsSchema = z.int().min(-1).max(604800)

export type MaximumRecordAgeInSecondsSchema = z.infer<typeof MaximumRecordAgeInSecondsSchema>

export const BisectBatchOnFunctionErrorSchema = z.boolean()

export type BisectBatchOnFunctionErrorSchema = z.infer<typeof BisectBatchOnFunctionErrorSchema>

export const MaximumRetryAttemptsEventSourceMappingSchema = z.int().min(-1).max(10000)

export type MaximumRetryAttemptsEventSourceMappingSchema = z.infer<
  typeof MaximumRetryAttemptsEventSourceMappingSchema
>

export const TumblingWindowInSecondsSchema = z.int().min(0).max(900)

export type TumblingWindowInSecondsSchema = z.infer<typeof TumblingWindowInSecondsSchema>

export const FunctionResponseTypeSchema = z.literal('ReportBatchItemFailures')

export type FunctionResponseTypeSchema = z.infer<typeof FunctionResponseTypeSchema>

export const FunctionResponseTypeListSchema = z.array(FunctionResponseTypeSchema).min(0).max(1)

export type FunctionResponseTypeListSchema = z.infer<typeof FunctionResponseTypeListSchema>

export const AmazonManagedKafkaEventSourceConfigSchema = z
  .object({
    ConsumerGroupId: z
      .intersection(
        URISchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
  })

export type AmazonManagedKafkaEventSourceConfigSchema = z.infer<
  typeof AmazonManagedKafkaEventSourceConfigSchema
>

export const SelfManagedKafkaEventSourceConfigSchema = z
  .object({
    ConsumerGroupId: z
      .intersection(
        URISchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the Kafka consumer group to join. The consumer group ID must be unique among all your Kafka event sources. After creating a Kafka event source mapping with the consumer group ID specified, you cannot update this value. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-msk.html#services-msk-consumer-group-id">Customizable consumer group ID</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specific configuration settings for a self-managed Apache Kafka event source.',
  })

export type SelfManagedKafkaEventSourceConfigSchema = z.infer<
  typeof SelfManagedKafkaEventSourceConfigSchema
>

export const MaximumConcurrencySchema = z.int().min(2).max(1000)

export type MaximumConcurrencySchema = z.infer<typeof MaximumConcurrencySchema>

export const ScalingConfigSchema = z
  .object({
    MaximumConcurrency: z
      .intersection(
        MaximumConcurrencySchema,
        z
          .any()
          .meta({
            description:
              'Limits the number of concurrent instances that the Amazon SQS event source can invoke.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '(Amazon SQS only) The scaling configuration for the event source. To remove the configuration, pass an empty value.',
  })

export type ScalingConfigSchema = z.infer<typeof ScalingConfigSchema>

export const DatabaseNameSchema = z
  .string()
  .regex(/[^ \/\.$\x22]*/)
  .min(1)
  .max(63)

export type DatabaseNameSchema = z.infer<typeof DatabaseNameSchema>

export const CollectionNameSchema = z
  .string()
  .regex(/(^(?!(system\x2e)))(^[_a-zA-Z0-9])([^$]*)/)
  .min(1)
  .max(57)

export type CollectionNameSchema = z.infer<typeof CollectionNameSchema>

export const FullDocumentSchema = z.enum(['UpdateLookup', 'Default'])

export type FullDocumentSchema = z.infer<typeof FullDocumentSchema>

export const DocumentDBEventSourceConfigSchema = z
  .object({
    DatabaseName: z
      .intersection(
        DatabaseNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the database to consume within the DocumentDB cluster. ',
          }),
      )
      .exactOptional(),
    CollectionName: z
      .intersection(
        CollectionNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the collection to consume within the database. If you do not specify a collection, Lambda consumes all collections. ',
          }),
      )
      .exactOptional(),
    FullDocument: z
      .intersection(
        FullDocumentSchema,
        z
          .any()
          .meta({
            description:
              ' Determines what DocumentDB sends to your event stream during document update operations. If set to UpdateLookup, DocumentDB sends a delta describing the changes, along with a copy of the entire document. Otherwise, DocumentDB sends only a partial document that contains the changes. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Specific configuration settings for a DocumentDB event source. ' })

export type DocumentDBEventSourceConfigSchema = z.infer<typeof DocumentDBEventSourceConfigSchema>

export const EventSourceMappingConfigurationSchema = z
  .object({
    UUID: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the event source mapping.' }),
      )
      .exactOptional(),
    StartingPosition: z
      .intersection(
        EventSourcePositionSchema,
        z
          .any()
          .meta({
            description:
              'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
          }),
      )
      .exactOptional(),
    StartingPositionTimestamp: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
          }),
      )
      .exactOptional(),
    BatchSize: z
      .intersection(
        BatchSizeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <p>Default value: Varies by service. For Amazon SQS, the default is 10. For all other services, the default is 100.</p> <p>Related setting: When you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          }),
      )
      .exactOptional(),
    MaximumBatchingWindowInSeconds: z
      .intersection(
        MaximumBatchingWindowInSecondsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
          }),
      )
      .exactOptional(),
    ParallelizationFactor: z
      .intersection(
        ParallelizationFactorSchema,
        z
          .any()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) The number of batches to process concurrently from each shard. The default value is 1.',
          }),
      )
      .exactOptional(),
    EventSourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the event source.' }),
      )
      .exactOptional(),
    FilterCriteria: z
      .intersection(
        FilterCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
          }),
      )
      .exactOptional(),
    FunctionArn: z
      .intersection(
        FunctionArnSchema,
        z.any().meta({ description: 'The ARN of the Lambda function.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date that the event source mapping was last updated or that its state changed.',
          }),
      )
      .exactOptional(),
    LastProcessingResult: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The result of the last Lambda invocation of your function.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The state of the event source mapping. It can be one of the following: <code>Creating</code>, <code>Enabling</code>, <code>Enabled</code>, <code>Disabling</code>, <code>Disabled</code>, <code>Updating</code>, or <code>Deleting</code>.',
          }),
      )
      .exactOptional(),
    StateTransitionReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a user or Lambda made the last change to the event source mapping.',
          }),
      )
      .exactOptional(),
    DestinationConfig: z
      .intersection(
        DestinationConfigSchema,
        z
          .any()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) An Amazon SQS queue or Amazon SNS topic destination for discarded records.',
          }),
      )
      .exactOptional(),
    Topics: z
      .intersection(TopicsSchema, z.any().meta({ description: 'The name of the Kafka topic.' }))
      .exactOptional(),
    Queues: z
      .intersection(
        QueuesSchema,
        z
          .any()
          .meta({
            description:
              ' (Amazon MQ) The name of the Amazon MQ broker destination queue to consume.',
          }),
      )
      .exactOptional(),
    SourceAccessConfigurations: z
      .intersection(
        SourceAccessConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'An array of the authentication protocol, VPC components, or virtual host to secure and define your event source.',
          }),
      )
      .exactOptional(),
    SelfManagedEventSource: z
      .intersection(
        SelfManagedEventSourceSchema,
        z
          .any()
          .meta({ description: 'The self-managed Apache Kafka cluster for your event source.' }),
      )
      .exactOptional(),
    MaximumRecordAgeInSeconds: z
      .intersection(
        MaximumRecordAgeInSecondsSchema,
        z
          .any()
          .meta({
            description:
              "<p>(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is -1, which sets the maximum age to infinite. When the value is set to infinite, Lambda never discards old records.</p> <note> <p>The minimum valid value for maximum record age is 60s. Although values less than 60 and greater than -1 fall within the parameter's absolute range, they are not allowed</p> </note>",
          }),
      )
      .exactOptional(),
    BisectBatchOnFunctionError: z
      .intersection(
        BisectBatchOnFunctionErrorSchema,
        z
          .any()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry. The default value is false.',
          }),
      )
      .exactOptional(),
    MaximumRetryAttempts: z
      .intersection(
        MaximumRetryAttemptsEventSourceMappingSchema,
        z
          .any()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is -1, which sets the maximum number of retries to infinite. When MaximumRetryAttempts is infinite, Lambda retries failed records until the record expires in the event source.',
          }),
      )
      .exactOptional(),
    TumblingWindowInSeconds: z
      .intersection(
        TumblingWindowInSecondsSchema,
        z
          .any()
          .meta({
            description:
              '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
          }),
      )
      .exactOptional(),
    FunctionResponseTypes: z
      .intersection(
        FunctionResponseTypeListSchema,
        z
          .any()
          .meta({
            description:
              '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
          }),
      )
      .exactOptional(),
    AmazonManagedKafkaEventSourceConfig: z
      .intersection(
        AmazonManagedKafkaEventSourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
          }),
      )
      .exactOptional(),
    SelfManagedKafkaEventSourceConfig: z
      .intersection(
        SelfManagedKafkaEventSourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specific configuration settings for a self-managed Apache Kafka event source.',
          }),
      )
      .exactOptional(),
    ScalingConfig: z
      .intersection(
        ScalingConfigSchema,
        z
          .any()
          .meta({
            description:
              '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
          }),
      )
      .exactOptional(),
    DocumentDBEventSourceConfig: z
      .intersection(
        DocumentDBEventSourceConfigSchema,
        z
          .any()
          .meta({ description: 'Specific configuration settings for a DocumentDB event source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A mapping between an Amazon Web Services resource and a Lambda function. For details, see <a>CreateEventSourceMapping</a>.',
  })

export type EventSourceMappingConfigurationSchema = z.infer<
  typeof EventSourceMappingConfigurationSchema
>

export const NamespacedFunctionNameSchema = z
  .string()
  .regex(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .min(1)
  .max(170)

export type NamespacedFunctionNameSchema = z.infer<typeof NamespacedFunctionNameSchema>

export const NameSpacedFunctionArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_\.]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )

export type NameSpacedFunctionArnSchema = z.infer<typeof NameSpacedFunctionArnSchema>

export const RuntimeSchema = z.enum([
  'nodejs',
  'nodejs4.3',
  'nodejs6.10',
  'nodejs8.10',
  'nodejs10.x',
  'nodejs12.x',
  'nodejs14.x',
  'nodejs16.x',
  'java8',
  'java8.al2',
  'java11',
  'python2.7',
  'python3.6',
  'python3.7',
  'python3.8',
  'python3.9',
  'dotnetcore1.0',
  'dotnetcore2.0',
  'dotnetcore2.1',
  'dotnetcore3.1',
  'dotnet6',
  'nodejs4.3-edge',
  'go1.x',
  'ruby2.5',
  'ruby2.7',
  'provided',
  'provided.al2',
  'nodejs18.x',
  'python3.10',
  'java17',
  'ruby3.2',
  'python3.11',
])

export type RuntimeSchema = z.infer<typeof RuntimeSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const HandlerSchema = z
  .string()
  .regex(/[^\s]+/)
  .max(128)

export type HandlerSchema = z.infer<typeof HandlerSchema>

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const TimeoutSchema = z.int().min(1)

export type TimeoutSchema = z.infer<typeof TimeoutSchema>

export const MemorySizeSchema = z.int().min(128).max(10240)

export type MemorySizeSchema = z.infer<typeof MemorySizeSchema>

export const SubnetIdSchema = z.string()

export type SubnetIdSchema = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).max(16)

export type SubnetIdsSchema = z.infer<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = z.string()

export type SecurityGroupIdSchema = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z.array(SecurityGroupIdSchema).max(5)

export type SecurityGroupIdsSchema = z.infer<typeof SecurityGroupIdsSchema>

export const VpcIdSchema = z.string()

export type VpcIdSchema = z.infer<typeof VpcIdSchema>

export const VpcConfigResponseSchema = z
  .object({
    SubnetIds: z
      .intersection(SubnetIdsSchema, z.any().meta({ description: 'A list of VPC subnet IDs.' }))
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z.any().meta({ description: 'A list of VPC security group IDs.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(VpcIdSchema, z.any().meta({ description: 'The ID of the VPC.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The VPC security groups and subnets that are attached to a Lambda function.',
  })

export type VpcConfigResponseSchema = z.infer<typeof VpcConfigResponseSchema>

export const ResourceArnSchema = z.string().regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)

export type ResourceArnSchema = z.infer<typeof ResourceArnSchema>

export const DeadLetterConfigSchema = z
  .object({
    TargetArn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq">dead-letter queue</a> for failed asynchronous invocations.',
  })

export type DeadLetterConfigSchema = z.infer<typeof DeadLetterConfigSchema>

export const EnvironmentVariableValueSchema = z.string()

export type EnvironmentVariableValueSchema = z.infer<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariablesSchema = z.record(z.string(), EnvironmentVariableValueSchema)

export type EnvironmentVariablesSchema = z.infer<typeof EnvironmentVariablesSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveStringSchema = z.infer<typeof SensitiveStringSchema>

export const EnvironmentErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    Message: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: "Error messages for environment variables that couldn't be applied." })

export type EnvironmentErrorSchema = z.infer<typeof EnvironmentErrorSchema>

export const EnvironmentResponseSchema = z
  .object({
    Variables: z
      .intersection(
        EnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description: 'Environment variable key-value pairs. Omitted from CloudTrail logs.',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        EnvironmentErrorSchema,
        z
          .any()
          .meta({
            description: "Error messages for environment variables that couldn't be applied.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The results of an operation to update or read environment variables. If the operation succeeds, the response contains the environment variables. If it fails, the response contains details about the error.',
  })

export type EnvironmentResponseSchema = z.infer<typeof EnvironmentResponseSchema>

export const KMSKeyArnSchema = z.string().regex(/(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()/)

export type KMSKeyArnSchema = z.infer<typeof KMSKeyArnSchema>

export const TracingModeSchema = z.enum(['Active', 'PassThrough'])

export type TracingModeSchema = z.infer<typeof TracingModeSchema>

export const TracingConfigResponseSchema = z
  .object({
    Mode: z
      .intersection(TracingModeSchema, z.any().meta({ description: 'The tracing mode.' }))
      .exactOptional(),
  })
  .meta({ description: "The function's X-Ray tracing configuration." })

export type TracingConfigResponseSchema = z.infer<typeof TracingConfigResponseSchema>

export const LayerVersionArnSchema = z
  .string()
  .regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/)
  .min(1)
  .max(140)

export type LayerVersionArnSchema = z.infer<typeof LayerVersionArnSchema>

export const LayerSchema = z
  .object({
    Arn: z
      .intersection(
        LayerVersionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the function layer.' }),
      )
      .exactOptional(),
    CodeSize: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The size of the layer archive in bytes.' }),
      )
      .exactOptional(),
    SigningProfileVersionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for a signing profile version.' }),
      )
      .exactOptional(),
    SigningJobArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a signing job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  })

export type LayerSchema = z.infer<typeof LayerSchema>

export const LayersReferenceListSchema = z.array(LayerSchema)

export type LayersReferenceListSchema = z.infer<typeof LayersReferenceListSchema>

export const StateSchema = z.enum(['Pending', 'Active', 'Inactive', 'Failed'])

export type StateSchema = z.infer<typeof StateSchema>

export const StateReasonSchema = z.string()

export type StateReasonSchema = z.infer<typeof StateReasonSchema>

export const StateReasonCodeSchema = z.enum([
  'Idle',
  'Creating',
  'Restoring',
  'EniLimitExceeded',
  'InsufficientRolePermissions',
  'InvalidConfiguration',
  'InternalError',
  'SubnetOutOfIPAddresses',
  'InvalidSubnet',
  'InvalidSecurityGroup',
  'ImageDeleted',
  'ImageAccessDenied',
  'InvalidImage',
  'KMSKeyAccessDenied',
  'KMSKeyNotFound',
  'InvalidStateKMSKey',
  'DisabledKMSKey',
  'EFSIOError',
  'EFSMountConnectivityError',
  'EFSMountFailure',
  'EFSMountTimeout',
  'InvalidRuntime',
  'InvalidZipFileException',
  'FunctionError',
])

export type StateReasonCodeSchema = z.infer<typeof StateReasonCodeSchema>

export const LastUpdateStatusSchema = z.enum(['Successful', 'Failed', 'InProgress'])

export type LastUpdateStatusSchema = z.infer<typeof LastUpdateStatusSchema>

export const LastUpdateStatusReasonSchema = z.string()

export type LastUpdateStatusReasonSchema = z.infer<typeof LastUpdateStatusReasonSchema>

export const LastUpdateStatusReasonCodeSchema = z.enum([
  'EniLimitExceeded',
  'InsufficientRolePermissions',
  'InvalidConfiguration',
  'InternalError',
  'SubnetOutOfIPAddresses',
  'InvalidSubnet',
  'InvalidSecurityGroup',
  'ImageDeleted',
  'ImageAccessDenied',
  'InvalidImage',
  'KMSKeyAccessDenied',
  'KMSKeyNotFound',
  'InvalidStateKMSKey',
  'DisabledKMSKey',
  'EFSIOError',
  'EFSMountConnectivityError',
  'EFSMountFailure',
  'EFSMountTimeout',
  'InvalidRuntime',
  'InvalidZipFileException',
  'FunctionError',
])

export type LastUpdateStatusReasonCodeSchema = z.infer<typeof LastUpdateStatusReasonCodeSchema>

export const FileSystemArnSchema = z
  .string()
  .regex(
    /arn:aws[a-zA-Z-]*:elasticfilesystem:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:access-point\/fsap-[a-f0-9]{17}/,
  )
  .max(200)

export type FileSystemArnSchema = z.infer<typeof FileSystemArnSchema>

export const LocalMountPathSchema = z
  .string()
  .regex(/^\/mnt\/[a-zA-Z0-9-_.]+$/)
  .max(160)

export type LocalMountPathSchema = z.infer<typeof LocalMountPathSchema>

export const FileSystemConfigSchema = z
  .object({
    Arn: z.intersection(
      FileSystemArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon EFS access point that provides access to the file system.',
        }),
    ),
    LocalMountPath: z.intersection(
      LocalMountPathSchema,
      z
        .any()
        .meta({
          description:
            'The path where the function can access the file system, starting with <code>/mnt/</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Details about the connection between a Lambda function and an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
  })

export type FileSystemConfigSchema = z.infer<typeof FileSystemConfigSchema>

export const FileSystemConfigListSchema = z.array(FileSystemConfigSchema).max(1)

export type FileSystemConfigListSchema = z.infer<typeof FileSystemConfigListSchema>

export const PackageTypeSchema = z.enum(['Zip', 'Image'])

export type PackageTypeSchema = z.infer<typeof PackageTypeSchema>

export const StringListSchema = z.array(StringSchema).max(1500)

export type StringListSchema = z.infer<typeof StringListSchema>

export const WorkingDirectorySchema = z.string().max(1000)

export type WorkingDirectorySchema = z.infer<typeof WorkingDirectorySchema>

export const ImageConfigSchema = z
  .object({
    EntryPoint: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the entry point to their application, which is typically the location of the runtime executable.',
          }),
      )
      .exactOptional(),
    Command: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({ description: 'Specifies parameters that you want to pass in with ENTRYPOINT.' }),
      )
      .exactOptional(),
    WorkingDirectory: z
      .intersection(
        WorkingDirectorySchema,
        z.any().meta({ description: 'Specifies the working directory.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration values that override the container image Dockerfile settings. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms">Container image settings</a>.',
  })

export type ImageConfigSchema = z.infer<typeof ImageConfigSchema>

export const ImageConfigErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'Error code.' }))
      .exactOptional(),
    Message: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'Error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Error response to <code>GetFunctionConfiguration</code>.' })

export type ImageConfigErrorSchema = z.infer<typeof ImageConfigErrorSchema>

export const ImageConfigResponseSchema = z
  .object({
    ImageConfig: z
      .intersection(
        ImageConfigSchema,
        z
          .any()
          .meta({
            description: 'Configuration values that override the container image Dockerfile.',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ImageConfigErrorSchema,
        z.any().meta({ description: 'Error response to <code>GetFunctionConfiguration</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Response to a <code>GetFunctionConfiguration</code> request.' })

export type ImageConfigResponseSchema = z.infer<typeof ImageConfigResponseSchema>

export const ArchitectureSchema = z.enum(['x86_64', 'arm64'])

export type ArchitectureSchema = z.infer<typeof ArchitectureSchema>

export const ArchitecturesListSchema = z.array(ArchitectureSchema).length(1)

export type ArchitecturesListSchema = z.infer<typeof ArchitecturesListSchema>

export const EphemeralStorageSizeSchema = z.int().min(512).max(10240)

export type EphemeralStorageSizeSchema = z.infer<typeof EphemeralStorageSizeSchema>

export const EphemeralStorageSchema = z
  .object({
    Size: z.intersection(
      EphemeralStorageSizeSchema,
      z.any().meta({ description: "The size of the function's <code>/tmp</code> directory." }),
    ),
  })
  .meta({
    description:
      "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
  })

export type EphemeralStorageSchema = z.infer<typeof EphemeralStorageSchema>

export const SnapStartApplyOnSchema = z.enum(['PublishedVersions', 'None'])

export type SnapStartApplyOnSchema = z.infer<typeof SnapStartApplyOnSchema>

export const SnapStartOptimizationStatusSchema = z.enum(['On', 'Off'])

export type SnapStartOptimizationStatusSchema = z.infer<typeof SnapStartOptimizationStatusSchema>

export const SnapStartResponseSchema = z
  .object({
    ApplyOn: z
      .intersection(
        SnapStartApplyOnSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>PublishedVersions</code>, Lambda creates a snapshot of the execution environment when you publish a function version.',
          }),
      )
      .exactOptional(),
    OptimizationStatus: z
      .intersection(
        SnapStartOptimizationStatusSchema,
        z
          .any()
          .meta({
            description:
              'When you provide a <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">qualified Amazon Resource Name (ARN)</a>, this response element indicates whether SnapStart is activated for the specified function version.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
  })

export type SnapStartResponseSchema = z.infer<typeof SnapStartResponseSchema>

export const RuntimeVersionArnSchema = z
  .string()
  .regex(/^arn:(aws[a-zA-Z-]*):lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}::runtime:.+$/)
  .min(26)
  .max(2048)

export type RuntimeVersionArnSchema = z.infer<typeof RuntimeVersionArnSchema>

export const RuntimeVersionErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    Message: z
      .intersection(SensitiveStringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Any error returned when the runtime version information for the function could not be retrieved.',
  })

export type RuntimeVersionErrorSchema = z.infer<typeof RuntimeVersionErrorSchema>

export const RuntimeVersionConfigSchema = z
  .object({
    RuntimeVersionArn: z
      .intersection(
        RuntimeVersionArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the runtime version you want the function to use.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        RuntimeVersionErrorSchema,
        z
          .any()
          .meta({
            description:
              'Error response when Lambda is unable to retrieve the runtime version for a function.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ARN of the runtime and any errors that occured.' })

export type RuntimeVersionConfigSchema = z.infer<typeof RuntimeVersionConfigSchema>

export const FunctionConfigurationSchema = z
  .object({
    FunctionName: z
      .intersection(
        NamespacedFunctionNameSchema,
        z.any().meta({ description: 'The name of the function.' }),
      )
      .exactOptional(),
    FunctionArn: z
      .intersection(
        NameSpacedFunctionArnSchema,
        z.any().meta({ description: "The function's Amazon Resource Name (ARN)." }),
      )
      .exactOptional(),
    Runtime: z
      .intersection(
        RuntimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(RoleArnSchema, z.any().meta({ description: "The function's execution role." }))
      .exactOptional(),
    Handler: z
      .intersection(
        HandlerSchema,
        z
          .any()
          .meta({ description: 'The function that Lambda calls to begin running your function.' }),
      )
      .exactOptional(),
    CodeSize: z
      .intersection(
        LongSchema,
        z.any().meta({ description: "The size of the function's deployment package, in bytes." }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: "The function's description." }))
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time in seconds that Lambda allows a function to run before stopping it.',
          }),
      )
      .exactOptional(),
    MemorySize: z
      .intersection(
        MemorySizeSchema,
        z.any().meta({ description: 'The amount of memory available to the function at runtime.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the function was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
          }),
      )
      .exactOptional(),
    CodeSha256: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The SHA256 hash of the function's deployment package." }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the Lambda function.' }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigResponseSchema,
        z.any().meta({ description: "The function's networking configuration." }),
      )
      .exactOptional(),
    DeadLetterConfig: z
      .intersection(
        DeadLetterConfigSchema,
        z.any().meta({ description: "The function's dead letter queue." }),
      )
      .exactOptional(),
    Environment: z
      .intersection(
        EnvironmentResponseSchema,
        z
          .any()
          .meta({
            description:
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">environment variables</a>. Omitted from CloudTrail logs.',
          }),
      )
      .exactOptional(),
    KMSKeyArn: z
      .intersection(
        KMSKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key that\'s used to encrypt the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption">environment variables</a>. When <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html">Lambda SnapStart</a> is activated, this key is also used to encrypt the function\'s snapshot. This key is returned only if you\'ve configured a customer managed key.',
          }),
      )
      .exactOptional(),
    TracingConfig: z
      .intersection(
        TracingConfigResponseSchema,
        z.any().meta({ description: "The function's X-Ray tracing configuration." }),
      )
      .exactOptional(),
    MasterArn: z
      .intersection(
        FunctionArnSchema,
        z.any().meta({ description: 'For Lambda@Edge functions, the ARN of the main function.' }),
      )
      .exactOptional(),
    RevisionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The latest updated revision of the function or alias.' }),
      )
      .exactOptional(),
    Layers: z
      .intersection(
        LayersReferenceListSchema,
        z
          .any()
          .meta({
            description:
              'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">layers</a>.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the function. When the state is <code>Inactive</code>, you can reactivate the function by invoking it.',
          }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StateReasonSchema,
        z.any().meta({ description: "The reason for the function's current state." }),
      )
      .exactOptional(),
    StateReasonCode: z
      .intersection(
        StateReasonCodeSchema,
        z
          .any()
          .meta({
            description:
              "The reason code for the function's current state. When the code is <code>Creating</code>, you can't invoke or modify the function.",
          }),
      )
      .exactOptional(),
    LastUpdateStatus: z
      .intersection(
        LastUpdateStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the last update that was performed on the function. This is first set to <code>Successful</code> after function creation completes.',
          }),
      )
      .exactOptional(),
    LastUpdateStatusReason: z
      .intersection(
        LastUpdateStatusReasonSchema,
        z
          .any()
          .meta({
            description: 'The reason for the last update that was performed on the function.',
          }),
      )
      .exactOptional(),
    LastUpdateStatusReasonCode: z
      .intersection(
        LastUpdateStatusReasonCodeSchema,
        z
          .any()
          .meta({
            description: 'The reason code for the last update that was performed on the function.',
          }),
      )
      .exactOptional(),
    FileSystemConfigs: z
      .intersection(
        FileSystemConfigListSchema,
        z
          .any()
          .meta({
            description:
              'Connection settings for an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html">Amazon EFS file system</a>.',
          }),
      )
      .exactOptional(),
    PackageType: z
      .intersection(
        PackageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of deployment package. Set to <code>Image</code> for container image and set <code>Zip</code> for .zip file archive.',
          }),
      )
      .exactOptional(),
    ImageConfigResponse: z
      .intersection(
        ImageConfigResponseSchema,
        z.any().meta({ description: "The function's image configuration values." }),
      )
      .exactOptional(),
    SigningProfileVersionArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the signing profile version.' }),
      )
      .exactOptional(),
    SigningJobArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the signing job.' }))
      .exactOptional(),
    Architectures: z
      .intersection(
        ArchitecturesListSchema,
        z
          .any()
          .meta({
            description:
              'The instruction set architecture that the function supports. Architecture is a string array with one of the valid values. The default architecture value is <code>x86_64</code>.',
          }),
      )
      .exactOptional(),
    EphemeralStorage: z
      .intersection(
        EphemeralStorageSchema,
        z
          .any()
          .meta({
            description:
              'The size of the function’s <code>/tmp</code> directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.',
          }),
      )
      .exactOptional(),
    SnapStart: z
      .intersection(
        SnapStartResponseSchema,
        z
          .any()
          .meta({
            description:
              'Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Improving startup performance with Lambda SnapStart</a>.',
          }),
      )
      .exactOptional(),
    RuntimeVersionConfig: z
      .intersection(
        RuntimeVersionConfigSchema,
        z.any().meta({ description: 'The ARN of the runtime and any errors that occured.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Details about a function's configuration." })

export type FunctionConfigurationSchema = z.infer<typeof FunctionConfigurationSchema>

export const BlobSchema = z.string()

export type BlobSchema = z.infer<typeof BlobSchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[0-9A-Za-z\.\-_]*(?<!\.)$/)
  .min(3)
  .max(63)

export type S3BucketSchema = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1).max(1024)

export type S3KeySchema = z.infer<typeof S3KeySchema>

export const S3ObjectVersionSchema = z.string().min(1).max(1024)

export type S3ObjectVersionSchema = z.infer<typeof S3ObjectVersionSchema>

export const TagValueSchema = z.string()

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const CodeStorageExceededExceptionSchema = z.any()

export type CodeStorageExceededExceptionSchema = z.infer<typeof CodeStorageExceededExceptionSchema>

export const CodeVerificationFailedExceptionSchema = z.any()

export type CodeVerificationFailedExceptionSchema = z.infer<
  typeof CodeVerificationFailedExceptionSchema
>

export const InvalidCodeSignatureExceptionSchema = z.any()

export type InvalidCodeSignatureExceptionSchema = z.infer<
  typeof InvalidCodeSignatureExceptionSchema
>

export const CodeSigningConfigNotFoundExceptionSchema = z.any()

export type CodeSigningConfigNotFoundExceptionSchema = z.infer<
  typeof CodeSigningConfigNotFoundExceptionSchema
>

export const FunctionUrlSchema = z.string().min(40).max(100)

export type FunctionUrlSchema = z.infer<typeof FunctionUrlSchema>

export const FunctionUrlAuthTypeSchema = z.enum(['NONE', 'AWS_IAM'])

export type FunctionUrlAuthTypeSchema = z.infer<typeof FunctionUrlAuthTypeSchema>

export const AllowCredentialsSchema = z.boolean()

export type AllowCredentialsSchema = z.infer<typeof AllowCredentialsSchema>

export const HeaderSchema = z.string().regex(/.*/).max(1024)

export type HeaderSchema = z.infer<typeof HeaderSchema>

export const HeadersListSchema = z.array(HeaderSchema).max(100)

export type HeadersListSchema = z.infer<typeof HeadersListSchema>

export const MethodSchema = z.string().regex(/.*/).max(6)

export type MethodSchema = z.infer<typeof MethodSchema>

export const AllowMethodsListSchema = z.array(MethodSchema).max(6)

export type AllowMethodsListSchema = z.infer<typeof AllowMethodsListSchema>

export const OriginSchema = z.string().regex(/.*/).min(1).max(253)

export type OriginSchema = z.infer<typeof OriginSchema>

export const AllowOriginsListSchema = z.array(OriginSchema).max(100)

export type AllowOriginsListSchema = z.infer<typeof AllowOriginsListSchema>

export const MaxAgeSchema = z.int().min(0).max(86400)

export type MaxAgeSchema = z.infer<typeof MaxAgeSchema>

export const CorsSchema = z
  .object({
    AllowCredentials: z
      .intersection(
        AllowCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    AllowHeaders: z
      .intersection(
        HeadersListSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
          }),
      )
      .exactOptional(),
    AllowMethods: z
      .intersection(
        AllowMethodsListSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
          }),
      )
      .exactOptional(),
    AllowOrigins: z
      .intersection(
        AllowOriginsListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
          }),
      )
      .exactOptional(),
    ExposeHeaders: z
      .intersection(
        HeadersListSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
          }),
      )
      .exactOptional(),
    MaxAge: z
      .intersection(
        MaxAgeSchema,
        z
          .any()
          .meta({
            description:
              "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
  })

export type CorsSchema = z.infer<typeof CorsSchema>

export const InvokeModeSchema = z.enum(['BUFFERED', 'RESPONSE_STREAM'])

export type InvokeModeSchema = z.infer<typeof InvokeModeSchema>

export const CreateFunctionUrlConfigResponseSchema = z.object({
  FunctionUrl: z.intersection(
    FunctionUrlSchema,
    z.any().meta({ description: 'The HTTP URL endpoint for your function.' }),
  ),
  FunctionArn: z.intersection(
    FunctionArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of your function.' }),
  ),
  AuthType: z.intersection(
    FunctionUrlAuthTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
  ),
  Cors: z
    .intersection(
      CorsSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
    )
    .exactOptional(),
  CreationTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
  ),
  InvokeMode: z
    .intersection(
      InvokeModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateFunctionUrlConfigResponseSchema = z.infer<
  typeof CreateFunctionUrlConfigResponseSchema
>

export const DeleteCodeSigningConfigResponseSchema = z.object({})

export type DeleteCodeSigningConfigResponseSchema = z.infer<
  typeof DeleteCodeSigningConfigResponseSchema
>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseExceptionSchema = z.infer<typeof ResourceInUseExceptionSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const UnreservedConcurrentExecutionsSchema = z.int().min(0)

export type UnreservedConcurrentExecutionsSchema = z.infer<
  typeof UnreservedConcurrentExecutionsSchema
>

export const AccountLimitSchema = z
  .object({
    TotalCodeSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The amount of storage space that you can use for all deployment packages and layer archives.',
          }),
      )
      .exactOptional(),
    CodeSizeUnzipped: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The maximum size of a function's deployment package and layers when they're extracted.",
          }),
      )
      .exactOptional(),
    CodeSizeZipped: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The maximum size of a deployment package when it's uploaded directly to Lambda. Use Amazon S3 for larger files.",
          }),
      )
      .exactOptional(),
    ConcurrentExecutions: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of simultaneous function executions.' }),
      )
      .exactOptional(),
    UnreservedConcurrentExecutions: z
      .intersection(
        UnreservedConcurrentExecutionsSchema,
        z
          .any()
          .meta({
            description:
              "The maximum number of simultaneous function executions, minus the capacity that's reserved for individual functions with <a>PutFunctionConcurrency</a>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Limits that are related to concurrency and storage. All file and storage sizes are in bytes.',
  })

export type AccountLimitSchema = z.infer<typeof AccountLimitSchema>

export const AccountUsageSchema = z
  .object({
    TotalCodeSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The amount of storage space, in bytes, that's being used by deployment packages and layer archives.",
          }),
      )
      .exactOptional(),
    FunctionCount: z
      .intersection(LongSchema, z.any().meta({ description: 'The number of Lambda functions.' }))
      .exactOptional(),
  })
  .meta({ description: 'The number of functions and amount of storage in use.' })

export type AccountUsageSchema = z.infer<typeof AccountUsageSchema>

export const GetAccountSettingsResponseSchema = z.object({
  AccountLimit: z
    .intersection(
      AccountLimitSchema,
      z.any().meta({ description: 'Limits that are related to concurrency and code storage.' }),
    )
    .exactOptional(),
  AccountUsage: z
    .intersection(
      AccountUsageSchema,
      z.any().meta({ description: 'The number of functions and amount of storage in use.' }),
    )
    .exactOptional(),
})

export type GetAccountSettingsResponseSchema = z.infer<typeof GetAccountSettingsResponseSchema>

export const GetCodeSigningConfigResponseSchema = z.object({
  CodeSigningConfig: z.intersection(
    CodeSigningConfigSchema,
    z.any().meta({ description: 'The code signing configuration' }),
  ),
})

export type GetCodeSigningConfigResponseSchema = z.infer<typeof GetCodeSigningConfigResponseSchema>

export const FunctionCodeLocationSchema = z
  .object({
    RepositoryType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The service that's hosting the file." }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A presigned URL that you can use to download the deployment package.',
          }),
      )
      .exactOptional(),
    ImageUri: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'URI of a container image in the Amazon ECR registry.' }),
      )
      .exactOptional(),
    ResolvedImageUri: z
      .intersection(StringSchema, z.any().meta({ description: 'The resolved URI for the image.' }))
      .exactOptional(),
  })
  .meta({ description: "Details about a function's deployment package." })

export type FunctionCodeLocationSchema = z.infer<typeof FunctionCodeLocationSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type TagsSchema = z.infer<typeof TagsSchema>

export const ReservedConcurrentExecutionsSchema = z.int().min(0)

export type ReservedConcurrentExecutionsSchema = z.infer<typeof ReservedConcurrentExecutionsSchema>

export const ConcurrencySchema = z.object({
  ReservedConcurrentExecutions: z
    .intersection(
      ReservedConcurrentExecutionsSchema,
      z
        .any()
        .meta({
          description:
            'The number of concurrent executions that are reserved for this function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html">Managing Lambda reserved concurrency</a>.',
        }),
    )
    .exactOptional(),
})

export type ConcurrencySchema = z.infer<typeof ConcurrencySchema>

export const GetFunctionResponseSchema = z.object({
  Configuration: z
    .intersection(
      FunctionConfigurationSchema,
      z.any().meta({ description: 'The configuration of the function or version.' }),
    )
    .exactOptional(),
  Code: z
    .intersection(
      FunctionCodeLocationSchema,
      z.any().meta({ description: 'The deployment package of the function or version.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a>.',
        }),
    )
    .exactOptional(),
  Concurrency: z
    .intersection(
      ConcurrencySchema,
      z
        .any()
        .meta({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/concurrent-executions.html">reserved concurrency</a>.',
        }),
    )
    .exactOptional(),
})

export type GetFunctionResponseSchema = z.infer<typeof GetFunctionResponseSchema>

export const FunctionNameSchema = z
  .string()
  .regex(
    /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .min(1)
  .max(140)

export type FunctionNameSchema = z.infer<typeof FunctionNameSchema>

export const GetFunctionCodeSigningConfigResponseSchema = z.object({
  CodeSigningConfigArn: z.intersection(
    CodeSigningConfigArnSchema,
    z
      .any()
      .meta({
        description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
      }),
  ),
  FunctionName: z.intersection(
    FunctionNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
      }),
  ),
})

export type GetFunctionCodeSigningConfigResponseSchema = z.infer<
  typeof GetFunctionCodeSigningConfigResponseSchema
>

export const GetFunctionConcurrencyResponseSchema = z.object({
  ReservedConcurrentExecutions: z
    .intersection(
      ReservedConcurrentExecutionsSchema,
      z
        .any()
        .meta({
          description: 'The number of simultaneous executions that are reserved for the function.',
        }),
    )
    .exactOptional(),
})

export type GetFunctionConcurrencyResponseSchema = z.infer<
  typeof GetFunctionConcurrencyResponseSchema
>

export const MaximumRetryAttemptsSchema = z.int().min(0).max(2)

export type MaximumRetryAttemptsSchema = z.infer<typeof MaximumRetryAttemptsSchema>

export const MaximumEventAgeInSecondsSchema = z.int().min(60).max(21600)

export type MaximumEventAgeInSecondsSchema = z.infer<typeof MaximumEventAgeInSecondsSchema>

export const FunctionEventInvokeConfigSchema = z.object({
  LastModified: z
    .intersection(
      DateSchema,
      z.any().meta({ description: 'The date and time that the configuration was last updated.' }),
    )
    .exactOptional(),
  FunctionArn: z
    .intersection(
      FunctionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the function.' }),
    )
    .exactOptional(),
  MaximumRetryAttempts: z
    .intersection(
      MaximumRetryAttemptsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of times to retry when the function returns an error.',
        }),
    )
    .exactOptional(),
  MaximumEventAgeInSeconds: z
    .intersection(
      MaximumEventAgeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        }),
    )
    .exactOptional(),
  DestinationConfig: z
    .intersection(
      DestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type FunctionEventInvokeConfigSchema = z.infer<typeof FunctionEventInvokeConfigSchema>

export const GetFunctionUrlConfigResponseSchema = z.object({
  FunctionUrl: z.intersection(
    FunctionUrlSchema,
    z.any().meta({ description: 'The HTTP URL endpoint for your function.' }),
  ),
  FunctionArn: z.intersection(
    FunctionArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of your function.' }),
  ),
  AuthType: z.intersection(
    FunctionUrlAuthTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
  ),
  Cors: z
    .intersection(
      CorsSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
    )
    .exactOptional(),
  CreationTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
  ),
  LastModifiedTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
  ),
  InvokeMode: z
    .intersection(
      InvokeModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type GetFunctionUrlConfigResponseSchema = z.infer<typeof GetFunctionUrlConfigResponseSchema>

export const LayerVersionContentOutputSchema = z
  .object({
    Location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A link to the layer archive in Amazon S3 that is valid for 10 minutes.',
          }),
      )
      .exactOptional(),
    CodeSha256: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The SHA-256 hash of the layer archive.' }),
      )
      .exactOptional(),
    CodeSize: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The size of the layer archive in bytes.' }),
      )
      .exactOptional(),
    SigningProfileVersionArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for a signing profile version.' }),
      )
      .exactOptional(),
    SigningJobArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a signing job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  })

export type LayerVersionContentOutputSchema = z.infer<typeof LayerVersionContentOutputSchema>

export const LayerArnSchema = z
  .string()
  .regex(/arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+/)
  .min(1)
  .max(140)

export type LayerArnSchema = z.infer<typeof LayerArnSchema>

export const LayerVersionNumberSchema = z.int()

export type LayerVersionNumberSchema = z.infer<typeof LayerVersionNumberSchema>

export const CompatibleRuntimesSchema = z.array(RuntimeSchema).max(15)

export type CompatibleRuntimesSchema = z.infer<typeof CompatibleRuntimesSchema>

export const LicenseInfoSchema = z.string().max(512)

export type LicenseInfoSchema = z.infer<typeof LicenseInfoSchema>

export const CompatibleArchitecturesSchema = z.array(ArchitectureSchema).max(2)

export type CompatibleArchitecturesSchema = z.infer<typeof CompatibleArchitecturesSchema>

export const GetLayerVersionResponseSchema = z.object({
  Content: z
    .intersection(
      LayerVersionContentOutputSchema,
      z.any().meta({ description: 'Details about the layer version.' }),
    )
    .exactOptional(),
  LayerArn: z
    .intersection(LayerArnSchema, z.any().meta({ description: 'The ARN of the layer.' }))
    .exactOptional(),
  LayerVersionArn: z
    .intersection(
      LayerVersionArnSchema,
      z.any().meta({ description: 'The ARN of the layer version.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the version.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(LayerVersionNumberSchema, z.any().meta({ description: 'The version number.' }))
    .exactOptional(),
  CompatibleRuntimes: z
    .intersection(
      CompatibleRuntimesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
    )
    .exactOptional(),
  LicenseInfo: z
    .intersection(LicenseInfoSchema, z.any().meta({ description: "The layer's software license." }))
    .exactOptional(),
  CompatibleArchitectures: z
    .intersection(
      CompatibleArchitecturesSchema,
      z
        .any()
        .meta({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
    )
    .exactOptional(),
})

export type GetLayerVersionResponseSchema = z.infer<typeof GetLayerVersionResponseSchema>

export const GetLayerVersionPolicyResponseSchema = z.object({
  Policy: z
    .intersection(StringSchema, z.any().meta({ description: 'The policy document.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the current revision of the policy.' }),
    )
    .exactOptional(),
})

export type GetLayerVersionPolicyResponseSchema = z.infer<
  typeof GetLayerVersionPolicyResponseSchema
>

export const GetPolicyResponseSchema = z.object({
  Policy: z
    .intersection(StringSchema, z.any().meta({ description: 'The resource-based policy.' }))
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A unique identifier for the current revision of the policy.' }),
    )
    .exactOptional(),
})

export type GetPolicyResponseSchema = z.infer<typeof GetPolicyResponseSchema>

export const PositiveIntegerSchema = z.int().min(1)

export type PositiveIntegerSchema = z.infer<typeof PositiveIntegerSchema>

export const NonNegativeIntegerSchema = z.int().min(0)

export type NonNegativeIntegerSchema = z.infer<typeof NonNegativeIntegerSchema>

export const ProvisionedConcurrencyStatusEnumSchema = z.enum(['IN_PROGRESS', 'READY', 'FAILED'])

export type ProvisionedConcurrencyStatusEnumSchema = z.infer<
  typeof ProvisionedConcurrencyStatusEnumSchema
>

export const GetProvisionedConcurrencyConfigResponseSchema = z.object({
  RequestedProvisionedConcurrentExecutions: z
    .intersection(
      PositiveIntegerSchema,
      z.any().meta({ description: 'The amount of provisioned concurrency requested.' }),
    )
    .exactOptional(),
  AvailableProvisionedConcurrentExecutions: z
    .intersection(
      NonNegativeIntegerSchema,
      z.any().meta({ description: 'The amount of provisioned concurrency available.' }),
    )
    .exactOptional(),
  AllocatedProvisionedConcurrentExecutions: z
    .intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ProvisionedConcurrencyStatusEnumSchema,
      z.any().meta({ description: 'The status of the allocation process.' }),
    )
    .exactOptional(),
  StatusReason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
        }),
    )
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
        }),
    )
    .exactOptional(),
})

export type GetProvisionedConcurrencyConfigResponseSchema = z.infer<
  typeof GetProvisionedConcurrencyConfigResponseSchema
>

export const ProvisionedConcurrencyConfigNotFoundExceptionSchema = z.any()

export type ProvisionedConcurrencyConfigNotFoundExceptionSchema = z.infer<
  typeof ProvisionedConcurrencyConfigNotFoundExceptionSchema
>

export const UpdateRuntimeOnSchema = z.enum(['Auto', 'Manual', 'FunctionUpdate'])

export type UpdateRuntimeOnSchema = z.infer<typeof UpdateRuntimeOnSchema>

export const GetRuntimeManagementConfigResponseSchema = z.object({
  UpdateRuntimeOn: z
    .intersection(
      UpdateRuntimeOnSchema,
      z.any().meta({ description: 'The current runtime update mode of the function.' }),
    )
    .exactOptional(),
  RuntimeVersionArn: z
    .intersection(
      RuntimeVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>Manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
        }),
    )
    .exactOptional(),
  FunctionArn: z
    .intersection(
      NameSpacedFunctionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of your function.' }),
    )
    .exactOptional(),
})

export type GetRuntimeManagementConfigResponseSchema = z.infer<
  typeof GetRuntimeManagementConfigResponseSchema
>

export const InvocationResponseSchema = z.object({
  StatusCode: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The HTTP status code is in the 200 range for a successful request. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>Event</code> invocation type, this status code is 202. For the <code>DryRun</code> invocation type, the status code is 204.',
        }),
    )
    .exactOptional(),
  Payload: z
    .intersection(
      BlobSchema,
      z.any().meta({ description: 'The response from the function, or an error object.' }),
    )
    .exactOptional(),
})

export type InvocationResponseSchema = z.infer<typeof InvocationResponseSchema>

export const InvalidRequestContentExceptionSchema = z.any()

export type InvalidRequestContentExceptionSchema = z.infer<
  typeof InvalidRequestContentExceptionSchema
>

export const RequestTooLargeExceptionSchema = z.any()

export type RequestTooLargeExceptionSchema = z.infer<typeof RequestTooLargeExceptionSchema>

export const UnsupportedMediaTypeExceptionSchema = z.any()

export type UnsupportedMediaTypeExceptionSchema = z.infer<
  typeof UnsupportedMediaTypeExceptionSchema
>

export const EC2UnexpectedExceptionSchema = z.any()

export type EC2UnexpectedExceptionSchema = z.infer<typeof EC2UnexpectedExceptionSchema>

export const SubnetIPAddressLimitReachedExceptionSchema = z.any()

export type SubnetIPAddressLimitReachedExceptionSchema = z.infer<
  typeof SubnetIPAddressLimitReachedExceptionSchema
>

export const ENILimitReachedExceptionSchema = z.any()

export type ENILimitReachedExceptionSchema = z.infer<typeof ENILimitReachedExceptionSchema>

export const EFSMountConnectivityExceptionSchema = z.any()

export type EFSMountConnectivityExceptionSchema = z.infer<
  typeof EFSMountConnectivityExceptionSchema
>

export const EFSMountFailureExceptionSchema = z.any()

export type EFSMountFailureExceptionSchema = z.infer<typeof EFSMountFailureExceptionSchema>

export const EFSMountTimeoutExceptionSchema = z.any()

export type EFSMountTimeoutExceptionSchema = z.infer<typeof EFSMountTimeoutExceptionSchema>

export const EFSIOExceptionSchema = z.any()

export type EFSIOExceptionSchema = z.infer<typeof EFSIOExceptionSchema>

export const SnapStartExceptionSchema = z.any()

export type SnapStartExceptionSchema = z.infer<typeof SnapStartExceptionSchema>

export const SnapStartTimeoutExceptionSchema = z.any()

export type SnapStartTimeoutExceptionSchema = z.infer<typeof SnapStartTimeoutExceptionSchema>

export const SnapStartNotReadyExceptionSchema = z.any()

export type SnapStartNotReadyExceptionSchema = z.infer<typeof SnapStartNotReadyExceptionSchema>

export const EC2ThrottledExceptionSchema = z.any()

export type EC2ThrottledExceptionSchema = z.infer<typeof EC2ThrottledExceptionSchema>

export const EC2AccessDeniedExceptionSchema = z.any()

export type EC2AccessDeniedExceptionSchema = z.infer<typeof EC2AccessDeniedExceptionSchema>

export const InvalidSubnetIDExceptionSchema = z.any()

export type InvalidSubnetIDExceptionSchema = z.infer<typeof InvalidSubnetIDExceptionSchema>

export const InvalidSecurityGroupIDExceptionSchema = z.any()

export type InvalidSecurityGroupIDExceptionSchema = z.infer<
  typeof InvalidSecurityGroupIDExceptionSchema
>

export const InvalidZipFileExceptionSchema = z.any()

export type InvalidZipFileExceptionSchema = z.infer<typeof InvalidZipFileExceptionSchema>

export const KMSDisabledExceptionSchema = z.any()

export type KMSDisabledExceptionSchema = z.infer<typeof KMSDisabledExceptionSchema>

export const KMSInvalidStateExceptionSchema = z.any()

export type KMSInvalidStateExceptionSchema = z.infer<typeof KMSInvalidStateExceptionSchema>

export const KMSAccessDeniedExceptionSchema = z.any()

export type KMSAccessDeniedExceptionSchema = z.infer<typeof KMSAccessDeniedExceptionSchema>

export const KMSNotFoundExceptionSchema = z.any()

export type KMSNotFoundExceptionSchema = z.infer<typeof KMSNotFoundExceptionSchema>

export const InvalidRuntimeExceptionSchema = z.any()

export type InvalidRuntimeExceptionSchema = z.infer<typeof InvalidRuntimeExceptionSchema>

export const ResourceNotReadyExceptionSchema = z.any()

export type ResourceNotReadyExceptionSchema = z.infer<typeof ResourceNotReadyExceptionSchema>

export const RecursiveInvocationExceptionSchema = z.any()

export type RecursiveInvocationExceptionSchema = z.infer<typeof RecursiveInvocationExceptionSchema>

export const HttpStatusSchema = z.int()

export type HttpStatusSchema = z.infer<typeof HttpStatusSchema>

export const InvokeAsyncResponseSchema = z
  .object({
    Status: z
      .intersection(HttpStatusSchema, z.any().meta({ description: 'The status code.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A success response (<code>202 Accepted</code>) indicates that the request is queued for invocation.',
    deprecated: true,
  })

export type InvokeAsyncResponseSchema = z.infer<typeof InvokeAsyncResponseSchema>

export const InvokeResponseStreamUpdateSchema = z
  .object({
    Payload: z
      .intersection(
        BlobSchema,
        z.any().meta({ description: 'Data returned by your Lambda function.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A chunk of the streamed response payload.' })

export type InvokeResponseStreamUpdateSchema = z.infer<typeof InvokeResponseStreamUpdateSchema>

export const InvokeWithResponseStreamCompleteEventSchema = z
  .object({
    ErrorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'An error code.' }))
      .exactOptional(),
    ErrorDetails: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The details of any returned error.' }),
      )
      .exactOptional(),
    LogResult: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The last 4 KB of the execution log, which is base64-encoded.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A response confirming that the event stream is complete.' })

export type InvokeWithResponseStreamCompleteEventSchema = z.infer<
  typeof InvokeWithResponseStreamCompleteEventSchema
>

export const InvokeWithResponseStreamResponseEventSchema = z
  .object({
    PayloadChunk: z
      .intersection(
        InvokeResponseStreamUpdateSchema,
        z.any().meta({ description: 'A chunk of the streamed response payload.' }),
      )
      .exactOptional(),
    InvokeComplete: z
      .intersection(
        InvokeWithResponseStreamCompleteEventSchema,
        z
          .any()
          .meta({
            description:
              "An object that's returned when the stream has ended and all the payload chunks have been returned.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that includes a chunk of the response payload. When the stream has ended, Lambda includes a <code>InvokeComplete</code> object.',
  })

export type InvokeWithResponseStreamResponseEventSchema = z.infer<
  typeof InvokeWithResponseStreamResponseEventSchema
>

export const InvokeWithResponseStreamResponseSchema = z.object({
  StatusCode: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'For a successful request, the HTTP status code is in the 200 range. For the <code>RequestResponse</code> invocation type, this status code is 200. For the <code>DryRun</code> invocation type, this status code is 204.',
        }),
    )
    .exactOptional(),
  EventStream: z
    .intersection(
      InvokeWithResponseStreamResponseEventSchema,
      z.any().meta({ description: 'The stream of response payloads.' }),
    )
    .exactOptional(),
})

export type InvokeWithResponseStreamResponseSchema = z.infer<
  typeof InvokeWithResponseStreamResponseSchema
>

export const AliasListSchema = z.array(AliasConfigurationSchema)

export type AliasListSchema = z.infer<typeof AliasListSchema>

export const ListAliasesResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
  Aliases: z
    .intersection(AliasListSchema, z.any().meta({ description: 'A list of aliases.' }))
    .exactOptional(),
})

export type ListAliasesResponseSchema = z.infer<typeof ListAliasesResponseSchema>

export const CodeSigningConfigListSchema = z.array(CodeSigningConfigSchema)

export type CodeSigningConfigListSchema = z.infer<typeof CodeSigningConfigListSchema>

export const ListCodeSigningConfigsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
  CodeSigningConfigs: z
    .intersection(
      CodeSigningConfigListSchema,
      z.any().meta({ description: 'The code signing configurations' }),
    )
    .exactOptional(),
})

export type ListCodeSigningConfigsResponseSchema = z.infer<
  typeof ListCodeSigningConfigsResponseSchema
>

export const EventSourceMappingsListSchema = z.array(EventSourceMappingConfigurationSchema)

export type EventSourceMappingsListSchema = z.infer<typeof EventSourceMappingsListSchema>

export const ListEventSourceMappingsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A pagination token that's returned when the response doesn't contain all event source mappings.",
        }),
    )
    .exactOptional(),
  EventSourceMappings: z
    .intersection(
      EventSourceMappingsListSchema,
      z.any().meta({ description: 'A list of event source mappings.' }),
    )
    .exactOptional(),
})

export type ListEventSourceMappingsResponseSchema = z.infer<
  typeof ListEventSourceMappingsResponseSchema
>

export const FunctionEventInvokeConfigListSchema = z.array(FunctionEventInvokeConfigSchema)

export type FunctionEventInvokeConfigListSchema = z.infer<
  typeof FunctionEventInvokeConfigListSchema
>

export const ListFunctionEventInvokeConfigsResponseSchema = z.object({
  FunctionEventInvokeConfigs: z
    .intersection(
      FunctionEventInvokeConfigListSchema,
      z.any().meta({ description: 'A list of configurations.' }),
    )
    .exactOptional(),
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type ListFunctionEventInvokeConfigsResponseSchema = z.infer<
  typeof ListFunctionEventInvokeConfigsResponseSchema
>

export const FunctionUrlConfigSchema = z
  .object({
    FunctionUrl: z.intersection(
      FunctionUrlSchema,
      z.any().meta({ description: 'The HTTP URL endpoint for your function.' }),
    ),
    FunctionArn: z.intersection(
      FunctionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of your function.' }),
    ),
    CreationTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
    ),
    Cors: z
      .intersection(
        CorsSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
          }),
      )
      .exactOptional(),
    AuthType: z.intersection(
      FunctionUrlAuthTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        }),
    ),
    InvokeMode: z
      .intersection(
        InvokeModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a Lambda function URL.' })

export type FunctionUrlConfigSchema = z.infer<typeof FunctionUrlConfigSchema>

export const FunctionUrlConfigListSchema = z.array(FunctionUrlConfigSchema)

export type FunctionUrlConfigListSchema = z.infer<typeof FunctionUrlConfigListSchema>

export const ListFunctionUrlConfigsResponseSchema = z.object({
  FunctionUrlConfigs: z.intersection(
    FunctionUrlConfigListSchema,
    z.any().meta({ description: 'A list of function URL configurations.' }),
  ),
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type ListFunctionUrlConfigsResponseSchema = z.infer<
  typeof ListFunctionUrlConfigsResponseSchema
>

export const FunctionListSchema = z.array(FunctionConfigurationSchema)

export type FunctionListSchema = z.infer<typeof FunctionListSchema>

export const ListFunctionsResponseSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: "The pagination token that's included if more results are available.",
          }),
      )
      .exactOptional(),
    Functions: z
      .intersection(
        FunctionListSchema,
        z.any().meta({ description: 'A list of Lambda functions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of Lambda functions.' })

export type ListFunctionsResponseSchema = z.infer<typeof ListFunctionsResponseSchema>

export const FunctionArnListSchema = z.array(FunctionArnSchema)

export type FunctionArnListSchema = z.infer<typeof FunctionArnListSchema>

export const ListFunctionsByCodeSigningConfigResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
  FunctionArns: z
    .intersection(FunctionArnListSchema, z.any().meta({ description: 'The function ARNs. ' }))
    .exactOptional(),
})

export type ListFunctionsByCodeSigningConfigResponseSchema = z.infer<
  typeof ListFunctionsByCodeSigningConfigResponseSchema
>

export const LayerVersionsListItemSchema = z
  .object({
    LayerVersionArn: z
      .intersection(
        LayerVersionArnSchema,
        z.any().meta({ description: 'The ARN of the layer version.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(LayerVersionNumberSchema, z.any().meta({ description: 'The version number.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the version.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the version was created, in ISO 8601 format. For example, <code>2018-11-27T15:10:45.123+0000</code>.',
          }),
      )
      .exactOptional(),
    CompatibleRuntimes: z
      .intersection(
        CompatibleRuntimesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
          }),
      )
      .exactOptional(),
    LicenseInfo: z
      .intersection(
        LicenseInfoSchema,
        z.any().meta({ description: "The layer's open-source license." }),
      )
      .exactOptional(),
    CompatibleArchitectures: z
      .intersection(
        CompatibleArchitecturesSchema,
        z
          .any()
          .meta({
            description:
              'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a version of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  })

export type LayerVersionsListItemSchema = z.infer<typeof LayerVersionsListItemSchema>

export const LayerVersionsListSchema = z.array(LayerVersionsListItemSchema)

export type LayerVersionsListSchema = z.infer<typeof LayerVersionsListSchema>

export const ListLayerVersionsResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A pagination token returned when the response doesn't contain all versions.",
        }),
    )
    .exactOptional(),
  LayerVersions: z
    .intersection(LayerVersionsListSchema, z.any().meta({ description: 'A list of versions.' }))
    .exactOptional(),
})

export type ListLayerVersionsResponseSchema = z.infer<typeof ListLayerVersionsResponseSchema>

export const LayerNameSchema = z
  .string()
  .regex(/(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/)
  .min(1)
  .max(140)

export type LayerNameSchema = z.infer<typeof LayerNameSchema>

export const LayersListItemSchema = z
  .object({
    LayerName: z
      .intersection(LayerNameSchema, z.any().meta({ description: 'The name of the layer.' }))
      .exactOptional(),
    LayerArn: z
      .intersection(
        LayerArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the function layer.' }),
      )
      .exactOptional(),
    LatestMatchingVersion: z
      .intersection(
        LayerVersionsListItemSchema,
        z.any().meta({ description: 'The newest version of the layer.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>.',
  })

export type LayersListItemSchema = z.infer<typeof LayersListItemSchema>

export const LayersListSchema = z.array(LayersListItemSchema)

export type LayersListSchema = z.infer<typeof LayersListSchema>

export const ListLayersResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "A pagination token returned when the response doesn't contain all layers.",
        }),
    )
    .exactOptional(),
  Layers: z
    .intersection(LayersListSchema, z.any().meta({ description: 'A list of function layers.' }))
    .exactOptional(),
})

export type ListLayersResponseSchema = z.infer<typeof ListLayersResponseSchema>

export const ProvisionedConcurrencyConfigListItemSchema = z
  .object({
    FunctionArn: z
      .intersection(
        FunctionArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the alias or version.' }),
      )
      .exactOptional(),
    RequestedProvisionedConcurrentExecutions: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'The amount of provisioned concurrency requested.' }),
      )
      .exactOptional(),
    AvailableProvisionedConcurrentExecutions: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The amount of provisioned concurrency available.' }),
      )
      .exactOptional(),
    AllocatedProvisionedConcurrentExecutions: z
      .intersection(
        NonNegativeIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ProvisionedConcurrencyStatusEnumSchema,
        z.any().meta({ description: 'The status of the allocation process.' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For failed allocations, the reason that provisioned concurrency could not be allocated.',
          }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the provisioned concurrency configuration for a function alias or version.',
  })

export type ProvisionedConcurrencyConfigListItemSchema = z.infer<
  typeof ProvisionedConcurrencyConfigListItemSchema
>

export const ProvisionedConcurrencyConfigListSchema = z.array(
  ProvisionedConcurrencyConfigListItemSchema,
)

export type ProvisionedConcurrencyConfigListSchema = z.infer<
  typeof ProvisionedConcurrencyConfigListSchema
>

export const ListProvisionedConcurrencyConfigsResponseSchema = z.object({
  ProvisionedConcurrencyConfigs: z
    .intersection(
      ProvisionedConcurrencyConfigListSchema,
      z.any().meta({ description: 'A list of provisioned concurrency configurations.' }),
    )
    .exactOptional(),
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
})

export type ListProvisionedConcurrencyConfigsResponseSchema = z.infer<
  typeof ListProvisionedConcurrencyConfigsResponseSchema
>

export const ListTagsResponseSchema = z.object({
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: "The function's tags." }))
    .exactOptional(),
})

export type ListTagsResponseSchema = z.infer<typeof ListTagsResponseSchema>

export const ListVersionsByFunctionResponseSchema = z.object({
  NextMarker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The pagination token that's included if more results are available.",
        }),
    )
    .exactOptional(),
  Versions: z
    .intersection(
      FunctionListSchema,
      z.any().meta({ description: 'A list of Lambda function versions.' }),
    )
    .exactOptional(),
})

export type ListVersionsByFunctionResponseSchema = z.infer<
  typeof ListVersionsByFunctionResponseSchema
>

export const PublishLayerVersionResponseSchema = z.object({
  Content: z
    .intersection(
      LayerVersionContentOutputSchema,
      z.any().meta({ description: 'Details about the layer version.' }),
    )
    .exactOptional(),
  LayerArn: z
    .intersection(LayerArnSchema, z.any().meta({ description: 'The ARN of the layer.' }))
    .exactOptional(),
  LayerVersionArn: z
    .intersection(
      LayerVersionArnSchema,
      z.any().meta({ description: 'The ARN of the layer version.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the version.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date that the layer version was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(LayerVersionNumberSchema, z.any().meta({ description: 'The version number.' }))
    .exactOptional(),
  CompatibleRuntimes: z
    .intersection(
      CompatibleRuntimesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The layer\'s compatible runtimes.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
    )
    .exactOptional(),
  LicenseInfo: z
    .intersection(LicenseInfoSchema, z.any().meta({ description: "The layer's software license." }))
    .exactOptional(),
  CompatibleArchitectures: z
    .intersection(
      CompatibleArchitecturesSchema,
      z
        .any()
        .meta({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
    )
    .exactOptional(),
})

export type PublishLayerVersionResponseSchema = z.infer<typeof PublishLayerVersionResponseSchema>

export const PutFunctionCodeSigningConfigResponseSchema = z.object({
  CodeSigningConfigArn: z.intersection(
    CodeSigningConfigArnSchema,
    z
      .any()
      .meta({
        description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
      }),
  ),
  FunctionName: z.intersection(
    FunctionNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> - <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> - <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Partial ARN</b> - <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
      }),
  ),
})

export type PutFunctionCodeSigningConfigResponseSchema = z.infer<
  typeof PutFunctionCodeSigningConfigResponseSchema
>

export const PutProvisionedConcurrencyConfigResponseSchema = z.object({
  RequestedProvisionedConcurrentExecutions: z
    .intersection(
      PositiveIntegerSchema,
      z.any().meta({ description: 'The amount of provisioned concurrency requested.' }),
    )
    .exactOptional(),
  AvailableProvisionedConcurrentExecutions: z
    .intersection(
      NonNegativeIntegerSchema,
      z.any().meta({ description: 'The amount of provisioned concurrency available.' }),
    )
    .exactOptional(),
  AllocatedProvisionedConcurrentExecutions: z
    .intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The amount of provisioned concurrency allocated. When a weighted alias is used during linear and canary deployments, this value fluctuates depending on the amount of concurrency that is provisioned for the function versions.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ProvisionedConcurrencyStatusEnumSchema,
      z.any().meta({ description: 'The status of the allocation process.' }),
    )
    .exactOptional(),
  StatusReason: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'For failed allocations, the reason that provisioned concurrency could not be allocated.',
        }),
    )
    .exactOptional(),
  LastModified: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that a user last updated the configuration, in <a href="https://www.iso.org/iso-8601-date-and-time-format.html">ISO 8601 format</a>.',
        }),
    )
    .exactOptional(),
})

export type PutProvisionedConcurrencyConfigResponseSchema = z.infer<
  typeof PutProvisionedConcurrencyConfigResponseSchema
>

export const PutRuntimeManagementConfigResponseSchema = z.object({
  UpdateRuntimeOn: z.intersection(
    UpdateRuntimeOnSchema,
    z.any().meta({ description: 'The runtime update mode.' }),
  ),
  FunctionArn: z.intersection(
    FunctionArnSchema,
    z.any().meta({ description: 'The ARN of the function' }),
  ),
  RuntimeVersionArn: z
    .intersection(
      RuntimeVersionArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the runtime the function is configured to use. If the runtime update mode is <b>manual</b>, the ARN is returned, otherwise <code>null</code> is returned.',
        }),
    )
    .exactOptional(),
})

export type PutRuntimeManagementConfigResponseSchema = z.infer<
  typeof PutRuntimeManagementConfigResponseSchema
>

export const TagKeySchema = z.string()

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const UpdateCodeSigningConfigResponseSchema = z.object({
  CodeSigningConfig: z.intersection(
    CodeSigningConfigSchema,
    z.any().meta({ description: 'The code signing configuration' }),
  ),
})

export type UpdateCodeSigningConfigResponseSchema = z.infer<
  typeof UpdateCodeSigningConfigResponseSchema
>

export const UpdateFunctionUrlConfigResponseSchema = z.object({
  FunctionUrl: z.intersection(
    FunctionUrlSchema,
    z.any().meta({ description: 'The HTTP URL endpoint for your function.' }),
  ),
  FunctionArn: z.intersection(
    FunctionArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of your function.' }),
  ),
  AuthType: z.intersection(
    FunctionUrlAuthTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
  ),
  Cors: z
    .intersection(
      CorsSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
    )
    .exactOptional(),
  CreationTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'When the function URL was created, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
  ),
  LastModifiedTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'When the function URL configuration was last updated, in <a href="https://www.w3.org/TR/NOTE-datetime">ISO-8601 format</a> (YYYY-MM-DDThh:mm:ss.sTZD).',
      }),
  ),
  InvokeMode: z
    .intersection(
      InvokeModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateFunctionUrlConfigResponseSchema = z.infer<
  typeof UpdateFunctionUrlConfigResponseSchema
>

export const ActionSchema = z.string().regex(/(lambda:[*]|lambda:[a-zA-Z]+|[*])/)

export type ActionSchema = z.infer<typeof ActionSchema>

export const StatementIdSchema = z
  .string()
  .regex(/([a-zA-Z0-9-_]+)/)
  .min(1)
  .max(100)

export type StatementIdSchema = z.infer<typeof StatementIdSchema>

export const LayerPermissionAllowedActionSchema = z
  .string()
  .regex(/lambda:GetLayerVersion/)
  .max(22)

export type LayerPermissionAllowedActionSchema = z.infer<typeof LayerPermissionAllowedActionSchema>

export const LayerPermissionAllowedPrincipalSchema = z
  .string()
  .regex(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/)

export type LayerPermissionAllowedPrincipalSchema = z.infer<
  typeof LayerPermissionAllowedPrincipalSchema
>

export const OrganizationIdSchema = z
  .string()
  .regex(/o-[a-z0-9]{10,32}/)
  .max(34)

export type OrganizationIdSchema = z.infer<typeof OrganizationIdSchema>

export const AddLayerVersionPermissionRequestSchema = z.object({
  StatementId: z.intersection(
    StatementIdSchema,
    z
      .any()
      .meta({
        description:
          'An identifier that distinguishes the policy from others on the same layer version.',
      }),
  ),
  Action: z.intersection(
    LayerPermissionAllowedActionSchema,
    z
      .any()
      .meta({
        description:
          'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
      }),
  ),
  Principal: z.intersection(
    LayerPermissionAllowedPrincipalSchema,
    z
      .any()
      .meta({
        description:
          'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
      }),
  ),
  OrganizationId: z
    .intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
        }),
    )
    .exactOptional(),
})

export type AddLayerVersionPermissionRequestSchema = z.infer<
  typeof AddLayerVersionPermissionRequestSchema
>

export const PrincipalSchema = z.string().regex(/[^\s]+/)

export type PrincipalSchema = z.infer<typeof PrincipalSchema>

export const SourceOwnerSchema = z
  .string()
  .regex(/\d{12}/)
  .max(12)

export type SourceOwnerSchema = z.infer<typeof SourceOwnerSchema>

export const EventSourceTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9._\-]+/)
  .min(0)
  .max(256)

export type EventSourceTokenSchema = z.infer<typeof EventSourceTokenSchema>

export const QualifierSchema = z
  .string()
  .regex(/(|[a-zA-Z0-9$_-]+)/)
  .min(1)
  .max(128)

export type QualifierSchema = z.infer<typeof QualifierSchema>

export const PrincipalOrgIDSchema = z
  .string()
  .regex(/^o-[a-z0-9]{10,32}$/)
  .min(12)
  .max(34)

export type PrincipalOrgIDSchema = z.infer<typeof PrincipalOrgIDSchema>

export const AddPermissionRequestSchema = z.object({
  StatementId: z.intersection(
    StatementIdSchema,
    z
      .any()
      .meta({
        description:
          'A statement identifier that differentiates the statement from others in the same policy.',
      }),
  ),
  Action: z.intersection(
    ActionSchema,
    z
      .any()
      .meta({
        description:
          'The action that the principal can use on the function. For example, <code>lambda:InvokeFunction</code> or <code>lambda:GetFunction</code>.',
      }),
  ),
  Principal: z.intersection(
    PrincipalSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Service or Amazon Web Services account that invokes the function. If you specify a service, use <code>SourceArn</code> or <code>SourceAccount</code> to limit who can invoke the function through that service.',
      }),
  ),
  SourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>For Amazon Web Services, the ARN of the Amazon Web Services resource that invokes the function. For example, an Amazon S3 bucket or Amazon SNS topic.</p> <p>Note that Lambda configures the comparison using the <code>StringLike</code> operator.</p>',
        }),
    )
    .exactOptional(),
  SourceAccount: z
    .intersection(
      SourceOwnerSchema,
      z
        .any()
        .meta({
          description:
            'For Amazon Web Service, the ID of the Amazon Web Services account that owns the resource. Use this together with <code>SourceArn</code> to ensure that the specified account owns the resource. It is possible for an Amazon S3 bucket to be deleted by its owner and recreated by another account.',
        }),
    )
    .exactOptional(),
  EventSourceToken: z
    .intersection(
      EventSourceTokenSchema,
      z
        .any()
        .meta({
          description: 'For Alexa Smart Home functions, a token that the invoker must supply.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Update the policy only if the revision ID matches the ID that's specified. Use this option to avoid modifying a policy that has changed since you last read it.",
        }),
    )
    .exactOptional(),
  PrincipalOrgID: z
    .intersection(
      PrincipalOrgIDSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for your organization in Organizations. Use this to grant permissions to all the Amazon Web Services accounts under this organization.',
        }),
    )
    .exactOptional(),
  FunctionUrlAuthType: z
    .intersection(
      FunctionUrlAuthTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        }),
    )
    .exactOptional(),
})

export type AddPermissionRequestSchema = z.infer<typeof AddPermissionRequestSchema>

export const AdditionalVersionSchema = z
  .string()
  .regex(/[0-9]+/)
  .min(1)
  .max(1024)

export type AdditionalVersionSchema = z.infer<typeof AdditionalVersionSchema>

export const BlobStreamSchema = z.string()

export type BlobStreamSchema = z.infer<typeof BlobStreamSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const CreateAliasRequestSchema = z.object({
  Name: z.intersection(AliasSchema, z.any().meta({ description: 'The name of the alias.' })),
  FunctionVersion: z.intersection(
    VersionSchema,
    z.any().meta({ description: 'The function version that the alias invokes.' }),
  ),
  Description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the alias.' }))
    .exactOptional(),
  RoutingConfig: z
    .intersection(
      AliasRoutingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
        }),
    )
    .exactOptional(),
})

export type CreateAliasRequestSchema = z.infer<typeof CreateAliasRequestSchema>

export const CreateCodeSigningConfigRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Descriptive name for this code signing configuration.' }),
    )
    .exactOptional(),
  AllowedPublishers: z.intersection(
    AllowedPublishersSchema,
    z.any().meta({ description: 'Signing profiles for this code signing configuration.' }),
  ),
  CodeSigningPolicies: z
    .intersection(
      CodeSigningPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'The code signing policies define the actions to take if the validation checks fail. ',
        }),
    )
    .exactOptional(),
})

export type CreateCodeSigningConfigRequestSchema = z.infer<
  typeof CreateCodeSigningConfigRequestSchema
>

export const EnabledSchema = z.boolean()

export type EnabledSchema = z.infer<typeof EnabledSchema>

export const CreateEventSourceMappingRequestSchema = z.object({
  EventSourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the event source.</p> <ul> <li> <p> <b>Amazon Kinesis</b> – The ARN of the data stream or a stream consumer.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – The ARN of the stream.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – The ARN of the queue.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – The ARN of the cluster.</p> </li> <li> <p> <b>Amazon MQ</b> – The ARN of the broker.</p> </li> <li> <p> <b>Amazon DocumentDB</b> – The ARN of the DocumentDB change stream.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  FunctionName: z.intersection(
    FunctionNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
      }),
  ),
  Enabled: z
    .intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
        }),
    )
    .exactOptional(),
  BatchSize: z
    .intersection(
      BatchSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  FilterCriteria: z
    .intersection(
      FilterCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
        }),
    )
    .exactOptional(),
  MaximumBatchingWindowInSeconds: z
    .intersection(
      MaximumBatchingWindowInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
        }),
    )
    .exactOptional(),
  ParallelizationFactor: z
    .intersection(
      ParallelizationFactorSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
        }),
    )
    .exactOptional(),
  StartingPosition: z
    .intersection(
      EventSourcePositionSchema,
      z
        .any()
        .meta({
          description:
            'The position in a stream from which to start reading. Required for Amazon Kinesis and Amazon DynamoDB Stream event sources. <code>AT_TIMESTAMP</code> is supported only for Amazon Kinesis streams, Amazon DocumentDB, Amazon MSK, and self-managed Apache Kafka.',
        }),
    )
    .exactOptional(),
  StartingPositionTimestamp: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description:
            'With <code>StartingPosition</code> set to <code>AT_TIMESTAMP</code>, the time from which to start reading. <code>StartingPositionTimestamp</code> cannot be in the future.',
        }),
    )
    .exactOptional(),
  DestinationConfig: z
    .intersection(
      DestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
        }),
    )
    .exactOptional(),
  MaximumRecordAgeInSeconds: z
    .intersection(
      MaximumRecordAgeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
        }),
    )
    .exactOptional(),
  BisectBatchOnFunctionError: z
    .intersection(
      BisectBatchOnFunctionErrorSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
        }),
    )
    .exactOptional(),
  MaximumRetryAttempts: z
    .intersection(
      MaximumRetryAttemptsEventSourceMappingSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
        }),
    )
    .exactOptional(),
  TumblingWindowInSeconds: z
    .intersection(
      TumblingWindowInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
        }),
    )
    .exactOptional(),
  Topics: z
    .intersection(TopicsSchema, z.any().meta({ description: 'The name of the Kafka topic.' }))
    .exactOptional(),
  Queues: z
    .intersection(
      QueuesSchema,
      z
        .any()
        .meta({
          description: ' (MQ) The name of the Amazon MQ broker destination queue to consume. ',
        }),
    )
    .exactOptional(),
  SourceAccessConfigurations: z
    .intersection(
      SourceAccessConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'An array of authentication protocols or VPC components required to secure your event source.',
        }),
    )
    .exactOptional(),
  SelfManagedEventSource: z
    .intersection(
      SelfManagedEventSourceSchema,
      z
        .any()
        .meta({ description: 'The self-managed Apache Kafka cluster to receive records from.' }),
    )
    .exactOptional(),
  FunctionResponseTypes: z
    .intersection(
      FunctionResponseTypeListSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        }),
    )
    .exactOptional(),
  AmazonManagedKafkaEventSourceConfig: z
    .intersection(
      AmazonManagedKafkaEventSourceConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specific configuration settings for an Amazon Managed Streaming for Apache Kafka (Amazon MSK) event source.',
        }),
    )
    .exactOptional(),
  SelfManagedKafkaEventSourceConfig: z
    .intersection(
      SelfManagedKafkaEventSourceConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specific configuration settings for a self-managed Apache Kafka event source.',
        }),
    )
    .exactOptional(),
  ScalingConfig: z
    .intersection(
      ScalingConfigSchema,
      z
        .any()
        .meta({
          description:
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
        }),
    )
    .exactOptional(),
  DocumentDBEventSourceConfig: z
    .intersection(
      DocumentDBEventSourceConfigSchema,
      z
        .any()
        .meta({ description: 'Specific configuration settings for a DocumentDB event source.' }),
    )
    .exactOptional(),
})

export type CreateEventSourceMappingRequestSchema = z.infer<
  typeof CreateEventSourceMappingRequestSchema
>

export const FunctionCodeSchema = z
  .object({
    ZipFile: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you.',
          }),
      )
      .exactOptional(),
    S3Bucket: z
      .intersection(
        S3BucketSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    S3Key: z
      .intersection(
        S3KeySchema,
        z.any().meta({ description: 'The Amazon S3 key of the deployment package.' }),
      )
      .exactOptional(),
    S3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description:
              'For versioned objects, the version of the deployment package object to use.',
          }),
      )
      .exactOptional(),
    ImageUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'URI of a <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html">container image</a> in the Amazon ECR registry.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The code for the Lambda function. You can either specify an object in Amazon S3, upload a .zip file archive deployment package directly, or specify the URI of a container image.',
  })

export type FunctionCodeSchema = z.infer<typeof FunctionCodeSchema>

export const VpcConfigSchema = z
  .object({
    SubnetIds: z
      .intersection(SubnetIdsSchema, z.any().meta({ description: 'A list of VPC subnet IDs.' }))
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z.any().meta({ description: 'A list of VPC security group IDs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The VPC security groups and subnets that are attached to a Lambda function. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
  })

export type VpcConfigSchema = z.infer<typeof VpcConfigSchema>

export const EnvironmentSchema = z
  .object({
    Variables: z
      .intersection(
        EnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              'Environment variable key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html">Using Lambda environment variables</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
  })

export type EnvironmentSchema = z.infer<typeof EnvironmentSchema>

export const TracingConfigSchema = z
  .object({
    Mode: z
      .intersection(TracingModeSchema, z.any().meta({ description: 'The tracing mode.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a> tracing configuration. To sample and record incoming requests, set <code>Mode</code> to <code>Active</code>.',
  })

export type TracingConfigSchema = z.infer<typeof TracingConfigSchema>

export const LayerListSchema = z.array(LayerVersionArnSchema)

export type LayerListSchema = z.infer<typeof LayerListSchema>

export const SnapStartSchema = z
  .object({
    ApplyOn: z
      .intersection(
        SnapStartApplyOnSchema,
        z
          .any()
          .meta({
            description:
              'Set to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">Lambda SnapStart</a> setting. Set <code>ApplyOn</code> to <code>PublishedVersions</code> to create a snapshot of the initialized execution environment when you publish a function version.',
  })

export type SnapStartSchema = z.infer<typeof SnapStartSchema>

export const CreateFunctionRequestSchema = z.object({
  FunctionName: z.intersection(
    FunctionNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>my-function</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:my-function</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:my-function</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it is limited to 64 characters in length.</p>',
      }),
  ),
  Runtime: z
    .intersection(
      RuntimeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
    )
    .exactOptional(),
  Role: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({ description: "The Amazon Resource Name (ARN) of the function's execution role." }),
  ),
  Handler: z
    .intersection(
      HandlerSchema,
      z
        .any()
        .meta({
          description:
            'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
        }),
    )
    .exactOptional(),
  Code: z.intersection(
    FunctionCodeSchema,
    z.any().meta({ description: 'The code for the function.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the function.' }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
        }),
    )
    .exactOptional(),
  MemorySize: z
    .intersection(
      MemorySizeSchema,
      z
        .any()
        .meta({
          description:
            'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
        }),
    )
    .exactOptional(),
  Publish: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Set to true to publish the first version of the function during creation.',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
        }),
    )
    .exactOptional(),
  PackageType: z
    .intersection(
      PackageTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of deployment package. Set to <code>Image</code> for container image and set to <code>Zip</code> for .zip file archive.',
        }),
    )
    .exactOptional(),
  DeadLetterConfig: z
    .intersection(
      DeadLetterConfigSchema,
      z
        .any()
        .meta({
          description:
            'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
        }),
    )
    .exactOptional(),
  Environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'Environment variables that are accessible from function code during execution.',
        }),
    )
    .exactOptional(),
  KMSKeyArn: z
    .intersection(
      KMSKeyArnSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
        }),
    )
    .exactOptional(),
  TracingConfig: z
    .intersection(
      TracingConfigSchema,
      z
        .any()
        .meta({
          description:
            'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/tagging.html">tags</a> to apply to the function.',
        }),
    )
    .exactOptional(),
  Layers: z
    .intersection(
      LayerListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
        }),
    )
    .exactOptional(),
  FileSystemConfigs: z
    .intersection(
      FileSystemConfigListSchema,
      z.any().meta({ description: 'Connection settings for an Amazon EFS file system.' }),
    )
    .exactOptional(),
  ImageConfig: z
    .intersection(
      ImageConfigSchema,
      z
        .any()
        .meta({
          description:
            'Container image <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-images.html#configuration-images-settings">configuration values</a> that override the values in the container image Dockerfile.',
        }),
    )
    .exactOptional(),
  CodeSigningConfigArn: z
    .intersection(
      CodeSigningConfigArnSchema,
      z
        .any()
        .meta({
          description:
            'To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.',
        }),
    )
    .exactOptional(),
  Architectures: z
    .intersection(
      ArchitecturesListSchema,
      z
        .any()
        .meta({
          description:
            'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
        }),
    )
    .exactOptional(),
  EphemeralStorage: z
    .intersection(
      EphemeralStorageSchema,
      z
        .any()
        .meta({
          description:
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
        }),
    )
    .exactOptional(),
  SnapStart: z
    .intersection(
      SnapStartSchema,
      z
        .any()
        .meta({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
        }),
    )
    .exactOptional(),
})

export type CreateFunctionRequestSchema = z.infer<typeof CreateFunctionRequestSchema>

export const FunctionUrlQualifierSchema = z
  .string()
  .regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
  .min(1)
  .max(128)

export type FunctionUrlQualifierSchema = z.infer<typeof FunctionUrlQualifierSchema>

export const CreateFunctionUrlConfigRequestSchema = z.object({
  AuthType: z.intersection(
    FunctionUrlAuthTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      }),
  ),
  Cors: z
    .intersection(
      CorsSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
    )
    .exactOptional(),
  InvokeMode: z
    .intersection(
      InvokeModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateFunctionUrlConfigRequestSchema = z.infer<
  typeof CreateFunctionUrlConfigRequestSchema
>

export const DeleteAliasRequestSchema = z.object({})

export type DeleteAliasRequestSchema = z.infer<typeof DeleteAliasRequestSchema>

export const DeleteCodeSigningConfigRequestSchema = z.object({})

export type DeleteCodeSigningConfigRequestSchema = z.infer<
  typeof DeleteCodeSigningConfigRequestSchema
>

export const DeleteEventSourceMappingRequestSchema = z.object({})

export type DeleteEventSourceMappingRequestSchema = z.infer<
  typeof DeleteEventSourceMappingRequestSchema
>

export const DeleteFunctionCodeSigningConfigRequestSchema = z.object({})

export type DeleteFunctionCodeSigningConfigRequestSchema = z.infer<
  typeof DeleteFunctionCodeSigningConfigRequestSchema
>

export const DeleteFunctionConcurrencyRequestSchema = z.object({})

export type DeleteFunctionConcurrencyRequestSchema = z.infer<
  typeof DeleteFunctionConcurrencyRequestSchema
>

export const DeleteFunctionEventInvokeConfigRequestSchema = z.object({})

export type DeleteFunctionEventInvokeConfigRequestSchema = z.infer<
  typeof DeleteFunctionEventInvokeConfigRequestSchema
>

export const DeleteFunctionRequestSchema = z.object({})

export type DeleteFunctionRequestSchema = z.infer<typeof DeleteFunctionRequestSchema>

export const DeleteFunctionUrlConfigRequestSchema = z.object({})

export type DeleteFunctionUrlConfigRequestSchema = z.infer<
  typeof DeleteFunctionUrlConfigRequestSchema
>

export const DeleteLayerVersionRequestSchema = z.object({})

export type DeleteLayerVersionRequestSchema = z.infer<typeof DeleteLayerVersionRequestSchema>

export const DeleteProvisionedConcurrencyConfigRequestSchema = z.object({})

export type DeleteProvisionedConcurrencyConfigRequestSchema = z.infer<
  typeof DeleteProvisionedConcurrencyConfigRequestSchema
>

export const EndPointTypeSchema = z.literal('KAFKA_BOOTSTRAP_SERVERS')

export type EndPointTypeSchema = z.infer<typeof EndPointTypeSchema>

export const EnvironmentVariableNameSchema = z.string().regex(/[a-zA-Z]([a-zA-Z0-9_])+/)

export type EnvironmentVariableNameSchema = z.infer<typeof EnvironmentVariableNameSchema>

export const FunctionVersionSchema = z.literal('ALL')

export type FunctionVersionSchema = z.infer<typeof FunctionVersionSchema>

export const GetAccountSettingsRequestSchema = z.object({})

export type GetAccountSettingsRequestSchema = z.infer<typeof GetAccountSettingsRequestSchema>

export const GetAliasRequestSchema = z.object({})

export type GetAliasRequestSchema = z.infer<typeof GetAliasRequestSchema>

export const GetCodeSigningConfigRequestSchema = z.object({})

export type GetCodeSigningConfigRequestSchema = z.infer<typeof GetCodeSigningConfigRequestSchema>

export const GetEventSourceMappingRequestSchema = z.object({})

export type GetEventSourceMappingRequestSchema = z.infer<typeof GetEventSourceMappingRequestSchema>

export const GetFunctionCodeSigningConfigRequestSchema = z.object({})

export type GetFunctionCodeSigningConfigRequestSchema = z.infer<
  typeof GetFunctionCodeSigningConfigRequestSchema
>

export const GetFunctionConcurrencyRequestSchema = z.object({})

export type GetFunctionConcurrencyRequestSchema = z.infer<
  typeof GetFunctionConcurrencyRequestSchema
>

export const GetFunctionConfigurationRequestSchema = z.object({})

export type GetFunctionConfigurationRequestSchema = z.infer<
  typeof GetFunctionConfigurationRequestSchema
>

export const GetFunctionEventInvokeConfigRequestSchema = z.object({})

export type GetFunctionEventInvokeConfigRequestSchema = z.infer<
  typeof GetFunctionEventInvokeConfigRequestSchema
>

export const GetFunctionRequestSchema = z.object({})

export type GetFunctionRequestSchema = z.infer<typeof GetFunctionRequestSchema>

export const GetFunctionUrlConfigRequestSchema = z.object({})

export type GetFunctionUrlConfigRequestSchema = z.infer<typeof GetFunctionUrlConfigRequestSchema>

export const GetLayerVersionByArnRequestSchema = z.object({})

export type GetLayerVersionByArnRequestSchema = z.infer<typeof GetLayerVersionByArnRequestSchema>

export const GetLayerVersionPolicyRequestSchema = z.object({})

export type GetLayerVersionPolicyRequestSchema = z.infer<typeof GetLayerVersionPolicyRequestSchema>

export const GetLayerVersionRequestSchema = z.object({})

export type GetLayerVersionRequestSchema = z.infer<typeof GetLayerVersionRequestSchema>

export const GetPolicyRequestSchema = z.object({})

export type GetPolicyRequestSchema = z.infer<typeof GetPolicyRequestSchema>

export const GetProvisionedConcurrencyConfigRequestSchema = z.object({})

export type GetProvisionedConcurrencyConfigRequestSchema = z.infer<
  typeof GetProvisionedConcurrencyConfigRequestSchema
>

export const GetRuntimeManagementConfigRequestSchema = z.object({})

export type GetRuntimeManagementConfigRequestSchema = z.infer<
  typeof GetRuntimeManagementConfigRequestSchema
>

export const InvocationTypeSchema = z.enum(['Event', 'RequestResponse', 'DryRun'])

export type InvocationTypeSchema = z.infer<typeof InvocationTypeSchema>

export const LogTypeSchema = z.enum(['None', 'Tail'])

export type LogTypeSchema = z.infer<typeof LogTypeSchema>

export const InvocationRequestSchema = z.object({
  Payload: z
    .intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type InvocationRequestSchema = z.infer<typeof InvocationRequestSchema>

export const InvokeAsyncRequestSchema = z
  .object({
    InvokeArgs: z.intersection(
      BlobStreamSchema,
      z
        .any()
        .meta({
          description: 'The JSON that you want to provide to your Lambda function as input.',
        }),
    ),
  })
  .meta({ deprecated: true })

export type InvokeAsyncRequestSchema = z.infer<typeof InvokeAsyncRequestSchema>

export const ResponseStreamingInvocationTypeSchema = z.enum(['RequestResponse', 'DryRun'])

export type ResponseStreamingInvocationTypeSchema = z.infer<
  typeof ResponseStreamingInvocationTypeSchema
>

export const InvokeWithResponseStreamRequestSchema = z.object({
  Payload: z
    .intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type InvokeWithResponseStreamRequestSchema = z.infer<
  typeof InvokeWithResponseStreamRequestSchema
>

export const LayerVersionContentInputSchema = z
  .object({
    S3Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The Amazon S3 bucket of the layer archive.' }),
      )
      .exactOptional(),
    S3Key: z
      .intersection(
        S3KeySchema,
        z.any().meta({ description: 'The Amazon S3 key of the layer archive.' }),
      )
      .exactOptional(),
    S3ObjectVersion: z
      .intersection(
        S3ObjectVersionSchema,
        z
          .any()
          .meta({
            description: 'For versioned objects, the version of the layer archive object to use.',
          }),
      )
      .exactOptional(),
    ZipFile: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
  })

export type LayerVersionContentInputSchema = z.infer<typeof LayerVersionContentInputSchema>

export const MaxListItemsSchema = z.int().min(1).max(10000)

export type MaxListItemsSchema = z.infer<typeof MaxListItemsSchema>

export const ListAliasesRequestSchema = z.object({})

export type ListAliasesRequestSchema = z.infer<typeof ListAliasesRequestSchema>

export const ListCodeSigningConfigsRequestSchema = z.object({})

export type ListCodeSigningConfigsRequestSchema = z.infer<
  typeof ListCodeSigningConfigsRequestSchema
>

export const ListEventSourceMappingsRequestSchema = z.object({})

export type ListEventSourceMappingsRequestSchema = z.infer<
  typeof ListEventSourceMappingsRequestSchema
>

export const MaxFunctionEventInvokeConfigListItemsSchema = z.int().min(1).max(50)

export type MaxFunctionEventInvokeConfigListItemsSchema = z.infer<
  typeof MaxFunctionEventInvokeConfigListItemsSchema
>

export const ListFunctionEventInvokeConfigsRequestSchema = z.object({})

export type ListFunctionEventInvokeConfigsRequestSchema = z.infer<
  typeof ListFunctionEventInvokeConfigsRequestSchema
>

export const MaxItemsSchema = z.int().min(1).max(50)

export type MaxItemsSchema = z.infer<typeof MaxItemsSchema>

export const ListFunctionUrlConfigsRequestSchema = z.object({})

export type ListFunctionUrlConfigsRequestSchema = z.infer<
  typeof ListFunctionUrlConfigsRequestSchema
>

export const ListFunctionsByCodeSigningConfigRequestSchema = z.object({})

export type ListFunctionsByCodeSigningConfigRequestSchema = z.infer<
  typeof ListFunctionsByCodeSigningConfigRequestSchema
>

export const MasterRegionSchema = z.string().regex(/ALL|[a-z]{2}(-gov)?-[a-z]+-\d{1}/)

export type MasterRegionSchema = z.infer<typeof MasterRegionSchema>

export const ListFunctionsRequestSchema = z.object({})

export type ListFunctionsRequestSchema = z.infer<typeof ListFunctionsRequestSchema>

export const MaxLayerListItemsSchema = z.int().min(1).max(50)

export type MaxLayerListItemsSchema = z.infer<typeof MaxLayerListItemsSchema>

export const ListLayerVersionsRequestSchema = z.object({})

export type ListLayerVersionsRequestSchema = z.infer<typeof ListLayerVersionsRequestSchema>

export const ListLayersRequestSchema = z.object({})

export type ListLayersRequestSchema = z.infer<typeof ListLayersRequestSchema>

export const MaxProvisionedConcurrencyConfigListItemsSchema = z.int().min(1).max(50)

export type MaxProvisionedConcurrencyConfigListItemsSchema = z.infer<
  typeof MaxProvisionedConcurrencyConfigListItemsSchema
>

export const ListProvisionedConcurrencyConfigsRequestSchema = z.object({})

export type ListProvisionedConcurrencyConfigsRequestSchema = z.infer<
  typeof ListProvisionedConcurrencyConfigsRequestSchema
>

export const ListTagsRequestSchema = z.object({})

export type ListTagsRequestSchema = z.infer<typeof ListTagsRequestSchema>

export const ListVersionsByFunctionRequestSchema = z.object({})

export type ListVersionsByFunctionRequestSchema = z.infer<
  typeof ListVersionsByFunctionRequestSchema
>

export const NamespacedStatementIdSchema = z
  .string()
  .regex(/([a-zA-Z0-9-_.]+)/)
  .min(1)
  .max(100)

export type NamespacedStatementIdSchema = z.infer<typeof NamespacedStatementIdSchema>

export const PublishLayerVersionRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The description of the version.' }),
    )
    .exactOptional(),
  Content: z.intersection(
    LayerVersionContentInputSchema,
    z.any().meta({ description: 'The function layer archive.' }),
  ),
  CompatibleRuntimes: z
    .intersection(
      CompatibleRuntimesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
    )
    .exactOptional(),
  LicenseInfo: z
    .intersection(
      LicenseInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CompatibleArchitectures: z
    .intersection(
      CompatibleArchitecturesSchema,
      z
        .any()
        .meta({
          description:
            'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
        }),
    )
    .exactOptional(),
})

export type PublishLayerVersionRequestSchema = z.infer<typeof PublishLayerVersionRequestSchema>

export const PublishVersionRequestSchema = z.object({
  CodeSha256: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Only publish a version if the hash value matches the value that's specified. Use this option to avoid publishing a version if the function code has changed since you last updated it. You can get the hash for the version that you uploaded from the output of <a>UpdateFunctionCode</a>.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description for the version to override the description in the function configuration.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Only update the function if the revision ID matches the ID that's specified. Use this option to avoid publishing a version if the function configuration has changed since you last updated it.",
        }),
    )
    .exactOptional(),
})

export type PublishVersionRequestSchema = z.infer<typeof PublishVersionRequestSchema>

export const PutFunctionCodeSigningConfigRequestSchema = z.object({
  CodeSigningConfigArn: z.intersection(
    CodeSigningConfigArnSchema,
    z
      .any()
      .meta({
        description: 'The The Amazon Resource Name (ARN) of the code signing configuration.',
      }),
  ),
})

export type PutFunctionCodeSigningConfigRequestSchema = z.infer<
  typeof PutFunctionCodeSigningConfigRequestSchema
>

export const PutFunctionConcurrencyRequestSchema = z.object({
  ReservedConcurrentExecutions: z.intersection(
    ReservedConcurrentExecutionsSchema,
    z
      .any()
      .meta({ description: 'The number of simultaneous executions to reserve for the function.' }),
  ),
})

export type PutFunctionConcurrencyRequestSchema = z.infer<
  typeof PutFunctionConcurrencyRequestSchema
>

export const PutFunctionEventInvokeConfigRequestSchema = z.object({
  MaximumRetryAttempts: z
    .intersection(
      MaximumRetryAttemptsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of times to retry when the function returns an error.',
        }),
    )
    .exactOptional(),
  MaximumEventAgeInSeconds: z
    .intersection(
      MaximumEventAgeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        }),
    )
    .exactOptional(),
  DestinationConfig: z
    .intersection(
      DestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type PutFunctionEventInvokeConfigRequestSchema = z.infer<
  typeof PutFunctionEventInvokeConfigRequestSchema
>

export const PutProvisionedConcurrencyConfigRequestSchema = z.object({
  ProvisionedConcurrentExecutions: z.intersection(
    PositiveIntegerSchema,
    z
      .any()
      .meta({
        description: 'The amount of provisioned concurrency to allocate for the version or alias.',
      }),
  ),
})

export type PutProvisionedConcurrencyConfigRequestSchema = z.infer<
  typeof PutProvisionedConcurrencyConfigRequestSchema
>

export const PutRuntimeManagementConfigRequestSchema = z.object({
  UpdateRuntimeOn: z.intersection(
    UpdateRuntimeOnSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specify the runtime update mode.</p> <ul> <li> <p> <b>Auto (default)</b> - Automatically update to the most recent and secure runtime version using a <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase">Two-phase runtime version rollout</a>. This is the best choice for most customers to ensure they always benefit from runtime updates.</p> </li> <li> <p> <b>Function update</b> - Lambda updates the runtime of your function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.</p> </li> <li> <p> <b>Manual</b> - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback">Roll back a runtime version</a>.</p> </li> </ul>',
      }),
  ),
  RuntimeVersionArn: z
    .intersection(
      RuntimeVersionArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the runtime version you want the function to use.</p> <note> <p>This is only required if you're using the <b>Manual</b> runtime update mode.</p> </note>",
        }),
    )
    .exactOptional(),
})

export type PutRuntimeManagementConfigRequestSchema = z.infer<
  typeof PutRuntimeManagementConfigRequestSchema
>

export const RemoveLayerVersionPermissionRequestSchema = z.object({})

export type RemoveLayerVersionPermissionRequestSchema = z.infer<
  typeof RemoveLayerVersionPermissionRequestSchema
>

export const RemovePermissionRequestSchema = z.object({})

export type RemovePermissionRequestSchema = z.infer<typeof RemovePermissionRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagsSchema,
    z.any().meta({ description: 'A list of tags to apply to the function.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAliasRequestSchema = z.object({
  FunctionVersion: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The function version that the alias invokes.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description of the alias.' }))
    .exactOptional(),
  RoutingConfig: z
    .intersection(
      AliasRoutingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html#configuring-alias-routing">routing configuration</a> of the alias.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Only update the alias if the revision ID matches the ID that's specified. Use this option to avoid modifying an alias that has changed since you last read it.",
        }),
    )
    .exactOptional(),
})

export type UpdateAliasRequestSchema = z.infer<typeof UpdateAliasRequestSchema>

export const UpdateCodeSigningConfigRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Descriptive name for this code signing configuration.' }),
    )
    .exactOptional(),
  AllowedPublishers: z
    .intersection(
      AllowedPublishersSchema,
      z.any().meta({ description: 'Signing profiles for this code signing configuration.' }),
    )
    .exactOptional(),
  CodeSigningPolicies: z
    .intersection(
      CodeSigningPoliciesSchema,
      z.any().meta({ description: 'The code signing policy.' }),
    )
    .exactOptional(),
})

export type UpdateCodeSigningConfigRequestSchema = z.infer<
  typeof UpdateCodeSigningConfigRequestSchema
>

export const UpdateEventSourceMappingRequestSchema = z.object({
  FunctionName: z
    .intersection(
      FunctionNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the Lambda function.</p> <p class="title"> <b>Name formats</b> </p> <ul> <li> <p> <b>Function name</b> – <code>MyFunction</code>.</p> </li> <li> <p> <b>Function ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction</code>.</p> </li> <li> <p> <b>Version or Alias ARN</b> – <code>arn:aws:lambda:us-west-2:123456789012:function:MyFunction:PROD</code>.</p> </li> <li> <p> <b>Partial ARN</b> – <code>123456789012:function:MyFunction</code>.</p> </li> </ul> <p>The length constraint applies only to the full ARN. If you specify only the function name, it\'s limited to 64 characters in length.</p>',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      EnabledSchema,
      z
        .any()
        .meta({
          description:
            '<p>When true, the event source mapping is active. When false, Lambda pauses polling and invocation.</p> <p>Default: True</p>',
        }),
    )
    .exactOptional(),
  BatchSize: z
    .intersection(
      BatchSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of records in each batch that Lambda pulls from your stream or queue and sends to your function. Lambda passes all of the records in the batch to the function in a single call, up to the payload limit for synchronous invocation (6 MB).</p> <ul> <li> <p> <b>Amazon Kinesis</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon DynamoDB Streams</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon Simple Queue Service</b> – Default 10. For standard queues the max is 10,000. For FIFO queues the max is 10.</p> </li> <li> <p> <b>Amazon Managed Streaming for Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Self-managed Apache Kafka</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>Amazon MQ (ActiveMQ and RabbitMQ)</b> – Default 100. Max 10,000.</p> </li> <li> <p> <b>DocumentDB</b> – Default 100. Max 10,000.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  FilterCriteria: z
    .intersection(
      FilterCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'An object that defines the filter criteria that determine whether Lambda should process an event. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html">Lambda event filtering</a>.',
        }),
    )
    .exactOptional(),
  MaximumBatchingWindowInSeconds: z
    .intersection(
      MaximumBatchingWindowInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum amount of time, in seconds, that Lambda spends gathering records before invoking the function. You can configure <code>MaximumBatchingWindowInSeconds</code> to any value from 0 seconds to 300 seconds in increments of seconds.</p> <p>For streams and Amazon SQS event sources, the default batching window is 0 seconds. For Amazon MSK, Self-managed Apache Kafka, Amazon MQ, and DocumentDB event sources, the default batching window is 500 ms. Note that because you can only change <code>MaximumBatchingWindowInSeconds</code> in increments of seconds, you cannot revert back to the 500 ms default batching window after you have changed it. To restore the default batching window, you must create a new event source mapping.</p> <p>Related setting: For streams and Amazon SQS event sources, when you set <code>BatchSize</code> to a value greater than 10, you must set <code>MaximumBatchingWindowInSeconds</code> to at least 1.</p>',
        }),
    )
    .exactOptional(),
  DestinationConfig: z
    .intersection(
      DestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) A standard Amazon SQS queue or standard Amazon SNS topic destination for discarded records.',
        }),
    )
    .exactOptional(),
  MaximumRecordAgeInSeconds: z
    .intersection(
      MaximumRecordAgeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records older than the specified age. The default value is infinite (-1).',
        }),
    )
    .exactOptional(),
  BisectBatchOnFunctionError: z
    .intersection(
      BisectBatchOnFunctionErrorSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) If the function returns an error, split the batch in two and retry.',
        }),
    )
    .exactOptional(),
  MaximumRetryAttempts: z
    .intersection(
      MaximumRetryAttemptsEventSourceMappingSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) Discard records after the specified number of retries. The default value is infinite (-1). When set to infinite (-1), failed records are retried until the record expires.',
        }),
    )
    .exactOptional(),
  ParallelizationFactor: z
    .intersection(
      ParallelizationFactorSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) The number of batches to process from each shard concurrently.',
        }),
    )
    .exactOptional(),
  SourceAccessConfigurations: z
    .intersection(
      SourceAccessConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'An array of authentication protocols or VPC components required to secure your event source.',
        }),
    )
    .exactOptional(),
  TumblingWindowInSeconds: z
    .intersection(
      TumblingWindowInSecondsSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis and DynamoDB Streams only) The duration in seconds of a processing window for DynamoDB and Kinesis Streams event sources. A value of 0 seconds indicates no tumbling window.',
        }),
    )
    .exactOptional(),
  FunctionResponseTypes: z
    .intersection(
      FunctionResponseTypeListSchema,
      z
        .any()
        .meta({
          description:
            '(Kinesis, DynamoDB Streams, and Amazon SQS) A list of current response type enums applied to the event source mapping.',
        }),
    )
    .exactOptional(),
  ScalingConfig: z
    .intersection(
      ScalingConfigSchema,
      z
        .any()
        .meta({
          description:
            '(Amazon SQS only) The scaling configuration for the event source. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html#events-sqs-max-concurrency">Configuring maximum concurrency for Amazon SQS event sources</a>.',
        }),
    )
    .exactOptional(),
  DocumentDBEventSourceConfig: z
    .intersection(
      DocumentDBEventSourceConfigSchema,
      z
        .any()
        .meta({ description: 'Specific configuration settings for a DocumentDB event source.' }),
    )
    .exactOptional(),
})

export type UpdateEventSourceMappingRequestSchema = z.infer<
  typeof UpdateEventSourceMappingRequestSchema
>

export const UpdateFunctionCodeRequestSchema = z.object({
  ZipFile: z
    .intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            'The base64-encoded contents of the deployment package. Amazon Web Services SDK and CLI clients handle the encoding for you. Use only with a function defined with a .zip file archive deployment package.',
        }),
    )
    .exactOptional(),
  S3Bucket: z
    .intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description:
            'An Amazon S3 bucket in the same Amazon Web Services Region as your function. The bucket can be in a different Amazon Web Services account. Use only with a function defined with a .zip file archive deployment package.',
        }),
    )
    .exactOptional(),
  S3Key: z
    .intersection(
      S3KeySchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 key of the deployment package. Use only with a function defined with a .zip file archive deployment package.',
        }),
    )
    .exactOptional(),
  S3ObjectVersion: z
    .intersection(
      S3ObjectVersionSchema,
      z
        .any()
        .meta({
          description:
            'For versioned objects, the version of the deployment package object to use.',
        }),
    )
    .exactOptional(),
  ImageUri: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'URI of a container image in the Amazon ECR registry. Do not use for a function defined with a .zip file archive.',
        }),
    )
    .exactOptional(),
  Publish: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Set to true to publish a new version of the function after updating the code. This has the same effect as calling <a>PublishVersion</a> separately.',
        }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Set to true to validate the request parameters and access permissions without modifying the function code.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
        }),
    )
    .exactOptional(),
  Architectures: z
    .intersection(
      ArchitecturesListSchema,
      z
        .any()
        .meta({
          description:
            'The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is <code>x86_64</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFunctionCodeRequestSchema = z.infer<typeof UpdateFunctionCodeRequestSchema>

export const UpdateFunctionConfigurationRequestSchema = z.object({
  Role: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({ description: "The Amazon Resource Name (ARN) of the function's execution role." }),
    )
    .exactOptional(),
  Handler: z
    .intersection(
      HandlerSchema,
      z
        .any()
        .meta({
          description:
            'The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html">Lambda programming model</a>.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the function.' }),
    )
    .exactOptional(),
  Timeout: z
    .intersection(
      TimeoutSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html">Lambda execution environment</a>.',
        }),
    )
    .exactOptional(),
  MemorySize: z
    .intersection(
      MemorySizeSchema,
      z
        .any()
        .meta({
          description:
            'The amount of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console">memory available to the function</a> at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB.',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigSchema,
      z
        .any()
        .meta({
          description:
            'For network connectivity to Amazon Web Services resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html">Configuring a Lambda function to access resources in a VPC</a>.',
        }),
    )
    .exactOptional(),
  Environment: z
    .intersection(
      EnvironmentSchema,
      z
        .any()
        .meta({
          description:
            'Environment variables that are accessible from function code during execution.',
        }),
    )
    .exactOptional(),
  Runtime: z
    .intersection(
      RuntimeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identifier of the function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">runtime</a>. Runtime is required if the deployment package is a .zip file archive.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
        }),
    )
    .exactOptional(),
  DeadLetterConfig: z
    .intersection(
      DeadLetterConfigSchema,
      z
        .any()
        .meta({
          description:
            'A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq">Dead-letter queues</a>.',
        }),
    )
    .exactOptional(),
  KMSKeyArn: z
    .intersection(
      KMSKeyArnSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the Key Management Service (KMS) customer managed key that's used to encrypt your function's <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption\">environment variables</a>. When <a href=\"https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html\">Lambda SnapStart</a> is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
        }),
    )
    .exactOptional(),
  TracingConfig: z
    .intersection(
      TracingConfigSchema,
      z
        .any()
        .meta({
          description:
            'Set <code>Mode</code> to <code>Active</code> to sample and trace a subset of incoming requests with <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html">X-Ray</a>.',
        }),
    )
    .exactOptional(),
  RevisionId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Update the function only if the revision ID matches the ID that's specified. Use this option to avoid modifying a function that has changed since you last read it.",
        }),
    )
    .exactOptional(),
  Layers: z
    .intersection(
      LayerListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">function layers</a> to add to the function\'s execution environment. Specify each layer by its ARN, including the version.',
        }),
    )
    .exactOptional(),
  FileSystemConfigs: z
    .intersection(
      FileSystemConfigListSchema,
      z.any().meta({ description: 'Connection settings for an Amazon EFS file system.' }),
    )
    .exactOptional(),
  ImageConfig: z
    .intersection(
      ImageConfigSchema,
      z
        .any()
        .meta({
          description:
            ' <a href="https://docs.aws.amazon.com/lambda/latest/dg/images-parms.html">Container image configuration values</a> that override the values in the container image Docker file.',
        }),
    )
    .exactOptional(),
  EphemeralStorage: z
    .intersection(
      EphemeralStorageSchema,
      z
        .any()
        .meta({
          description:
            "The size of the function's <code>/tmp</code> directory in MB. The default value is 512, but can be any whole number between 512 and 10,240 MB.",
        }),
    )
    .exactOptional(),
  SnapStart: z
    .intersection(
      SnapStartSchema,
      z
        .any()
        .meta({
          description:
            'The function\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html">SnapStart</a> setting.',
        }),
    )
    .exactOptional(),
})

export type UpdateFunctionConfigurationRequestSchema = z.infer<
  typeof UpdateFunctionConfigurationRequestSchema
>

export const UpdateFunctionEventInvokeConfigRequestSchema = z.object({
  MaximumRetryAttempts: z
    .intersection(
      MaximumRetryAttemptsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of times to retry when the function returns an error.',
        }),
    )
    .exactOptional(),
  MaximumEventAgeInSeconds: z
    .intersection(
      MaximumEventAgeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum age of a request that Lambda sends to a function for processing.',
        }),
    )
    .exactOptional(),
  DestinationConfig: z
    .intersection(
      DestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>A destination for events after they have been sent to a function for processing.</p> <p class="title"> <b>Destinations</b> </p> <ul> <li> <p> <b>Function</b> - The Amazon Resource Name (ARN) of a Lambda function.</p> </li> <li> <p> <b>Queue</b> - The ARN of a standard SQS queue.</p> </li> <li> <p> <b>Topic</b> - The ARN of a standard SNS topic.</p> </li> <li> <p> <b>Event Bus</b> - The ARN of an Amazon EventBridge event bus.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateFunctionEventInvokeConfigRequestSchema = z.infer<
  typeof UpdateFunctionEventInvokeConfigRequestSchema
>

export const UpdateFunctionUrlConfigRequestSchema = z.object({
  AuthType: z
    .intersection(
      FunctionUrlAuthTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        }),
    )
    .exactOptional(),
  Cors: z
    .intersection(
      CorsSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your function URL.',
        }),
    )
    .exactOptional(),
  InvokeMode: z
    .intersection(
      InvokeModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateFunctionUrlConfigRequestSchema = z.infer<
  typeof UpdateFunctionUrlConfigRequestSchema
>

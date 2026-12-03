import { type } from 'arktype'

export const DeliveryStreamARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DeliveryStreamARNSchema = typeof DeliveryStreamARNSchema.infer

export const CreateDeliveryStreamOutputSchema = type({
  'DeliveryStreamARN?': type(DeliveryStreamARNSchema).and(
    type('unknown').describe('The ARN of the delivery stream.'),
  ),
})

export type CreateDeliveryStreamOutputSchema = typeof CreateDeliveryStreamOutputSchema.infer

export const DeliveryStreamNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DeliveryStreamNameSchema = typeof DeliveryStreamNameSchema.infer

export const DeliveryStreamTypeSchema = type("'DirectPut' | 'KinesisStreamAsSource'")

export type DeliveryStreamTypeSchema = typeof DeliveryStreamTypeSchema.infer

export const KinesisStreamARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type KinesisStreamARNSchema = typeof KinesisStreamARNSchema.infer

export const RoleARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RoleARNSchema = typeof RoleARNSchema.infer

export const KinesisStreamSourceConfigurationSchema = type({
  KinesisStreamARN: type(KinesisStreamARNSchema).and(
    type('unknown').describe(
      'The ARN of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The ARN of the role that provides access to the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
    ),
  ),
}).describe(
  'The stream and role Amazon Resource Names (ARNs) for a Kinesis data stream used as the source for a delivery stream.',
)

export type KinesisStreamSourceConfigurationSchema =
  typeof KinesisStreamSourceConfigurationSchema.infer

export const AWSKMSKeyARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AWSKMSKeyARNSchema = typeof AWSKMSKeyARNSchema.infer

export const KeyTypeSchema = type("'AWS_OWNED_CMK' | 'CUSTOMER_MANAGED_CMK'")

export type KeyTypeSchema = typeof KeyTypeSchema.infer

export const DeliveryStreamEncryptionConfigurationInputSchema = type({
  'KeyARN?': type(AWSKMSKeyARNSchema).and(
    type('unknown').describe(
      'If you set <code>KeyType</code> to <code>CUSTOMER_MANAGED_CMK</code>, you must specify the Amazon Resource Name (ARN) of the CMK. If you set <code>KeyType</code> to <code>Amazon Web Services_OWNED_CMK</code>, Kinesis Data Firehose uses a service-account CMK.',
    ),
  ),
  KeyType: type(KeyTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates the type of customer master key (CMK) to use for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>. When you invoke <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> with <code>KeyType</code> set to CUSTOMER_MANAGED_CMK, Kinesis Data Firehose invokes the Amazon KMS operation <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a> to create a grant that allows the Kinesis Data Firehose service to use the customer managed CMK to perform encryption and decryption. Kinesis Data Firehose manages that grant. </p> <p>When you invoke <a>StartDeliveryStreamEncryption</a> to change the CMK for a delivery stream that is encrypted with a customer managed CMK, Kinesis Data Firehose schedules the grant it had on the old CMK for retirement.</p> <p>You can use a CMK of type CUSTOMER_MANAGED_CMK to encrypt up to 500 delivery streams. If a <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> operation exceeds this limit, Kinesis Data Firehose throws a <code>LimitExceededException</code>. </p> <important> <p>To encrypt your delivery stream, use symmetric CMKs. Kinesis Data Firehose doesn\'t support asymmetric CMKs. For information about symmetric and asymmetric CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-concepts.html">About Symmetric and Asymmetric CMKs</a> in the Amazon Web Services Key Management Service developer guide.</p> </important>',
    ),
  ),
}).describe(
  'Specifies the type and Amazon Resource Name (ARN) of the CMK to use for Server-Side Encryption (SSE). ',
)

export type DeliveryStreamEncryptionConfigurationInputSchema =
  typeof DeliveryStreamEncryptionConfigurationInputSchema.infer

export const BucketARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type BucketARNSchema = typeof BucketARNSchema.infer

export const PrefixSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PrefixSchema = typeof PrefixSchema.infer

export const ErrorOutputPrefixSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ErrorOutputPrefixSchema = typeof ErrorOutputPrefixSchema.infer

export const SizeInMBsSchema = type('number.integer >= 1 & number.integer <= 128')

export type SizeInMBsSchema = typeof SizeInMBsSchema.infer

export const IntervalInSecondsSchema = type('number.integer >= 60 & number.integer <= 900')

export type IntervalInSecondsSchema = typeof IntervalInSecondsSchema.infer

export const BufferingHintsSchema = type({
  'SizeInMBs?': type(SizeInMBsSchema).and(
    type('unknown').describe(
      '<p>Buffer incoming data to the specified size, in MiBs, before delivering it to the destination. The default value is 5. This parameter is optional but if you specify a value for it, you must also specify a value for <code>IntervalInSeconds</code>, and vice versa.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MiB/sec, the value should be 10 MiB or higher.</p>',
    ),
  ),
  'IntervalInSeconds?': type(IntervalInSecondsSchema).and(
    type('unknown').describe(
      'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300. This parameter is optional but if you specify a value for it, you must also specify a value for <code>SizeInMBs</code>, and vice versa.',
    ),
  ),
}).describe(
  'Describes hints for the buffering to perform before delivering data to the destination. These options are treated as hints, and therefore Kinesis Data Firehose might choose to use different values when it is optimal. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other.',
)

export type BufferingHintsSchema = typeof BufferingHintsSchema.infer

export const CompressionFormatSchema = type(
  "'UNCOMPRESSED' | 'GZIP' | 'ZIP' | 'Snappy' | 'HADOOP_SNAPPY'",
)

export type CompressionFormatSchema = typeof CompressionFormatSchema.infer

export const NoEncryptionConfigSchema = type("'NoEncryption'")

export type NoEncryptionConfigSchema = typeof NoEncryptionConfigSchema.infer

export const KMSEncryptionConfigSchema = type({
  AWSKMSKeyARN: type(AWSKMSKeyARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the encryption key. Must belong to the same Amazon Web Services Region as the destination Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
}).describe('Describes an encryption key for a destination in Amazon S3.')

export type KMSEncryptionConfigSchema = typeof KMSEncryptionConfigSchema.infer

export const EncryptionConfigurationSchema = type({
  'NoEncryptionConfig?': type(NoEncryptionConfigSchema).and(
    type('unknown').describe(
      'Specifically override existing encryption information to ensure that no encryption is used.',
    ),
  ),
  'KMSEncryptionConfig?': type(KMSEncryptionConfigSchema).and(
    type('unknown').describe('The encryption key.'),
  ),
}).describe('Describes the encryption for a destination in Amazon S3.')

export type EncryptionConfigurationSchema = typeof EncryptionConfigurationSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObjectSchema = typeof BooleanObjectSchema.infer

export const LogGroupNameSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupNameSchema = typeof LogGroupNameSchema.infer

export const LogStreamNameSchema = type('string')
  .and(/[^:*]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogStreamNameSchema = typeof LogStreamNameSchema.infer

export const CloudWatchLoggingOptionsSchema = type({
  'Enabled?': type(BooleanObjectSchema).and(
    type('unknown').describe('Enables or disables CloudWatch logging.'),
  ),
  'LogGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      'The CloudWatch group name for logging. This value is required if CloudWatch logging is enabled.',
    ),
  ),
  'LogStreamName?': type(LogStreamNameSchema).and(
    type('unknown').describe(
      'The CloudWatch log stream name for logging. This value is required if CloudWatch logging is enabled.',
    ),
  ),
}).describe('Describes the Amazon CloudWatch logging options for your delivery stream.')

export type CloudWatchLoggingOptionsSchema = typeof CloudWatchLoggingOptionsSchema.infer

export const S3DestinationConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'ErrorOutputPrefix?': type(ErrorOutputPrefixSchema).and(
    type('unknown').describe(
      'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'BufferingHints?': type(BufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
    ),
  ),
  'CompressionFormat?': type(CompressionFormatSchema).and(
    type('unknown').describe(
      '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration. If no value is specified, the default is no encryption.',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes the configuration of a destination in Amazon S3.')

export type S3DestinationConfigurationSchema = typeof S3DestinationConfigurationSchema.infer

export const ProcessorTypeSchema = type(
  "'RecordDeAggregation' | 'Lambda' | 'MetadataExtraction' | 'AppendDelimiterToRecord'",
)

export type ProcessorTypeSchema = typeof ProcessorTypeSchema.infer

export const ProcessorParameterNameSchema = type(
  "'LambdaArn' | 'NumberOfRetries' | 'MetadataExtractionQuery' | 'JsonParsingEngine' | 'RoleArn' | 'BufferSizeInMBs' | 'BufferIntervalInSeconds' | 'SubRecordType' | 'Delimiter'",
)

export type ProcessorParameterNameSchema = typeof ProcessorParameterNameSchema.infer

export const ProcessorParameterValueSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))

export type ProcessorParameterValueSchema = typeof ProcessorParameterValueSchema.infer

export const ProcessorParameterSchema = type({
  ParameterName: type(ProcessorParameterNameSchema).and(
    type('unknown').describe(
      'The name of the parameter. Currently the following default values are supported: 3 for <code>NumberOfRetries</code> and 60 for the <code>BufferIntervalInSeconds</code>. The <code>BufferSizeInMBs</code> ranges between 0.2 MB and up to 3MB. The default buffering hint is 1MB for all destinations, except Splunk. For Splunk, the default buffering hint is 256 KB. ',
    ),
  ),
  ParameterValue: type(ProcessorParameterValueSchema).and(
    type('unknown').describe('The parameter value.'),
  ),
}).describe('Describes the processor parameter. ')

export type ProcessorParameterSchema = typeof ProcessorParameterSchema.infer

export const ProcessorParameterListSchema = type(ProcessorParameterSchema).array()

export type ProcessorParameterListSchema = typeof ProcessorParameterListSchema.infer

export const ProcessorSchema = type({
  Type: type(ProcessorTypeSchema).and(type('unknown').describe('The type of processor.')),
  'Parameters?': type(ProcessorParameterListSchema).and(
    type('unknown').describe('The processor parameters.'),
  ),
}).describe('Describes a data processor.')

export type ProcessorSchema = typeof ProcessorSchema.infer

export const ProcessorListSchema = type(ProcessorSchema).array()

export type ProcessorListSchema = typeof ProcessorListSchema.infer

export const ProcessingConfigurationSchema = type({
  'Enabled?': type(BooleanObjectSchema).and(
    type('unknown').describe('Enables or disables data processing.'),
  ),
  'Processors?': type(ProcessorListSchema).and(type('unknown').describe('The data processors.')),
}).describe('Describes a data processing configuration.')

export type ProcessingConfigurationSchema = typeof ProcessingConfigurationSchema.infer

export const S3BackupModeSchema = type("'Disabled' | 'Enabled'")

export type S3BackupModeSchema = typeof S3BackupModeSchema.infer

export const NonEmptyStringWithoutWhitespaceSchema = type('string')
  .and(/^\S+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NonEmptyStringWithoutWhitespaceSchema =
  typeof NonEmptyStringWithoutWhitespaceSchema.infer

export const SchemaConfigurationSchema = type({
  'RoleARN?': type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe(
      "<p>The role that Kinesis Data Firehose can use to access Amazon Web Services Glue. This role must be in the same account you use for Kinesis Data Firehose. Cross-account roles aren't allowed.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>RoleARN</code> property is required and its value must be specified.</p> </important>",
    ),
  ),
  'CatalogId?': type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe(
      "The ID of the Amazon Web Services Glue Data Catalog. If you don't supply this, the Amazon Web Services account ID is used by default.",
    ),
  ),
  'DatabaseName?': type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the Amazon Web Services Glue database that contains the schema for the output data.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>DatabaseName</code> property is required and its value must be specified.</p> </important>',
    ),
  ),
  'TableName?': type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe(
      '<p>Specifies the Amazon Web Services Glue table that contains the column information that constitutes your data schema.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>TableName</code> property is required and its value must be specified.</p> </important>',
    ),
  ),
  'Region?': type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe(
      "If you don't specify an Amazon Web Services Region, the default is the current Region.",
    ),
  ),
  'VersionId?': type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe(
      "Specifies the table version for the output data schema. If you don't specify this version ID, or if you set it to <code>LATEST</code>, Kinesis Data Firehose uses the most recent version. This means that any updates to the table are automatically picked up.",
    ),
  ),
}).describe(
  'Specifies the schema to which you want Kinesis Data Firehose to configure your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
)

export type SchemaConfigurationSchema = typeof SchemaConfigurationSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NonEmptyStringSchema = typeof NonEmptyStringSchema.infer

export const ColumnToJsonKeyMappingsSchema = type({ '[string]': NonEmptyStringSchema })

export type ColumnToJsonKeyMappingsSchema = typeof ColumnToJsonKeyMappingsSchema.infer

export const OpenXJsonSerDeSchema = type({
  'ConvertDotsInJsonKeysToUnderscores?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, specifies that the names of the keys include dots and that you want Kinesis Data Firehose to replace them with underscores. This is useful because Apache Hive does not allow dots in column names. For example, if the JSON contains a key whose name is "a.b", you can define the column name to be "a_b" when using this option.</p> <p>The default is <code>false</code>.</p>',
    ),
  ),
  'CaseInsensitive?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, which is the default, Kinesis Data Firehose converts JSON keys to lowercase before deserializing them.',
    ),
  ),
  'ColumnToJsonKeyMappings?': type(ColumnToJsonKeyMappingsSchema).and(
    type('unknown').describe(
      'Maps column names to JSON keys that aren\'t identical to the column names. This is useful when the JSON contains keys that are Hive keywords. For example, <code>timestamp</code> is a Hive keyword. If you have a JSON key named <code>timestamp</code>, set this parameter to <code>{"ts": "timestamp"}</code> to map this key to a column named <code>ts</code>.',
    ),
  ),
}).describe(
  'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
)

export type OpenXJsonSerDeSchema = typeof OpenXJsonSerDeSchema.infer

export const ListOfNonEmptyStringsSchema = type(NonEmptyStringSchema).array()

export type ListOfNonEmptyStringsSchema = typeof ListOfNonEmptyStringsSchema.infer

export const HiveJsonSerDeSchema = type({
  'TimestampFormats?': type(ListOfNonEmptyStringsSchema).and(
    type('unknown').describe(
      'Indicates how you want Kinesis Data Firehose to parse the date and timestamps that may be present in your input data JSON. To specify these format strings, follow the pattern syntax of JodaTime\'s DateTimeFormat format strings. For more information, see <a href="https://www.joda.org/joda-time/apidocs/org/joda/time/format/DateTimeFormat.html">Class DateTimeFormat</a>. You can also use the special value <code>millis</code> to parse timestamps in epoch milliseconds. If you don\'t specify a format, Kinesis Data Firehose uses <code>java.sql.Timestamp::valueOf</code> by default.',
    ),
  ),
}).describe(
  'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
)

export type HiveJsonSerDeSchema = typeof HiveJsonSerDeSchema.infer

export const DeserializerSchema = type({
  'OpenXJsonSerDe?': type(OpenXJsonSerDeSchema).and(
    type('unknown').describe(
      'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
    ),
  ),
  'HiveJsonSerDe?': type(HiveJsonSerDeSchema).and(
    type('unknown').describe(
      'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
    ),
  ),
}).describe(
  'The deserializer you want Kinesis Data Firehose to use for converting the input data from JSON. Kinesis Data Firehose then serializes the data to its final format using the <a>Serializer</a>. Kinesis Data Firehose supports two types of deserializers: the <a href="https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL#LanguageManualDDL-JSON">Apache Hive JSON SerDe</a> and the <a href="https://github.com/rcongiu/Hive-JSON-Serde">OpenX JSON SerDe</a>.',
)

export type DeserializerSchema = typeof DeserializerSchema.infer

export const InputFormatConfigurationSchema = type({
  'Deserializer?': type(DeserializerSchema).and(
    type('unknown').describe(
      'Specifies which deserializer to use. You can choose either the Apache Hive JSON SerDe or the OpenX JSON SerDe. If both are non-null, the server rejects the request.',
    ),
  ),
}).describe(
  'Specifies the deserializer you want to use to convert the format of the input data. This parameter is required if <code>Enabled</code> is set to true.',
)

export type InputFormatConfigurationSchema = typeof InputFormatConfigurationSchema.infer

export const BlockSizeBytesSchema = type('number.integer >= 67108864')

export type BlockSizeBytesSchema = typeof BlockSizeBytesSchema.infer

export const ParquetPageSizeBytesSchema = type('number.integer >= 65536')

export type ParquetPageSizeBytesSchema = typeof ParquetPageSizeBytesSchema.infer

export const ParquetCompressionSchema = type("'UNCOMPRESSED' | 'GZIP' | 'SNAPPY'")

export type ParquetCompressionSchema = typeof ParquetCompressionSchema.infer

export const NonNegativeIntegerObjectSchema = type('number.integer >= 0')

export type NonNegativeIntegerObjectSchema = typeof NonNegativeIntegerObjectSchema.infer

export const ParquetWriterVersionSchema = type("'V1' | 'V2'")

export type ParquetWriterVersionSchema = typeof ParquetWriterVersionSchema.infer

export const ParquetSerDeSchema = type({
  'BlockSizeBytes?': type(BlockSizeBytesSchema).and(
    type('unknown').describe(
      'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
    ),
  ),
  'PageSizeBytes?': type(ParquetPageSizeBytesSchema).and(
    type('unknown').describe(
      'The Parquet page size. Column chunks are divided into pages. A page is conceptually an indivisible unit (in terms of compression and encoding). The minimum value is 64 KiB and the default is 1 MiB.',
    ),
  ),
  'Compression?': type(ParquetCompressionSchema).and(
    type('unknown').describe(
      'The compression code to use over data blocks. The possible values are <code>UNCOMPRESSED</code>, <code>SNAPPY</code>, and <code>GZIP</code>, with the default being <code>SNAPPY</code>. Use <code>SNAPPY</code> for higher decompression speed. Use <code>GZIP</code> if the compression ratio is more important than speed.',
    ),
  ),
  'EnableDictionaryCompression?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether to enable dictionary compression.'),
  ),
  'MaxPaddingBytes?': type(NonNegativeIntegerObjectSchema).and(
    type('unknown').describe(
      'The maximum amount of padding to apply. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 0.',
    ),
  ),
  'WriterVersion?': type(ParquetWriterVersionSchema).and(
    type('unknown').describe(
      'Indicates the version of row format to output. The possible values are <code>V1</code> and <code>V2</code>. The default is <code>V1</code>.',
    ),
  ),
}).describe(
  'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
)

export type ParquetSerDeSchema = typeof ParquetSerDeSchema.infer

export const OrcStripeSizeBytesSchema = type('number.integer >= 8388608')

export type OrcStripeSizeBytesSchema = typeof OrcStripeSizeBytesSchema.infer

export const OrcRowIndexStrideSchema = type('number.integer >= 1000')

export type OrcRowIndexStrideSchema = typeof OrcRowIndexStrideSchema.infer

export const ProportionSchema = type('number >= 0 & number <= 1')

export type ProportionSchema = typeof ProportionSchema.infer

export const OrcCompressionSchema = type("'NONE' | 'ZLIB' | 'SNAPPY'")

export type OrcCompressionSchema = typeof OrcCompressionSchema.infer

export const ListOfNonEmptyStringsWithoutWhitespaceSchema = type(
  NonEmptyStringWithoutWhitespaceSchema,
).array()

export type ListOfNonEmptyStringsWithoutWhitespaceSchema =
  typeof ListOfNonEmptyStringsWithoutWhitespaceSchema.infer

export const OrcFormatVersionSchema = type("'V0_11' | 'V0_12'")

export type OrcFormatVersionSchema = typeof OrcFormatVersionSchema.infer

export const OrcSerDeSchema = type({
  'StripeSizeBytes?': type(OrcStripeSizeBytesSchema).and(
    type('unknown').describe(
      'The number of bytes in each stripe. The default is 64 MiB and the minimum is 8 MiB.',
    ),
  ),
  'BlockSizeBytes?': type(BlockSizeBytesSchema).and(
    type('unknown').describe(
      'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
    ),
  ),
  'RowIndexStride?': type(OrcRowIndexStrideSchema).and(
    type('unknown').describe(
      'The number of rows between index entries. The default is 10,000 and the minimum is 1,000.',
    ),
  ),
  'EnablePadding?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Set this to <code>true</code> to indicate that you want stripes to be padded to the HDFS block boundaries. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is <code>false</code>.',
    ),
  ),
  'PaddingTolerance?': type(ProportionSchema).and(
    type('unknown').describe(
      '<p>A number between 0 and 1 that defines the tolerance for block padding as a decimal fraction of stripe size. The default value is 0.05, which means 5 percent of stripe size.</p> <p>For the default values of 64 MiB ORC stripes and 256 MiB HDFS blocks, the default block padding tolerance of 5 percent reserves a maximum of 3.2 MiB for padding within the 256 MiB block. In such a case, if the available size within the block is more than 3.2 MiB, a new, smaller stripe is inserted to fit within that space. This ensures that no stripe crosses block boundaries and causes remote reads within a node-local task.</p> <p>Kinesis Data Firehose ignores this parameter when <a>OrcSerDe$EnablePadding</a> is <code>false</code>.</p>',
    ),
  ),
  'Compression?': type(OrcCompressionSchema).and(
    type('unknown').describe(
      'The compression code to use over data blocks. The default is <code>SNAPPY</code>.',
    ),
  ),
  'BloomFilterColumns?': type(ListOfNonEmptyStringsWithoutWhitespaceSchema).and(
    type('unknown').describe(
      'The column names for which you want Kinesis Data Firehose to create bloom filters. The default is <code>null</code>.',
    ),
  ),
  'BloomFilterFalsePositiveProbability?': type(ProportionSchema).and(
    type('unknown').describe(
      'The Bloom filter false positive probability (FPP). The lower the FPP, the bigger the Bloom filter. The default value is 0.05, the minimum is 0, and the maximum is 1.',
    ),
  ),
  'DictionaryKeyThreshold?': type(ProportionSchema).and(
    type('unknown').describe(
      'Represents the fraction of the total number of non-null rows. To turn off dictionary encoding, set this fraction to a number that is less than the number of distinct keys in a dictionary. To always use dictionary encoding, set this threshold to 1.',
    ),
  ),
  'FormatVersion?': type(OrcFormatVersionSchema).and(
    type('unknown').describe(
      'The version of the file to write. The possible values are <code>V0_11</code> and <code>V0_12</code>. The default is <code>V0_12</code>.',
    ),
  ),
}).describe(
  'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
)

export type OrcSerDeSchema = typeof OrcSerDeSchema.infer

export const SerializerSchema = type({
  'ParquetSerDe?': type(ParquetSerDeSchema).and(
    type('unknown').describe(
      'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
    ),
  ),
  'OrcSerDe?': type(OrcSerDeSchema).and(
    type('unknown').describe(
      'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
    ),
  ),
}).describe(
  'The serializer that you want Kinesis Data Firehose to use to convert data to the target format before writing it to Amazon S3. Kinesis Data Firehose supports two types of serializers: the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/orc/OrcSerde.html">ORC SerDe</a> and the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/parquet/serde/ParquetHiveSerDe.html">Parquet SerDe</a>.',
)

export type SerializerSchema = typeof SerializerSchema.infer

export const OutputFormatConfigurationSchema = type({
  'Serializer?': type(SerializerSchema).and(
    type('unknown').describe(
      'Specifies which serializer to use. You can choose either the ORC SerDe or the Parquet SerDe. If both are non-null, the server rejects the request.',
    ),
  ),
}).describe(
  'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
)

export type OutputFormatConfigurationSchema = typeof OutputFormatConfigurationSchema.infer

export const DataFormatConversionConfigurationSchema = type({
  'SchemaConfiguration?': type(SchemaConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Web Services Glue Data Catalog table that contains the column information. This parameter is required if <code>Enabled</code> is set to true.',
    ),
  ),
  'InputFormatConfiguration?': type(InputFormatConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the deserializer that you want Kinesis Data Firehose to use to convert the format of your data from JSON. This parameter is required if <code>Enabled</code> is set to true.',
    ),
  ),
  'OutputFormatConfiguration?': type(OutputFormatConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data to the Parquet or ORC format. This parameter is required if <code>Enabled</code> is set to true.',
    ),
  ),
  'Enabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Defaults to <code>true</code>. Set it to <code>false</code> if you want to disable format conversion while preserving the configuration details.',
    ),
  ),
}).describe(
  'Specifies that you want Kinesis Data Firehose to convert data from the JSON format to the Parquet or ORC format before writing it to Amazon S3. Kinesis Data Firehose uses the serializer and deserializer that you specify, in addition to the column information from the Amazon Web Services Glue table, to deserialize your input data from JSON and then serialize it to the Parquet or ORC format. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html">Kinesis Data Firehose Record Format Conversion</a>.',
)

export type DataFormatConversionConfigurationSchema =
  typeof DataFormatConversionConfigurationSchema.infer

export const RetryDurationInSecondsSchema = type('number.integer >= 0 & number.integer <= 7200')

export type RetryDurationInSecondsSchema = typeof RetryDurationInSecondsSchema.infer

export const RetryOptionsSchema = type({
  'DurationInSeconds?': type(RetryDurationInSecondsSchema).and(
    type('unknown').describe(
      'The period of time during which Kinesis Data Firehose retries to deliver data to the specified Amazon S3 prefix.',
    ),
  ),
}).describe(
  ' The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
)

export type RetryOptionsSchema = typeof RetryOptionsSchema.infer

export const DynamicPartitioningConfigurationSchema = type({
  'RetryOptions?': type(RetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
    ),
  ),
  'Enabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Specifies that the dynamic partitioning is enabled for this Kinesis Data Firehose delivery stream.',
    ),
  ),
}).describe(
  'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
)

export type DynamicPartitioningConfigurationSchema =
  typeof DynamicPartitioningConfigurationSchema.infer

export const ExtendedS3DestinationConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'ErrorOutputPrefix?': type(ErrorOutputPrefixSchema).and(
    type('unknown').describe(
      'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'BufferingHints?': type(BufferingHintsSchema).and(
    type('unknown').describe('The buffering option.'),
  ),
  'CompressionFormat?': type(CompressionFormatSchema).and(
    type('unknown').describe(
      'The compression format. If no value is specified, the default is UNCOMPRESSED.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration. If no value is specified, the default is no encryption.',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'S3BackupMode?': type(S3BackupModeSchema).and(
    type('unknown').describe(
      "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
    ),
  ),
  'S3BackupConfiguration?': type(S3DestinationConfigurationSchema).and(
    type('unknown').describe('The configuration for backup in Amazon S3.'),
  ),
  'DataFormatConversionConfiguration?': type(DataFormatConversionConfigurationSchema).and(
    type('unknown').describe(
      'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
    ),
  ),
  'DynamicPartitioningConfiguration?': type(DynamicPartitioningConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
    ),
  ),
}).describe('Describes the configuration of a destination in Amazon S3.')

export type ExtendedS3DestinationConfigurationSchema =
  typeof ExtendedS3DestinationConfigurationSchema.infer

export const ClusterJDBCURLSchema = type('string')
  .and(
    /jdbc:(redshift|postgresql):\/\/((?!-)[A-Za-z0-9-]{1,63}(?<!-)\.)+redshift\.([a-zA-Z0-9\.]+):\d{1,5}\/[a-zA-Z0-9_$-]+/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ClusterJDBCURLSchema = typeof ClusterJDBCURLSchema.infer

export const DataTableNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DataTableNameSchema = typeof DataTableNameSchema.infer

export const DataTableColumnsSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type DataTableColumnsSchema = typeof DataTableColumnsSchema.infer

export const CopyOptionsSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type CopyOptionsSchema = typeof CopyOptionsSchema.infer

export const CopyCommandSchema = type({
  DataTableName: type(DataTableNameSchema).and(
    type('unknown').describe(
      'The name of the target table. The table must already exist in the database.',
    ),
  ),
  'DataTableColumns?': type(DataTableColumnsSchema).and(
    type('unknown').describe('A comma-separated list of column names.'),
  ),
  'CopyOptions?': type(CopyOptionsSchema).and(
    type('unknown').describe(
      '<p>Optional parameters to use with the Amazon Redshift <code>COPY</code> command. For more information, see the "Optional Parameters" section of <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">Amazon Redshift COPY command</a>. Some possible examples that would apply to Kinesis Data Firehose are as follows:</p> <p> <code>delimiter \'\\t\' lzop;</code> - fields are delimited with "\\t" (TAB character) and compressed using lzop.</p> <p> <code>delimiter \'|\'</code> - fields are delimited with "|" (this is the default delimiter).</p> <p> <code>delimiter \'|\' escape</code> - the delimiter should be escaped.</p> <p> <code>fixedwidth \'venueid:3,venuename:25,venuecity:12,venuestate:2,venueseats:6\'</code> - fields are fixed width in the source, with each width specified after every column in the table.</p> <p> <code>JSON \'s3://mybucket/jsonpaths.txt\'</code> - data is in JSON format, and the path specified is the format of the data.</p> <p>For more examples, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY_command_examples.html">Amazon Redshift COPY command examples</a>.</p>',
    ),
  ),
}).describe('Describes a <code>COPY</code> command for Amazon Redshift.')

export type CopyCommandSchema = typeof CopyCommandSchema.infer

export const UsernameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type UsernameSchema = typeof UsernameSchema.infer

export const PasswordSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PasswordSchema = typeof PasswordSchema.infer

export const RedshiftRetryDurationInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 7200',
)

export type RedshiftRetryDurationInSecondsSchema = typeof RedshiftRetryDurationInSecondsSchema.infer

export const RedshiftRetryOptionsSchema = type({
  'DurationInSeconds?': type(RedshiftRetryDurationInSecondsSchema).and(
    type('unknown').describe(
      'The length of time during which Kinesis Data Firehose retries delivery after a failure, starting from the initial request and including the first attempt. The default value is 3600 seconds (60 minutes). Kinesis Data Firehose does not retry if the value of <code>DurationInSeconds</code> is 0 (zero) or if the first delivery attempt takes longer than the current value.',
    ),
  ),
}).describe(
  'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift.',
)

export type RedshiftRetryOptionsSchema = typeof RedshiftRetryOptionsSchema.infer

export const RedshiftS3BackupModeSchema = type("'Disabled' | 'Enabled'")

export type RedshiftS3BackupModeSchema = typeof RedshiftS3BackupModeSchema.infer

export const RedshiftDestinationConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  ClusterJDBCURL: type(ClusterJDBCURLSchema).and(
    type('unknown').describe('The database connection string.'),
  ),
  CopyCommand: type(CopyCommandSchema).and(
    type('unknown').describe('The <code>COPY</code> command.'),
  ),
  Username: type(UsernameSchema).and(type('unknown').describe('The name of the user.')),
  Password: type(PasswordSchema).and(type('unknown').describe('The user password.')),
  'RetryOptions?': type(RedshiftRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
    ),
  ),
  S3Configuration: type(S3DestinationConfigurationSchema).and(
    type('unknown').describe(
      "<p>The configuration for the intermediate Amazon S3 location from which Amazon Redshift obtains data. Restrictions are described in the topic for <a>CreateDeliveryStream</a>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationConfiguration.S3Configuration</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
    ),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'S3BackupMode?': type(RedshiftS3BackupModeSchema).and(
    type('unknown').describe(
      "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
    ),
  ),
  'S3BackupConfiguration?': type(S3DestinationConfigurationSchema).and(
    type('unknown').describe('The configuration for backup in Amazon S3.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes the configuration of a destination in Amazon Redshift.')

export type RedshiftDestinationConfigurationSchema =
  typeof RedshiftDestinationConfigurationSchema.infer

export const ElasticsearchDomainARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ElasticsearchDomainARNSchema = typeof ElasticsearchDomainARNSchema.infer

export const ElasticsearchClusterEndpointSchema = type('string')
  .and(/https:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ElasticsearchClusterEndpointSchema = typeof ElasticsearchClusterEndpointSchema.infer

export const ElasticsearchIndexNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type ElasticsearchIndexNameSchema = typeof ElasticsearchIndexNameSchema.infer

export const ElasticsearchTypeNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ElasticsearchTypeNameSchema = typeof ElasticsearchTypeNameSchema.infer

export const ElasticsearchIndexRotationPeriodSchema = type(
  "'NoRotation' | 'OneHour' | 'OneDay' | 'OneWeek' | 'OneMonth'",
)

export type ElasticsearchIndexRotationPeriodSchema =
  typeof ElasticsearchIndexRotationPeriodSchema.infer

export const ElasticsearchBufferingIntervalInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 900',
)

export type ElasticsearchBufferingIntervalInSecondsSchema =
  typeof ElasticsearchBufferingIntervalInSecondsSchema.infer

export const ElasticsearchBufferingSizeInMBsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ElasticsearchBufferingSizeInMBsSchema =
  typeof ElasticsearchBufferingSizeInMBsSchema.infer

export const ElasticsearchBufferingHintsSchema = type({
  'IntervalInSeconds?': type(ElasticsearchBufferingIntervalInSecondsSchema).and(
    type('unknown').describe(
      'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
    ),
  ),
  'SizeInMBs?': type(ElasticsearchBufferingSizeInMBsSchema).and(
    type('unknown').describe(
      '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
    ),
  ),
}).describe(
  'Describes the buffering to perform before delivering data to the Amazon ES destination.',
)

export type ElasticsearchBufferingHintsSchema = typeof ElasticsearchBufferingHintsSchema.infer

export const ElasticsearchRetryDurationInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 7200',
)

export type ElasticsearchRetryDurationInSecondsSchema =
  typeof ElasticsearchRetryDurationInSecondsSchema.infer

export const ElasticsearchRetryOptionsSchema = type({
  'DurationInSeconds?': type(ElasticsearchRetryDurationInSecondsSchema).and(
    type('unknown').describe(
      'After an initial failure to deliver to Amazon ES, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
    ),
  ),
}).describe(
  'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES.',
)

export type ElasticsearchRetryOptionsSchema = typeof ElasticsearchRetryOptionsSchema.infer

export const ElasticsearchS3BackupModeSchema = type("'FailedDocumentsOnly' | 'AllDocuments'")

export type ElasticsearchS3BackupModeSchema = typeof ElasticsearchS3BackupModeSchema.infer

export const SubnetIdListSchema = type(type(NonEmptyStringWithoutWhitespaceSchema).array()).and(
  type('1 <= unknown[] <= 16'),
)

export type SubnetIdListSchema = typeof SubnetIdListSchema.infer

export const SecurityGroupIdListSchema = type(
  type(NonEmptyStringWithoutWhitespaceSchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type SecurityGroupIdListSchema = typeof SecurityGroupIdListSchema.infer

export const VpcConfigurationSchema = type({
  SubnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the subnets that you want Kinesis Data Firehose to use to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The ARN of the IAM role that you want the delivery stream to use to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The IDs of the security groups that you want Kinesis Data Firehose to use when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups here, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
    ),
  ),
}).describe('The details of the VPC of the Amazon ES destination.')

export type VpcConfigurationSchema = typeof VpcConfigurationSchema.infer

export const ElasticsearchDestinationConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'DomainARN?': type(ElasticsearchDomainARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the role specified in <b>RoleARN</b>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
    ),
  ),
  'ClusterEndpoint?': type(ElasticsearchClusterEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
    ),
  ),
  IndexName: type(ElasticsearchIndexNameSchema).and(
    type('unknown').describe('The Elasticsearch index name.'),
  ),
  'TypeName?': type(ElasticsearchTypeNameSchema).and(
    type('unknown').describe(
      "<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time.</p> <p>For Elasticsearch 7.x, don't specify a <code>TypeName</code>.</p>",
    ),
  ),
  'IndexRotationPeriod?': type(ElasticsearchIndexRotationPeriodSchema).and(
    type('unknown').describe(
      'The Elasticsearch index rotation period. Index rotation appends a timestamp to the <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. The default value is <code>OneDay</code>.',
    ),
  ),
  'BufferingHints?': type(ElasticsearchBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options. If no value is specified, the default values for <code>ElasticsearchBufferingHints</code> are used.',
    ),
  ),
  'RetryOptions?': type(ElasticsearchRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
    ),
  ),
  'S3BackupMode?': type(ElasticsearchS3BackupModeSchema).and(
    type('unknown').describe(
      '<p>Defines how documents should be delivered to Amazon S3. When it is set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with <code>AmazonOpenSearchService-failed/</code> appended to the key prefix. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with <code>AmazonOpenSearchService-failed/</code> appended to the prefix. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-s3-backup">Amazon S3 Backup for the Amazon ES Destination</a>. Default value is <code>FailedDocumentsOnly</code>.</p> <p>You can\'t change this backup mode after you create the delivery stream. </p>',
    ),
  ),
  S3Configuration: type(S3DestinationConfigurationSchema).and(
    type('unknown').describe('The configuration for the backup Amazon S3 location.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe('The details of the VPC of the Amazon ES destination.'),
  ),
}).describe('Describes the configuration of a destination in Amazon ES.')

export type ElasticsearchDestinationConfigurationSchema =
  typeof ElasticsearchDestinationConfigurationSchema.infer

export const AmazonopensearchserviceDomainARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AmazonopensearchserviceDomainARNSchema =
  typeof AmazonopensearchserviceDomainARNSchema.infer

export const AmazonopensearchserviceClusterEndpointSchema = type('string')
  .and(/https:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AmazonopensearchserviceClusterEndpointSchema =
  typeof AmazonopensearchserviceClusterEndpointSchema.infer

export const AmazonopensearchserviceIndexNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type AmazonopensearchserviceIndexNameSchema =
  typeof AmazonopensearchserviceIndexNameSchema.infer

export const AmazonopensearchserviceTypeNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AmazonopensearchserviceTypeNameSchema =
  typeof AmazonopensearchserviceTypeNameSchema.infer

export const AmazonopensearchserviceIndexRotationPeriodSchema = type(
  "'NoRotation' | 'OneHour' | 'OneDay' | 'OneWeek' | 'OneMonth'",
)

export type AmazonopensearchserviceIndexRotationPeriodSchema =
  typeof AmazonopensearchserviceIndexRotationPeriodSchema.infer

export const AmazonopensearchserviceBufferingIntervalInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 900',
)

export type AmazonopensearchserviceBufferingIntervalInSecondsSchema =
  typeof AmazonopensearchserviceBufferingIntervalInSecondsSchema.infer

export const AmazonopensearchserviceBufferingSizeInMBsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type AmazonopensearchserviceBufferingSizeInMBsSchema =
  typeof AmazonopensearchserviceBufferingSizeInMBsSchema.infer

export const AmazonopensearchserviceBufferingHintsSchema = type({
  'IntervalInSeconds?': type(AmazonopensearchserviceBufferingIntervalInSecondsSchema).and(
    type('unknown').describe(
      'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
    ),
  ),
  'SizeInMBs?': type(AmazonopensearchserviceBufferingSizeInMBsSchema).and(
    type('unknown').describe(
      '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
    ),
  ),
}).describe(
  'Describes the buffering to perform before delivering data to the Amazon OpenSearch Service destination. ',
)

export type AmazonopensearchserviceBufferingHintsSchema =
  typeof AmazonopensearchserviceBufferingHintsSchema.infer

export const AmazonopensearchserviceRetryDurationInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 7200',
)

export type AmazonopensearchserviceRetryDurationInSecondsSchema =
  typeof AmazonopensearchserviceRetryDurationInSecondsSchema.infer

export const AmazonopensearchserviceRetryOptionsSchema = type({
  'DurationInSeconds?': type(AmazonopensearchserviceRetryDurationInSecondsSchema).and(
    type('unknown').describe(
      'After an initial failure to deliver to Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries. ',
    ),
  ),
}).describe(
  'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. ',
)

export type AmazonopensearchserviceRetryOptionsSchema =
  typeof AmazonopensearchserviceRetryOptionsSchema.infer

export const AmazonopensearchserviceS3BackupModeSchema = type(
  "'FailedDocumentsOnly' | 'AllDocuments'",
)

export type AmazonopensearchserviceS3BackupModeSchema =
  typeof AmazonopensearchserviceS3BackupModeSchema.infer

export const AmazonopensearchserviceDestinationConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents.',
    ),
  ),
  'DomainARN?': type(AmazonopensearchserviceDomainARNSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeElasticsearchDomain, DescribeElasticsearchDomains, and DescribeElasticsearchDomainConfig after assuming the role specified in RoleARN. ',
    ),
  ),
  'ClusterEndpoint?': type(AmazonopensearchserviceClusterEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
    ),
  ),
  IndexName: type(AmazonopensearchserviceIndexNameSchema).and(
    type('unknown').describe('The ElasticsearAmazon OpenSearch Service index name.'),
  ),
  'TypeName?': type(AmazonopensearchserviceTypeNameSchema).and(
    type('unknown').describe(
      'The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time. ',
    ),
  ),
  'IndexRotationPeriod?': type(AmazonopensearchserviceIndexRotationPeriodSchema).and(
    type('unknown').describe(
      'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to the IndexName to facilitate the expiration of old data.',
    ),
  ),
  'BufferingHints?': type(AmazonopensearchserviceBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used. ',
    ),
  ),
  'RetryOptions?': type(AmazonopensearchserviceRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
    ),
  ),
  'S3BackupMode?': type(AmazonopensearchserviceS3BackupModeSchema).and(
    type('unknown').describe(
      'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix. ',
    ),
  ),
  S3Configuration: S3DestinationConfigurationSchema,
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'VpcConfiguration?': VpcConfigurationSchema,
}).describe('Describes the configuration of a destination in Amazon OpenSearch Service')

export type AmazonopensearchserviceDestinationConfigurationSchema =
  typeof AmazonopensearchserviceDestinationConfigurationSchema.infer

export const HECEndpointSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type HECEndpointSchema = typeof HECEndpointSchema.infer

export const HECEndpointTypeSchema = type("'Raw' | 'Event'")

export type HECEndpointTypeSchema = typeof HECEndpointTypeSchema.infer

export const HECTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type HECTokenSchema = typeof HECTokenSchema.infer

export const HECAcknowledgmentTimeoutInSecondsSchema = type(
  'number.integer >= 180 & number.integer <= 600',
)

export type HECAcknowledgmentTimeoutInSecondsSchema =
  typeof HECAcknowledgmentTimeoutInSecondsSchema.infer

export const SplunkRetryDurationInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 7200',
)

export type SplunkRetryDurationInSecondsSchema = typeof SplunkRetryDurationInSecondsSchema.infer

export const SplunkRetryOptionsSchema = type({
  'DurationInSeconds?': type(SplunkRetryDurationInSecondsSchema).and(
    type('unknown').describe(
      "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to Splunk fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from Splunk after each attempt.",
    ),
  ),
}).describe(
  "Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Splunk, or if it doesn't receive an acknowledgment from Splunk.",
)

export type SplunkRetryOptionsSchema = typeof SplunkRetryOptionsSchema.infer

export const SplunkS3BackupModeSchema = type("'FailedEventsOnly' | 'AllEvents'")

export type SplunkS3BackupModeSchema = typeof SplunkS3BackupModeSchema.infer

export const SplunkDestinationConfigurationSchema = type({
  HECEndpoint: type(HECEndpointSchema).and(
    type('unknown').describe(
      'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
    ),
  ),
  HECEndpointType: type(HECEndpointTypeSchema).and(
    type('unknown').describe('This type can be either "Raw" or "Event."'),
  ),
  HECToken: type(HECTokenSchema).and(
    type('unknown').describe(
      'This is a GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
    ),
  ),
  'HECAcknowledgmentTimeoutInSeconds?': type(HECAcknowledgmentTimeoutInSecondsSchema).and(
    type('unknown').describe(
      'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
    ),
  ),
  'RetryOptions?': type(SplunkRetryOptionsSchema).and(
    type('unknown').describe(
      "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk, or if it doesn't receive an acknowledgment of receipt from Splunk.",
    ),
  ),
  'S3BackupMode?': type(SplunkS3BackupModeSchema).and(
    type('unknown').describe(
      "<p>Defines how documents should be delivered to Amazon S3. When set to <code>FailedEventsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
    ),
  ),
  S3Configuration: type(S3DestinationConfigurationSchema).and(
    type('unknown').describe('The configuration for the backup Amazon S3 location.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes the configuration of a destination in Splunk.')

export type SplunkDestinationConfigurationSchema = typeof SplunkDestinationConfigurationSchema.infer

export const HttpEndpointUrlSchema = type('string')
  .and(/https:\/\/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type HttpEndpointUrlSchema = typeof HttpEndpointUrlSchema.infer

export const HttpEndpointNameSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HttpEndpointNameSchema = typeof HttpEndpointNameSchema.infer

export const HttpEndpointAccessKeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type HttpEndpointAccessKeySchema = typeof HttpEndpointAccessKeySchema.infer

export const HttpEndpointConfigurationSchema = type({
  Url: type(HttpEndpointUrlSchema).and(
    type('unknown').describe(
      '<p>The URL of the HTTP endpoint selected as the destination.</p> <important> <p>If you choose an HTTP endpoint as your destination, review and follow the instructions in the <a href="https://docs.aws.amazon.com/firehose/latest/dev/httpdeliveryrequestresponse.html">Appendix - HTTP Endpoint Delivery Request and Response Specifications</a>.</p> </important>',
    ),
  ),
  'Name?': type(HttpEndpointNameSchema).and(
    type('unknown').describe('The name of the HTTP endpoint selected as the destination.'),
  ),
  'AccessKey?': type(HttpEndpointAccessKeySchema).and(
    type('unknown').describe(
      'The access key required for Kinesis Firehose to authenticate with the HTTP endpoint selected as the destination.',
    ),
  ),
}).describe(
  'Describes the configuration of the HTTP endpoint to which Kinesis Firehose delivers data.',
)

export type HttpEndpointConfigurationSchema = typeof HttpEndpointConfigurationSchema.infer

export const HttpEndpointBufferingSizeInMBsSchema = type(
  'number.integer >= 1 & number.integer <= 64',
)

export type HttpEndpointBufferingSizeInMBsSchema = typeof HttpEndpointBufferingSizeInMBsSchema.infer

export const HttpEndpointBufferingIntervalInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 900',
)

export type HttpEndpointBufferingIntervalInSecondsSchema =
  typeof HttpEndpointBufferingIntervalInSecondsSchema.infer

export const HttpEndpointBufferingHintsSchema = type({
  'SizeInMBs?': type(HttpEndpointBufferingSizeInMBsSchema).and(
    type('unknown').describe(
      '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
    ),
  ),
  'IntervalInSeconds?': type(HttpEndpointBufferingIntervalInSecondsSchema).and(
    type('unknown').describe(
      'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
    ),
  ),
}).describe(
  'Describes the buffering options that can be applied before data is delivered to the HTTP endpoint destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
)

export type HttpEndpointBufferingHintsSchema = typeof HttpEndpointBufferingHintsSchema.infer

export const ContentEncodingSchema = type("'NONE' | 'GZIP'")

export type ContentEncodingSchema = typeof ContentEncodingSchema.infer

export const HttpEndpointAttributeNameSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HttpEndpointAttributeNameSchema = typeof HttpEndpointAttributeNameSchema.infer

export const HttpEndpointAttributeValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HttpEndpointAttributeValueSchema = typeof HttpEndpointAttributeValueSchema.infer

export const HttpEndpointCommonAttributeSchema = type({
  AttributeName: type(HttpEndpointAttributeNameSchema).and(
    type('unknown').describe('The name of the HTTP endpoint common attribute.'),
  ),
  AttributeValue: type(HttpEndpointAttributeValueSchema).and(
    type('unknown').describe('The value of the HTTP endpoint common attribute.'),
  ),
}).describe("Describes the metadata that's delivered to the specified HTTP endpoint destination.")

export type HttpEndpointCommonAttributeSchema = typeof HttpEndpointCommonAttributeSchema.infer

export const HttpEndpointCommonAttributesListSchema = type(
  type(HttpEndpointCommonAttributeSchema).array(),
).and(type('0 <= unknown[] <= 50'))

export type HttpEndpointCommonAttributesListSchema =
  typeof HttpEndpointCommonAttributesListSchema.infer

export const HttpEndpointRequestConfigurationSchema = type({
  'ContentEncoding?': type(ContentEncodingSchema).and(
    type('unknown').describe(
      'Kinesis Data Firehose uses the content encoding to compress the body of a request before sending the request to the destination. For more information, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding">Content-Encoding</a> in MDN Web Docs, the official Mozilla documentation.',
    ),
  ),
  'CommonAttributes?': type(HttpEndpointCommonAttributesListSchema).and(
    type('unknown').describe('Describes the metadata sent to the HTTP endpoint destination.'),
  ),
}).describe('The configuration of the HTTP endpoint request.')

export type HttpEndpointRequestConfigurationSchema =
  typeof HttpEndpointRequestConfigurationSchema.infer

export const HttpEndpointRetryDurationInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 7200',
)

export type HttpEndpointRetryDurationInSecondsSchema =
  typeof HttpEndpointRetryDurationInSecondsSchema.infer

export const HttpEndpointRetryOptionsSchema = type({
  'DurationInSeconds?': type(HttpEndpointRetryDurationInSecondsSchema).and(
    type('unknown').describe(
      "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to the custom destination via HTTPS endpoint fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from the specified destination after each attempt. ",
    ),
  ),
}).describe(
  "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
)

export type HttpEndpointRetryOptionsSchema = typeof HttpEndpointRetryOptionsSchema.infer

export const HttpEndpointS3BackupModeSchema = type("'FailedDataOnly' | 'AllData'")

export type HttpEndpointS3BackupModeSchema = typeof HttpEndpointS3BackupModeSchema.infer

export const HttpEndpointDestinationConfigurationSchema = type({
  EndpointConfiguration: type(HttpEndpointConfigurationSchema).and(
    type('unknown').describe('The configuration of the HTTP endpoint selected as the destination.'),
  ),
  'BufferingHints?': type(HttpEndpointBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options that can be used before data is delivered to the specified destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if you specify a value for one of them, you must also provide a value for the other. ',
    ),
  ),
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'RequestConfiguration?': type(HttpEndpointRequestConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the requeste sent to the HTTP endpoint specified as the destination.',
    ),
  ),
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
    ),
  ),
  'RetryOptions?': type(HttpEndpointRetryOptionsSchema).and(
    type('unknown').describe(
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
    ),
  ),
  'S3BackupMode?': type(HttpEndpointS3BackupModeSchema).and(
    type('unknown').describe(
      'Describes the S3 bucket backup options for the data that Kinesis Data Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
    ),
  ),
  S3Configuration: S3DestinationConfigurationSchema,
}).describe('Describes the configuration of the HTTP endpoint destination.')

export type HttpEndpointDestinationConfigurationSchema =
  typeof HttpEndpointDestinationConfigurationSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[\p{L}\p{Z}\p{N}_.:\/=+\-@%]*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@%]*$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'An optional string, which you can use to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
    ),
  ),
}).describe('Metadata that you can assign to a delivery stream, consisting of a key-value pair.')

export type TagSchema = typeof TagSchema.infer

export const TagDeliveryStreamInputTagListSchema = type(type(TagSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type TagDeliveryStreamInputTagListSchema = typeof TagDeliveryStreamInputTagListSchema.infer

export const AmazonOpenSearchServerlessCollectionEndpointSchema = type('string')
  .and(/https:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type AmazonOpenSearchServerlessCollectionEndpointSchema =
  typeof AmazonOpenSearchServerlessCollectionEndpointSchema.infer

export const AmazonOpenSearchServerlessIndexNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))

export type AmazonOpenSearchServerlessIndexNameSchema =
  typeof AmazonOpenSearchServerlessIndexNameSchema.infer

export const AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 900',
)

export type AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema =
  typeof AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema.infer

export const AmazonOpenSearchServerlessBufferingSizeInMBsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type AmazonOpenSearchServerlessBufferingSizeInMBsSchema =
  typeof AmazonOpenSearchServerlessBufferingSizeInMBsSchema.infer

export const AmazonOpenSearchServerlessBufferingHintsSchema = type({
  'IntervalInSeconds?': type(AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema).and(
    type('unknown').describe(
      'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
    ),
  ),
  'SizeInMBs?': type(AmazonOpenSearchServerlessBufferingSizeInMBsSchema).and(
    type('unknown').describe(
      '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
    ),
  ),
}).describe(
  'Describes the buffering to perform before delivering data to the Serverless offering for Amazon OpenSearch Service destination.',
)

export type AmazonOpenSearchServerlessBufferingHintsSchema =
  typeof AmazonOpenSearchServerlessBufferingHintsSchema.infer

export const AmazonOpenSearchServerlessRetryDurationInSecondsSchema = type(
  'number.integer >= 0 & number.integer <= 7200',
)

export type AmazonOpenSearchServerlessRetryDurationInSecondsSchema =
  typeof AmazonOpenSearchServerlessRetryDurationInSecondsSchema.infer

export const AmazonOpenSearchServerlessRetryOptionsSchema = type({
  'DurationInSeconds?': type(AmazonOpenSearchServerlessRetryDurationInSecondsSchema).and(
    type('unknown').describe(
      'After an initial failure to deliver to the Serverless offering for Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
    ),
  ),
}).describe(
  'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service.',
)

export type AmazonOpenSearchServerlessRetryOptionsSchema =
  typeof AmazonOpenSearchServerlessRetryOptionsSchema.infer

export const AmazonOpenSearchServerlessS3BackupModeSchema = type(
  "'FailedDocumentsOnly' | 'AllDocuments'",
)

export type AmazonOpenSearchServerlessS3BackupModeSchema =
  typeof AmazonOpenSearchServerlessS3BackupModeSchema.infer

export const AmazonOpenSearchServerlessDestinationConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
    ),
  ),
  'CollectionEndpoint?': type(AmazonOpenSearchServerlessCollectionEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  IndexName: type(AmazonOpenSearchServerlessIndexNameSchema).and(
    type('unknown').describe('The Serverless offering for Amazon OpenSearch Service index name.'),
  ),
  'BufferingHints?': type(AmazonOpenSearchServerlessBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used.',
    ),
  ),
  'RetryOptions?': type(AmazonOpenSearchServerlessRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
    ),
  ),
  'S3BackupMode?': type(AmazonOpenSearchServerlessS3BackupModeSchema).and(
    type('unknown').describe(
      'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix.',
    ),
  ),
  S3Configuration: S3DestinationConfigurationSchema,
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'VpcConfiguration?': VpcConfigurationSchema,
}).describe(
  'Describes the configuration of a destination in the Serverless offering for Amazon OpenSearch Service.',
)

export type AmazonOpenSearchServerlessDestinationConfigurationSchema =
  typeof AmazonOpenSearchServerlessDestinationConfigurationSchema.infer

export const CreateDeliveryStreamInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe(
      'The name of the delivery stream. This name must be unique per Amazon Web Services account in the same Amazon Web Services Region. If the delivery streams are in different accounts or different Regions, you can have multiple delivery streams with the same name.',
    ),
  ),
  'DeliveryStreamType?': type(DeliveryStreamTypeSchema).and(
    type('unknown').describe(
      '<p>The delivery stream type. This parameter can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
    ),
  ),
  'KinesisStreamSourceConfiguration?': type(KinesisStreamSourceConfigurationSchema).and(
    type('unknown').describe(
      'When a Kinesis data stream is used as the source for the delivery stream, a <a>KinesisStreamSourceConfiguration</a> containing the Kinesis data stream Amazon Resource Name (ARN) and the role ARN for the source stream.',
    ),
  ),
  'DeliveryStreamEncryptionConfigurationInput?': type(
    DeliveryStreamEncryptionConfigurationInputSchema,
  ).and(
    type('unknown').describe(
      'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
    ),
  ),
  'S3DestinationConfiguration?': type(S3DestinationConfigurationSchema).and(
    type('unknown').describe(
      '[Deprecated] The destination in Amazon S3. You can specify only one destination.',
    ),
  ),
  'ExtendedS3DestinationConfiguration?': type(ExtendedS3DestinationConfigurationSchema).and(
    type('unknown').describe('The destination in Amazon S3. You can specify only one destination.'),
  ),
  'RedshiftDestinationConfiguration?': type(RedshiftDestinationConfigurationSchema).and(
    type('unknown').describe(
      'The destination in Amazon Redshift. You can specify only one destination.',
    ),
  ),
  'ElasticsearchDestinationConfiguration?': type(ElasticsearchDestinationConfigurationSchema).and(
    type('unknown').describe('The destination in Amazon ES. You can specify only one destination.'),
  ),
  'AmazonopensearchserviceDestinationConfiguration?': type(
    AmazonopensearchserviceDestinationConfigurationSchema,
  ).and(
    type('unknown').describe(
      'The destination in Amazon OpenSearch Service. You can specify only one destination.',
    ),
  ),
  'SplunkDestinationConfiguration?': type(SplunkDestinationConfigurationSchema).and(
    type('unknown').describe('The destination in Splunk. You can specify only one destination.'),
  ),
  'HttpEndpointDestinationConfiguration?': type(HttpEndpointDestinationConfigurationSchema).and(
    type('unknown').describe(
      'Enables configuring Kinesis Firehose to deliver data to any HTTP endpoint destination. You can specify only one destination.',
    ),
  ),
  'Tags?': type(TagDeliveryStreamInputTagListSchema).and(
    type('unknown').describe(
      '<p>A set of tags to assign to the delivery stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the delivery stream. For more information about tags, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the Amazon Web Services Billing and Cost Management User Guide.</p> <p>You can specify up to 50 tags when creating a delivery stream.</p>',
    ),
  ),
  'AmazonOpenSearchServerlessDestinationConfiguration?': type(
    AmazonOpenSearchServerlessDestinationConfigurationSchema,
  ).and(
    type('unknown').describe(
      'The destination in the Serverless offering for Amazon OpenSearch Service. You can specify only one destination.',
    ),
  ),
})

export type CreateDeliveryStreamInputSchema = typeof CreateDeliveryStreamInputSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentExceptionSchema = typeof InvalidArgumentExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseExceptionSchema = typeof ResourceInUseExceptionSchema.infer

export const InvalidKMSResourceExceptionSchema = type('unknown')

export type InvalidKMSResourceExceptionSchema = typeof InvalidKMSResourceExceptionSchema.infer

export const DeleteDeliveryStreamOutputSchema = type({})

export type DeleteDeliveryStreamOutputSchema = typeof DeleteDeliveryStreamOutputSchema.infer

export const DeleteDeliveryStreamInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  'AllowForceDelete?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>Set this to true if you want to delete the delivery stream even if Kinesis Data Firehose is unable to retire the grant for the CMK. Kinesis Data Firehose might be unable to retire the grant due to a customer error, such as when the CMK or the grant are in an invalid state. If you force deletion, you can then use the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> operation to revoke the grant you gave to Kinesis Data Firehose. If a failure to retire the grant happens due to an Amazon Web Services KMS issue, Kinesis Data Firehose keeps retrying the delete operation.</p> <p>The default value is false.</p>',
    ),
  ),
})

export type DeleteDeliveryStreamInputSchema = typeof DeleteDeliveryStreamInputSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const DeliveryStreamStatusSchema = type(
  "'CREATING' | 'CREATING_FAILED' | 'DELETING' | 'DELETING_FAILED' | 'ACTIVE'",
)

export type DeliveryStreamStatusSchema = typeof DeliveryStreamStatusSchema.infer

export const DeliveryStreamFailureTypeSchema = type(
  "'RETIRE_KMS_GRANT_FAILED' | 'CREATE_KMS_GRANT_FAILED' | 'KMS_ACCESS_DENIED' | 'DISABLED_KMS_KEY' | 'INVALID_KMS_KEY' | 'KMS_KEY_NOT_FOUND' | 'KMS_OPT_IN_REQUIRED' | 'CREATE_ENI_FAILED' | 'DELETE_ENI_FAILED' | 'SUBNET_NOT_FOUND' | 'SECURITY_GROUP_NOT_FOUND' | 'ENI_ACCESS_DENIED' | 'SUBNET_ACCESS_DENIED' | 'SECURITY_GROUP_ACCESS_DENIED' | 'UNKNOWN_ERROR'",
)

export type DeliveryStreamFailureTypeSchema = typeof DeliveryStreamFailureTypeSchema.infer

export const FailureDescriptionSchema = type({
  Type: type(DeliveryStreamFailureTypeSchema).and(
    type('unknown').describe('The type of error that caused the failure.'),
  ),
  Details: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A message providing details about the error that caused the failure.',
    ),
  ),
}).describe(
  'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
)

export type FailureDescriptionSchema = typeof FailureDescriptionSchema.infer

export const DeliveryStreamEncryptionStatusSchema = type(
  "'ENABLED' | 'ENABLING' | 'ENABLING_FAILED' | 'DISABLED' | 'DISABLING' | 'DISABLING_FAILED'",
)

export type DeliveryStreamEncryptionStatusSchema = typeof DeliveryStreamEncryptionStatusSchema.infer

export const DeliveryStreamEncryptionConfigurationSchema = type({
  'KeyARN?': type(AWSKMSKeyARNSchema).and(
    type('unknown').describe(
      "If <code>KeyType</code> is <code>CUSTOMER_MANAGED_CMK</code>, this field contains the ARN of the customer managed CMK. If <code>KeyType</code> is <code>Amazon Web Services_OWNED_CMK</code>, <code>DeliveryStreamEncryptionConfiguration</code> doesn't contain a value for <code>KeyARN</code>.",
    ),
  ),
  'KeyType?': type(KeyTypeSchema).and(
    type('unknown').describe(
      'Indicates the type of customer master key (CMK) that is used for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>.',
    ),
  ),
  'Status?': type(DeliveryStreamEncryptionStatusSchema).and(
    type('unknown').describe(
      'This is the server-side encryption (SSE) status for the delivery stream. For a full description of the different values of this status, see <a>StartDeliveryStreamEncryption</a> and <a>StopDeliveryStreamEncryption</a>. If this status is <code>ENABLING_FAILED</code> or <code>DISABLING_FAILED</code>, it is the status of the most recent attempt to enable or disable SSE, respectively.',
    ),
  ),
  'FailureDescription?': type(FailureDescriptionSchema).and(
    type('unknown').describe(
      'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
    ),
  ),
}).describe(
  'Contains information about the server-side encryption (SSE) status for the delivery stream, the type customer master key (CMK) in use, if any, and the ARN of the CMK. You can get <code>DeliveryStreamEncryptionConfiguration</code> by invoking the <a>DescribeDeliveryStream</a> operation. ',
)

export type DeliveryStreamEncryptionConfigurationSchema =
  typeof DeliveryStreamEncryptionConfigurationSchema.infer

export const DeliveryStreamVersionIdSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type DeliveryStreamVersionIdSchema = typeof DeliveryStreamVersionIdSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const DeliveryStartTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeliveryStartTimestampSchema = typeof DeliveryStartTimestampSchema.infer

export const KinesisStreamSourceDescriptionSchema = type({
  'KinesisStreamARN?': type(KinesisStreamARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The ARN of the role used by the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
    ),
  ),
  'DeliveryStartTimestamp?': type(DeliveryStartTimestampSchema).and(
    type('unknown').describe(
      'Kinesis Data Firehose starts retrieving records from the Kinesis data stream starting with this timestamp.',
    ),
  ),
}).describe(
  'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
)

export type KinesisStreamSourceDescriptionSchema = typeof KinesisStreamSourceDescriptionSchema.infer

export const SourceDescriptionSchema = type({
  'KinesisStreamSourceDescription?': type(KinesisStreamSourceDescriptionSchema).and(
    type('unknown').describe(
      'The <a>KinesisStreamSourceDescription</a> value for the source Kinesis data stream.',
    ),
  ),
}).describe(
  'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
)

export type SourceDescriptionSchema = typeof SourceDescriptionSchema.infer

export const DestinationIdSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type DestinationIdSchema = typeof DestinationIdSchema.infer

export const S3DestinationDescriptionSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'ErrorOutputPrefix?': type(ErrorOutputPrefixSchema).and(
    type('unknown').describe(
      'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  BufferingHints: type(BufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
    ),
  ),
  CompressionFormat: type(CompressionFormatSchema).and(
    type('unknown').describe(
      'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
    ),
  ),
  EncryptionConfiguration: type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration. If no value is specified, the default is no encryption.',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes a destination in Amazon S3.')

export type S3DestinationDescriptionSchema = typeof S3DestinationDescriptionSchema.infer

export const ExtendedS3DestinationDescriptionSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'ErrorOutputPrefix?': type(ErrorOutputPrefixSchema).and(
    type('unknown').describe(
      'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  BufferingHints: type(BufferingHintsSchema).and(type('unknown').describe('The buffering option.')),
  CompressionFormat: type(CompressionFormatSchema).and(
    type('unknown').describe(
      'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
    ),
  ),
  EncryptionConfiguration: type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration. If no value is specified, the default is no encryption.',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'S3BackupMode?': type(S3BackupModeSchema).and(
    type('unknown').describe('The Amazon S3 backup mode.'),
  ),
  'S3BackupDescription?': type(S3DestinationDescriptionSchema).and(
    type('unknown').describe('The configuration for backup in Amazon S3.'),
  ),
  'DataFormatConversionConfiguration?': type(DataFormatConversionConfigurationSchema).and(
    type('unknown').describe(
      'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
    ),
  ),
  'DynamicPartitioningConfiguration?': type(DynamicPartitioningConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
    ),
  ),
}).describe('Describes a destination in Amazon S3.')

export type ExtendedS3DestinationDescriptionSchema =
  typeof ExtendedS3DestinationDescriptionSchema.infer

export const RedshiftDestinationDescriptionSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  ClusterJDBCURL: type(ClusterJDBCURLSchema).and(
    type('unknown').describe('The database connection string.'),
  ),
  CopyCommand: type(CopyCommandSchema).and(
    type('unknown').describe('The <code>COPY</code> command.'),
  ),
  Username: type(UsernameSchema).and(type('unknown').describe('The name of the user.')),
  'RetryOptions?': type(RedshiftRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
    ),
  ),
  S3DestinationDescription: type(S3DestinationDescriptionSchema).and(
    type('unknown').describe('The Amazon S3 destination.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'S3BackupMode?': type(RedshiftS3BackupModeSchema).and(
    type('unknown').describe('The Amazon S3 backup mode.'),
  ),
  'S3BackupDescription?': type(S3DestinationDescriptionSchema).and(
    type('unknown').describe('The configuration for backup in Amazon S3.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes a destination in Amazon Redshift.')

export type RedshiftDestinationDescriptionSchema = typeof RedshiftDestinationDescriptionSchema.infer

export const VpcConfigurationDescriptionSchema = type({
  SubnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe(
      '<p>The IDs of the subnets that Kinesis Data Firehose uses to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      "<p>The ARN of the IAM role that the delivery stream uses to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The IDs of the security groups that Kinesis Data Firehose uses when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
    ),
  ),
  VpcId: type(NonEmptyStringWithoutWhitespaceSchema).and(
    type('unknown').describe("The ID of the Amazon ES destination's VPC."),
  ),
}).describe('The details of the VPC of the Amazon ES destination.')

export type VpcConfigurationDescriptionSchema = typeof VpcConfigurationDescriptionSchema.infer

export const ElasticsearchDestinationDescriptionSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'DomainARN?': type(ElasticsearchDomainARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Amazon ES domain. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Kinesis Data Firehose uses either <code>ClusterEndpoint</code> or <code>DomainARN</code> to send data to Amazon ES.</p>',
    ),
  ),
  'ClusterEndpoint?': type(ElasticsearchClusterEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field to send data to Amazon ES.',
    ),
  ),
  'IndexName?': type(ElasticsearchIndexNameSchema).and(
    type('unknown').describe('The Elasticsearch index name.'),
  ),
  'TypeName?': type(ElasticsearchTypeNameSchema).and(
    type('unknown').describe(
      "The Elasticsearch type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for <code>TypeName</code>.",
    ),
  ),
  'IndexRotationPeriod?': type(ElasticsearchIndexRotationPeriodSchema).and(
    type('unknown').describe('The Elasticsearch index rotation period'),
  ),
  'BufferingHints?': type(ElasticsearchBufferingHintsSchema).and(
    type('unknown').describe('The buffering options.'),
  ),
  'RetryOptions?': type(ElasticsearchRetryOptionsSchema).and(
    type('unknown').describe('The Amazon ES retry options.'),
  ),
  'S3BackupMode?': type(ElasticsearchS3BackupModeSchema).and(
    type('unknown').describe('The Amazon S3 backup mode.'),
  ),
  'S3DestinationDescription?': type(S3DestinationDescriptionSchema).and(
    type('unknown').describe('The Amazon S3 destination.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options.'),
  ),
  'VpcConfigurationDescription?': type(VpcConfigurationDescriptionSchema).and(
    type('unknown').describe('The details of the VPC of the Amazon ES destination.'),
  ),
}).describe('The destination description in Amazon ES.')

export type ElasticsearchDestinationDescriptionSchema =
  typeof ElasticsearchDestinationDescriptionSchema.infer

export const AmazonopensearchserviceDestinationDescriptionSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. ',
    ),
  ),
  'DomainARN?': type(AmazonopensearchserviceDomainARNSchema).and(
    type('unknown').describe('The ARN of the Amazon OpenSearch Service domain.'),
  ),
  'ClusterEndpoint?': type(AmazonopensearchserviceClusterEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this ClusterEndpoint or the DomainARN field to send data to Amazon OpenSearch Service. ',
    ),
  ),
  'IndexName?': type(AmazonopensearchserviceIndexNameSchema).and(
    type('unknown').describe('The Amazon OpenSearch Service index name.'),
  ),
  'TypeName?': type(AmazonopensearchserviceTypeNameSchema).and(
    type('unknown').describe(
      "The Amazon OpenSearch Service type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for TypeName. ",
    ),
  ),
  'IndexRotationPeriod?': type(AmazonopensearchserviceIndexRotationPeriodSchema).and(
    type('unknown').describe('The Amazon OpenSearch Service index rotation period'),
  ),
  'BufferingHints?': type(AmazonopensearchserviceBufferingHintsSchema).and(
    type('unknown').describe('The buffering options.'),
  ),
  'RetryOptions?': type(AmazonopensearchserviceRetryOptionsSchema).and(
    type('unknown').describe('The Amazon OpenSearch Service retry options.'),
  ),
  'S3BackupMode?': type(AmazonopensearchserviceS3BackupModeSchema).and(
    type('unknown').describe('The Amazon S3 backup mode.'),
  ),
  'S3DestinationDescription?': S3DestinationDescriptionSchema,
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'VpcConfigurationDescription?': VpcConfigurationDescriptionSchema,
}).describe('The destination description in Amazon OpenSearch Service.')

export type AmazonopensearchserviceDestinationDescriptionSchema =
  typeof AmazonopensearchserviceDestinationDescriptionSchema.infer

export const SplunkDestinationDescriptionSchema = type({
  'HECEndpoint?': type(HECEndpointSchema).and(
    type('unknown').describe(
      'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
    ),
  ),
  'HECEndpointType?': type(HECEndpointTypeSchema).and(
    type('unknown').describe('This type can be either "Raw" or "Event."'),
  ),
  'HECToken?': type(HECTokenSchema).and(
    type('unknown').describe(
      'A GUID you obtain from your Splunk cluster when you create a new HEC endpoint.',
    ),
  ),
  'HECAcknowledgmentTimeoutInSeconds?': type(HECAcknowledgmentTimeoutInSecondsSchema).and(
    type('unknown').describe(
      'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
    ),
  ),
  'RetryOptions?': type(SplunkRetryOptionsSchema).and(
    type('unknown').describe(
      "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
    ),
  ),
  'S3BackupMode?': type(SplunkS3BackupModeSchema).and(
    type('unknown').describe(
      'Defines how documents should be delivered to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. Default value is <code>FailedDocumentsOnly</code>. ',
    ),
  ),
  'S3DestinationDescription?': type(S3DestinationDescriptionSchema).and(
    type('unknown').describe('The Amazon S3 destination.&gt;'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes a destination in Splunk.')

export type SplunkDestinationDescriptionSchema = typeof SplunkDestinationDescriptionSchema.infer

export const HttpEndpointDescriptionSchema = type({
  'Url?': type(HttpEndpointUrlSchema).and(
    type('unknown').describe('The URL of the HTTP endpoint selected as the destination.'),
  ),
  'Name?': type(HttpEndpointNameSchema).and(
    type('unknown').describe('The name of the HTTP endpoint selected as the destination.'),
  ),
}).describe('Describes the HTTP endpoint selected as the destination. ')

export type HttpEndpointDescriptionSchema = typeof HttpEndpointDescriptionSchema.infer

export const HttpEndpointDestinationDescriptionSchema = type({
  'EndpointConfiguration?': type(HttpEndpointDescriptionSchema).and(
    type('unknown').describe('The configuration of the specified HTTP endpoint destination.'),
  ),
  'BufferingHints?': type(HttpEndpointBufferingHintsSchema).and(
    type('unknown').describe(
      'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
    ),
  ),
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'RequestConfiguration?': type(HttpEndpointRequestConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of request sent to the HTTP endpoint specified as the destination.',
    ),
  ),
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
    ),
  ),
  'RetryOptions?': type(HttpEndpointRetryOptionsSchema).and(
    type('unknown').describe(
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
    ),
  ),
  'S3BackupMode?': type(HttpEndpointS3BackupModeSchema).and(
    type('unknown').describe(
      'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
    ),
  ),
  'S3DestinationDescription?': S3DestinationDescriptionSchema,
}).describe('Describes the HTTP endpoint destination.')

export type HttpEndpointDestinationDescriptionSchema =
  typeof HttpEndpointDestinationDescriptionSchema.infer

export const AmazonOpenSearchServerlessDestinationDescriptionSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the AWS credentials.'),
  ),
  'CollectionEndpoint?': type(AmazonOpenSearchServerlessCollectionEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  'IndexName?': type(AmazonOpenSearchServerlessIndexNameSchema).and(
    type('unknown').describe('The Serverless offering for Amazon OpenSearch Service index name.'),
  ),
  'BufferingHints?': type(AmazonOpenSearchServerlessBufferingHintsSchema).and(
    type('unknown').describe('The buffering options.'),
  ),
  'RetryOptions?': type(AmazonOpenSearchServerlessRetryOptionsSchema).and(
    type('unknown').describe(
      'The Serverless offering for Amazon OpenSearch Service retry options.',
    ),
  ),
  'S3BackupMode?': type(AmazonOpenSearchServerlessS3BackupModeSchema).and(
    type('unknown').describe('The Amazon S3 backup mode.'),
  ),
  'S3DestinationDescription?': S3DestinationDescriptionSchema,
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'VpcConfigurationDescription?': VpcConfigurationDescriptionSchema,
}).describe('The destination description in the Serverless offering for Amazon OpenSearch Service.')

export type AmazonOpenSearchServerlessDestinationDescriptionSchema =
  typeof AmazonOpenSearchServerlessDestinationDescriptionSchema.infer

export const DestinationDescriptionSchema = type({
  DestinationId: type(DestinationIdSchema).and(
    type('unknown').describe('The ID of the destination.'),
  ),
  'S3DestinationDescription?': type(S3DestinationDescriptionSchema).and(
    type('unknown').describe('[Deprecated] The destination in Amazon S3.'),
  ),
  'ExtendedS3DestinationDescription?': type(ExtendedS3DestinationDescriptionSchema).and(
    type('unknown').describe('The destination in Amazon S3.'),
  ),
  'RedshiftDestinationDescription?': type(RedshiftDestinationDescriptionSchema).and(
    type('unknown').describe('The destination in Amazon Redshift.'),
  ),
  'ElasticsearchDestinationDescription?': type(ElasticsearchDestinationDescriptionSchema).and(
    type('unknown').describe('The destination in Amazon ES.'),
  ),
  'AmazonopensearchserviceDestinationDescription?': type(
    AmazonopensearchserviceDestinationDescriptionSchema,
  ).and(type('unknown').describe('The destination in Amazon OpenSearch Service.')),
  'SplunkDestinationDescription?': type(SplunkDestinationDescriptionSchema).and(
    type('unknown').describe('The destination in Splunk.'),
  ),
  'HttpEndpointDestinationDescription?': type(HttpEndpointDestinationDescriptionSchema).and(
    type('unknown').describe('Describes the specified HTTP endpoint destination.'),
  ),
  'AmazonOpenSearchServerlessDestinationDescription?': type(
    AmazonOpenSearchServerlessDestinationDescriptionSchema,
  ).and(
    type('unknown').describe(
      'The destination in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
}).describe('Describes the destination for a delivery stream.')

export type DestinationDescriptionSchema = typeof DestinationDescriptionSchema.infer

export const DestinationDescriptionListSchema = type(DestinationDescriptionSchema).array()

export type DestinationDescriptionListSchema = typeof DestinationDescriptionListSchema.infer

export const DeliveryStreamDescriptionSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  DeliveryStreamARN: type(DeliveryStreamARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the delivery stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  DeliveryStreamStatus: type(DeliveryStreamStatusSchema).and(
    type('unknown').describe(
      "The status of the delivery stream. If the status of a delivery stream is <code>CREATING_FAILED</code>, this status doesn't change, and you can't invoke <code>CreateDeliveryStream</code> again on it. However, you can invoke the <a>DeleteDeliveryStream</a> operation to delete it.",
    ),
  ),
  'FailureDescription?': type(FailureDescriptionSchema).and(
    type('unknown').describe(
      'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
    ),
  ),
  'DeliveryStreamEncryptionConfiguration?': type(DeliveryStreamEncryptionConfigurationSchema).and(
    type('unknown').describe(
      'Indicates the server-side encryption (SSE) status for the delivery stream.',
    ),
  ),
  DeliveryStreamType: type(DeliveryStreamTypeSchema).and(
    type('unknown').describe(
      '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
    ),
  ),
  VersionId: type(DeliveryStreamVersionIdSchema).and(
    type('unknown').describe(
      'Each time the destination is updated for a delivery stream, the version ID is changed, and the current version ID is required when updating the destination. This is so that the service knows it is applying the changes to the correct version of the delivery stream.',
    ),
  ),
  'CreateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the delivery stream was created.'),
  ),
  'LastUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the delivery stream was last updated.'),
  ),
  'Source?': type(SourceDescriptionSchema).and(
    type('unknown').describe(
      'If the <code>DeliveryStreamType</code> parameter is <code>KinesisStreamAsSource</code>, a <a>SourceDescription</a> object describing the source Kinesis data stream.',
    ),
  ),
  Destinations: type(DestinationDescriptionListSchema).and(
    type('unknown').describe('The destinations.'),
  ),
  HasMoreDestinations: type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether there are more destinations available to list.'),
  ),
}).describe('Contains information about a delivery stream.')

export type DeliveryStreamDescriptionSchema = typeof DeliveryStreamDescriptionSchema.infer

export const DescribeDeliveryStreamOutputSchema = type({
  DeliveryStreamDescription: type(DeliveryStreamDescriptionSchema).and(
    type('unknown').describe('Information about the delivery stream.'),
  ),
})

export type DescribeDeliveryStreamOutputSchema = typeof DescribeDeliveryStreamOutputSchema.infer

export const DescribeDeliveryStreamInputLimitSchema = type(
  'number.integer >= 1 & number.integer <= 10000',
)

export type DescribeDeliveryStreamInputLimitSchema =
  typeof DescribeDeliveryStreamInputLimitSchema.infer

export const DescribeDeliveryStreamInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  'Limit?': type(DescribeDeliveryStreamInputLimitSchema).and(
    type('unknown').describe(
      'The limit on the number of destinations to return. You can have one destination per delivery stream.',
    ),
  ),
  'ExclusiveStartDestinationId?': type(DestinationIdSchema).and(
    type('unknown').describe(
      'The ID of the destination to start returning the destination information. Kinesis Data Firehose supports one destination per delivery stream.',
    ),
  ),
})

export type DescribeDeliveryStreamInputSchema = typeof DescribeDeliveryStreamInputSchema.infer

export const DeliveryStreamNameListSchema = type(DeliveryStreamNameSchema).array()

export type DeliveryStreamNameListSchema = typeof DeliveryStreamNameListSchema.infer

export const ListDeliveryStreamsOutputSchema = type({
  DeliveryStreamNames: type(DeliveryStreamNameListSchema).and(
    type('unknown').describe('The names of the delivery streams.'),
  ),
  HasMoreDeliveryStreams: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether there are more delivery streams available to list.',
    ),
  ),
})

export type ListDeliveryStreamsOutputSchema = typeof ListDeliveryStreamsOutputSchema.infer

export const ListDeliveryStreamsInputLimitSchema = type(
  'number.integer >= 1 & number.integer <= 10000',
)

export type ListDeliveryStreamsInputLimitSchema = typeof ListDeliveryStreamsInputLimitSchema.infer

export const ListDeliveryStreamsInputSchema = type({
  'Limit?': type(ListDeliveryStreamsInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of delivery streams to list. The default value is 10.',
    ),
  ),
  'DeliveryStreamType?': type(DeliveryStreamTypeSchema).and(
    type('unknown').describe(
      '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul> <p>This parameter is optional. If this parameter is omitted, delivery streams of all types are returned.</p>',
    ),
  ),
  'ExclusiveStartDeliveryStreamName?': type(DeliveryStreamNameSchema).and(
    type('unknown').describe(
      'The list of delivery streams returned by this call to <code>ListDeliveryStreams</code> will start with the delivery stream whose name comes alphabetically immediately after the name you specify in <code>ExclusiveStartDeliveryStreamName</code>.',
    ),
  ),
})

export type ListDeliveryStreamsInputSchema = typeof ListDeliveryStreamsInputSchema.infer

export const ListTagsForDeliveryStreamOutputTagListSchema = type(type(TagSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type ListTagsForDeliveryStreamOutputTagListSchema =
  typeof ListTagsForDeliveryStreamOutputTagListSchema.infer

export const ListTagsForDeliveryStreamOutputSchema = type({
  Tags: type(ListTagsForDeliveryStreamOutputTagListSchema).and(
    type('unknown').describe(
      'A list of tags associated with <code>DeliveryStreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>.',
    ),
  ),
  HasMoreTags: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'If this is <code>true</code> in the response, more tags are available. To list the remaining tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned and call <code>ListTagsForDeliveryStream</code> again.',
    ),
  ),
})

export type ListTagsForDeliveryStreamOutputSchema =
  typeof ListTagsForDeliveryStreamOutputSchema.infer

export const ListTagsForDeliveryStreamInputLimitSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type ListTagsForDeliveryStreamInputLimitSchema =
  typeof ListTagsForDeliveryStreamInputLimitSchema.infer

export const ListTagsForDeliveryStreamInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream whose tags you want to list.'),
  ),
  'ExclusiveStartTagKey?': type(TagKeySchema).and(
    type('unknown').describe(
      'The key to use as the starting point for the list of tags. If you set this parameter, <code>ListTagsForDeliveryStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>.',
    ),
  ),
  'Limit?': type(ListTagsForDeliveryStreamInputLimitSchema).and(
    type('unknown').describe(
      'The number of tags to return. If this number is less than the total number of tags associated with the delivery stream, <code>HasMoreTags</code> is set to <code>true</code> in the response. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response. ',
    ),
  ),
})

export type ListTagsForDeliveryStreamInputSchema = typeof ListTagsForDeliveryStreamInputSchema.infer

export const PutResponseRecordIdSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type PutResponseRecordIdSchema = typeof PutResponseRecordIdSchema.infer

export const PutRecordOutputSchema = type({
  RecordId: type(PutResponseRecordIdSchema).and(type('unknown').describe('The ID of the record.')),
  'Encrypted?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether server-side encryption (SSE) was enabled during this operation.',
    ),
  ),
})

export type PutRecordOutputSchema = typeof PutRecordOutputSchema.infer

export const DataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024000 || ctx.mustBe('at most 1024000 characters'))

export type DataSchema = typeof DataSchema.infer

export const RecordSchema = type({
  Data: type(DataSchema).and(
    type('unknown').describe(
      'The data blob, which is base64-encoded when the blob is serialized. The maximum size of the data blob, before base64-encoding, is 1,000 KiB.',
    ),
  ),
}).describe('The unit of data in a delivery stream.')

export type RecordSchema = typeof RecordSchema.infer

export const PutRecordInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  Record: type(RecordSchema).and(type('unknown').describe('The record.')),
})

export type PutRecordInputSchema = typeof PutRecordInputSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessageSchema = typeof ErrorMessageSchema.infer

export const PutRecordBatchResponseEntrySchema = type({
  'RecordId?': type(PutResponseRecordIdSchema).and(
    type('unknown').describe('The ID of the record.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code for an individual record result.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message for an individual record result.'),
  ),
}).describe(
  'Contains the result for an individual record from a <a>PutRecordBatch</a> request. If the record is successfully added to your delivery stream, it receives a record ID. If the record fails to be added to your delivery stream, the result includes an error code and an error message.',
)

export type PutRecordBatchResponseEntrySchema = typeof PutRecordBatchResponseEntrySchema.infer

export const PutRecordBatchResponseEntryListSchema = type(
  type(PutRecordBatchResponseEntrySchema).array(),
).and(type('1 <= unknown[] <= 500'))

export type PutRecordBatchResponseEntryListSchema =
  typeof PutRecordBatchResponseEntryListSchema.infer

export const PutRecordBatchOutputSchema = type({
  FailedPutCount: type(NonNegativeIntegerObjectSchema).and(
    type('unknown').describe(
      'The number of records that might have failed processing. This number might be greater than 0 even if the <a>PutRecordBatch</a> call succeeds. Check <code>FailedPutCount</code> to determine whether there are records that you need to resend.',
    ),
  ),
  'Encrypted?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Indicates whether server-side encryption (SSE) was enabled during this operation.',
    ),
  ),
  RequestResponses: type(PutRecordBatchResponseEntryListSchema).and(
    type('unknown').describe(
      'The results array. For each record, the index of the response element is the same as the index used in the request array.',
    ),
  ),
})

export type PutRecordBatchOutputSchema = typeof PutRecordBatchOutputSchema.infer

export const PutRecordBatchRequestEntryListSchema = type(type(RecordSchema).array()).and(
  type('1 <= unknown[] <= 500'),
)

export type PutRecordBatchRequestEntryListSchema = typeof PutRecordBatchRequestEntryListSchema.infer

export const PutRecordBatchInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  Records: type(PutRecordBatchRequestEntryListSchema).and(
    type('unknown').describe('One or more records.'),
  ),
})

export type PutRecordBatchInputSchema = typeof PutRecordBatchInputSchema.infer

export const StartDeliveryStreamEncryptionOutputSchema = type({})

export type StartDeliveryStreamEncryptionOutputSchema =
  typeof StartDeliveryStreamEncryptionOutputSchema.infer

export const StartDeliveryStreamEncryptionInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe(
      'The name of the delivery stream for which you want to enable server-side encryption (SSE).',
    ),
  ),
  'DeliveryStreamEncryptionConfigurationInput?': type(
    DeliveryStreamEncryptionConfigurationInputSchema,
  ).and(
    type('unknown').describe(
      'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
    ),
  ),
})

export type StartDeliveryStreamEncryptionInputSchema =
  typeof StartDeliveryStreamEncryptionInputSchema.infer

export const StopDeliveryStreamEncryptionOutputSchema = type({})

export type StopDeliveryStreamEncryptionOutputSchema =
  typeof StopDeliveryStreamEncryptionOutputSchema.infer

export const StopDeliveryStreamEncryptionInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe(
      'The name of the delivery stream for which you want to disable server-side encryption (SSE).',
    ),
  ),
})

export type StopDeliveryStreamEncryptionInputSchema =
  typeof StopDeliveryStreamEncryptionInputSchema.infer

export const TagDeliveryStreamOutputSchema = type({})

export type TagDeliveryStreamOutputSchema = typeof TagDeliveryStreamOutputSchema.infer

export const TagDeliveryStreamInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream to which you want to add the tags.'),
  ),
  Tags: type(TagDeliveryStreamInputTagListSchema).and(
    type('unknown').describe('A set of key-value pairs to use to create the tags.'),
  ),
})

export type TagDeliveryStreamInputSchema = typeof TagDeliveryStreamInputSchema.infer

export const UntagDeliveryStreamOutputSchema = type({})

export type UntagDeliveryStreamOutputSchema = typeof UntagDeliveryStreamOutputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const UntagDeliveryStreamInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of tag keys. Each corresponding tag is removed from the delivery stream.',
    ),
  ),
})

export type UntagDeliveryStreamInputSchema = typeof UntagDeliveryStreamInputSchema.infer

export const UpdateDestinationOutputSchema = type({})

export type UpdateDestinationOutputSchema = typeof UpdateDestinationOutputSchema.infer

export const S3DestinationUpdateSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'BucketARN?': type(BucketARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'ErrorOutputPrefix?': type(ErrorOutputPrefixSchema).and(
    type('unknown').describe(
      'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'BufferingHints?': type(BufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
    ),
  ),
  'CompressionFormat?': type(CompressionFormatSchema).and(
    type('unknown').describe(
      '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration. If no value is specified, the default is no encryption.',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes an update for a destination in Amazon S3.')

export type S3DestinationUpdateSchema = typeof S3DestinationUpdateSchema.infer

export const ExtendedS3DestinationUpdateSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'BucketARN?': type(BucketARNSchema).and(
    type('unknown').describe(
      'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe(
      'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'ErrorOutputPrefix?': type(ErrorOutputPrefixSchema).and(
    type('unknown').describe(
      'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
    ),
  ),
  'BufferingHints?': type(BufferingHintsSchema).and(
    type('unknown').describe('The buffering option.'),
  ),
  'CompressionFormat?': type(CompressionFormatSchema).and(
    type('unknown').describe(
      'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>. ',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'The encryption configuration. If no value is specified, the default is no encryption.',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'S3BackupMode?': type(S3BackupModeSchema).and(
    type('unknown').describe(
      "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
    ),
  ),
  'S3BackupUpdate?': type(S3DestinationUpdateSchema).and(
    type('unknown').describe('The Amazon S3 destination for backup.'),
  ),
  'DataFormatConversionConfiguration?': type(DataFormatConversionConfigurationSchema).and(
    type('unknown').describe(
      'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
    ),
  ),
  'DynamicPartitioningConfiguration?': type(DynamicPartitioningConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
    ),
  ),
}).describe('Describes an update for a destination in Amazon S3.')

export type ExtendedS3DestinationUpdateSchema = typeof ExtendedS3DestinationUpdateSchema.infer

export const RedshiftDestinationUpdateSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'ClusterJDBCURL?': type(ClusterJDBCURLSchema).and(
    type('unknown').describe('The database connection string.'),
  ),
  'CopyCommand?': type(CopyCommandSchema).and(
    type('unknown').describe('The <code>COPY</code> command.'),
  ),
  'Username?': type(UsernameSchema).and(type('unknown').describe('The name of the user.')),
  'Password?': type(PasswordSchema).and(type('unknown').describe('The user password.')),
  'RetryOptions?': type(RedshiftRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
    ),
  ),
  'S3Update?': type(S3DestinationUpdateSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 destination.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationUpdate.S3Update</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
    ),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'S3BackupMode?': type(RedshiftS3BackupModeSchema).and(
    type('unknown').describe(
      "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
    ),
  ),
  'S3BackupUpdate?': type(S3DestinationUpdateSchema).and(
    type('unknown').describe('The Amazon S3 destination for backup.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes an update for a destination in Amazon Redshift.')

export type RedshiftDestinationUpdateSchema = typeof RedshiftDestinationUpdateSchema.infer

export const ElasticsearchDestinationUpdateSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
    ),
  ),
  'DomainARN?': type(ElasticsearchDomainARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the IAM role specified in <code>RoleARN</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
    ),
  ),
  'ClusterEndpoint?': type(ElasticsearchClusterEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
    ),
  ),
  'IndexName?': type(ElasticsearchIndexNameSchema).and(
    type('unknown').describe('The Elasticsearch index name.'),
  ),
  'TypeName?': type(ElasticsearchTypeNameSchema).and(
    type('unknown').describe(
      '<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime.</p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for <code>TypeName</code>. </p>',
    ),
  ),
  'IndexRotationPeriod?': type(ElasticsearchIndexRotationPeriodSchema).and(
    type('unknown').describe(
      'The Elasticsearch index rotation period. Index rotation appends a timestamp to <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. Default value is <code>OneDay</code>.',
    ),
  ),
  'BufferingHints?': type(ElasticsearchBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options. If no value is specified, <code>ElasticsearchBufferingHints</code> object default values are used. ',
    ),
  ),
  'RetryOptions?': type(ElasticsearchRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
    ),
  ),
  'S3Update?': type(S3DestinationUpdateSchema).and(
    type('unknown').describe('The Amazon S3 destination.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes an update for a destination in Amazon ES.')

export type ElasticsearchDestinationUpdateSchema = typeof ElasticsearchDestinationUpdateSchema.infer

export const AmazonopensearchserviceDestinationUpdateSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents. ',
    ),
  ),
  'DomainARN?': type(AmazonopensearchserviceDomainARNSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeDomain, DescribeDomains, and DescribeDomainConfig after assuming the IAM role specified in RoleARN.',
    ),
  ),
  'ClusterEndpoint?': type(AmazonopensearchserviceClusterEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
    ),
  ),
  'IndexName?': type(AmazonopensearchserviceIndexNameSchema).and(
    type('unknown').describe('The Amazon OpenSearch Service index name.'),
  ),
  'TypeName?': type(AmazonopensearchserviceTypeNameSchema).and(
    type('unknown').describe(
      '<p>The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime. </p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for TypeName. </p>',
    ),
  ),
  'IndexRotationPeriod?': type(AmazonopensearchserviceIndexRotationPeriodSchema).and(
    type('unknown').describe(
      'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to IndexName to facilitate the expiration of old data.',
    ),
  ),
  'BufferingHints?': type(AmazonopensearchserviceBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used. ',
    ),
  ),
  'RetryOptions?': type(AmazonopensearchserviceRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
    ),
  ),
  'S3Update?': S3DestinationUpdateSchema,
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
}).describe('Describes an update for a destination in Amazon OpenSearch Service.')

export type AmazonopensearchserviceDestinationUpdateSchema =
  typeof AmazonopensearchserviceDestinationUpdateSchema.infer

export const SplunkDestinationUpdateSchema = type({
  'HECEndpoint?': type(HECEndpointSchema).and(
    type('unknown').describe(
      'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
    ),
  ),
  'HECEndpointType?': type(HECEndpointTypeSchema).and(
    type('unknown').describe('This type can be either "Raw" or "Event."'),
  ),
  'HECToken?': type(HECTokenSchema).and(
    type('unknown').describe(
      'A GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
    ),
  ),
  'HECAcknowledgmentTimeoutInSeconds?': type(HECAcknowledgmentTimeoutInSecondsSchema).and(
    type('unknown').describe(
      'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
    ),
  ),
  'RetryOptions?': type(SplunkRetryOptionsSchema).and(
    type('unknown').describe(
      "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
    ),
  ),
  'S3BackupMode?': type(SplunkS3BackupModeSchema).and(
    type('unknown').describe(
      "<p>Specifies how you want Kinesis Data Firehose to back up documents to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
    ),
  ),
  'S3Update?': type(S3DestinationUpdateSchema).and(
    type('unknown').describe('Your update to the configuration of the backup Amazon S3 location.'),
  ),
  'ProcessingConfiguration?': type(ProcessingConfigurationSchema).and(
    type('unknown').describe('The data processing configuration.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe('The Amazon CloudWatch logging options for your delivery stream.'),
  ),
}).describe('Describes an update for a destination in Splunk.')

export type SplunkDestinationUpdateSchema = typeof SplunkDestinationUpdateSchema.infer

export const HttpEndpointDestinationUpdateSchema = type({
  'EndpointConfiguration?': type(HttpEndpointConfigurationSchema).and(
    type('unknown').describe('Describes the configuration of the HTTP endpoint destination.'),
  ),
  'BufferingHints?': type(HttpEndpointBufferingHintsSchema).and(
    type('unknown').describe(
      'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
    ),
  ),
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
  'RequestConfiguration?': type(HttpEndpointRequestConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the request sent to the HTTP endpoint specified as the destination.',
    ),
  ),
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
    ),
  ),
  'RetryOptions?': type(HttpEndpointRetryOptionsSchema).and(
    type('unknown').describe(
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
    ),
  ),
  'S3BackupMode?': type(HttpEndpointS3BackupModeSchema).and(
    type('unknown').describe(
      'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
    ),
  ),
  'S3Update?': S3DestinationUpdateSchema,
}).describe('Updates the specified HTTP endpoint destination.')

export type HttpEndpointDestinationUpdateSchema = typeof HttpEndpointDestinationUpdateSchema.infer

export const AmazonOpenSearchServerlessDestinationUpdateSchema = type({
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
    ),
  ),
  'CollectionEndpoint?': type(AmazonOpenSearchServerlessCollectionEndpointSchema).and(
    type('unknown').describe(
      'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  'IndexName?': type(AmazonOpenSearchServerlessIndexNameSchema).and(
    type('unknown').describe('The Serverless offering for Amazon OpenSearch Service index name.'),
  ),
  'BufferingHints?': type(AmazonOpenSearchServerlessBufferingHintsSchema).and(
    type('unknown').describe(
      'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used.',
    ),
  ),
  'RetryOptions?': type(AmazonOpenSearchServerlessRetryOptionsSchema).and(
    type('unknown').describe(
      'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
    ),
  ),
  'S3Update?': S3DestinationUpdateSchema,
  'ProcessingConfiguration?': ProcessingConfigurationSchema,
  'CloudWatchLoggingOptions?': CloudWatchLoggingOptionsSchema,
}).describe(
  'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
)

export type AmazonOpenSearchServerlessDestinationUpdateSchema =
  typeof AmazonOpenSearchServerlessDestinationUpdateSchema.infer

export const UpdateDestinationInputSchema = type({
  DeliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The name of the delivery stream.'),
  ),
  CurrentDeliveryStreamVersionId: type(DeliveryStreamVersionIdSchema).and(
    type('unknown').describe(
      'Obtain this value from the <code>VersionId</code> result of <a>DeliveryStreamDescription</a>. This value is required, and helps the service perform conditional operations. For example, if there is an interleaving update and this value is null, then the update destination fails. After the update is successful, the <code>VersionId</code> value is updated. The service then performs a merge of the old configuration with the new configuration.',
    ),
  ),
  DestinationId: type(DestinationIdSchema).and(
    type('unknown').describe('The ID of the destination.'),
  ),
  'S3DestinationUpdate?': type(S3DestinationUpdateSchema).and(
    type('unknown').describe('[Deprecated] Describes an update for a destination in Amazon S3.'),
  ),
  'ExtendedS3DestinationUpdate?': type(ExtendedS3DestinationUpdateSchema).and(
    type('unknown').describe('Describes an update for a destination in Amazon S3.'),
  ),
  'RedshiftDestinationUpdate?': type(RedshiftDestinationUpdateSchema).and(
    type('unknown').describe('Describes an update for a destination in Amazon Redshift.'),
  ),
  'ElasticsearchDestinationUpdate?': type(ElasticsearchDestinationUpdateSchema).and(
    type('unknown').describe('Describes an update for a destination in Amazon ES.'),
  ),
  'AmazonopensearchserviceDestinationUpdate?': type(
    AmazonopensearchserviceDestinationUpdateSchema,
  ).and(
    type('unknown').describe('Describes an update for a destination in Amazon OpenSearch Service.'),
  ),
  'SplunkDestinationUpdate?': type(SplunkDestinationUpdateSchema).and(
    type('unknown').describe('Describes an update for a destination in Splunk.'),
  ),
  'HttpEndpointDestinationUpdate?': type(HttpEndpointDestinationUpdateSchema).and(
    type('unknown').describe('Describes an update to the specified HTTP endpoint destination.'),
  ),
  'AmazonOpenSearchServerlessDestinationUpdate?': type(
    AmazonOpenSearchServerlessDestinationUpdateSchema,
  ).and(
    type('unknown').describe(
      'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
})

export type UpdateDestinationInputSchema = typeof UpdateDestinationInputSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationExceptionSchema =
  typeof ConcurrentModificationExceptionSchema.infer

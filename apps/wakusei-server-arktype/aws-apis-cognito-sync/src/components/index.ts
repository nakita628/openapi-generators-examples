import { type } from 'arktype'

export const IdentityPoolIdSchema = type('string')
  .and(/[\w-]+:[0-9a-f-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type IdentityPoolIdSchema = typeof IdentityPoolIdSchema.infer

export const BulkPublishResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
    ),
  ),
}).describe('The output for the BulkPublish operation.')

export type BulkPublishResponseSchema = typeof BulkPublishResponseSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown')

export type NotAuthorizedExceptionSchema = typeof NotAuthorizedExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterExceptionSchema = typeof InvalidParameterExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorExceptionSchema = typeof InternalErrorExceptionSchema.infer

export const DuplicateRequestExceptionSchema = type('unknown')

export type DuplicateRequestExceptionSchema = typeof DuplicateRequestExceptionSchema.infer

export const AlreadyStreamedExceptionSchema = type('unknown')

export type AlreadyStreamedExceptionSchema = typeof AlreadyStreamedExceptionSchema.infer

export const IdentityIdSchema = type('string')
  .and(/[\w-]+:[0-9a-f-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type IdentityIdSchema = typeof IdentityIdSchema.infer

export const DatasetNameSchema = type('string')
  .and(/[a-zA-Z0-9_.:-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DatasetNameSchema = typeof DatasetNameSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateSchema = typeof DateSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const DatasetSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
    ),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe(
      "A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-' (dash), and '.' (dot).",
    ),
  ),
  'CreationDate?': type(DateSchema).and(
    type('unknown').describe('Date on which the dataset was created.'),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('Date when the dataset was last modified.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The device that made the last change to this dataset.'),
  ),
  'DataStorage?': type(LongSchema).and(
    type('unknown').describe('Total size in bytes of the records in this dataset.'),
  ),
  'NumRecords?': type(LongSchema).and(
    type('unknown').describe('Number of records in this dataset.'),
  ),
}).describe(
  "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
)

export type DatasetSchema = typeof DatasetSchema.infer

export const DeleteDatasetResponseSchema = type({
  'Dataset?': type(DatasetSchema).and(
    type('unknown').describe(
      "A collection of data for an identity pool. An identity pool can have multiple datasets. A dataset is per identity and can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
    ),
  ),
}).describe('Response to a successful DeleteDataset request.')

export type DeleteDatasetResponseSchema = typeof DeleteDatasetResponseSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictExceptionSchema = typeof ResourceConflictExceptionSchema.infer

export const DescribeDatasetResponseSchema = type({
  'Dataset?': type(DatasetSchema).and(
    type('unknown').describe(
      "Meta data for a collection of data for an identity. An identity can have multiple datasets. A dataset can be general or associated with a particular entity in an application (like a saved game). Datasets are automatically created if they don't exist. Data is synced by dataset, and a dataset can hold up to 1MB of key-value pairs.",
    ),
  ),
}).describe('Response to a successful DescribeDataset request.')

export type DescribeDatasetResponseSchema = typeof DescribeDatasetResponseSchema.infer

export const IdentityPoolUsageSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
    ),
  ),
  'SyncSessionsCount?': type(LongSchema).and(
    type('unknown').describe('Number of sync sessions for the identity pool.'),
  ),
  'DataStorage?': type(LongSchema).and(
    type('unknown').describe('Data storage information for the identity pool.'),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('Date on which the identity pool was last modified.'),
  ),
}).describe('Usage information for the identity pool.')

export type IdentityPoolUsageSchema = typeof IdentityPoolUsageSchema.infer

export const DescribeIdentityPoolUsageResponseSchema = type({
  'IdentityPoolUsage?': type(IdentityPoolUsageSchema).and(
    type('unknown').describe('Information about the usage of the identity pool.'),
  ),
}).describe('Response to a successful DescribeIdentityPoolUsage request.')

export type DescribeIdentityPoolUsageResponseSchema =
  typeof DescribeIdentityPoolUsageResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const IdentityUsageSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
    ),
  ),
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('Date on which the identity was last modified.'),
  ),
  'DatasetCount?': type(IntegerSchema).and(
    type('unknown').describe('Number of datasets for the identity.'),
  ),
  'DataStorage?': type(LongSchema).and(
    type('unknown').describe('Total data storage for this identity.'),
  ),
}).describe('Usage information for the identity.')

export type IdentityUsageSchema = typeof IdentityUsageSchema.infer

export const DescribeIdentityUsageResponseSchema = type({
  'IdentityUsage?': type(IdentityUsageSchema).and(
    type('unknown').describe('Usage information for the identity.'),
  ),
}).describe('The response to a successful DescribeIdentityUsage request.')

export type DescribeIdentityUsageResponseSchema = typeof DescribeIdentityUsageResponseSchema.infer

export const BulkPublishStatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'FAILED' | 'SUCCEEDED'",
)

export type BulkPublishStatusSchema = typeof BulkPublishStatusSchema.infer

export const GetBulkPublishDetailsResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito. GUID generation is unique within a region.',
    ),
  ),
  'BulkPublishStartTime?': type(DateSchema).and(
    type('unknown').describe('The date/time at which the last bulk publish was initiated.'),
  ),
  'BulkPublishCompleteTime?': type(DateSchema).and(
    type('unknown').describe(
      'If BulkPublishStatus is SUCCEEDED, the time the last bulk publish operation completed.',
    ),
  ),
  'BulkPublishStatus?': type(BulkPublishStatusSchema).and(
    type('unknown').describe(
      'Status of the last bulk publish operation, valid values are: <p>NOT_STARTED - No bulk publish has been requested for this identity pool</p> <p>IN_PROGRESS - Data is being published to the configured stream</p> <p>SUCCEEDED - All data for the identity pool has been published to the configured stream</p> <p>FAILED - Some portion of the data has failed to publish, check FailureMessage for the cause.</p>',
    ),
  ),
  'FailureMessage?': type(StringSchema).and(
    type('unknown').describe(
      'If BulkPublishStatus is FAILED this field will contain the error message that caused the bulk publish to fail.',
    ),
  ),
}).describe('The output for the GetBulkPublishDetails operation.')

export type GetBulkPublishDetailsResponseSchema = typeof GetBulkPublishDetailsResponseSchema.infer

export const LambdaFunctionArnSchema = type('string')

export type LambdaFunctionArnSchema = typeof LambdaFunctionArnSchema.infer

export const EventsSchema = type({ '[string]': LambdaFunctionArnSchema })

export type EventsSchema = typeof EventsSchema.infer

export const GetCognitoEventsResponseSchema = type({
  'Events?': type(EventsSchema).and(
    type('unknown').describe('The Cognito Events returned from the GetCognitoEvents request'),
  ),
}).describe('The response from the GetCognitoEvents request')

export type GetCognitoEventsResponseSchema = typeof GetCognitoEventsResponseSchema.infer

export const ApplicationArnSchema = type('string').and(
  /arn:aws:sns:[-0-9a-z]+:\d+:app\/[A-Z_]+\/[a-zA-Z0-9_.-]+/,
)

export type ApplicationArnSchema = typeof ApplicationArnSchema.infer

export const ApplicationArnListSchema = type(ApplicationArnSchema).array()

export type ApplicationArnListSchema = typeof ApplicationArnListSchema.infer

export const AssumeRoleArnSchema = type('string')
  .and(/arn:aws:iam::\d+:role\/.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AssumeRoleArnSchema = typeof AssumeRoleArnSchema.infer

export const PushSyncSchema = type({
  'ApplicationArns?': type(ApplicationArnListSchema).and(
    type('unknown').describe(
      'List of SNS platform application ARNs that could be used by clients.',
    ),
  ),
  'RoleArn?': type(AssumeRoleArnSchema).and(
    type('unknown').describe(
      'A role configured to allow Cognito to call SNS on behalf of the developer.',
    ),
  ),
}).describe('Configuration options to be applied to the identity pool.')

export type PushSyncSchema = typeof PushSyncSchema.infer

export const StreamNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StreamNameSchema = typeof StreamNameSchema.infer

export const StreamingStatusSchema = type("'ENABLED' | 'DISABLED'")

export type StreamingStatusSchema = typeof StreamingStatusSchema.infer

export const CognitoStreamsSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
    ),
  ),
  'RoleArn?': type(AssumeRoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
    ),
  ),
  'StreamingStatus?': type(StreamingStatusSchema).and(
    type('unknown').describe(
      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
    ),
  ),
}).describe('Configuration options for configure Cognito streams.')

export type CognitoStreamsSchema = typeof CognitoStreamsSchema.infer

export const GetIdentityPoolConfigurationResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
    ),
  ),
  'PushSync?': type(PushSyncSchema).and(
    type('unknown').describe('Options to apply to this identity pool for push synchronization.'),
  ),
  'CognitoStreams?': type(CognitoStreamsSchema).and(
    type('unknown').describe('Options to apply to this identity pool for Amazon Cognito streams.'),
  ),
}).describe('The output for the GetIdentityPoolConfiguration operation.')

export type GetIdentityPoolConfigurationResponseSchema =
  typeof GetIdentityPoolConfigurationResponseSchema.infer

export const DatasetListSchema = type(DatasetSchema).array()

export type DatasetListSchema = typeof DatasetListSchema.infer

export const ListDatasetsResponseSchema = type({
  'Datasets?': type(DatasetListSchema).and(type('unknown').describe('A set of datasets.')),
  'Count?': type(IntegerSchema).and(type('unknown').describe('Number of datasets returned.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token for obtaining the next page of results.'),
  ),
}).describe('Returned for a successful ListDatasets request.')

export type ListDatasetsResponseSchema = typeof ListDatasetsResponseSchema.infer

export const IdentityPoolUsageListSchema = type(IdentityPoolUsageSchema).array()

export type IdentityPoolUsageListSchema = typeof IdentityPoolUsageListSchema.infer

export const ListIdentityPoolUsageResponseSchema = type({
  'IdentityPoolUsages?': type(IdentityPoolUsageListSchema).and(
    type('unknown').describe('Usage information for the identity pools.'),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of results to be returned.'),
  ),
  'Count?': type(IntegerSchema).and(
    type('unknown').describe('Total number of identities for the identity pool.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token for obtaining the next page of results.'),
  ),
}).describe('Returned for a successful ListIdentityPoolUsage request.')

export type ListIdentityPoolUsageResponseSchema = typeof ListIdentityPoolUsageResponseSchema.infer

export const RecordKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RecordKeySchema = typeof RecordKeySchema.infer

export const RecordValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1048575 || ctx.mustBe('at most 1048575 characters'),
)

export type RecordValueSchema = typeof RecordValueSchema.infer

export const RecordSchema = type({
  'Key?': type(RecordKeySchema).and(type('unknown').describe('The key for the record.')),
  'Value?': type(RecordValueSchema).and(type('unknown').describe('The value for the record.')),
  'SyncCount?': type(LongSchema).and(
    type('unknown').describe('The server sync count for this record.'),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date on which the record was last modified.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user/device that made the last change to this record.'),
  ),
  'DeviceLastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The last modified date of the client device.'),
  ),
}).describe('The basic data structure of a dataset.')

export type RecordSchema = typeof RecordSchema.infer

export const RecordListSchema = type(RecordSchema).array()

export type RecordListSchema = typeof RecordListSchema.infer

export const MergedDatasetNameListSchema = type(StringSchema).array()

export type MergedDatasetNameListSchema = typeof MergedDatasetNameListSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const ListRecordsResponseSchema = type({
  'Records?': type(RecordListSchema).and(type('unknown').describe('A list of all records.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token for obtaining the next page of results.'),
  ),
  'Count?': type(IntegerSchema).and(type('unknown').describe('Total number of records.')),
  'DatasetSyncCount?': type(LongSchema).and(
    type('unknown').describe('Server sync count for this dataset.'),
  ),
  'LastModifiedBy?': type(StringSchema).and(
    type('unknown').describe('The user/device that made the last change to this record.'),
  ),
  'MergedDatasetNames?': type(MergedDatasetNameListSchema).and(
    type('unknown').describe('Names of merged datasets.'),
  ),
  'DatasetExists?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the dataset exists.'),
  ),
  'DatasetDeletedAfterRequestedSyncCount?': type(BooleanSchema).and(
    type('unknown').describe('A boolean value specifying whether to delete the dataset locally.'),
  ),
  'SyncSessionToken?': type(StringSchema).and(
    type('unknown').describe('A token containing a session ID, identity ID, and expiration.'),
  ),
}).describe('Returned for a successful ListRecordsRequest.')

export type ListRecordsResponseSchema = typeof ListRecordsResponseSchema.infer

export const DeviceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceIdSchema = typeof DeviceIdSchema.infer

export const RegisterDeviceResponseSchema = type({
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The unique ID generated for this device by Cognito.'),
  ),
}).describe('Response to a RegisterDevice request.')

export type RegisterDeviceResponseSchema = typeof RegisterDeviceResponseSchema.infer

export const InvalidConfigurationExceptionSchema = type('unknown')

export type InvalidConfigurationExceptionSchema = typeof InvalidConfigurationExceptionSchema.infer

export const SetIdentityPoolConfigurationResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by Amazon Cognito.',
    ),
  ),
  'PushSync?': type(PushSyncSchema).and(
    type('unknown').describe('Options to apply to this identity pool for push synchronization.'),
  ),
  'CognitoStreams?': type(CognitoStreamsSchema).and(
    type('unknown').describe('Options to apply to this identity pool for Amazon Cognito streams.'),
  ),
}).describe('The output for the SetIdentityPoolConfiguration operation')

export type SetIdentityPoolConfigurationResponseSchema =
  typeof SetIdentityPoolConfigurationResponseSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationExceptionSchema =
  typeof ConcurrentModificationExceptionSchema.infer

export const SubscribeToDatasetResponseSchema = type({}).describe(
  'Response to a SubscribeToDataset request.',
)

export type SubscribeToDatasetResponseSchema = typeof SubscribeToDatasetResponseSchema.infer

export const UnsubscribeFromDatasetResponseSchema = type({}).describe(
  'Response to an UnsubscribeFromDataset request.',
)

export type UnsubscribeFromDatasetResponseSchema = typeof UnsubscribeFromDatasetResponseSchema.infer

export const UpdateRecordsResponseSchema = type({
  'Records?': type(RecordListSchema).and(
    type('unknown').describe('A list of records that have been updated.'),
  ),
}).describe('Returned for a successful UpdateRecordsRequest.')

export type UpdateRecordsResponseSchema = typeof UpdateRecordsResponseSchema.infer

export const OperationSchema = type("'replace' | 'remove'")

export type OperationSchema = typeof OperationSchema.infer

export const RecordPatchSchema = type({
  Op: type(OperationSchema).and(
    type('unknown').describe('An operation, either replace or remove.'),
  ),
  Key: type(RecordKeySchema).and(
    type('unknown').describe('The key associated with the record patch.'),
  ),
  'Value?': type(RecordValueSchema).and(
    type('unknown').describe('The value associated with the record patch.'),
  ),
  SyncCount: type(LongSchema).and(
    type('unknown').describe('Last known server sync count for this record. Set to 0 if unknown.'),
  ),
  'DeviceLastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The last modified date of the client device.'),
  ),
}).describe('An update operation for a record.')

export type RecordPatchSchema = typeof RecordPatchSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const InvalidLambdaFunctionOutputExceptionSchema = type('unknown')

export type InvalidLambdaFunctionOutputExceptionSchema =
  typeof InvalidLambdaFunctionOutputExceptionSchema.infer

export const LambdaThrottledExceptionSchema = type('unknown')

export type LambdaThrottledExceptionSchema = typeof LambdaThrottledExceptionSchema.infer

export const BulkPublishRequestSchema = type({}).describe(
  'The input for the BulkPublish operation.',
)

export type BulkPublishRequestSchema = typeof BulkPublishRequestSchema.infer

export const ClientContextSchema = type('string')

export type ClientContextSchema = typeof ClientContextSchema.infer

export const CognitoEventTypeSchema = type('string')

export type CognitoEventTypeSchema = typeof CognitoEventTypeSchema.infer

export const DeleteDatasetRequestSchema = type({}).describe(
  'A request to delete the specific dataset.',
)

export type DeleteDatasetRequestSchema = typeof DeleteDatasetRequestSchema.infer

export const DescribeDatasetRequestSchema = type({}).describe(
  'A request for meta data about a dataset (creation date, number of records, size) by owner and dataset name.',
)

export type DescribeDatasetRequestSchema = typeof DescribeDatasetRequestSchema.infer

export const DescribeIdentityPoolUsageRequestSchema = type({}).describe(
  'A request for usage information about the identity pool.',
)

export type DescribeIdentityPoolUsageRequestSchema =
  typeof DescribeIdentityPoolUsageRequestSchema.infer

export const DescribeIdentityUsageRequestSchema = type({}).describe(
  'A request for information about the usage of an identity pool.',
)

export type DescribeIdentityUsageRequestSchema = typeof DescribeIdentityUsageRequestSchema.infer

export const GetBulkPublishDetailsRequestSchema = type({}).describe(
  'The input for the GetBulkPublishDetails operation.',
)

export type GetBulkPublishDetailsRequestSchema = typeof GetBulkPublishDetailsRequestSchema.infer

export const GetCognitoEventsRequestSchema = type({}).describe(
  'A request for a list of the configured Cognito Events',
)

export type GetCognitoEventsRequestSchema = typeof GetCognitoEventsRequestSchema.infer

export const GetIdentityPoolConfigurationRequestSchema = type({}).describe(
  'The input for the GetIdentityPoolConfiguration operation.',
)

export type GetIdentityPoolConfigurationRequestSchema =
  typeof GetIdentityPoolConfigurationRequestSchema.infer

export const IntegerStringSchema = type('number.integer')

export type IntegerStringSchema = typeof IntegerStringSchema.infer

export const ListDatasetsRequestSchema = type({}).describe(
  'Request for a list of datasets for an identity.',
)

export type ListDatasetsRequestSchema = typeof ListDatasetsRequestSchema.infer

export const ListIdentityPoolUsageRequestSchema = type({}).describe(
  'A request for usage information on an identity pool.',
)

export type ListIdentityPoolUsageRequestSchema = typeof ListIdentityPoolUsageRequestSchema.infer

export const SyncSessionTokenSchema = type('string')

export type SyncSessionTokenSchema = typeof SyncSessionTokenSchema.infer

export const ListRecordsRequestSchema = type({}).describe('A request for a list of records.')

export type ListRecordsRequestSchema = typeof ListRecordsRequestSchema.infer

export const PlatformSchema = type("'APNS' | 'APNS_SANDBOX' | 'GCM' | 'ADM'")

export type PlatformSchema = typeof PlatformSchema.infer

export const PushTokenSchema = type('string')

export type PushTokenSchema = typeof PushTokenSchema.infer

export const RecordPatchListSchema = type(RecordPatchSchema).array()

export type RecordPatchListSchema = typeof RecordPatchListSchema.infer

export const RegisterDeviceRequestSchema = type({
  Platform: type(PlatformSchema).and(
    type('unknown').describe('The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).'),
  ),
  Token: type(PushTokenSchema).and(type('unknown').describe('The push token.')),
}).describe('A request to RegisterDevice.')

export type RegisterDeviceRequestSchema = typeof RegisterDeviceRequestSchema.infer

export const SetCognitoEventsRequestSchema = type({
  Events: type(EventsSchema).and(type('unknown').describe('The events to configure')),
}).describe('<p>A request to configure Cognito Events"</p>"')

export type SetCognitoEventsRequestSchema = typeof SetCognitoEventsRequestSchema.infer

export const SetIdentityPoolConfigurationRequestSchema = type({
  'PushSync?': type(PushSyncSchema).and(
    type('unknown').describe('Options to apply to this identity pool for push synchronization.'),
  ),
  'CognitoStreams?': type(CognitoStreamsSchema).and(
    type('unknown').describe('Options to apply to this identity pool for Amazon Cognito streams.'),
  ),
}).describe('The input for the SetIdentityPoolConfiguration operation.')

export type SetIdentityPoolConfigurationRequestSchema =
  typeof SetIdentityPoolConfigurationRequestSchema.infer

export const SubscribeToDatasetRequestSchema = type({}).describe(
  'A request to SubscribeToDatasetRequest.',
)

export type SubscribeToDatasetRequestSchema = typeof SubscribeToDatasetRequestSchema.infer

export const UnsubscribeFromDatasetRequestSchema = type({}).describe(
  'A request to UnsubscribeFromDataset.',
)

export type UnsubscribeFromDatasetRequestSchema = typeof UnsubscribeFromDatasetRequestSchema.infer

export const UpdateRecordsRequestSchema = type({
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The unique ID generated for this device by Cognito.'),
  ),
  'RecordPatches?': type(RecordPatchListSchema).and(
    type('unknown').describe('A list of patch operations.'),
  ),
  SyncSessionToken: type(SyncSessionTokenSchema).and(
    type('unknown').describe(
      'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
    ),
  ),
}).describe(
  'A request to post updates to records or add and delete records for a dataset and user.',
)

export type UpdateRecordsRequestSchema = typeof UpdateRecordsRequestSchema.infer

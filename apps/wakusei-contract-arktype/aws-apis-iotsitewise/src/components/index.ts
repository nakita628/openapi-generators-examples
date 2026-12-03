import { type } from 'arktype'

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestExceptionSchema = typeof InvalidRequestExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsExceptionSchema = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureExceptionSchema = typeof InternalFailureExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const ConflictingOperationExceptionSchema = type('unknown')

export type ConflictingOperationExceptionSchema = typeof ConflictingOperationExceptionSchema.infer

export const IDSchema = type('string')
  .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type IDSchema = typeof IDSchema.infer

export const AssetErrorCodeSchema = type("'INTERNAL_FAILURE'")

export type AssetErrorCodeSchema = typeof AssetErrorCodeSchema.infer

export const AssetErrorMessageSchema = type('string')

export type AssetErrorMessageSchema = typeof AssetErrorMessageSchema.infer

export const AssetErrorDetailsSchema = type({
  assetId: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  code: type(AssetErrorCodeSchema).and(type('unknown').describe('The error code.')),
  message: type(AssetErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Contains error details for the requested associate project asset action.')

export type AssetErrorDetailsSchema = typeof AssetErrorDetailsSchema.infer

export const BatchAssociateProjectAssetsErrorsSchema = type(AssetErrorDetailsSchema).array()

export type BatchAssociateProjectAssetsErrorsSchema =
  typeof BatchAssociateProjectAssetsErrorsSchema.infer

export const BatchAssociateProjectAssetsResponseSchema = type({
  'errors?': type(BatchAssociateProjectAssetsErrorsSchema).and(
    type('unknown').describe('A list of associated error information, if any.'),
  ),
})

export type BatchAssociateProjectAssetsResponseSchema =
  typeof BatchAssociateProjectAssetsResponseSchema.infer

export const BatchDisassociateProjectAssetsErrorsSchema = type(AssetErrorDetailsSchema).array()

export type BatchDisassociateProjectAssetsErrorsSchema =
  typeof BatchDisassociateProjectAssetsErrorsSchema.infer

export const BatchDisassociateProjectAssetsResponseSchema = type({
  'errors?': type(BatchDisassociateProjectAssetsErrorsSchema).and(
    type('unknown').describe('A list of associated error information, if any.'),
  ),
})

export type BatchDisassociateProjectAssetsResponseSchema =
  typeof BatchDisassociateProjectAssetsResponseSchema.infer

export const BatchGetAssetPropertyAggregatesErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'AccessDeniedException'",
)

export type BatchGetAssetPropertyAggregatesErrorCodeSchema =
  typeof BatchGetAssetPropertyAggregatesErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessageSchema = typeof ErrorMessageSchema.infer

export const EntryIdSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EntryIdSchema = typeof EntryIdSchema.infer

export const BatchGetAssetPropertyAggregatesErrorEntrySchema = type({
  errorCode: type(BatchGetAssetPropertyAggregatesErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
}).describe(
  'Contains error information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
)

export type BatchGetAssetPropertyAggregatesErrorEntrySchema =
  typeof BatchGetAssetPropertyAggregatesErrorEntrySchema.infer

export const BatchGetAssetPropertyAggregatesErrorEntriesSchema = type(
  BatchGetAssetPropertyAggregatesErrorEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesErrorEntriesSchema =
  typeof BatchGetAssetPropertyAggregatesErrorEntriesSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const QualitySchema = type("'GOOD' | 'BAD' | 'UNCERTAIN'")

export type QualitySchema = typeof QualitySchema.infer

export const AggregatedDoubleValueSchema = type('number')

export type AggregatedDoubleValueSchema = typeof AggregatedDoubleValueSchema.infer

export const AggregatesSchema = type({
  'average?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe(
      'The average (mean) value of the time series over a time interval window.',
    ),
  ),
  'count?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe(
      'The count of data points in the time series over a time interval window.',
    ),
  ),
  'maximum?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe('The maximum value of the time series over a time interval window.'),
  ),
  'minimum?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe('The minimum value of the time series over a time interval window.'),
  ),
  'sum?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe('The sum of the time series over a time interval window.'),
  ),
  'standardDeviation?': type(AggregatedDoubleValueSchema).and(
    type('unknown').describe(
      'The standard deviation of the time series over a time interval window.',
    ),
  ),
}).describe('Contains the (pre-calculated) aggregate values for an asset property.')

export type AggregatesSchema = typeof AggregatesSchema.infer

export const AggregatedValueSchema = type({
  timestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the aggregating computations occurred, in Unix epoch time.'),
  ),
  'quality?': type(QualitySchema).and(
    type('unknown').describe('The quality of the aggregated data.'),
  ),
  value: type(AggregatesSchema).and(type('unknown').describe('The value of the aggregates.')),
}).describe(
  'Contains aggregated asset property values (for example, average, minimum, and maximum).',
)

export type AggregatedValueSchema = typeof AggregatedValueSchema.infer

export const AggregatedValuesSchema = type(AggregatedValueSchema).array()

export type AggregatedValuesSchema = typeof AggregatedValuesSchema.infer

export const BatchGetAssetPropertyAggregatesSuccessEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  aggregatedValues: type(AggregatedValuesSchema).and(
    type('unknown').describe(
      'The requested aggregated asset property values (for example, average, minimum, and maximum).',
    ),
  ),
}).describe(
  'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
)

export type BatchGetAssetPropertyAggregatesSuccessEntrySchema =
  typeof BatchGetAssetPropertyAggregatesSuccessEntrySchema.infer

export const BatchGetAssetPropertyAggregatesSuccessEntriesSchema = type(
  BatchGetAssetPropertyAggregatesSuccessEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesSuccessEntriesSchema =
  typeof BatchGetAssetPropertyAggregatesSuccessEntriesSchema.infer

export const BatchEntryCompletionStatusSchema = type("'SUCCESS' | 'ERROR'")

export type BatchEntryCompletionStatusSchema = typeof BatchEntryCompletionStatusSchema.infer

export const BatchGetAssetPropertyAggregatesErrorInfoSchema = type({
  errorCode: type(BatchGetAssetPropertyAggregatesErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the error occurred, in Unix epoch time.'),
  ),
}).describe(
  'Contains the error code and the timestamp for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
)

export type BatchGetAssetPropertyAggregatesErrorInfoSchema =
  typeof BatchGetAssetPropertyAggregatesErrorInfoSchema.infer

export const BatchGetAssetPropertyAggregatesSkippedEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  completionStatus: type(BatchEntryCompletionStatusSchema).and(
    type('unknown').describe(
      'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
    ),
  ),
  'errorInfo?': type(BatchGetAssetPropertyAggregatesErrorInfoSchema).and(
    type('unknown').describe('The error information, such as the error code and the timestamp.'),
  ),
}).describe(
  'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> request.',
)

export type BatchGetAssetPropertyAggregatesSkippedEntrySchema =
  typeof BatchGetAssetPropertyAggregatesSkippedEntrySchema.infer

export const BatchGetAssetPropertyAggregatesSkippedEntriesSchema = type(
  BatchGetAssetPropertyAggregatesSkippedEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesSkippedEntriesSchema =
  typeof BatchGetAssetPropertyAggregatesSkippedEntriesSchema.infer

export const NextTokenSchema = type('string')
  .and(/[A-Za-z0-9+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const BatchGetAssetPropertyAggregatesResponseSchema = type({
  errorEntries: type(BatchGetAssetPropertyAggregatesErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
  successEntries: type(BatchGetAssetPropertyAggregatesSuccessEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
    ),
  ),
  skippedEntries: type(BatchGetAssetPropertyAggregatesSkippedEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type BatchGetAssetPropertyAggregatesResponseSchema =
  typeof BatchGetAssetPropertyAggregatesResponseSchema.infer

export const AssetPropertyAliasSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AssetPropertyAliasSchema = typeof AssetPropertyAliasSchema.infer

export const AggregateTypeSchema = type(
  "'AVERAGE' | 'COUNT' | 'MAXIMUM' | 'MINIMUM' | 'SUM' | 'STANDARD_DEVIATION'",
)

export type AggregateTypeSchema = typeof AggregateTypeSchema.infer

export const AggregateTypesSchema = type(type(AggregateTypeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AggregateTypesSchema = typeof AggregateTypesSchema.infer

export const ResolutionSchema = type('string')
  .and(/1m|1h|1d/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))

export type ResolutionSchema = typeof ResolutionSchema.infer

export const QualitiesSchema = type(type(QualitySchema).array()).and(type('unknown[] == 1'))

export type QualitiesSchema = typeof QualitiesSchema.infer

export const TimeOrderingSchema = type("'ASCENDING' | 'DESCENDING'")

export type TimeOrderingSchema = typeof TimeOrderingSchema.infer

export const BatchGetAssetPropertyAggregatesEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  aggregateTypes: type(AggregateTypesSchema).and(
    type('unknown').describe('The data aggregating function.'),
  ),
  resolution: type(ResolutionSchema).and(
    type('unknown').describe('The time interval over which to aggregate data.'),
  ),
  startDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  endDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  'qualities?': type(QualitiesSchema).and(
    type('unknown').describe('The quality by which to filter asset data.'),
  ),
  'timeOrdering?': type(TimeOrderingSchema).and(
    type('unknown').describe(
      '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
    ),
  ),
}).describe(
  '<p>Contains information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
)

export type BatchGetAssetPropertyAggregatesEntrySchema =
  typeof BatchGetAssetPropertyAggregatesEntrySchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const BatchGetAssetPropertyValueErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'AccessDeniedException'",
)

export type BatchGetAssetPropertyValueErrorCodeSchema =
  typeof BatchGetAssetPropertyValueErrorCodeSchema.infer

export const BatchGetAssetPropertyValueErrorEntrySchema = type({
  errorCode: type(BatchGetAssetPropertyValueErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
}).describe(
  'Contains error information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
)

export type BatchGetAssetPropertyValueErrorEntrySchema =
  typeof BatchGetAssetPropertyValueErrorEntrySchema.infer

export const BatchGetAssetPropertyValueErrorEntriesSchema = type(
  BatchGetAssetPropertyValueErrorEntrySchema,
).array()

export type BatchGetAssetPropertyValueErrorEntriesSchema =
  typeof BatchGetAssetPropertyValueErrorEntriesSchema.infer

export const PropertyValueStringValueSchema = type('string')

export type PropertyValueStringValueSchema = typeof PropertyValueStringValueSchema.infer

export const PropertyValueIntegerValueSchema = type('number.integer')

export type PropertyValueIntegerValueSchema = typeof PropertyValueIntegerValueSchema.infer

export const PropertyValueDoubleValueSchema = type('number')

export type PropertyValueDoubleValueSchema = typeof PropertyValueDoubleValueSchema.infer

export const PropertyValueBooleanValueSchema = type('boolean')

export type PropertyValueBooleanValueSchema = typeof PropertyValueBooleanValueSchema.infer

export const VariantSchema = type({
  'stringValue?': type(PropertyValueStringValueSchema).and(
    type('unknown').describe('Asset property data of type string (sequence of characters).'),
  ),
  'integerValue?': type(PropertyValueIntegerValueSchema).and(
    type('unknown').describe('Asset property data of type integer (whole number).'),
  ),
  'doubleValue?': type(PropertyValueDoubleValueSchema).and(
    type('unknown').describe('Asset property data of type double (floating point number).'),
  ),
  'booleanValue?': type(PropertyValueBooleanValueSchema).and(
    type('unknown').describe('Asset property data of type Boolean (true or false).'),
  ),
}).describe('Contains an asset property value (of a single type only).')

export type VariantSchema = typeof VariantSchema.infer

export const TimeInSecondsSchema = type('number.integer >= 1 & number.integer <= 9223372036854774')

export type TimeInSecondsSchema = typeof TimeInSecondsSchema.infer

export const OffsetInNanosSchema = type('number.integer >= 0 & number.integer <= 999999999')

export type OffsetInNanosSchema = typeof OffsetInNanosSchema.infer

export const TimeInNanosSchema = type({
  timeInSeconds: type(TimeInSecondsSchema).and(
    type('unknown').describe(
      'The timestamp date, in seconds, in the Unix epoch format. Fractional nanosecond data is provided by <code>offsetInNanos</code>.',
    ),
  ),
  'offsetInNanos?': type(OffsetInNanosSchema).and(
    type('unknown').describe('The nanosecond offset from <code>timeInSeconds</code>.'),
  ),
}).describe('Contains a timestamp with optional nanosecond granularity.')

export type TimeInNanosSchema = typeof TimeInNanosSchema.infer

export const AssetPropertyValueSchema = type({
  value: type(VariantSchema).and(
    type('unknown').describe('The value of the asset property (see <code>Variant</code>).'),
  ),
  timestamp: type(TimeInNanosSchema).and(
    type('unknown').describe('The timestamp of the asset property value.'),
  ),
  'quality?': type(QualitySchema).and(
    type('unknown').describe('The quality of the asset property value.'),
  ),
}).describe('Contains asset property value information.')

export type AssetPropertyValueSchema = typeof AssetPropertyValueSchema.infer

export const BatchGetAssetPropertyValueSuccessEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetPropertyValue?': AssetPropertyValueSchema,
}).describe(
  'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
)

export type BatchGetAssetPropertyValueSuccessEntrySchema =
  typeof BatchGetAssetPropertyValueSuccessEntrySchema.infer

export const BatchGetAssetPropertyValueSuccessEntriesSchema = type(
  BatchGetAssetPropertyValueSuccessEntrySchema,
).array()

export type BatchGetAssetPropertyValueSuccessEntriesSchema =
  typeof BatchGetAssetPropertyValueSuccessEntriesSchema.infer

export const BatchGetAssetPropertyValueErrorInfoSchema = type({
  errorCode: type(BatchGetAssetPropertyValueErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the error occurred, in Unix epoch time.'),
  ),
}).describe('The error information, such as the error code and the timestamp.')

export type BatchGetAssetPropertyValueErrorInfoSchema =
  typeof BatchGetAssetPropertyValueErrorInfoSchema.infer

export const BatchGetAssetPropertyValueSkippedEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  completionStatus: type(BatchEntryCompletionStatusSchema).and(
    type('unknown').describe(
      'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
    ),
  ),
  'errorInfo?': type(BatchGetAssetPropertyValueErrorInfoSchema).and(
    type('unknown').describe('The error information, such as the error code and the timestamp.'),
  ),
}).describe(
  'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
)

export type BatchGetAssetPropertyValueSkippedEntrySchema =
  typeof BatchGetAssetPropertyValueSkippedEntrySchema.infer

export const BatchGetAssetPropertyValueSkippedEntriesSchema = type(
  BatchGetAssetPropertyValueSkippedEntrySchema,
).array()

export type BatchGetAssetPropertyValueSkippedEntriesSchema =
  typeof BatchGetAssetPropertyValueSkippedEntriesSchema.infer

export const BatchGetAssetPropertyValueResponseSchema = type({
  errorEntries: type(BatchGetAssetPropertyValueErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
  successEntries: type(BatchGetAssetPropertyValueSuccessEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
    ),
  ),
  skippedEntries: type(BatchGetAssetPropertyValueSkippedEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type BatchGetAssetPropertyValueResponseSchema =
  typeof BatchGetAssetPropertyValueResponseSchema.infer

export const BatchGetAssetPropertyValueEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Contains information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
)

export type BatchGetAssetPropertyValueEntrySchema =
  typeof BatchGetAssetPropertyValueEntrySchema.infer

export const BatchGetAssetPropertyValueHistoryErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'AccessDeniedException'",
)

export type BatchGetAssetPropertyValueHistoryErrorCodeSchema =
  typeof BatchGetAssetPropertyValueHistoryErrorCodeSchema.infer

export const BatchGetAssetPropertyValueHistoryErrorEntrySchema = type({
  errorCode: type(BatchGetAssetPropertyValueHistoryErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
}).describe(
  'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
)

export type BatchGetAssetPropertyValueHistoryErrorEntrySchema =
  typeof BatchGetAssetPropertyValueHistoryErrorEntrySchema.infer

export const BatchGetAssetPropertyValueHistoryErrorEntriesSchema = type(
  BatchGetAssetPropertyValueHistoryErrorEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistoryErrorEntriesSchema =
  typeof BatchGetAssetPropertyValueHistoryErrorEntriesSchema.infer

export const AssetPropertyValueHistorySchema = type(AssetPropertyValueSchema).array()

export type AssetPropertyValueHistorySchema = typeof AssetPropertyValueHistorySchema.infer

export const BatchGetAssetPropertyValueHistorySuccessEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  assetPropertyValueHistory: type(AssetPropertyValueHistorySchema).and(
    type('unknown').describe('The requested historical values for the specified asset property.'),
  ),
}).describe(
  'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.',
)

export type BatchGetAssetPropertyValueHistorySuccessEntrySchema =
  typeof BatchGetAssetPropertyValueHistorySuccessEntrySchema.infer

export const BatchGetAssetPropertyValueHistorySuccessEntriesSchema = type(
  BatchGetAssetPropertyValueHistorySuccessEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistorySuccessEntriesSchema =
  typeof BatchGetAssetPropertyValueHistorySuccessEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryErrorInfoSchema = type({
  errorCode: type(BatchGetAssetPropertyValueHistoryErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date the error occurred, in Unix epoch time.'),
  ),
}).describe('The error information, such as the error code and the timestamp.')

export type BatchGetAssetPropertyValueHistoryErrorInfoSchema =
  typeof BatchGetAssetPropertyValueHistoryErrorInfoSchema.infer

export const BatchGetAssetPropertyValueHistorySkippedEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  completionStatus: type(BatchEntryCompletionStatusSchema).and(
    type('unknown').describe(
      'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValueHistory.html">BatchGetAssetPropertyValueHistory</a> API.',
    ),
  ),
  'errorInfo?': type(BatchGetAssetPropertyValueHistoryErrorInfoSchema).and(
    type('unknown').describe('The error information, such as the error code and the timestamp.'),
  ),
}).describe(
  'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> request.',
)

export type BatchGetAssetPropertyValueHistorySkippedEntrySchema =
  typeof BatchGetAssetPropertyValueHistorySkippedEntrySchema.infer

export const BatchGetAssetPropertyValueHistorySkippedEntriesSchema = type(
  BatchGetAssetPropertyValueHistorySkippedEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistorySkippedEntriesSchema =
  typeof BatchGetAssetPropertyValueHistorySkippedEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryResponseSchema = type({
  errorEntries: type(BatchGetAssetPropertyValueHistoryErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
  successEntries: type(BatchGetAssetPropertyValueHistorySuccessEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
    ),
  ),
  skippedEntries: type(BatchGetAssetPropertyValueHistorySkippedEntriesSchema).and(
    type('unknown').describe(
      'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type BatchGetAssetPropertyValueHistoryResponseSchema =
  typeof BatchGetAssetPropertyValueHistoryResponseSchema.infer

export const BatchGetAssetPropertyValueHistoryEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the entry.')),
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'startDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  'endDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
    ),
  ),
  'qualities?': type(QualitiesSchema).and(
    type('unknown').describe('The quality by which to filter asset data.'),
  ),
  'timeOrdering?': type(TimeOrderingSchema).and(
    type('unknown').describe(
      '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
    ),
  ),
}).describe(
  '<p>Contains information for an asset property historical value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
)

export type BatchGetAssetPropertyValueHistoryEntrySchema =
  typeof BatchGetAssetPropertyValueHistoryEntrySchema.infer

export const BatchPutAssetPropertyValueErrorCodeSchema = type(
  "'ResourceNotFoundException' | 'InvalidRequestException' | 'InternalFailureException' | 'ServiceUnavailableException' | 'ThrottlingException' | 'LimitExceededException' | 'ConflictingOperationException' | 'TimestampOutOfRangeException' | 'AccessDeniedException'",
)

export type BatchPutAssetPropertyValueErrorCodeSchema =
  typeof BatchPutAssetPropertyValueErrorCodeSchema.infer

export const TimestampsSchema = type(TimeInNanosSchema).array()

export type TimestampsSchema = typeof TimestampsSchema.infer

export const BatchPutAssetPropertyErrorSchema = type({
  errorCode: type(BatchPutAssetPropertyValueErrorCodeSchema).and(
    type('unknown').describe('The error code.'),
  ),
  errorMessage: type(ErrorMessageSchema).and(
    type('unknown').describe('The associated error message.'),
  ),
  timestamps: type(TimestampsSchema).and(
    type('unknown').describe('A list of timestamps for each error, if any.'),
  ),
}).describe('Contains error information from updating a batch of asset property values.')

export type BatchPutAssetPropertyErrorSchema = typeof BatchPutAssetPropertyErrorSchema.infer

export const BatchPutAssetPropertyErrorsSchema = type(BatchPutAssetPropertyErrorSchema).array()

export type BatchPutAssetPropertyErrorsSchema = typeof BatchPutAssetPropertyErrorsSchema.infer

export const BatchPutAssetPropertyErrorEntrySchema = type({
  entryId: type(EntryIdSchema).and(type('unknown').describe('The ID of the failed entry.')),
  errors: type(BatchPutAssetPropertyErrorsSchema).and(
    type('unknown').describe('The list of update property value errors.'),
  ),
}).describe(
  'Contains error information for asset property value entries that are associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API.',
)

export type BatchPutAssetPropertyErrorEntrySchema =
  typeof BatchPutAssetPropertyErrorEntrySchema.infer

export const BatchPutAssetPropertyErrorEntriesSchema = type(
  BatchPutAssetPropertyErrorEntrySchema,
).array()

export type BatchPutAssetPropertyErrorEntriesSchema =
  typeof BatchPutAssetPropertyErrorEntriesSchema.infer

export const BatchPutAssetPropertyValueResponseSchema = type({
  errorEntries: type(BatchPutAssetPropertyErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of the errors (if any) associated with the batch put request. Each error entry contains the <code>entryId</code> of the entry that failed.',
    ),
  ),
})

export type BatchPutAssetPropertyValueResponseSchema =
  typeof BatchPutAssetPropertyValueResponseSchema.infer

export const AssetPropertyValuesSchema = type(AssetPropertyValueSchema).array()

export type AssetPropertyValuesSchema = typeof AssetPropertyValuesSchema.infer

export const PutAssetPropertyValueEntrySchema = type({
  entryId: type(EntryIdSchema).and(
    type('unknown').describe(
      'The user specified ID for the entry. You can use this ID to identify which entries failed.',
    ),
  ),
  'assetId?': type(IDSchema).and(type('unknown').describe('The ID of the asset to update.')),
  'propertyId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset property for this entry.'),
  ),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  propertyValues: type(AssetPropertyValuesSchema).and(
    type('unknown').describe(
      'The list of property values to upload. You can specify up to 10 <code>propertyValues</code> array elements. ',
    ),
  ),
}).describe(
  'Contains a list of value updates for an asset property in the list of asset entries consumed by the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API operation.',
)

export type PutAssetPropertyValueEntrySchema = typeof PutAssetPropertyValueEntrySchema.infer

export const ARNSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ARNSchema = typeof ARNSchema.infer

export const CreateAccessPolicyResponseSchema = type({
  accessPolicyId: type(IDSchema).and(type('unknown').describe('The ID of the access policy.')),
  accessPolicyArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
    ),
  ),
})

export type CreateAccessPolicyResponseSchema = typeof CreateAccessPolicyResponseSchema.infer

export const IdentityIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IdentityIdSchema = typeof IdentityIdSchema.infer

export const UserIdentitySchema = type({
  id: type(IdentityIdSchema).and(
    type('unknown').describe('The IAM Identity Center ID of the user.'),
  ),
}).describe('Contains information for a user identity in an access policy.')

export type UserIdentitySchema = typeof UserIdentitySchema.infer

export const GroupIdentitySchema = type({
  id: type(IdentityIdSchema).and(
    type('unknown').describe('The IAM Identity Center ID of the group.'),
  ),
}).describe('Contains information for a group identity in an access policy.')

export type GroupIdentitySchema = typeof GroupIdentitySchema.infer

export const IAMUserIdentitySchema = type({
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM user. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.</p> <note> <p>If you delete the IAM user, access policies that contain this identity include an empty <code>arn</code>. You can delete the access policy for the IAM user that no longer exists.</p> </note>',
    ),
  ),
}).describe('Contains information about an Identity and Access Management user.')

export type IAMUserIdentitySchema = typeof IAMUserIdentitySchema.infer

export const IAMRoleIdentitySchema = type({
  arn: type(ARNSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.',
    ),
  ),
}).describe(
  'Contains information about an Identity and Access Management role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>.',
)

export type IAMRoleIdentitySchema = typeof IAMRoleIdentitySchema.infer

export const PortalResourceSchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the portal.')),
}).describe('Identifies an IoT SiteWise Monitor portal.')

export type PortalResourceSchema = typeof PortalResourceSchema.infer

export const ProjectResourceSchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
}).describe('Identifies a specific IoT SiteWise Monitor project.')

export type ProjectResourceSchema = typeof ProjectResourceSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const AssetStateSchema = type("'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'FAILED'")

export type AssetStateSchema = typeof AssetStateSchema.infer

export const ErrorCodeSchema = type("'VALIDATION_ERROR' | 'INTERNAL_FAILURE'")

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const DetailedErrorCodeSchema = type(
  "'INCOMPATIBLE_COMPUTE_LOCATION' | 'INCOMPATIBLE_FORWARDING_CONFIGURATION'",
)

export type DetailedErrorCodeSchema = typeof DetailedErrorCodeSchema.infer

export const DetailedErrorMessageSchema = type('string')

export type DetailedErrorMessageSchema = typeof DetailedErrorMessageSchema.infer

export const DetailedErrorSchema = type({
  code: type(DetailedErrorCodeSchema).and(type('unknown').describe('The error code. ')),
  message: type(DetailedErrorMessageSchema).and(type('unknown').describe('The error message. ')),
}).describe('Contains detailed error information. ')

export type DetailedErrorSchema = typeof DetailedErrorSchema.infer

export const DetailedErrorsSchema = type(DetailedErrorSchema).array()

export type DetailedErrorsSchema = typeof DetailedErrorsSchema.infer

export const ErrorDetailsSchema = type({
  code: type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  message: type(ErrorMessageSchema).and(type('unknown').describe('The error message.')),
  'details?': type(DetailedErrorsSchema).and(
    type('unknown').describe(' A list of detailed errors. '),
  ),
}).describe('Contains the details of an IoT SiteWise error.')

export type ErrorDetailsSchema = typeof ErrorDetailsSchema.infer

export const AssetStatusSchema = type({
  state: type(AssetStateSchema).and(type('unknown').describe('The current status of the asset.')),
  'error?': type(ErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe(
  'Contains information about the current status of an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type AssetStatusSchema = typeof AssetStatusSchema.infer

export const CreateAssetResponseSchema = type({
  assetId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset. This ID uniquely identifies the asset within IoT SiteWise and can be used with other IoT SiteWise APIs.',
    ),
  ),
  assetArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The status of the asset, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type CreateAssetResponseSchema = typeof CreateAssetResponseSchema.infer

export const AssetModelStateSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'PROPAGATING' | 'DELETING' | 'FAILED'",
)

export type AssetModelStateSchema = typeof AssetModelStateSchema.infer

export const AssetModelStatusSchema = type({
  state: type(AssetModelStateSchema).and(
    type('unknown').describe('The current state of the asset model.'),
  ),
  'error?': type(ErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe(
  'Contains current status information for an asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type AssetModelStatusSchema = typeof AssetModelStatusSchema.infer

export const CreateAssetModelResponseSchema = type({
  assetModelId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset model. You can use this ID when you call other IoT SiteWise APIs.',
    ),
  ),
  assetModelArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
    ),
  ),
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The status of the asset model, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type CreateAssetModelResponseSchema = typeof CreateAssetModelResponseSchema.infer

export const NameSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type NameSchema = typeof NameSchema.infer

export const PropertyDataTypeSchema = type("'STRING' | 'INTEGER' | 'DOUBLE' | 'BOOLEAN' | 'STRUCT'")

export type PropertyDataTypeSchema = typeof PropertyDataTypeSchema.infer

export const PropertyUnitSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PropertyUnitSchema = typeof PropertyUnitSchema.infer

export const DefaultValueSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DefaultValueSchema = typeof DefaultValueSchema.infer

export const AttributeSchema = type({
  'defaultValue?': type(DefaultValueSchema).and(
    type('unknown').describe(
      'The default value of the asset model property attribute. All assets that you create from the asset model contain this attribute value. You can update an attribute\'s value after you create an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-attribute-values.html">Updating attribute values</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
}).describe(
  'Contains an asset attribute property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#attributes">Attributes</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type AttributeSchema = typeof AttributeSchema.infer

export const ForwardingConfigStateSchema = type("'DISABLED' | 'ENABLED'")

export type ForwardingConfigStateSchema = typeof ForwardingConfigStateSchema.infer

export const ForwardingConfigSchema = type({
  state: type(ForwardingConfigStateSchema).and(
    type('unknown').describe('The forwarding state for the given property. '),
  ),
}).describe('The forwarding configuration for a given property.')

export type ForwardingConfigSchema = typeof ForwardingConfigSchema.infer

export const MeasurementProcessingConfigSchema = type({
  forwardingConfig: type(ForwardingConfigSchema).and(
    type('unknown').describe('The forwarding configuration for the given measurement property. '),
  ),
}).describe(
  'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
)

export type MeasurementProcessingConfigSchema = typeof MeasurementProcessingConfigSchema.infer

export const MeasurementSchema = type({
  'processingConfig?': type(MeasurementProcessingConfigSchema).and(
    type('unknown').describe(
      'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
    ),
  ),
}).describe(
  'Contains an asset measurement property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#measurements">Measurements</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type MeasurementSchema = typeof MeasurementSchema.infer

export const ExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ExpressionSchema = typeof ExpressionSchema.infer

export const VariableNameSchema = type('string')
  .and(/^[a-z][a-z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type VariableNameSchema = typeof VariableNameSchema.infer

export const MacroSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MacroSchema = typeof MacroSchema.infer

export const VariableValueSchema = type({
  propertyId: type(MacroSchema).and(
    type('unknown').describe(
      "The ID of the property to use as the variable. You can use the property <code>name</code> if it's from the same asset model.",
    ),
  ),
  'hierarchyId?': type(MacroSchema).and(
    type('unknown').describe(
      '<p>The ID of the hierarchy to query for the property ID. You can use the hierarchy\'s name instead of the hierarchy\'s ID.</p> <p>You use a hierarchy ID instead of a model ID because you can have several hierarchies using the same model and therefore the same <code>propertyId</code>. For example, you might have separately grouped assets that come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
}).describe('Identifies a property value used in an expression.')

export type VariableValueSchema = typeof VariableValueSchema.infer

export const ExpressionVariableSchema = type({
  name: type(VariableNameSchema).and(
    type('unknown').describe('The friendly name of the variable to be used in the expression.'),
  ),
  value: type(VariableValueSchema).and(
    type('unknown').describe(
      'The variable that identifies an asset property from which to use values.',
    ),
  ),
}).describe('Contains expression variable information.')

export type ExpressionVariableSchema = typeof ExpressionVariableSchema.infer

export const ExpressionVariablesSchema = type(ExpressionVariableSchema).array()

export type ExpressionVariablesSchema = typeof ExpressionVariablesSchema.infer

export const ComputeLocationSchema = type("'EDGE' | 'CLOUD'")

export type ComputeLocationSchema = typeof ComputeLocationSchema.infer

export const TransformProcessingConfigSchema = type({
  computeLocation: type(ComputeLocationSchema).and(
    type('unknown').describe('The compute location for the given transform property. '),
  ),
  'forwardingConfig?': ForwardingConfigSchema,
}).describe(
  'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
)

export type TransformProcessingConfigSchema = typeof TransformProcessingConfigSchema.infer

export const TransformSchema = type({
  expression: type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The mathematical expression that defines the transformation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  variables: type(ExpressionVariablesSchema).and(
    type('unknown').describe('The list of variables used in the expression.'),
  ),
  'processingConfig?': type(TransformProcessingConfigSchema).and(
    type('unknown').describe(
      'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
    ),
  ),
}).describe(
  '<p>Contains an asset transform property. A transform is a one-to-one mapping of a property\'s data points from one form to another. For example, you can use a transform to convert a Celsius data stream to Fahrenheit by applying the transformation expression to each data point of the Celsius stream. A transform can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#transforms">Transforms</a> in the <i>IoT SiteWise User Guide</i>.</p>',
)

export type TransformSchema = typeof TransformSchema.infer

export const IntervalSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 23 || ctx.mustBe('at most 23 characters'))

export type IntervalSchema = typeof IntervalSchema.infer

export const OffsetSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type OffsetSchema = typeof OffsetSchema.infer

export const TumblingWindowSchema = type({
  interval: type(IntervalSchema).and(
    type('unknown').describe(
      '<p>The time interval for the tumbling window. The interval time must be between 1 minute and 1 week.</p> <p>IoT SiteWise computes the <code>1w</code> interval the end of Sunday at midnight each week (UTC), the <code>1d</code> interval at the end of each day at midnight (UTC), the <code>1h</code> interval at the end of each hour, and so on. </p> <p>When IoT SiteWise aggregates data points for metric computations, the start of each interval is exclusive and the end of each interval is inclusive. IoT SiteWise places the computed data point at the end of the interval.</p>',
    ),
  ),
  'offset?': type(OffsetSchema).and(
    type('unknown').describe(
      '<p>The offset for the tumbling window. The <code>offset</code> parameter accepts the following:</p> <ul> <li> <p>The offset time.</p> <p>For example, if you specify <code>18h</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The ISO 8601 format.</p> <p>For example, if you specify <code>PT18H</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The 24-hour clock.</p> <p>For example, if you specify <code>00:03:00</code> for <code>offset</code>, <code>5m</code> for <code>interval</code>, and you create the metric at 2 PM (UTC), you get the first aggregation result at 2:03 PM (UTC). You get the second aggregation result at 2:08 PM (UTC). </p> </li> <li> <p>The offset time zone.</p> <p>For example, if you specify <code>2021-07-23T18:00-08</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (PST), you get the first aggregation result at 6 PM (PST) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (PST), you get the first aggregation result at 6 PM (PST) the next day.</p> </li> </ul> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time window. You can use this window in metrics to aggregate data from properties and other assets.</p> <p>You can use <code>m</code>, <code>h</code>, <code>d</code>, and <code>w</code> when you specify an interval or offset. Note that <code>m</code> represents minutes, <code>h</code> represents hours, <code>d</code> represents days, and <code>w</code> represents weeks. You can also use <code>s</code> to represent seconds in <code>offset</code>.</p> <p>The <code>interval</code> and <code>offset</code> parameters support the <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a>. For example, <code>PT5S</code> represents 5 seconds, <code>PT5M</code> represents 5 minutes, and <code>PT5H</code> represents 5 hours.</p>',
)

export type TumblingWindowSchema = typeof TumblingWindowSchema.infer

export const MetricWindowSchema = type({
  'tumbling?': type(TumblingWindowSchema).and(
    type('unknown').describe('The tumbling time interval window.'),
  ),
}).describe(
  'Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).',
)

export type MetricWindowSchema = typeof MetricWindowSchema.infer

export const MetricProcessingConfigSchema = type({
  computeLocation: type(ComputeLocationSchema).and(
    type('unknown').describe('The compute location for the given metric property. '),
  ),
}).describe(
  'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
)

export type MetricProcessingConfigSchema = typeof MetricProcessingConfigSchema.infer

export const MetricSchema = type({
  expression: type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The mathematical expression that defines the metric aggregation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  variables: type(ExpressionVariablesSchema).and(
    type('unknown').describe('The list of variables used in the expression.'),
  ),
  window: type(MetricWindowSchema).and(
    type('unknown').describe(
      "The window (time interval) over which IoT SiteWise computes the metric's aggregation expression. IoT SiteWise computes one data point per <code>window</code>.",
    ),
  ),
  'processingConfig?': type(MetricProcessingConfigSchema).and(
    type('unknown').describe(
      'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
    ),
  ),
}).describe(
  '<p>Contains an asset metric property. With metrics, you can calculate aggregate functions, such as an average, maximum, or minimum, as specified through an expression. A metric maps several values to a single value (such as a sum).</p> <p>The maximum number of dependent/cascading variables used in any one metric calculation is 10. Therefore, a <i>root</i> metric can have up to 10 cascading metrics in its computational dependency tree. Additionally, a metric can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#metrics">Metrics</a> in the <i>IoT SiteWise User Guide</i>.</p>',
)

export type MetricSchema = typeof MetricSchema.infer

export const PropertyTypeSchema = type({
  'attribute?': type(AttributeSchema).and(
    type('unknown').describe(
      'Specifies an asset attribute property. An attribute generally contains static information, such as the serial number of an <a href="https://en.wikipedia.org/wiki/Internet_of_things#Industrial_applications">IIoT</a> wind turbine.',
    ),
  ),
  'measurement?': type(MeasurementSchema).and(
    type('unknown').describe(
      "Specifies an asset measurement property. A measurement represents a device's raw sensor data stream, such as timestamped temperature values or timestamped power values.",
    ),
  ),
  'transform?': type(TransformSchema).and(
    type('unknown').describe(
      "Specifies an asset transform property. A transform contains a mathematical expression that maps a property's data points from one form to another, such as a unit conversion from Celsius to Fahrenheit.",
    ),
  ),
  'metric?': type(MetricSchema).and(
    type('unknown').describe(
      'Specifies an asset metric property. A metric contains a mathematical expression that uses aggregate functions to process all input data points over a time interval and output a single data point, such as to calculate the average hourly temperature.',
    ),
  ),
}).describe(
  'Contains a property type, which can be one of <code>attribute</code>, <code>measurement</code>, <code>metric</code>, or <code>transform</code>.',
)

export type PropertyTypeSchema = typeof PropertyTypeSchema.infer

export const AssetModelPropertyDefinitionSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the property definition.')),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the property definition.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this property.</p>',
    ),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The data type of the structure for this property. This parameter is required on properties that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you define this property. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit of the property definition, such as <code>Newtons</code> or <code>RPM</code>.',
    ),
  ),
  type: type(PropertyTypeSchema).and(
    type('unknown').describe(
      'The property definition type (see <code>PropertyType</code>). You can only specify one type in a property definition.',
    ),
  ),
}).describe(
  'Contains an asset model property definition. This property definition is applied to all assets created from the asset model.',
)

export type AssetModelPropertyDefinitionSchema = typeof AssetModelPropertyDefinitionSchema.infer

export const AssetModelHierarchyDefinitionSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the asset model hierarchy definition (as specified in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation).',
    ),
  ),
  childAssetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of an asset model for this hierarchy.'),
  ),
}).describe(
  'Contains an asset model hierarchy used in asset model creation. An asset model hierarchy determines the kind (or type) of asset that can belong to a hierarchy.',
)

export type AssetModelHierarchyDefinitionSchema = typeof AssetModelHierarchyDefinitionSchema.infer

export const DescriptionSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DescriptionSchema = typeof DescriptionSchema.infer

export const AssetModelCompositeModelDefinitionSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the composite model.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the composite model.'),
  ),
  type: type(NameSchema).and(
    type('unknown').describe(
      'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
    ),
  ),
  'properties?': type('unknown').describe(
    'The asset property definitions for this composite model.',
  ),
}).describe(
  'Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.',
)

export type AssetModelCompositeModelDefinitionSchema =
  typeof AssetModelCompositeModelDefinitionSchema.infer

export const JobStatusSchema = type(
  "'PENDING' | 'CANCELLED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'COMPLETED_WITH_FAILURES'",
)

export type JobStatusSchema = typeof JobStatusSchema.infer

export const CreateBulkImportJobResponseSchema = type({
  jobId: type(IDSchema).and(type('unknown').describe('The ID of the job.')),
  jobName: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  jobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
    ),
  ),
})

export type CreateBulkImportJobResponseSchema = typeof CreateBulkImportJobResponseSchema.infer

export const BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type BucketSchema = typeof BucketSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const FileSchema = type({
  bucket: type(BucketSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket from which data is imported.'),
  ),
  key: type(StringSchema).and(
    type('unknown').describe(
      'The key of the Amazon S3 object that contains your data. Each object has a key that is a unique identifier. Each object has exactly one key.',
    ),
  ),
  'versionId?': type(StringSchema).and(
    type('unknown').describe(
      'The version ID to identify a specific version of the Amazon S3 object that contains your data.',
    ),
  ),
}).describe('The file in Amazon S3 where your data is saved. ')

export type FileSchema = typeof FileSchema.infer

export const ColumnNameSchema = type(
  "'ALIAS' | 'ASSET_ID' | 'PROPERTY_ID' | 'DATA_TYPE' | 'TIMESTAMP_SECONDS' | 'TIMESTAMP_NANO_OFFSET' | 'QUALITY' | 'VALUE'",
)

export type ColumnNameSchema = typeof ColumnNameSchema.infer

export const ColumnNamesSchema = type(ColumnNameSchema).array()

export type ColumnNamesSchema = typeof ColumnNamesSchema.infer

export const CsvSchema = type({
  'columnNames?': type(ColumnNamesSchema).and(
    type('unknown').describe('The column names specified in the .csv file.'),
  ),
}).describe('A .csv file.')

export type CsvSchema = typeof CsvSchema.infer

export const FileFormatSchema = type({
  'csv?': type(CsvSchema).and(type('unknown').describe('The .csv file format.')),
}).describe('The file format of the data.')

export type FileFormatSchema = typeof FileFormatSchema.infer

export const CreateDashboardResponseSchema = type({
  dashboardId: type(IDSchema).and(type('unknown').describe('The ID of the dashboard.')),
  dashboardArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
    ),
  ),
})

export type CreateDashboardResponseSchema = typeof CreateDashboardResponseSchema.infer

export const CreateGatewayResponseSchema = type({
  gatewayId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the gateway device. You can use this ID when you call other IoT SiteWise APIs.',
    ),
  ),
  gatewayArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
    ),
  ),
})

export type CreateGatewayResponseSchema = typeof CreateGatewayResponseSchema.infer

export const GreengrassSchema = type({
  groupArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Greengrass group. For more information about how to find a group\'s ARN, see <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/listgroups-get.html">ListGroups</a> and <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/getgroup-get.html">GetGroup</a> in the <i>IoT Greengrass API Reference</i>.',
    ),
  ),
}).describe(
  'Contains details for a gateway that runs on IoT Greengrass. To create a gateway that runs on IoT Greengrass, you must add the IoT SiteWise connector to a Greengrass group and deploy it. Your Greengrass group must also have permissions to upload data to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type GreengrassSchema = typeof GreengrassSchema.infer

export const CoreDeviceThingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CoreDeviceThingNameSchema = typeof CoreDeviceThingNameSchema.infer

export const GreengrassV2Schema = type({
  coreDeviceThingName: type(CoreDeviceThingNameSchema).and(
    type('unknown').describe('The name of the IoT thing for your IoT Greengrass V2 core device.'),
  ),
}).describe(
  'Contains details for a gateway that runs on IoT Greengrass V2. To create a gateway that runs on IoT Greengrass V2, you must deploy the IoT SiteWise Edge component to your gateway device. Your <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/device-service-role.html">Greengrass device role</a> must use the <code>AWSIoTSiteWiseEdgeAccess</code> policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/sw-gateways.html">Using IoT SiteWise at the edge</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type GreengrassV2Schema = typeof GreengrassV2Schema.infer

export const UrlSchema = type('string')
  .and(/^(http|https)\:\/\/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UrlSchema = typeof UrlSchema.infer

export const PortalStateSchema = type("'CREATING' | 'UPDATING' | 'DELETING' | 'ACTIVE' | 'FAILED'")

export type PortalStateSchema = typeof PortalStateSchema.infer

export const MonitorErrorCodeSchema = type(
  "'INTERNAL_FAILURE' | 'VALIDATION_ERROR' | 'LIMIT_EXCEEDED'",
)

export type MonitorErrorCodeSchema = typeof MonitorErrorCodeSchema.infer

export const MonitorErrorMessageSchema = type('string')

export type MonitorErrorMessageSchema = typeof MonitorErrorMessageSchema.infer

export const MonitorErrorDetailsSchema = type({
  'code?': type(MonitorErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'message?': type(MonitorErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Contains IoT SiteWise Monitor error details.')

export type MonitorErrorDetailsSchema = typeof MonitorErrorDetailsSchema.infer

export const PortalStatusSchema = type({
  state: type(PortalStateSchema).and(type('unknown').describe('The current state of the portal.')),
  'error?': type(MonitorErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe('Contains information about the current status of a portal.')

export type PortalStatusSchema = typeof PortalStatusSchema.infer

export const SSOApplicationIdSchema = type('string')
  .and(/^[!-~]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SSOApplicationIdSchema = typeof SSOApplicationIdSchema.infer

export const CreatePortalResponseSchema = type({
  portalId: type(IDSchema).and(type('unknown').describe('The ID of the created portal.')),
  portalArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
    ),
  ),
  portalStartUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
    ),
  ),
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The status of the portal, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
  ssoApplicationId: type(SSOApplicationIdSchema).and(
    type('unknown').describe(
      'The associated IAM Identity Center application ID, if the portal uses IAM Identity Center.',
    ),
  ),
})

export type CreatePortalResponseSchema = typeof CreatePortalResponseSchema.infer

export const ImageFileDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1500000 || ctx.mustBe('at most 1500000 characters'))

export type ImageFileDataSchema = typeof ImageFileDataSchema.infer

export const ImageFileTypeSchema = type("'PNG'")

export type ImageFileTypeSchema = typeof ImageFileTypeSchema.infer

export const CreateProjectResponseSchema = type({
  projectId: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
  projectArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
    ),
  ),
})

export type CreateProjectResponseSchema = typeof CreateProjectResponseSchema.infer

export const DeleteAccessPolicyResponseSchema = type({})

export type DeleteAccessPolicyResponseSchema = typeof DeleteAccessPolicyResponseSchema.infer

export const DeleteAssetResponseSchema = type({
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The status of the asset, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type DeleteAssetResponseSchema = typeof DeleteAssetResponseSchema.infer

export const DeleteAssetModelResponseSchema = type({
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The status of the asset model, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type DeleteAssetModelResponseSchema = typeof DeleteAssetModelResponseSchema.infer

export const DeleteDashboardResponseSchema = type({})

export type DeleteDashboardResponseSchema = typeof DeleteDashboardResponseSchema.infer

export const DeletePortalResponseSchema = type({
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The status of the portal, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type DeletePortalResponseSchema = typeof DeletePortalResponseSchema.infer

export const DeleteProjectResponseSchema = type({})

export type DeleteProjectResponseSchema = typeof DeleteProjectResponseSchema.infer

export const IdentitySchema = type({
  'user?': type(UserIdentitySchema).and(
    type('unknown').describe('An IAM Identity Center user identity.'),
  ),
  'group?': type(GroupIdentitySchema).and(
    type('unknown').describe('An IAM Identity Center group identity.'),
  ),
  'iamUser?': type(IAMUserIdentitySchema).and(type('unknown').describe('An IAM user identity.')),
  'iamRole?': type(IAMRoleIdentitySchema).and(type('unknown').describe('An IAM role identity.')),
}).describe(
  '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
)

export type IdentitySchema = typeof IdentitySchema.infer

export const ResourceSchema = type({
  'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
  'project?': type(ProjectResourceSchema).and(type('unknown').describe('A project resource.')),
}).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.')

export type ResourceSchema = typeof ResourceSchema.infer

export const PermissionSchema = type("'ADMINISTRATOR' | 'VIEWER'")

export type PermissionSchema = typeof PermissionSchema.infer

export const DescribeAccessPolicyResponseSchema = type({
  accessPolicyId: type(IDSchema).and(type('unknown').describe('The ID of the access policy.')),
  accessPolicyArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
    ),
  ),
  accessPolicyIdentity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity (IAM Identity Center user, IAM Identity Center group, or IAM user) to which this access policy applies.',
    ),
  ),
  accessPolicyResource: type(ResourceSchema).and(
    type('unknown').describe(
      'The IoT SiteWise Monitor resource (portal or project) to which this access policy provides access.',
    ),
  ),
  accessPolicyPermission: type(PermissionSchema).and(
    type('unknown').describe(
      'The access policy permission. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  accessPolicyCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was created, in Unix epoch time.'),
  ),
  accessPolicyLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was last updated, in Unix epoch time.'),
  ),
})

export type DescribeAccessPolicyResponseSchema = typeof DescribeAccessPolicyResponseSchema.infer

export const PropertyAliasSchema = type('string')
  .and(/[^\u0000-\u001F\u007F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type PropertyAliasSchema = typeof PropertyAliasSchema.infer

export const PropertyNotificationTopicSchema = type('string')

export type PropertyNotificationTopicSchema = typeof PropertyNotificationTopicSchema.infer

export const PropertyNotificationStateSchema = type("'ENABLED' | 'DISABLED'")

export type PropertyNotificationStateSchema = typeof PropertyNotificationStateSchema.infer

export const PropertyNotificationSchema = type({
  topic: type(PropertyNotificationTopicSchema).and(
    type('unknown').describe(
      'The MQTT topic to which IoT SiteWise publishes property value update notifications.',
    ),
  ),
  state: type(PropertyNotificationStateSchema).and(
    type('unknown').describe('The current notification state.'),
  ),
}).describe(
  'Contains asset property value notification information. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.',
)

export type PropertyNotificationSchema = typeof PropertyNotificationSchema.infer

export const AssetPropertySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'notification?': type(PropertyNotificationSchema).and(
    type('unknown').describe(
      'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
    ),
  ),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe('The data type of the asset property.'),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
    ),
  ),
}).describe('Contains asset property information.')

export type AssetPropertySchema = typeof AssetPropertySchema.infer

export const AssetPropertiesSchema = type(AssetPropertySchema).array()

export type AssetPropertiesSchema = typeof AssetPropertiesSchema.infer

export const AssetHierarchySchema = type({
  'id?': type(IDSchema).and(
    type('unknown').describe('The ID of the hierarchy. This ID is a <code>hierarchyId</code>.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      'The hierarchy name provided in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
    ),
  ),
}).describe("Describes an asset hierarchy that contains a hierarchy's name and ID.")

export type AssetHierarchySchema = typeof AssetHierarchySchema.infer

export const AssetHierarchiesSchema = type(AssetHierarchySchema).array()

export type AssetHierarchiesSchema = typeof AssetHierarchiesSchema.infer

export const AssetCompositeModelSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the composite model.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the composite model.'),
  ),
  type: type(NameSchema).and(
    type('unknown').describe(
      'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
    ),
  ),
  properties: type('unknown').describe('The asset properties that this composite model defines.'),
  'id?': type(IDSchema).and(type('unknown').describe(' The ID of the asset composite model. ')),
}).describe(
  "Contains information about a composite model in an asset. This object contains the asset's properties that you define in the composite model.",
)

export type AssetCompositeModelSchema = typeof AssetCompositeModelSchema.infer

export const AssetCompositeModelsSchema = type(AssetCompositeModelSchema).array()

export type AssetCompositeModelsSchema = typeof AssetCompositeModelsSchema.infer

export const DescribeAssetResponseSchema = type({
  assetId: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  assetArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  assetName: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model that was used to create the asset.'),
  ),
  assetProperties: type(AssetPropertiesSchema).and(
    type('unknown').describe(
      "<p>The list of asset properties for the asset.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetCompositeModels</code> object.</p>",
    ),
  ),
  assetHierarchies: type(AssetHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
    ),
  ),
  'assetCompositeModels?': type(AssetCompositeModelsSchema).and(
    type('unknown').describe('The composite models for the asset.'),
  ),
  assetCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was created, in Unix epoch time.'),
  ),
  assetLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was last updated, in Unix epoch time.'),
  ),
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The current status of the asset, which contains a state and any error message.',
    ),
  ),
  'assetDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
})

export type DescribeAssetResponseSchema = typeof DescribeAssetResponseSchema.infer

export const AssetModelPropertySchema = type({
  'id?': type(IDSchema).and(type('unknown').describe('The ID of the asset model property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset model property.')),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe('The data type of the asset model property.'),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit of the asset model property, such as <code>Newtons</code> or <code>RPM</code>.',
    ),
  ),
  type: type(PropertyTypeSchema).and(
    type('unknown').describe('The property type (see <code>PropertyType</code>).'),
  ),
}).describe('Contains information about an asset model property.')

export type AssetModelPropertySchema = typeof AssetModelPropertySchema.infer

export const AssetModelPropertiesSchema = type(AssetModelPropertySchema).array()

export type AssetModelPropertiesSchema = typeof AssetModelPropertiesSchema.infer

export const AssetModelHierarchySchema = type({
  'id?': type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset model hierarchy. This ID is a <code>hierarchyId</code>.',
    ),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the asset model hierarchy that you specify by using the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
    ),
  ),
  childAssetModelId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of the asset model. All assets in this hierarchy must be instances of the <code>childAssetModelId</code> asset model.',
    ),
  ),
}).describe(
  "Describes an asset hierarchy that contains a hierarchy's name, ID, and child asset model ID that specifies the type of asset that can be in this hierarchy.",
)

export type AssetModelHierarchySchema = typeof AssetModelHierarchySchema.infer

export const AssetModelHierarchiesSchema = type(AssetModelHierarchySchema).array()

export type AssetModelHierarchiesSchema = typeof AssetModelHierarchiesSchema.infer

export const AssetModelCompositeModelSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the composite model.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the composite model.'),
  ),
  type: type(NameSchema).and(
    type('unknown').describe(
      'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
    ),
  ),
  'properties?': type('unknown').describe(
    'The asset property definitions for this composite model.',
  ),
  'id?': type(IDSchema).and(
    type('unknown').describe(' The ID of the asset model composite model. '),
  ),
}).describe(
  'Contains information about a composite model in an asset model. This object contains the asset property definitions that you define in the composite model.',
)

export type AssetModelCompositeModelSchema = typeof AssetModelCompositeModelSchema.infer

export const AssetModelCompositeModelsSchema = type(AssetModelCompositeModelSchema).array()

export type AssetModelCompositeModelsSchema = typeof AssetModelCompositeModelsSchema.infer

export const DescribeAssetModelResponseSchema = type({
  assetModelId: type(IDSchema).and(type('unknown').describe('The ID of the asset model.')),
  assetModelArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
    ),
  ),
  assetModelName: type(NameSchema).and(type('unknown').describe('The name of the asset model.')),
  assetModelDescription: type(DescriptionSchema).and(
    type('unknown').describe("The asset model's description."),
  ),
  assetModelProperties: type(AssetModelPropertiesSchema).and(
    type('unknown').describe(
      "<p>The list of asset properties for the asset model.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetModelCompositeModels</code> object.</p>",
    ),
  ),
  assetModelHierarchies: type(AssetModelHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset model hierarchies that each contain a <code>childAssetModelId</code> and a <code>hierarchyId</code> (named <code>id</code>). A hierarchy specifies allowed parent/child asset relationships for an asset model.',
    ),
  ),
  'assetModelCompositeModels?': type(AssetModelCompositeModelsSchema).and(
    type('unknown').describe('The list of composite asset models for the asset model.'),
  ),
  assetModelCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was created, in Unix epoch time.'),
  ),
  assetModelLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was last updated, in Unix epoch time.'),
  ),
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The current status of the asset model, which contains a state and any error message.',
    ),
  ),
})

export type DescribeAssetModelResponseSchema = typeof DescribeAssetModelResponseSchema.infer

export const PropertySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'notification?': type(PropertyNotificationSchema).and(
    type('unknown').describe(
      'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
    ),
  ),
  dataType: type(PropertyDataTypeSchema).and(type('unknown').describe('The property data type.')),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
    ),
  ),
  'type?': type(PropertyTypeSchema).and(
    type('unknown').describe(
      'The property type (see <code>PropertyType</code>). A property contains one type.',
    ),
  ),
}).describe('Contains asset property information.')

export type PropertySchema = typeof PropertySchema.infer

export const CompositeModelPropertySchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  type: type(NameSchema).and(
    type('unknown').describe('The type of the composite model that defines this property.'),
  ),
  assetProperty: PropertySchema,
  'id?': type(IDSchema).and(
    type('unknown').describe(' The ID of the composite model that contains the property. '),
  ),
}).describe('Contains information about a composite model property on an asset.')

export type CompositeModelPropertySchema = typeof CompositeModelPropertySchema.infer

export const DescribeAssetPropertyResponseSchema = type({
  assetId: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  assetName: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(type('unknown').describe('The ID of the asset model.')),
  'assetProperty?': type(PropertySchema).and(
    type('unknown').describe(
      "<p>The asset property's definition, alias, and notification state.</p> <p>This response includes this object for normal asset properties. If you describe an asset property in a composite model, this response includes the asset property information in <code>compositeModel</code>.</p>",
    ),
  ),
  'compositeModel?': type(CompositeModelPropertySchema).and(
    type('unknown').describe(
      'The composite asset model that declares this asset property, if this asset property exists in a composite model.',
    ),
  ),
})

export type DescribeAssetPropertyResponseSchema = typeof DescribeAssetPropertyResponseSchema.infer

export const FilesSchema = type(FileSchema).array()

export type FilesSchema = typeof FilesSchema.infer

export const ErrorReportLocationSchema = type({
  bucket: type(BucketSchema).and(
    type('unknown').describe(
      'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
    ),
  ),
  prefix: type(StringSchema).and(
    type('unknown').describe(
      'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
    ),
  ),
}).describe(
  'The Amazon S3 destination where errors associated with the job creation request are saved.',
)

export type ErrorReportLocationSchema = typeof ErrorReportLocationSchema.infer

export const JobConfigurationSchema = type({
  fileFormat: type(FileFormatSchema).and(
    type('unknown').describe('The file format of the data in Amazon S3.'),
  ),
}).describe(
  'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
)

export type JobConfigurationSchema = typeof JobConfigurationSchema.infer

export const DescribeBulkImportJobResponseSchema = type({
  jobId: type(IDSchema).and(type('unknown').describe('The ID of the job.')),
  jobName: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  jobStatus: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
    ),
  ),
  jobRoleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
    ),
  ),
  files: type(FilesSchema).and(
    type('unknown').describe('The files in the specified Amazon S3 bucket that contain your data.'),
  ),
  errorReportLocation: type(ErrorReportLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
    ),
  ),
  jobConfiguration: type(JobConfigurationSchema).and(
    type('unknown').describe(
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
    ),
  ),
  jobCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the job was created, in Unix epoch TIME.'),
  ),
  jobLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the job was last updated, in Unix epoch time.'),
  ),
})

export type DescribeBulkImportJobResponseSchema = typeof DescribeBulkImportJobResponseSchema.infer

export const DashboardDefinitionSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type DashboardDefinitionSchema = typeof DashboardDefinitionSchema.infer

export const DescribeDashboardResponseSchema = type({
  dashboardId: type(IDSchema).and(type('unknown').describe('The ID of the dashboard.')),
  dashboardArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
    ),
  ),
  dashboardName: type(NameSchema).and(type('unknown').describe('The name of the dashboard.')),
  projectId: type(IDSchema).and(
    type('unknown').describe('The ID of the project that the dashboard is in.'),
  ),
  'dashboardDescription?': type(DescriptionSchema).and(
    type('unknown').describe("The dashboard's description."),
  ),
  dashboardDefinition: type(DashboardDefinitionSchema).and(
    type('unknown').describe(
      'The dashboard\'s definition JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  dashboardCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was created, in Unix epoch time.'),
  ),
  dashboardLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was last updated, in Unix epoch time.'),
  ),
})

export type DescribeDashboardResponseSchema = typeof DescribeDashboardResponseSchema.infer

export const EncryptionTypeSchema = type("'SITEWISE_DEFAULT_ENCRYPTION' | 'KMS_BASED_ENCRYPTION'")

export type EncryptionTypeSchema = typeof EncryptionTypeSchema.infer

export const ConfigurationStateSchema = type("'ACTIVE' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED'")

export type ConfigurationStateSchema = typeof ConfigurationStateSchema.infer

export const ConfigurationErrorDetailsSchema = type({
  code: type(ErrorCodeSchema).and(type('unknown').describe('The error code.')),
  message: type(ErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Contains the details of an IoT SiteWise configuration error.')

export type ConfigurationErrorDetailsSchema = typeof ConfigurationErrorDetailsSchema.infer

export const ConfigurationStatusSchema = type({
  state: type(ConfigurationStateSchema).and(
    type('unknown').describe('The current state of the configuration.'),
  ),
  'error?': type(ConfigurationErrorDetailsSchema).and(
    type('unknown').describe('Contains associated error information, if any.'),
  ),
}).describe('Contains current status information for the configuration.')

export type ConfigurationStatusSchema = typeof ConfigurationStatusSchema.infer

export const DescribeDefaultEncryptionConfigurationResponseSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption used for the encryption configuration.'),
  ),
  'kmsKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The key ARN of the customer managed key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
    ),
  ),
  configurationStatus: type(ConfigurationStatusSchema).and(
    type('unknown').describe(
      "The status of the account configuration. This contains the <code>ConfigurationState</code>. If there's an error, it also contains the <code>ErrorDetails</code>.",
    ),
  ),
})

export type DescribeDefaultEncryptionConfigurationResponseSchema =
  typeof DescribeDefaultEncryptionConfigurationResponseSchema.infer

export const GatewayPlatformSchema = type({
  'greengrass?': type(GreengrassSchema).and(
    type('unknown').describe('A gateway that runs on IoT Greengrass.'),
  ),
  'greengrassV2?': type(GreengrassV2Schema).and(
    type('unknown').describe('A gateway that runs on IoT Greengrass V2.'),
  ),
}).describe("Contains a gateway's platform information.")

export type GatewayPlatformSchema = typeof GatewayPlatformSchema.infer

export const CapabilityNamespaceSchema = type('string')
  .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type CapabilityNamespaceSchema = typeof CapabilityNamespaceSchema.infer

export const CapabilitySyncStatusSchema = type(
  "'IN_SYNC' | 'OUT_OF_SYNC' | 'SYNC_FAILED' | 'UNKNOWN'",
)

export type CapabilitySyncStatusSchema = typeof CapabilitySyncStatusSchema.infer

export const GatewayCapabilitySummarySchema = type({
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the capability configuration. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
    ),
  ),
  capabilitySyncStatus: type(CapabilitySyncStatusSchema).and(
    type('unknown').describe(
      "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
    ),
  ),
}).describe('Contains a summary of a gateway capability configuration.')

export type GatewayCapabilitySummarySchema = typeof GatewayCapabilitySummarySchema.infer

export const GatewayCapabilitySummariesSchema = type(GatewayCapabilitySummarySchema).array()

export type GatewayCapabilitySummariesSchema = typeof GatewayCapabilitySummariesSchema.infer

export const DescribeGatewayResponseSchema = type({
  gatewayId: type(IDSchema).and(type('unknown').describe('The ID of the gateway device.')),
  gatewayName: type(NameSchema).and(type('unknown').describe('The name of the gateway.')),
  gatewayArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
    ),
  ),
  'gatewayPlatform?': type(GatewayPlatformSchema).and(
    type('unknown').describe("The gateway's platform."),
  ),
  gatewayCapabilitySummaries: type(GatewayCapabilitySummariesSchema).and(
    type('unknown').describe(
      'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was last updated, in Unix epoch time.'),
  ),
})

export type DescribeGatewayResponseSchema = typeof DescribeGatewayResponseSchema.infer

export const CapabilityConfigurationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow(
    (data, ctx) => [...data].length <= 104857600 || ctx.mustBe('at most 104857600 characters'),
  )

export type CapabilityConfigurationSchema = typeof CapabilityConfigurationSchema.infer

export const DescribeGatewayCapabilityConfigurationResponseSchema = type({
  gatewayId: type(IDSchema).and(
    type('unknown').describe('The ID of the gateway that defines the capability configuration.'),
  ),
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe('The namespace of the gateway capability.'),
  ),
  capabilityConfiguration: type(CapabilityConfigurationSchema).and(
    type('unknown').describe(
      'The JSON document that defines the gateway capability\'s configuration. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  capabilitySyncStatus: type(CapabilitySyncStatusSchema).and(
    type('unknown').describe(
      "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
    ),
  ),
})

export type DescribeGatewayCapabilityConfigurationResponseSchema =
  typeof DescribeGatewayCapabilityConfigurationResponseSchema.infer

export const LoggingLevelSchema = type("'ERROR' | 'INFO' | 'OFF'")

export type LoggingLevelSchema = typeof LoggingLevelSchema.infer

export const LoggingOptionsSchema = type({
  level: type(LoggingLevelSchema).and(
    type('unknown').describe('The IoT SiteWise logging verbosity level.'),
  ),
}).describe('Contains logging options.')

export type LoggingOptionsSchema = typeof LoggingOptionsSchema.infer

export const DescribeLoggingOptionsResponseSchema = type({
  loggingOptions: type(LoggingOptionsSchema).and(
    type('unknown').describe('The current logging options.'),
  ),
})

export type DescribeLoggingOptionsResponseSchema = typeof DescribeLoggingOptionsResponseSchema.infer

export const PortalClientIdSchema = type('string')
  .and(/^[!-~]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PortalClientIdSchema = typeof PortalClientIdSchema.infer

export const EmailSchema = type('string')
  .and(/[^@]+@[^@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EmailSchema = typeof EmailSchema.infer

export const ImageLocationSchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the image.')),
  url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the image is available. The URL is valid for 15 minutes so that you can view and download the image',
    ),
  ),
}).describe('Contains an image that is uploaded to IoT SiteWise and available at a URL.')

export type ImageLocationSchema = typeof ImageLocationSchema.infer

export const AuthModeSchema = type("'IAM' | 'SSO'")

export type AuthModeSchema = typeof AuthModeSchema.infer

export const AlarmsSchema = type({
  alarmRoleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
    ),
  ),
  'notificationLambdaArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
    ),
  ),
}).describe(
  'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
)

export type AlarmsSchema = typeof AlarmsSchema.infer

export const DescribePortalResponseSchema = type({
  portalId: type(IDSchema).and(type('unknown').describe('The ID of the portal.')),
  portalArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
    ),
  ),
  portalName: type(NameSchema).and(type('unknown').describe('The name of the portal.')),
  'portalDescription?': type(DescriptionSchema).and(
    type('unknown').describe("The portal's description."),
  ),
  portalClientId: type(PortalClientIdSchema).and(
    type('unknown').describe(
      'The IAM Identity Center application generated client ID (used with IAM Identity Center APIs). IoT SiteWise includes <code>portalClientId</code> for only portals that use IAM Identity Center to authenticate users.',
    ),
  ),
  portalStartUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
    ),
  ),
  portalContactEmail: type(EmailSchema).and(
    type('unknown').describe("The Amazon Web Services administrator's contact email address."),
  ),
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The current status of the portal, which contains a state and any error message.',
    ),
  ),
  portalCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the portal was created, in Unix epoch time.'),
  ),
  portalLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the portal was last updated, in Unix epoch time.'),
  ),
  'portalLogoImageLocation?': type(ImageLocationSchema).and(
    type('unknown').describe("The portal's logo image, which is available at a URL."),
  ),
  'roleArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'portalAuthMode?': type(AuthModeSchema).and(
    type('unknown').describe('The service to use to authenticate users to the portal.'),
  ),
  'notificationSenderEmail?': type(EmailSchema).and(
    type('unknown').describe('The email address that sends alarm notifications.'),
  ),
  'alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal.',
    ),
  ),
})

export type DescribePortalResponseSchema = typeof DescribePortalResponseSchema.infer

export const DescribeProjectResponseSchema = type({
  projectId: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
  projectArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
    ),
  ),
  projectName: type(NameSchema).and(type('unknown').describe('The name of the project.')),
  portalId: type(IDSchema).and(
    type('unknown').describe('The ID of the portal that the project is in.'),
  ),
  'projectDescription?': type(DescriptionSchema).and(
    type('unknown').describe("The project's description."),
  ),
  projectCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the project was created, in Unix epoch time.'),
  ),
  projectLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the project was last updated, in Unix epoch time.'),
  ),
})

export type DescribeProjectResponseSchema = typeof DescribeProjectResponseSchema.infer

export const StorageTypeSchema = type("'SITEWISE_DEFAULT_STORAGE' | 'MULTI_LAYER_STORAGE'")

export type StorageTypeSchema = typeof StorageTypeSchema.infer

export const CustomerManagedS3StorageSchema = type({
  s3ResourceArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Amazon S3 object. For more information about how to find the ARN for an Amazon S3 object, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html">Amazon S3 resources</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
    ),
  ),
  roleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Identity and Access Management role that allows IoT SiteWise to send data to Amazon S3.',
    ),
  ),
}).describe('Contains information about a customer managed Amazon S3 bucket.')

export type CustomerManagedS3StorageSchema = typeof CustomerManagedS3StorageSchema.infer

export const MultiLayerStorageSchema = type({
  customerManagedS3Storage: type(CustomerManagedS3StorageSchema).and(
    type('unknown').describe('Contains information about a customer managed Amazon S3 bucket.'),
  ),
}).describe('Contains information about the storage destination.')

export type MultiLayerStorageSchema = typeof MultiLayerStorageSchema.infer

export const DisassociatedDataStorageStateSchema = type("'ENABLED' | 'DISABLED'")

export type DisassociatedDataStorageStateSchema = typeof DisassociatedDataStorageStateSchema.infer

export const NumberOfDaysSchema = type('number.integer >= 30')

export type NumberOfDaysSchema = typeof NumberOfDaysSchema.infer

export const UnlimitedSchema = type('boolean')

export type UnlimitedSchema = typeof UnlimitedSchema.infer

export const RetentionPeriodSchema = type({
  'numberOfDays?': type(NumberOfDaysSchema).and(
    type('unknown').describe(
      '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
    ),
  ),
  'unlimited?': type(UnlimitedSchema).and(
    type('unknown').describe(
      '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
    ),
  ),
}).describe(
  'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
)

export type RetentionPeriodSchema = typeof RetentionPeriodSchema.infer

export const DescribeStorageConfigurationResponseSchema = type({
  storageType: type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'multiLayerStorage?': type(MultiLayerStorageSchema).and(
    type('unknown').describe('Contains information about the storage destination.'),
  ),
  'disassociatedDataStorage?': type(DisassociatedDataStorageStateSchema).and(
    type('unknown').describe(
      "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
    ),
  ),
  configurationStatus: ConfigurationStatusSchema,
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date the storage configuration was last updated, in Unix epoch time.',
    ),
  ),
})

export type DescribeStorageConfigurationResponseSchema =
  typeof DescribeStorageConfigurationResponseSchema.infer

export const TimeSeriesIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 73 || ctx.mustBe('at most 73 characters'))

export type TimeSeriesIdSchema = typeof TimeSeriesIdSchema.infer

export const DescribeTimeSeriesResponseSchema = type({
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe('The alias that identifies the time series.'),
  ),
  timeSeriesId: type(TimeSeriesIdSchema).and(
    type('unknown').describe('The ID of the time series.'),
  ),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
    ),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
    ),
  ),
  timeSeriesCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was created, in Unix epoch time.'),
  ),
  timeSeriesLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was last updated, in Unix epoch time.'),
  ),
  timeSeriesArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
    ),
  ),
})

export type DescribeTimeSeriesResponseSchema = typeof DescribeTimeSeriesResponseSchema.infer

export const GetAssetPropertyAggregatesResponseSchema = type({
  aggregatedValues: type(AggregatedValuesSchema).and(
    type('unknown').describe('The requested aggregated values.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type GetAssetPropertyAggregatesResponseSchema =
  typeof GetAssetPropertyAggregatesResponseSchema.infer

export const GetAssetPropertyValueResponseSchema = type({
  'propertyValue?': type(AssetPropertyValueSchema).and(
    type('unknown').describe('The current asset property value.'),
  ),
})

export type GetAssetPropertyValueResponseSchema = typeof GetAssetPropertyValueResponseSchema.infer

export const GetAssetPropertyValueHistoryResponseSchema = type({
  assetPropertyValueHistory: type(AssetPropertyValueHistorySchema).and(
    type('unknown').describe("The asset property's value history."),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type GetAssetPropertyValueHistoryResponseSchema =
  typeof GetAssetPropertyValueHistoryResponseSchema.infer

export const InterpolatedAssetPropertyValueSchema = type({
  timestamp: TimeInNanosSchema,
  value: VariantSchema,
}).describe('Contains information about an interpolated asset property value.')

export type InterpolatedAssetPropertyValueSchema = typeof InterpolatedAssetPropertyValueSchema.infer

export const InterpolatedAssetPropertyValuesSchema = type(
  InterpolatedAssetPropertyValueSchema,
).array()

export type InterpolatedAssetPropertyValuesSchema =
  typeof InterpolatedAssetPropertyValuesSchema.infer

export const GetInterpolatedAssetPropertyValuesResponseSchema = type({
  interpolatedAssetPropertyValues: type(InterpolatedAssetPropertyValuesSchema).and(
    type('unknown').describe('The requested interpolated values.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type GetInterpolatedAssetPropertyValuesResponseSchema =
  typeof GetInterpolatedAssetPropertyValuesResponseSchema.infer

export const AccessPolicySummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the access policy.')),
  identity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user).',
    ),
  ),
  resource: type(ResourceSchema).and(
    type('unknown').describe('The IoT SiteWise Monitor resource (a portal or project).'),
  ),
  permission: type(PermissionSchema).and(
    type('unknown').describe(
      'The permissions for the access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the access policy was last updated, in Unix epoch time.'),
  ),
}).describe(
  "Contains an access policy that defines an identity's access to an IoT SiteWise Monitor resource.",
)

export type AccessPolicySummarySchema = typeof AccessPolicySummarySchema.infer

export const AccessPolicySummariesSchema = type(AccessPolicySummarySchema).array()

export type AccessPolicySummariesSchema = typeof AccessPolicySummariesSchema.infer

export const ListAccessPoliciesResponseSchema = type({
  accessPolicySummaries: type(AccessPolicySummariesSchema).and(
    type('unknown').describe('A list that summarizes each access policy.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAccessPoliciesResponseSchema = typeof ListAccessPoliciesResponseSchema.infer

export const AssetModelPropertySummarySchema = type({
  'id?': type(IDSchema).and(type('unknown').describe('The ID of the property.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the property.')),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe('The data type of the property.'),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the property.',
    ),
  ),
  type: PropertyTypeSchema,
  'assetModelCompositeModelId?': type(IDSchema).and(
    type('unknown').describe(
      ' The ID of the composite model that contains the asset model property. ',
    ),
  ),
}).describe('Contains a summary of a property associated with a model.')

export type AssetModelPropertySummarySchema = typeof AssetModelPropertySummarySchema.infer

export const AssetModelPropertySummariesSchema = type(AssetModelPropertySummarySchema).array()

export type AssetModelPropertySummariesSchema = typeof AssetModelPropertySummariesSchema.infer

export const ListAssetModelPropertiesResponseSchema = type({
  assetModelPropertySummaries: type(AssetModelPropertySummariesSchema).and(
    type('unknown').describe(
      'A list that summarizes the properties associated with the specified asset model.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetModelPropertiesResponseSchema =
  typeof ListAssetModelPropertiesResponseSchema.infer

export const AssetModelSummarySchema = type({
  id: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model (used with IoT SiteWise APIs).'),
  ),
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset model.')),
  description: type(DescriptionSchema).and(
    type('unknown').describe('The asset model description.'),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset model was last updated, in Unix epoch time.'),
  ),
  status: type(AssetModelStatusSchema).and(
    type('unknown').describe('The current status of the asset model.'),
  ),
}).describe('Contains a summary of an asset model.')

export type AssetModelSummarySchema = typeof AssetModelSummarySchema.infer

export const AssetModelSummariesSchema = type(AssetModelSummarySchema).array()

export type AssetModelSummariesSchema = typeof AssetModelSummariesSchema.infer

export const ListAssetModelsResponseSchema = type({
  assetModelSummaries: type(AssetModelSummariesSchema).and(
    type('unknown').describe('A list that summarizes each asset model.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetModelsResponseSchema = typeof ListAssetModelsResponseSchema.infer

export const AssetPropertySummarySchema = type({
  'id?': type(IDSchema).and(type('unknown').describe('The ID of the property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'unit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      ' The unit of measure (such as Newtons or RPM) of the asset property. ',
    ),
  ),
  'notification?': PropertyNotificationSchema,
  'assetCompositeModelId?': type(IDSchema).and(
    type('unknown').describe(' The ID of the composite model that contains the asset property. '),
  ),
}).describe('Contains a summary of a property associated with an asset.')

export type AssetPropertySummarySchema = typeof AssetPropertySummarySchema.infer

export const AssetPropertySummariesSchema = type(AssetPropertySummarySchema).array()

export type AssetPropertySummariesSchema = typeof AssetPropertySummariesSchema.infer

export const ListAssetPropertiesResponseSchema = type({
  assetPropertySummaries: type(AssetPropertySummariesSchema).and(
    type('unknown').describe(
      'A list that summarizes the properties associated with the specified asset.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetPropertiesResponseSchema = typeof ListAssetPropertiesResponseSchema.infer

export const AssetHierarchyInfoSchema = type({
  'parentAssetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the parent asset in this asset relationship.'),
  ),
  'childAssetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the child asset in this asset relationship.'),
  ),
}).describe(
  'Contains information about a parent asset and a child asset that are related through an asset hierarchy.',
)

export type AssetHierarchyInfoSchema = typeof AssetHierarchyInfoSchema.infer

export const AssetRelationshipTypeSchema = type("'HIERARCHY'")

export type AssetRelationshipTypeSchema = typeof AssetRelationshipTypeSchema.infer

export const AssetRelationshipSummarySchema = type({
  'hierarchyInfo?': type(AssetHierarchyInfoSchema).and(
    type('unknown').describe(
      '<p>The assets that are related through an asset hierarchy.</p> <p>This object is present if the <code>relationshipType</code> is <code>HIERARCHY</code>.</p>',
    ),
  ),
  relationshipType: type(AssetRelationshipTypeSchema).and(
    type('unknown').describe(
      '<p>The relationship type of the assets in this relationship. This value is one of the following:</p> <ul> <li> <p> <code>HIERARCHY</code> – The assets are related through an asset hierarchy. If you specify this relationship type, this asset relationship includes the <code>hierarchyInfo</code> object.</p> </li> </ul>',
    ),
  ),
}).describe('Contains information about assets that are related to one another.')

export type AssetRelationshipSummarySchema = typeof AssetRelationshipSummarySchema.infer

export const AssetRelationshipSummariesSchema = type(AssetRelationshipSummarySchema).array()

export type AssetRelationshipSummariesSchema = typeof AssetRelationshipSummariesSchema.infer

export const ListAssetRelationshipsResponseSchema = type({
  assetRelationshipSummaries: type(AssetRelationshipSummariesSchema).and(
    type('unknown').describe('A list that summarizes each asset relationship.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetRelationshipsResponseSchema = typeof ListAssetRelationshipsResponseSchema.infer

export const AssetSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model used to create this asset.'),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was last updated, in Unix epoch time.'),
  ),
  status: type(AssetStatusSchema).and(type('unknown').describe('The current status of the asset.')),
  hierarchies: type(AssetHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
}).describe('Contains a summary of an asset.')

export type AssetSummarySchema = typeof AssetSummarySchema.infer

export const AssetSummariesSchema = type(AssetSummarySchema).array()

export type AssetSummariesSchema = typeof AssetSummariesSchema.infer

export const ListAssetsResponseSchema = type({
  assetSummaries: type(AssetSummariesSchema).and(
    type('unknown').describe('A list that summarizes each asset.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssetsResponseSchema = typeof ListAssetsResponseSchema.infer

export const AssociatedAssetsSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the asset.')),
  arn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model used to create the asset.'),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the asset was last updated, in Unix epoch time.'),
  ),
  status: type(AssetStatusSchema).and(type('unknown').describe('The current status of the asset.')),
  hierarchies: type(AssetHierarchiesSchema).and(
    type('unknown').describe(
      'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
}).describe('Contains a summary of an associated asset.')

export type AssociatedAssetsSummarySchema = typeof AssociatedAssetsSummarySchema.infer

export const AssociatedAssetsSummariesSchema = type(AssociatedAssetsSummarySchema).array()

export type AssociatedAssetsSummariesSchema = typeof AssociatedAssetsSummariesSchema.infer

export const ListAssociatedAssetsResponseSchema = type({
  assetSummaries: type(AssociatedAssetsSummariesSchema).and(
    type('unknown').describe('A list that summarizes the associated assets.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListAssociatedAssetsResponseSchema = typeof ListAssociatedAssetsResponseSchema.infer

export const JobSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the job.')),
  name: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  status: type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
    ),
  ),
}).describe('Contains a job summary information.')

export type JobSummarySchema = typeof JobSummarySchema.infer

export const JobSummariesSchema = type(JobSummarySchema).array()

export type JobSummariesSchema = typeof JobSummariesSchema.infer

export const ListBulkImportJobsResponseSchema = type({
  jobSummaries: type(JobSummariesSchema).and(
    type('unknown').describe('One or more job summaries to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListBulkImportJobsResponseSchema = typeof ListBulkImportJobsResponseSchema.infer

export const DashboardSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the dashboard.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the dashboard')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("The dashboard's description."),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the dashboard was last updated, in Unix epoch time.'),
  ),
}).describe('Contains a dashboard summary.')

export type DashboardSummarySchema = typeof DashboardSummarySchema.infer

export const DashboardSummariesSchema = type(DashboardSummarySchema).array()

export type DashboardSummariesSchema = typeof DashboardSummariesSchema.infer

export const ListDashboardsResponseSchema = type({
  dashboardSummaries: type(DashboardSummariesSchema).and(
    type('unknown').describe('A list that summarizes each dashboard in the project.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListDashboardsResponseSchema = typeof ListDashboardsResponseSchema.infer

export const GatewaySummarySchema = type({
  gatewayId: type(IDSchema).and(type('unknown').describe('The ID of the gateway device.')),
  gatewayName: type(NameSchema).and(type('unknown').describe('The name of the asset.')),
  'gatewayPlatform?': GatewayPlatformSchema,
  'gatewayCapabilitySummaries?': type(GatewayCapabilitySummariesSchema).and(
    type('unknown').describe(
      'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was created, in Unix epoch time.'),
  ),
  lastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date the gateway was last updated, in Unix epoch time.'),
  ),
}).describe('Contains a summary of a gateway.')

export type GatewaySummarySchema = typeof GatewaySummarySchema.infer

export const GatewaySummariesSchema = type(GatewaySummarySchema).array()

export type GatewaySummariesSchema = typeof GatewaySummariesSchema.infer

export const ListGatewaysResponseSchema = type({
  gatewaySummaries: type(GatewaySummariesSchema).and(
    type('unknown').describe('A list that summarizes each gateway.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListGatewaysResponseSchema = typeof ListGatewaysResponseSchema.infer

export const PortalSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the portal.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the portal.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("The portal's description."),
  ),
  startUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the portal was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the portal was last updated, in Unix epoch time.'),
  ),
  'roleArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  status: PortalStatusSchema,
}).describe('Contains a portal summary.')

export type PortalSummarySchema = typeof PortalSummarySchema.infer

export const PortalSummariesSchema = type(PortalSummarySchema).array()

export type PortalSummariesSchema = typeof PortalSummariesSchema.infer

export const ListPortalsResponseSchema = type({
  'portalSummaries?': type(PortalSummariesSchema).and(
    type('unknown').describe('A list that summarizes each portal.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListPortalsResponseSchema = typeof ListPortalsResponseSchema.infer

export const AssetIDsSchema = type(IDSchema).array()

export type AssetIDsSchema = typeof AssetIDsSchema.infer

export const ListProjectAssetsResponseSchema = type({
  assetIds: type(AssetIDsSchema).and(
    type('unknown').describe(
      'A list that contains the IDs of each asset associated with the project.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListProjectAssetsResponseSchema = typeof ListProjectAssetsResponseSchema.infer

export const ProjectSummarySchema = type({
  id: type(IDSchema).and(type('unknown').describe('The ID of the project.')),
  name: type(NameSchema).and(type('unknown').describe('The name of the project.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe("The project's description."),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the project was created, in Unix epoch time.'),
  ),
  'lastUpdateDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the project was last updated, in Unix epoch time.'),
  ),
}).describe('Contains project summary information.')

export type ProjectSummarySchema = typeof ProjectSummarySchema.infer

export const ProjectSummariesSchema = type(ProjectSummarySchema).array()

export type ProjectSummariesSchema = typeof ProjectSummariesSchema.infer

export const ListProjectsResponseSchema = type({
  projectSummaries: type(ProjectSummariesSchema).and(
    type('unknown').describe('A list that summarizes each project in the portal.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListProjectsResponseSchema = typeof ListProjectsResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedExceptionSchema = typeof UnauthorizedExceptionSchema.infer

export const TimeSeriesSummarySchema = type({
  'assetId?': type(IDSchema).and(
    type('unknown').describe('The ID of the asset in which the asset property was created.'),
  ),
  'propertyId?': type(IDSchema).and(type('unknown').describe('The ID of the asset property.')),
  'alias?': type(PropertyAliasSchema).and(
    type('unknown').describe('The alias that identifies the time series.'),
  ),
  timeSeriesId: type(TimeSeriesIdSchema).and(
    type('unknown').describe('The ID of the time series.'),
  ),
  dataType: type(PropertyDataTypeSchema).and(
    type('unknown').describe(
      '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
    ),
  ),
  'dataTypeSpec?': type(NameSchema).and(
    type('unknown').describe(
      '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
    ),
  ),
  timeSeriesCreationDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was created, in Unix epoch time.'),
  ),
  timeSeriesLastUpdateDate: type(TimestampSchema).and(
    type('unknown').describe('The date that the time series was last updated, in Unix epoch time.'),
  ),
  timeSeriesArn: type(ARNSchema).and(
    type('unknown').describe(
      '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
    ),
  ),
}).describe('Contains a summary of a time series (data stream).')

export type TimeSeriesSummarySchema = typeof TimeSeriesSummarySchema.infer

export const TimeSeriesSummariesSchema = type(TimeSeriesSummarySchema).array()

export type TimeSeriesSummariesSchema = typeof TimeSeriesSummariesSchema.infer

export const ListTimeSeriesResponseSchema = type({
  TimeSeriesSummaries: type(TimeSeriesSummariesSchema).and(
    type('unknown').describe('One or more time series summaries to list.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListTimeSeriesResponseSchema = typeof ListTimeSeriesResponseSchema.infer

export const PutDefaultEncryptionConfigurationResponseSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption used for the encryption configuration.'),
  ),
  'kmsKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'The Key ARN of the KMS key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
    ),
  ),
  configurationStatus: type(ConfigurationStatusSchema).and(
    type('unknown').describe(
      'The status of the account configuration. This contains the <code>ConfigurationState</code>. If there is an error, it also contains the <code>ErrorDetails</code>.',
    ),
  ),
})

export type PutDefaultEncryptionConfigurationResponseSchema =
  typeof PutDefaultEncryptionConfigurationResponseSchema.infer

export const PutLoggingOptionsResponseSchema = type({})

export type PutLoggingOptionsResponseSchema = typeof PutLoggingOptionsResponseSchema.infer

export const PutStorageConfigurationResponseSchema = type({
  storageType: type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'multiLayerStorage?': type(MultiLayerStorageSchema).and(
    type('unknown').describe('Contains information about the storage destination.'),
  ),
  'disassociatedDataStorage?': type(DisassociatedDataStorageStateSchema).and(
    type('unknown').describe(
      "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
    ),
  ),
  'retentionPeriod?': RetentionPeriodSchema,
  configurationStatus: ConfigurationStatusSchema,
})

export type PutStorageConfigurationResponseSchema =
  typeof PutStorageConfigurationResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsExceptionSchema = typeof TooManyTagsExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateAccessPolicyResponseSchema = type({})

export type UpdateAccessPolicyResponseSchema = typeof UpdateAccessPolicyResponseSchema.infer

export const UpdateAssetResponseSchema = type({
  assetStatus: type(AssetStatusSchema).and(
    type('unknown').describe(
      'The status of the asset, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type UpdateAssetResponseSchema = typeof UpdateAssetResponseSchema.infer

export const UpdateAssetModelResponseSchema = type({
  assetModelStatus: type(AssetModelStatusSchema).and(
    type('unknown').describe(
      'The status of the asset model, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type UpdateAssetModelResponseSchema = typeof UpdateAssetModelResponseSchema.infer

export const UpdateDashboardResponseSchema = type({})

export type UpdateDashboardResponseSchema = typeof UpdateDashboardResponseSchema.infer

export const UpdateGatewayCapabilityConfigurationResponseSchema = type({
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe('The namespace of the gateway capability.'),
  ),
  capabilitySyncStatus: type(CapabilitySyncStatusSchema).and(
    type('unknown').describe(
      "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul> <p>After you update a capability configuration, its sync status is <code>OUT_OF_SYNC</code> until the gateway receives and applies or rejects the updated configuration.</p>",
    ),
  ),
})

export type UpdateGatewayCapabilityConfigurationResponseSchema =
  typeof UpdateGatewayCapabilityConfigurationResponseSchema.infer

export const UpdatePortalResponseSchema = type({
  portalStatus: type(PortalStatusSchema).and(
    type('unknown').describe(
      'The status of the portal, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
    ),
  ),
})

export type UpdatePortalResponseSchema = typeof UpdatePortalResponseSchema.infer

export const ImageFileSchema = type({
  data: type(ImageFileDataSchema).and(
    type('unknown').describe(
      'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
    ),
  ),
  type: type(ImageFileTypeSchema).and(type('unknown').describe('The file type of the image.')),
}).describe('Contains an image file.')

export type ImageFileSchema = typeof ImageFileSchema.infer

export const UpdateProjectResponseSchema = type({})

export type UpdateProjectResponseSchema = typeof UpdateProjectResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceNameSchema = typeof AmazonResourceNameSchema.infer

export const AssetModelCompositeModelDefinitionsSchema = type(
  AssetModelCompositeModelDefinitionSchema,
).array()

export type AssetModelCompositeModelDefinitionsSchema =
  typeof AssetModelCompositeModelDefinitionsSchema.infer

export const AssetModelHierarchyDefinitionsSchema = type(
  AssetModelHierarchyDefinitionSchema,
).array()

export type AssetModelHierarchyDefinitionsSchema = typeof AssetModelHierarchyDefinitionsSchema.infer

export const AssetModelPropertyDefinitionsSchema = type(AssetModelPropertyDefinitionSchema).array()

export type AssetModelPropertyDefinitionsSchema = typeof AssetModelPropertyDefinitionsSchema.infer

export const ClientTokenSchema = type('string')
  .and(/\S{36,64}/)
  .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientTokenSchema = typeof ClientTokenSchema.infer

export const AssociateAssetsRequestSchema = type({
  hierarchyId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  childAssetId: type(IDSchema).and(
    type('unknown').describe('The ID of the child asset to be associated.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type AssociateAssetsRequestSchema = typeof AssociateAssetsRequestSchema.infer

export const AssociateTimeSeriesToAssetPropertyRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type AssociateTimeSeriesToAssetPropertyRequestSchema =
  typeof AssociateTimeSeriesToAssetPropertyRequestSchema.infer

export const IDsSchema = type(type(IDSchema).array()).and(type('1 <= unknown[] <= 100'))

export type IDsSchema = typeof IDsSchema.infer

export const BatchAssociateProjectAssetsRequestSchema = type({
  assetIds: type(IDsSchema).and(
    type('unknown').describe('The IDs of the assets to be associated to the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type BatchAssociateProjectAssetsRequestSchema =
  typeof BatchAssociateProjectAssetsRequestSchema.infer

export const BatchDisassociateProjectAssetsRequestSchema = type({
  assetIds: type(IDsSchema).and(
    type('unknown').describe('The IDs of the assets to be disassociated from the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type BatchDisassociateProjectAssetsRequestSchema =
  typeof BatchDisassociateProjectAssetsRequestSchema.infer

export const BatchGetAssetPropertyAggregatesEntriesSchema = type(
  BatchGetAssetPropertyAggregatesEntrySchema,
).array()

export type BatchGetAssetPropertyAggregatesEntriesSchema =
  typeof BatchGetAssetPropertyAggregatesEntriesSchema.infer

export const BatchGetAssetPropertyAggregatesMaxResultsSchema = type('number.integer >= 1')

export type BatchGetAssetPropertyAggregatesMaxResultsSchema =
  typeof BatchGetAssetPropertyAggregatesMaxResultsSchema.infer

export const BatchGetAssetPropertyAggregatesRequestSchema = type({
  entries: type(BatchGetAssetPropertyAggregatesEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to be used for the next set of paginated results.'),
  ),
  'maxResults?': type(BatchGetAssetPropertyAggregatesMaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
    ),
  ),
})

export type BatchGetAssetPropertyAggregatesRequestSchema =
  typeof BatchGetAssetPropertyAggregatesRequestSchema.infer

export const BatchGetAssetPropertyValueEntriesSchema = type(
  BatchGetAssetPropertyValueEntrySchema,
).array()

export type BatchGetAssetPropertyValueEntriesSchema =
  typeof BatchGetAssetPropertyValueEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryEntriesSchema = type(
  BatchGetAssetPropertyValueHistoryEntrySchema,
).array()

export type BatchGetAssetPropertyValueHistoryEntriesSchema =
  typeof BatchGetAssetPropertyValueHistoryEntriesSchema.infer

export const BatchGetAssetPropertyValueHistoryMaxResultsSchema = type('number.integer >= 1')

export type BatchGetAssetPropertyValueHistoryMaxResultsSchema =
  typeof BatchGetAssetPropertyValueHistoryMaxResultsSchema.infer

export const BatchGetAssetPropertyValueHistoryRequestSchema = type({
  entries: type(BatchGetAssetPropertyValueHistoryEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to be used for the next set of paginated results.'),
  ),
  'maxResults?': type(BatchGetAssetPropertyValueHistoryMaxResultsSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
    ),
  ),
})

export type BatchGetAssetPropertyValueHistoryRequestSchema =
  typeof BatchGetAssetPropertyValueHistoryRequestSchema.infer

export const BatchGetAssetPropertyValueRequestSchema = type({
  entries: type(BatchGetAssetPropertyValueEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to be used for the next set of paginated results.'),
  ),
})

export type BatchGetAssetPropertyValueRequestSchema =
  typeof BatchGetAssetPropertyValueRequestSchema.infer

export const PutAssetPropertyValueEntriesSchema = type(PutAssetPropertyValueEntrySchema).array()

export type PutAssetPropertyValueEntriesSchema = typeof PutAssetPropertyValueEntriesSchema.infer

export const BatchPutAssetPropertyValueRequestSchema = type({
  entries: type(PutAssetPropertyValueEntriesSchema).and(
    type('unknown').describe(
      'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
    ),
  ),
})

export type BatchPutAssetPropertyValueRequestSchema =
  typeof BatchPutAssetPropertyValueRequestSchema.infer

export const CreateAccessPolicyRequestSchema = type({
  accessPolicyIdentity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
    ),
  ),
  accessPolicyResource: type(ResourceSchema).and(
    type('unknown').describe(
      'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
    ),
  ),
  accessPolicyPermission: type(PermissionSchema).and(
    type('unknown').describe(
      'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateAccessPolicyRequestSchema = typeof CreateAccessPolicyRequestSchema.infer

export const CreateAssetModelRequestSchema = type({
  assetModelName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the asset model.'),
  ),
  'assetModelDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset model.'),
  ),
  'assetModelProperties?': type(AssetModelPropertyDefinitionsSchema).and(
    type('unknown').describe(
      '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelHierarchies?': type(AssetModelHierarchyDefinitionsSchema).and(
    type('unknown').describe(
      '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelCompositeModels?': type(AssetModelCompositeModelDefinitionsSchema).and(
    type('unknown').describe(
      'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateAssetModelRequestSchema = typeof CreateAssetModelRequestSchema.infer

export const CreateAssetRequestSchema = type({
  assetName: type(NameSchema).and(type('unknown').describe('A friendly name for the asset.')),
  assetModelId: type(IDSchema).and(
    type('unknown').describe('The ID of the asset model from which to create the asset.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'assetDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
})

export type CreateAssetRequestSchema = typeof CreateAssetRequestSchema.infer

export const CreateBulkImportJobRequestSchema = type({
  jobName: type(NameSchema).and(
    type('unknown').describe('The unique name that helps identify the job request.'),
  ),
  jobRoleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
    ),
  ),
  files: type(FilesSchema).and(
    type('unknown').describe('The files in the specified Amazon S3 bucket that contain your data.'),
  ),
  errorReportLocation: type(ErrorReportLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
    ),
  ),
  jobConfiguration: type(JobConfigurationSchema).and(
    type('unknown').describe(
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
    ),
  ),
})

export type CreateBulkImportJobRequestSchema = typeof CreateBulkImportJobRequestSchema.infer

export const CreateDashboardRequestSchema = type({
  projectId: type(IDSchema).and(
    type('unknown').describe('The ID of the project in which to create the dashboard.'),
  ),
  dashboardName: type(NameSchema).and(
    type('unknown').describe('A friendly name for the dashboard.'),
  ),
  'dashboardDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the dashboard.'),
  ),
  dashboardDefinition: type(DashboardDefinitionSchema).and(
    type('unknown').describe(
      'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateDashboardRequestSchema = typeof CreateDashboardRequestSchema.infer

export const CreateGatewayRequestSchema = type({
  gatewayName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the gateway.'),
  ),
  gatewayPlatform: type(GatewayPlatformSchema).and(
    type('unknown').describe(
      "The gateway's platform. You can only specify one platform in a gateway.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateGatewayRequestSchema = typeof CreateGatewayRequestSchema.infer

export const CreatePortalRequestSchema = type({
  portalName: type(NameSchema).and(type('unknown').describe('A friendly name for the portal.')),
  'portalDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the portal.'),
  ),
  portalContactEmail: type(EmailSchema).and(
    type('unknown').describe("The Amazon Web Services administrator's contact email address."),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'portalLogoImageFile?': type(ImageFileSchema).and(
    type('unknown').describe(
      'A logo image to display in the portal. Upload a square, high-resolution image. The image is displayed on a dark background.',
    ),
  ),
  roleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'portalAuthMode?': type(AuthModeSchema).and(
    type('unknown').describe(
      '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
    ),
  ),
  'notificationSenderEmail?': type(EmailSchema).and(
    type('unknown').describe(
      '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
    ),
  ),
  'alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
    ),
  ),
})

export type CreatePortalRequestSchema = typeof CreatePortalRequestSchema.infer

export const CreateProjectRequestSchema = type({
  portalId: type(IDSchema).and(
    type('unknown').describe('The ID of the portal in which to create the project.'),
  ),
  projectName: type(NameSchema).and(type('unknown').describe('A friendly name for the project.')),
  'projectDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type CreateProjectRequestSchema = typeof CreateProjectRequestSchema.infer

export const DeleteAccessPolicyRequestSchema = type({})

export type DeleteAccessPolicyRequestSchema = typeof DeleteAccessPolicyRequestSchema.infer

export const DeleteAssetModelRequestSchema = type({})

export type DeleteAssetModelRequestSchema = typeof DeleteAssetModelRequestSchema.infer

export const DeleteAssetRequestSchema = type({})

export type DeleteAssetRequestSchema = typeof DeleteAssetRequestSchema.infer

export const DeleteDashboardRequestSchema = type({})

export type DeleteDashboardRequestSchema = typeof DeleteDashboardRequestSchema.infer

export const DeleteGatewayRequestSchema = type({})

export type DeleteGatewayRequestSchema = typeof DeleteGatewayRequestSchema.infer

export const DeletePortalRequestSchema = type({})

export type DeletePortalRequestSchema = typeof DeletePortalRequestSchema.infer

export const DeleteProjectRequestSchema = type({})

export type DeleteProjectRequestSchema = typeof DeleteProjectRequestSchema.infer

export const DeleteTimeSeriesRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type DeleteTimeSeriesRequestSchema = typeof DeleteTimeSeriesRequestSchema.infer

export const DescribeAccessPolicyRequestSchema = type({})

export type DescribeAccessPolicyRequestSchema = typeof DescribeAccessPolicyRequestSchema.infer

export const ExcludePropertiesSchema = type('boolean')

export type ExcludePropertiesSchema = typeof ExcludePropertiesSchema.infer

export const DescribeAssetModelRequestSchema = type({})

export type DescribeAssetModelRequestSchema = typeof DescribeAssetModelRequestSchema.infer

export const DescribeAssetPropertyRequestSchema = type({})

export type DescribeAssetPropertyRequestSchema = typeof DescribeAssetPropertyRequestSchema.infer

export const DescribeAssetRequestSchema = type({})

export type DescribeAssetRequestSchema = typeof DescribeAssetRequestSchema.infer

export const DescribeBulkImportJobRequestSchema = type({})

export type DescribeBulkImportJobRequestSchema = typeof DescribeBulkImportJobRequestSchema.infer

export const DescribeDashboardRequestSchema = type({})

export type DescribeDashboardRequestSchema = typeof DescribeDashboardRequestSchema.infer

export const DescribeDefaultEncryptionConfigurationRequestSchema = type({})

export type DescribeDefaultEncryptionConfigurationRequestSchema =
  typeof DescribeDefaultEncryptionConfigurationRequestSchema.infer

export const DescribeGatewayCapabilityConfigurationRequestSchema = type({})

export type DescribeGatewayCapabilityConfigurationRequestSchema =
  typeof DescribeGatewayCapabilityConfigurationRequestSchema.infer

export const DescribeGatewayRequestSchema = type({})

export type DescribeGatewayRequestSchema = typeof DescribeGatewayRequestSchema.infer

export const DescribeLoggingOptionsRequestSchema = type({})

export type DescribeLoggingOptionsRequestSchema = typeof DescribeLoggingOptionsRequestSchema.infer

export const DescribePortalRequestSchema = type({})

export type DescribePortalRequestSchema = typeof DescribePortalRequestSchema.infer

export const DescribeProjectRequestSchema = type({})

export type DescribeProjectRequestSchema = typeof DescribeProjectRequestSchema.infer

export const DescribeStorageConfigurationRequestSchema = type({})

export type DescribeStorageConfigurationRequestSchema =
  typeof DescribeStorageConfigurationRequestSchema.infer

export const DescribeTimeSeriesRequestSchema = type({})

export type DescribeTimeSeriesRequestSchema = typeof DescribeTimeSeriesRequestSchema.infer

export const DisassociateAssetsRequestSchema = type({
  hierarchyId: type(IDSchema).and(
    type('unknown').describe(
      'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  childAssetId: type(IDSchema).and(
    type('unknown').describe('The ID of the child asset to disassociate.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type DisassociateAssetsRequestSchema = typeof DisassociateAssetsRequestSchema.infer

export const DisassociateTimeSeriesFromAssetPropertyRequestSchema = type({
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type DisassociateTimeSeriesFromAssetPropertyRequestSchema =
  typeof DisassociateTimeSeriesFromAssetPropertyRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const GetAssetPropertyAggregatesRequestSchema = type({})

export type GetAssetPropertyAggregatesRequestSchema =
  typeof GetAssetPropertyAggregatesRequestSchema.infer

export const GetAssetPropertyValueHistoryRequestSchema = type({})

export type GetAssetPropertyValueHistoryRequestSchema =
  typeof GetAssetPropertyValueHistoryRequestSchema.infer

export const GetAssetPropertyValueRequestSchema = type({})

export type GetAssetPropertyValueRequestSchema = typeof GetAssetPropertyValueRequestSchema.infer

export const IntervalInSecondsSchema = type('number.integer >= 1 & number.integer <= 320000000')

export type IntervalInSecondsSchema = typeof IntervalInSecondsSchema.infer

export const MaxInterpolatedResultsSchema = type('number.integer >= 1')

export type MaxInterpolatedResultsSchema = typeof MaxInterpolatedResultsSchema.infer

export const InterpolationTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InterpolationTypeSchema = typeof InterpolationTypeSchema.infer

export const IntervalWindowInSecondsSchema = type(
  'number.integer >= 1 & number.integer <= 320000000',
)

export type IntervalWindowInSecondsSchema = typeof IntervalWindowInSecondsSchema.infer

export const GetInterpolatedAssetPropertyValuesRequestSchema = type({})

export type GetInterpolatedAssetPropertyValuesRequestSchema =
  typeof GetInterpolatedAssetPropertyValuesRequestSchema.infer

export const IdentityTypeSchema = type("'USER' | 'GROUP' | 'IAM'")

export type IdentityTypeSchema = typeof IdentityTypeSchema.infer

export const ImageSchema = type({
  'id?': type(IDSchema).and(
    type('unknown').describe(
      'The ID of an existing image. Specify this parameter to keep an existing image.',
    ),
  ),
  'file?': ImageFileSchema,
}).describe(
  '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
)

export type ImageSchema = typeof ImageSchema.infer

export const KmsKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyIdSchema = typeof KmsKeyIdSchema.infer

export const ResourceTypeSchema = type("'PORTAL' | 'PROJECT'")

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const ListAccessPoliciesRequestSchema = type({})

export type ListAccessPoliciesRequestSchema = typeof ListAccessPoliciesRequestSchema.infer

export const ListAssetModelPropertiesFilterSchema = type("'ALL' | 'BASE'")

export type ListAssetModelPropertiesFilterSchema = typeof ListAssetModelPropertiesFilterSchema.infer

export const ListAssetModelPropertiesRequestSchema = type({})

export type ListAssetModelPropertiesRequestSchema =
  typeof ListAssetModelPropertiesRequestSchema.infer

export const ListAssetModelsRequestSchema = type({})

export type ListAssetModelsRequestSchema = typeof ListAssetModelsRequestSchema.infer

export const ListAssetPropertiesFilterSchema = type("'ALL' | 'BASE'")

export type ListAssetPropertiesFilterSchema = typeof ListAssetPropertiesFilterSchema.infer

export const ListAssetPropertiesRequestSchema = type({})

export type ListAssetPropertiesRequestSchema = typeof ListAssetPropertiesRequestSchema.infer

export const TraversalTypeSchema = type("'PATH_TO_ROOT'")

export type TraversalTypeSchema = typeof TraversalTypeSchema.infer

export const ListAssetRelationshipsRequestSchema = type({})

export type ListAssetRelationshipsRequestSchema = typeof ListAssetRelationshipsRequestSchema.infer

export const ListAssetsFilterSchema = type("'ALL' | 'TOP_LEVEL'")

export type ListAssetsFilterSchema = typeof ListAssetsFilterSchema.infer

export const ListAssetsRequestSchema = type({})

export type ListAssetsRequestSchema = typeof ListAssetsRequestSchema.infer

export const TraversalDirectionSchema = type("'PARENT' | 'CHILD'")

export type TraversalDirectionSchema = typeof TraversalDirectionSchema.infer

export const ListAssociatedAssetsRequestSchema = type({})

export type ListAssociatedAssetsRequestSchema = typeof ListAssociatedAssetsRequestSchema.infer

export const ListBulkImportJobsFilterSchema = type(
  "'ALL' | 'PENDING' | 'RUNNING' | 'CANCELLED' | 'FAILED' | 'COMPLETED_WITH_FAILURES' | 'COMPLETED'",
)

export type ListBulkImportJobsFilterSchema = typeof ListBulkImportJobsFilterSchema.infer

export const ListBulkImportJobsRequestSchema = type({})

export type ListBulkImportJobsRequestSchema = typeof ListBulkImportJobsRequestSchema.infer

export const ListDashboardsRequestSchema = type({})

export type ListDashboardsRequestSchema = typeof ListDashboardsRequestSchema.infer

export const ListGatewaysRequestSchema = type({})

export type ListGatewaysRequestSchema = typeof ListGatewaysRequestSchema.infer

export const ListPortalsRequestSchema = type({})

export type ListPortalsRequestSchema = typeof ListPortalsRequestSchema.infer

export const ListProjectAssetsRequestSchema = type({})

export type ListProjectAssetsRequestSchema = typeof ListProjectAssetsRequestSchema.infer

export const ListProjectsRequestSchema = type({})

export type ListProjectsRequestSchema = typeof ListProjectsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListTimeSeriesTypeSchema = type("'ASSOCIATED' | 'DISASSOCIATED'")

export type ListTimeSeriesTypeSchema = typeof ListTimeSeriesTypeSchema.infer

export const ListTimeSeriesRequestSchema = type({})

export type ListTimeSeriesRequestSchema = typeof ListTimeSeriesRequestSchema.infer

export const PutDefaultEncryptionConfigurationRequestSchema = type({
  encryptionType: type(EncryptionTypeSchema).and(
    type('unknown').describe('The type of encryption used for the encryption configuration.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
    ),
  ),
})

export type PutDefaultEncryptionConfigurationRequestSchema =
  typeof PutDefaultEncryptionConfigurationRequestSchema.infer

export const PutLoggingOptionsRequestSchema = type({
  loggingOptions: type(LoggingOptionsSchema).and(
    type('unknown').describe('The logging options to set.'),
  ),
})

export type PutLoggingOptionsRequestSchema = typeof PutLoggingOptionsRequestSchema.infer

export const PutStorageConfigurationRequestSchema = type({
  storageType: type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
    ),
  ),
  'multiLayerStorage?': type(MultiLayerStorageSchema).and(
    type('unknown').describe(
      'Identifies a storage destination. If you specified <code>MULTI_LAYER_STORAGE</code> for the storage type, you must specify a <code>MultiLayerStorage</code> object.',
    ),
  ),
  'disassociatedDataStorage?': type(DisassociatedDataStorageStateSchema).and(
    type('unknown').describe(
      "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
    ),
  ),
  'retentionPeriod?': RetentionPeriodSchema,
})

export type PutStorageConfigurationRequestSchema = typeof PutStorageConfigurationRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAccessPolicyRequestSchema = type({
  accessPolicyIdentity: type(IdentitySchema).and(
    type('unknown').describe(
      'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
    ),
  ),
  accessPolicyResource: type(ResourceSchema).and(
    type('unknown').describe(
      'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
    ),
  ),
  accessPolicyPermission: type(PermissionSchema).and(
    type('unknown').describe(
      'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateAccessPolicyRequestSchema = typeof UpdateAccessPolicyRequestSchema.infer

export const UpdateAssetModelRequestSchema = type({
  assetModelName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the asset model.'),
  ),
  'assetModelDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset model.'),
  ),
  'assetModelProperties?': type(AssetModelPropertiesSchema).and(
    type('unknown').describe(
      '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelHierarchies?': type(AssetModelHierarchiesSchema).and(
    type('unknown').describe(
      '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
    ),
  ),
  'assetModelCompositeModels?': type(AssetModelCompositeModelsSchema).and(
    type('unknown').describe(
      'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateAssetModelRequestSchema = typeof UpdateAssetModelRequestSchema.infer

export const UpdateAssetPropertyRequestSchema = type({
  'propertyAlias?': type(PropertyAliasSchema).and(
    type('unknown').describe(
      '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
    ),
  ),
  'propertyNotificationState?': type(PropertyNotificationStateSchema).and(
    type('unknown').describe(
      '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'propertyUnit?': type(PropertyUnitSchema).and(
    type('unknown').describe(
      "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
    ),
  ),
})

export type UpdateAssetPropertyRequestSchema = typeof UpdateAssetPropertyRequestSchema.infer

export const UpdateAssetRequestSchema = type({
  assetName: type(NameSchema).and(type('unknown').describe('A friendly name for the asset.')),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'assetDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the asset.'),
  ),
})

export type UpdateAssetRequestSchema = typeof UpdateAssetRequestSchema.infer

export const UpdateDashboardRequestSchema = type({
  dashboardName: type(NameSchema).and(
    type('unknown').describe('A new friendly name for the dashboard.'),
  ),
  'dashboardDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the dashboard.'),
  ),
  dashboardDefinition: type(DashboardDefinitionSchema).and(
    type('unknown').describe(
      'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateDashboardRequestSchema = typeof UpdateDashboardRequestSchema.infer

export const UpdateGatewayCapabilityConfigurationRequestSchema = type({
  capabilityNamespace: type(CapabilityNamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
    ),
  ),
  capabilityConfiguration: type(CapabilityConfigurationSchema).and(
    type('unknown').describe(
      'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
})

export type UpdateGatewayCapabilityConfigurationRequestSchema =
  typeof UpdateGatewayCapabilityConfigurationRequestSchema.infer

export const UpdateGatewayRequestSchema = type({
  gatewayName: type(NameSchema).and(
    type('unknown').describe('A unique, friendly name for the gateway.'),
  ),
})

export type UpdateGatewayRequestSchema = typeof UpdateGatewayRequestSchema.infer

export const UpdatePortalRequestSchema = type({
  portalName: type(NameSchema).and(type('unknown').describe('A new friendly name for the portal.')),
  'portalDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the portal.'),
  ),
  portalContactEmail: type(EmailSchema).and(
    type('unknown').describe("The Amazon Web Services administrator's contact email address."),
  ),
  'portalLogoImage?': ImageSchema,
  roleArn: type(ARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
  'notificationSenderEmail?': type(EmailSchema).and(
    type('unknown').describe('The email address that sends alarm notifications.'),
  ),
  'alarms?': type(AlarmsSchema).and(
    type('unknown').describe(
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
    ),
  ),
})

export type UpdatePortalRequestSchema = typeof UpdatePortalRequestSchema.infer

export const UpdateProjectRequestSchema = type({
  projectName: type(NameSchema).and(
    type('unknown').describe('A new friendly name for the project.'),
  ),
  'projectDescription?': type(DescriptionSchema).and(
    type('unknown').describe('A new description for the project.'),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
    ),
  ),
})

export type UpdateProjectRequestSchema = typeof UpdateProjectRequestSchema.infer

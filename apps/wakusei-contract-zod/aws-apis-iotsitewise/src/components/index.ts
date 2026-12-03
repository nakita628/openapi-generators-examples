import * as z from 'zod'

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsExceptionSchema = z.infer<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureExceptionSchema = z.infer<typeof InternalFailureExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictingOperationExceptionSchema = z.any()

export type ConflictingOperationExceptionSchema = z.infer<
  typeof ConflictingOperationExceptionSchema
>

export const IDSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  .length(36)

export type IDSchema = z.infer<typeof IDSchema>

export const AssetErrorCodeSchema = z.literal('INTERNAL_FAILURE')

export type AssetErrorCodeSchema = z.infer<typeof AssetErrorCodeSchema>

export const AssetErrorMessageSchema = z.string()

export type AssetErrorMessageSchema = z.infer<typeof AssetErrorMessageSchema>

export const AssetErrorDetailsSchema = z
  .object({
    assetId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset.' })),
    code: z.intersection(AssetErrorCodeSchema, z.any().meta({ description: 'The error code.' })),
    message: z.intersection(
      AssetErrorMessageSchema,
      z.any().meta({ description: 'The error message.' }),
    ),
  })
  .meta({ description: 'Contains error details for the requested associate project asset action.' })

export type AssetErrorDetailsSchema = z.infer<typeof AssetErrorDetailsSchema>

export const BatchAssociateProjectAssetsErrorsSchema = z.array(AssetErrorDetailsSchema)

export type BatchAssociateProjectAssetsErrorsSchema = z.infer<
  typeof BatchAssociateProjectAssetsErrorsSchema
>

export const BatchAssociateProjectAssetsResponseSchema = z.object({
  errors: z
    .intersection(
      BatchAssociateProjectAssetsErrorsSchema,
      z.any().meta({ description: 'A list of associated error information, if any.' }),
    )
    .exactOptional(),
})

export type BatchAssociateProjectAssetsResponseSchema = z.infer<
  typeof BatchAssociateProjectAssetsResponseSchema
>

export const BatchDisassociateProjectAssetsErrorsSchema = z.array(AssetErrorDetailsSchema)

export type BatchDisassociateProjectAssetsErrorsSchema = z.infer<
  typeof BatchDisassociateProjectAssetsErrorsSchema
>

export const BatchDisassociateProjectAssetsResponseSchema = z.object({
  errors: z
    .intersection(
      BatchDisassociateProjectAssetsErrorsSchema,
      z.any().meta({ description: 'A list of associated error information, if any.' }),
    )
    .exactOptional(),
})

export type BatchDisassociateProjectAssetsResponseSchema = z.infer<
  typeof BatchDisassociateProjectAssetsResponseSchema
>

export const BatchGetAssetPropertyAggregatesErrorCodeSchema = z.enum([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'AccessDeniedException',
])

export type BatchGetAssetPropertyAggregatesErrorCodeSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesErrorCodeSchema
>

export const ErrorMessageSchema = z.string()

export type ErrorMessageSchema = z.infer<typeof ErrorMessageSchema>

export const EntryIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)

export type EntryIdSchema = z.infer<typeof EntryIdSchema>

export const BatchGetAssetPropertyAggregatesErrorEntrySchema = z
  .object({
    errorCode: z.intersection(
      BatchGetAssetPropertyAggregatesErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorMessage: z.intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The associated error message.' }),
    ),
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
  })
  .meta({
    description:
      'Contains error information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  })

export type BatchGetAssetPropertyAggregatesErrorEntrySchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesErrorEntrySchema
>

export const BatchGetAssetPropertyAggregatesErrorEntriesSchema = z.array(
  BatchGetAssetPropertyAggregatesErrorEntrySchema,
)

export type BatchGetAssetPropertyAggregatesErrorEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesErrorEntriesSchema
>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const QualitySchema = z.enum(['GOOD', 'BAD', 'UNCERTAIN'])

export type QualitySchema = z.infer<typeof QualitySchema>

export const AggregatedDoubleValueSchema = z.number()

export type AggregatedDoubleValueSchema = z.infer<typeof AggregatedDoubleValueSchema>

export const AggregatesSchema = z
  .object({
    average: z
      .intersection(
        AggregatedDoubleValueSchema,
        z
          .any()
          .meta({
            description: 'The average (mean) value of the time series over a time interval window.',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        AggregatedDoubleValueSchema,
        z
          .any()
          .meta({
            description: 'The count of data points in the time series over a time interval window.',
          }),
      )
      .exactOptional(),
    maximum: z
      .intersection(
        AggregatedDoubleValueSchema,
        z
          .any()
          .meta({
            description: 'The maximum value of the time series over a time interval window.',
          }),
      )
      .exactOptional(),
    minimum: z
      .intersection(
        AggregatedDoubleValueSchema,
        z
          .any()
          .meta({
            description: 'The minimum value of the time series over a time interval window.',
          }),
      )
      .exactOptional(),
    sum: z
      .intersection(
        AggregatedDoubleValueSchema,
        z.any().meta({ description: 'The sum of the time series over a time interval window.' }),
      )
      .exactOptional(),
    standardDeviation: z
      .intersection(
        AggregatedDoubleValueSchema,
        z
          .any()
          .meta({
            description: 'The standard deviation of the time series over a time interval window.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the (pre-calculated) aggregate values for an asset property.' })

export type AggregatesSchema = z.infer<typeof AggregatesSchema>

export const AggregatedValueSchema = z
  .object({
    timestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date the aggregating computations occurred, in Unix epoch time.',
        }),
    ),
    quality: z
      .intersection(
        QualitySchema,
        z.any().meta({ description: 'The quality of the aggregated data.' }),
      )
      .exactOptional(),
    value: z.intersection(
      AggregatesSchema,
      z.any().meta({ description: 'The value of the aggregates.' }),
    ),
  })
  .meta({
    description:
      'Contains aggregated asset property values (for example, average, minimum, and maximum).',
  })

export type AggregatedValueSchema = z.infer<typeof AggregatedValueSchema>

export const AggregatedValuesSchema = z.array(AggregatedValueSchema)

export type AggregatedValuesSchema = z.infer<typeof AggregatedValuesSchema>

export const BatchGetAssetPropertyAggregatesSuccessEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    aggregatedValues: z.intersection(
      AggregatedValuesSchema,
      z
        .any()
        .meta({
          description:
            'The requested aggregated asset property values (for example, average, minimum, and maximum).',
        }),
    ),
  })
  .meta({
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  })

export type BatchGetAssetPropertyAggregatesSuccessEntrySchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesSuccessEntrySchema
>

export const BatchGetAssetPropertyAggregatesSuccessEntriesSchema = z.array(
  BatchGetAssetPropertyAggregatesSuccessEntrySchema,
)

export type BatchGetAssetPropertyAggregatesSuccessEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesSuccessEntriesSchema
>

export const BatchEntryCompletionStatusSchema = z.enum(['SUCCESS', 'ERROR'])

export type BatchEntryCompletionStatusSchema = z.infer<typeof BatchEntryCompletionStatusSchema>

export const BatchGetAssetPropertyAggregatesErrorInfoSchema = z
  .object({
    errorCode: z.intersection(
      BatchGetAssetPropertyAggregatesErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the error occurred, in Unix epoch time.' }),
    ),
  })
  .meta({
    description:
      'Contains the error code and the timestamp for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
  })

export type BatchGetAssetPropertyAggregatesErrorInfoSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesErrorInfoSchema
>

export const BatchGetAssetPropertyAggregatesSkippedEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    completionStatus: z.intersection(
      BatchEntryCompletionStatusSchema,
      z
        .any()
        .meta({
          description:
            'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.',
        }),
    ),
    errorInfo: z
      .intersection(
        BatchGetAssetPropertyAggregatesErrorInfoSchema,
        z
          .any()
          .meta({
            description: 'The error information, such as the error code and the timestamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> request.',
  })

export type BatchGetAssetPropertyAggregatesSkippedEntrySchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesSkippedEntrySchema
>

export const BatchGetAssetPropertyAggregatesSkippedEntriesSchema = z.array(
  BatchGetAssetPropertyAggregatesSkippedEntrySchema,
)

export type BatchGetAssetPropertyAggregatesSkippedEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesSkippedEntriesSchema
>

export const NextTokenSchema = z
  .string()
  .regex(/[A-Za-z0-9+\/=]+/)
  .min(1)
  .max(4096)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const BatchGetAssetPropertyAggregatesResponseSchema = z.object({
  errorEntries: z.intersection(
    BatchGetAssetPropertyAggregatesErrorEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
  ),
  successEntries: z.intersection(
    BatchGetAssetPropertyAggregatesSuccessEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      }),
  ),
  skippedEntries: z.intersection(
    BatchGetAssetPropertyAggregatesSkippedEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type BatchGetAssetPropertyAggregatesResponseSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesResponseSchema
>

export const AssetPropertyAliasSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)
  .max(2048)

export type AssetPropertyAliasSchema = z.infer<typeof AssetPropertyAliasSchema>

export const AggregateTypeSchema = z.enum([
  'AVERAGE',
  'COUNT',
  'MAXIMUM',
  'MINIMUM',
  'SUM',
  'STANDARD_DEVIATION',
])

export type AggregateTypeSchema = z.infer<typeof AggregateTypeSchema>

export const AggregateTypesSchema = z.array(AggregateTypeSchema).min(1)

export type AggregateTypesSchema = z.infer<typeof AggregateTypesSchema>

export const ResolutionSchema = z
  .string()
  .regex(/1m|1h|1d/)
  .length(2)

export type ResolutionSchema = z.infer<typeof ResolutionSchema>

export const QualitiesSchema = z.array(QualitySchema).length(1)

export type QualitiesSchema = z.infer<typeof QualitiesSchema>

export const TimeOrderingSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type TimeOrderingSchema = z.infer<typeof TimeOrderingSchema>

export const BatchGetAssetPropertyAggregatesEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    assetId: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({ description: 'The ID of the asset in which the asset property was created.' }),
      )
      .exactOptional(),
    propertyId: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' }))
      .exactOptional(),
    propertyAlias: z
      .intersection(
        AssetPropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    aggregateTypes: z.intersection(
      AggregateTypesSchema,
      z.any().meta({ description: 'The data aggregating function.' }),
    ),
    resolution: z.intersection(
      ResolutionSchema,
      z.any().meta({ description: 'The time interval over which to aggregate data.' }),
    ),
    startDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
        }),
    ),
    endDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
        }),
    ),
    qualities: z
      .intersection(
        QualitiesSchema,
        z.any().meta({ description: 'The quality by which to filter asset data.' }),
      )
      .exactOptional(),
    timeOrdering: z
      .intersection(
        TimeOrderingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information for an asset property aggregate entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyAggregates.html">BatchGetAssetPropertyAggregates</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  })

export type BatchGetAssetPropertyAggregatesEntrySchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesEntrySchema
>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const BatchGetAssetPropertyValueErrorCodeSchema = z.enum([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'AccessDeniedException',
])

export type BatchGetAssetPropertyValueErrorCodeSchema = z.infer<
  typeof BatchGetAssetPropertyValueErrorCodeSchema
>

export const BatchGetAssetPropertyValueErrorEntrySchema = z
  .object({
    errorCode: z.intersection(
      BatchGetAssetPropertyValueErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorMessage: z.intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The associated error message.' }),
    ),
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
  })
  .meta({
    description:
      'Contains error information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  })

export type BatchGetAssetPropertyValueErrorEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueErrorEntrySchema
>

export const BatchGetAssetPropertyValueErrorEntriesSchema = z.array(
  BatchGetAssetPropertyValueErrorEntrySchema,
)

export type BatchGetAssetPropertyValueErrorEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueErrorEntriesSchema
>

export const PropertyValueStringValueSchema = z.string()

export type PropertyValueStringValueSchema = z.infer<typeof PropertyValueStringValueSchema>

export const PropertyValueIntegerValueSchema = z.int()

export type PropertyValueIntegerValueSchema = z.infer<typeof PropertyValueIntegerValueSchema>

export const PropertyValueDoubleValueSchema = z.number()

export type PropertyValueDoubleValueSchema = z.infer<typeof PropertyValueDoubleValueSchema>

export const PropertyValueBooleanValueSchema = z.boolean()

export type PropertyValueBooleanValueSchema = z.infer<typeof PropertyValueBooleanValueSchema>

export const VariantSchema = z
  .object({
    stringValue: z
      .intersection(
        PropertyValueStringValueSchema,
        z
          .any()
          .meta({ description: 'Asset property data of type string (sequence of characters).' }),
      )
      .exactOptional(),
    integerValue: z
      .intersection(
        PropertyValueIntegerValueSchema,
        z.any().meta({ description: 'Asset property data of type integer (whole number).' }),
      )
      .exactOptional(),
    doubleValue: z
      .intersection(
        PropertyValueDoubleValueSchema,
        z
          .any()
          .meta({ description: 'Asset property data of type double (floating point number).' }),
      )
      .exactOptional(),
    booleanValue: z
      .intersection(
        PropertyValueBooleanValueSchema,
        z.any().meta({ description: 'Asset property data of type Boolean (true or false).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains an asset property value (of a single type only).' })

export type VariantSchema = z.infer<typeof VariantSchema>

export const TimeInSecondsSchema = z.int().min(1).max(9223372036854774)

export type TimeInSecondsSchema = z.infer<typeof TimeInSecondsSchema>

export const OffsetInNanosSchema = z.int().min(0).max(999999999)

export type OffsetInNanosSchema = z.infer<typeof OffsetInNanosSchema>

export const TimeInNanosSchema = z
  .object({
    timeInSeconds: z.intersection(
      TimeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp date, in seconds, in the Unix epoch format. Fractional nanosecond data is provided by <code>offsetInNanos</code>.',
        }),
    ),
    offsetInNanos: z
      .intersection(
        OffsetInNanosSchema,
        z.any().meta({ description: 'The nanosecond offset from <code>timeInSeconds</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a timestamp with optional nanosecond granularity.' })

export type TimeInNanosSchema = z.infer<typeof TimeInNanosSchema>

export const AssetPropertyValueSchema = z
  .object({
    value: z.intersection(
      VariantSchema,
      z.any().meta({ description: 'The value of the asset property (see <code>Variant</code>).' }),
    ),
    timestamp: z.intersection(
      TimeInNanosSchema,
      z.any().meta({ description: 'The timestamp of the asset property value.' }),
    ),
    quality: z
      .intersection(
        QualitySchema,
        z.any().meta({ description: 'The quality of the asset property value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains asset property value information.' })

export type AssetPropertyValueSchema = z.infer<typeof AssetPropertyValueSchema>

export const BatchGetAssetPropertyValueSuccessEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    assetPropertyValue: AssetPropertyValueSchema.exactOptional(),
  })
  .meta({
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.',
  })

export type BatchGetAssetPropertyValueSuccessEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueSuccessEntrySchema
>

export const BatchGetAssetPropertyValueSuccessEntriesSchema = z.array(
  BatchGetAssetPropertyValueSuccessEntrySchema,
)

export type BatchGetAssetPropertyValueSuccessEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueSuccessEntriesSchema
>

export const BatchGetAssetPropertyValueErrorInfoSchema = z
  .object({
    errorCode: z.intersection(
      BatchGetAssetPropertyValueErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the error occurred, in Unix epoch time.' }),
    ),
  })
  .meta({ description: 'The error information, such as the error code and the timestamp.' })

export type BatchGetAssetPropertyValueErrorInfoSchema = z.infer<
  typeof BatchGetAssetPropertyValueErrorInfoSchema
>

export const BatchGetAssetPropertyValueSkippedEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    completionStatus: z.intersection(
      BatchEntryCompletionStatusSchema,
      z
        .any()
        .meta({
          description:
            'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
        }),
    ),
    errorInfo: z
      .intersection(
        BatchGetAssetPropertyValueErrorInfoSchema,
        z
          .any()
          .meta({
            description: 'The error information, such as the error code and the timestamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> request.',
  })

export type BatchGetAssetPropertyValueSkippedEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueSkippedEntrySchema
>

export const BatchGetAssetPropertyValueSkippedEntriesSchema = z.array(
  BatchGetAssetPropertyValueSkippedEntrySchema,
)

export type BatchGetAssetPropertyValueSkippedEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueSkippedEntriesSchema
>

export const BatchGetAssetPropertyValueResponseSchema = z.object({
  errorEntries: z.intersection(
    BatchGetAssetPropertyValueErrorEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
  ),
  successEntries: z.intersection(
    BatchGetAssetPropertyValueSuccessEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      }),
  ),
  skippedEntries: z.intersection(
    BatchGetAssetPropertyValueSkippedEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type BatchGetAssetPropertyValueResponseSchema = z.infer<
  typeof BatchGetAssetPropertyValueResponseSchema
>

export const BatchGetAssetPropertyValueEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    assetId: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({ description: 'The ID of the asset in which the asset property was created.' }),
      )
      .exactOptional(),
    propertyId: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' }))
      .exactOptional(),
    propertyAlias: z
      .intersection(
        AssetPropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information for an asset property value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValue</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  })

export type BatchGetAssetPropertyValueEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueEntrySchema
>

export const BatchGetAssetPropertyValueHistoryErrorCodeSchema = z.enum([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'AccessDeniedException',
])

export type BatchGetAssetPropertyValueHistoryErrorCodeSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryErrorCodeSchema
>

export const BatchGetAssetPropertyValueHistoryErrorEntrySchema = z
  .object({
    errorCode: z.intersection(
      BatchGetAssetPropertyValueHistoryErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorMessage: z.intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The associated error message.' }),
    ),
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
  })
  .meta({
    description:
      'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
  })

export type BatchGetAssetPropertyValueHistoryErrorEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryErrorEntrySchema
>

export const BatchGetAssetPropertyValueHistoryErrorEntriesSchema = z.array(
  BatchGetAssetPropertyValueHistoryErrorEntrySchema,
)

export type BatchGetAssetPropertyValueHistoryErrorEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryErrorEntriesSchema
>

export const AssetPropertyValueHistorySchema = z.array(AssetPropertyValueSchema)

export type AssetPropertyValueHistorySchema = z.infer<typeof AssetPropertyValueHistorySchema>

export const BatchGetAssetPropertyValueHistorySuccessEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    assetPropertyValueHistory: z.intersection(
      AssetPropertyValueHistorySchema,
      z
        .any()
        .meta({ description: 'The requested historical values for the specified asset property.' }),
    ),
  })
  .meta({
    description:
      'Contains success information for an entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.',
  })

export type BatchGetAssetPropertyValueHistorySuccessEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueHistorySuccessEntrySchema
>

export const BatchGetAssetPropertyValueHistorySuccessEntriesSchema = z.array(
  BatchGetAssetPropertyValueHistorySuccessEntrySchema,
)

export type BatchGetAssetPropertyValueHistorySuccessEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistorySuccessEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryErrorInfoSchema = z
  .object({
    errorCode: z.intersection(
      BatchGetAssetPropertyValueHistoryErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorTimestamp: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the error occurred, in Unix epoch time.' }),
    ),
  })
  .meta({ description: 'The error information, such as the error code and the timestamp.' })

export type BatchGetAssetPropertyValueHistoryErrorInfoSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryErrorInfoSchema
>

export const BatchGetAssetPropertyValueHistorySkippedEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    completionStatus: z.intersection(
      BatchEntryCompletionStatusSchema,
      z
        .any()
        .meta({
          description:
            'The completion status of each entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValueHistory.html">BatchGetAssetPropertyValueHistory</a> API.',
        }),
    ),
    errorInfo: z
      .intersection(
        BatchGetAssetPropertyValueHistoryErrorInfoSchema,
        z
          .any()
          .meta({
            description: 'The error information, such as the error code and the timestamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information for an entry that has been processed by the previous <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> request.',
  })

export type BatchGetAssetPropertyValueHistorySkippedEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueHistorySkippedEntrySchema
>

export const BatchGetAssetPropertyValueHistorySkippedEntriesSchema = z.array(
  BatchGetAssetPropertyValueHistorySkippedEntrySchema,
)

export type BatchGetAssetPropertyValueHistorySkippedEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistorySkippedEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryResponseSchema = z.object({
  errorEntries: z.intersection(
    BatchGetAssetPropertyValueHistoryErrorEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of the errors (if any) associated with the batch request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
  ),
  successEntries: z.intersection(
    BatchGetAssetPropertyValueHistorySuccessEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of entries that were processed successfully by this batch request. Each success entry contains the <code>entryId</code> of the entry that succeeded and the latest query result.',
      }),
  ),
  skippedEntries: z.intersection(
    BatchGetAssetPropertyValueHistorySkippedEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of entries that were not processed by this batch request. because these entries had been completely processed by previous paginated requests. Each skipped entry contains the <code>entryId</code> of the entry that skipped.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type BatchGetAssetPropertyValueHistoryResponseSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryResponseSchema
>

export const BatchGetAssetPropertyValueHistoryEntrySchema = z
  .object({
    entryId: z.intersection(EntryIdSchema, z.any().meta({ description: 'The ID of the entry.' })),
    assetId: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({ description: 'The ID of the asset in which the asset property was created.' }),
      )
      .exactOptional(),
    propertyId: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' }))
      .exactOptional(),
    propertyAlias: z
      .intersection(
        AssetPropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    startDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time.',
          }),
      )
      .exactOptional(),
    endDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time.',
          }),
      )
      .exactOptional(),
    qualities: z
      .intersection(
        QualitiesSchema,
        z.any().meta({ description: 'The quality by which to filter asset data.' }),
      )
      .exactOptional(),
    timeOrdering: z
      .intersection(
        TimeOrderingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The chronological sorting order of the requested information.</p> <p>Default: <code>ASCENDING</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information for an asset property historical value entry that is associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchGetAssetPropertyValue.html">BatchGetAssetPropertyValueHistory</a> API.</p> <p>To identify an asset property, you must specify one of the following:</p> <ul> <li> <p>The <code>assetId</code> and <code>propertyId</code> of an asset property.</p> </li> <li> <p>A <code>propertyAlias</code>, which is a data stream alias (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). To define an asset property\'s alias, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.</p> </li> </ul>',
  })

export type BatchGetAssetPropertyValueHistoryEntrySchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryEntrySchema
>

export const BatchPutAssetPropertyValueErrorCodeSchema = z.enum([
  'ResourceNotFoundException',
  'InvalidRequestException',
  'InternalFailureException',
  'ServiceUnavailableException',
  'ThrottlingException',
  'LimitExceededException',
  'ConflictingOperationException',
  'TimestampOutOfRangeException',
  'AccessDeniedException',
])

export type BatchPutAssetPropertyValueErrorCodeSchema = z.infer<
  typeof BatchPutAssetPropertyValueErrorCodeSchema
>

export const TimestampsSchema = z.array(TimeInNanosSchema)

export type TimestampsSchema = z.infer<typeof TimestampsSchema>

export const BatchPutAssetPropertyErrorSchema = z
  .object({
    errorCode: z.intersection(
      BatchPutAssetPropertyValueErrorCodeSchema,
      z.any().meta({ description: 'The error code.' }),
    ),
    errorMessage: z.intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The associated error message.' }),
    ),
    timestamps: z.intersection(
      TimestampsSchema,
      z.any().meta({ description: 'A list of timestamps for each error, if any.' }),
    ),
  })
  .meta({
    description: 'Contains error information from updating a batch of asset property values.',
  })

export type BatchPutAssetPropertyErrorSchema = z.infer<typeof BatchPutAssetPropertyErrorSchema>

export const BatchPutAssetPropertyErrorsSchema = z.array(BatchPutAssetPropertyErrorSchema)

export type BatchPutAssetPropertyErrorsSchema = z.infer<typeof BatchPutAssetPropertyErrorsSchema>

export const BatchPutAssetPropertyErrorEntrySchema = z
  .object({
    entryId: z.intersection(
      EntryIdSchema,
      z.any().meta({ description: 'The ID of the failed entry.' }),
    ),
    errors: z.intersection(
      BatchPutAssetPropertyErrorsSchema,
      z.any().meta({ description: 'The list of update property value errors.' }),
    ),
  })
  .meta({
    description:
      'Contains error information for asset property value entries that are associated with the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API.',
  })

export type BatchPutAssetPropertyErrorEntrySchema = z.infer<
  typeof BatchPutAssetPropertyErrorEntrySchema
>

export const BatchPutAssetPropertyErrorEntriesSchema = z.array(
  BatchPutAssetPropertyErrorEntrySchema,
)

export type BatchPutAssetPropertyErrorEntriesSchema = z.infer<
  typeof BatchPutAssetPropertyErrorEntriesSchema
>

export const BatchPutAssetPropertyValueResponseSchema = z.object({
  errorEntries: z.intersection(
    BatchPutAssetPropertyErrorEntriesSchema,
    z
      .any()
      .meta({
        description:
          'A list of the errors (if any) associated with the batch put request. Each error entry contains the <code>entryId</code> of the entry that failed.',
      }),
  ),
})

export type BatchPutAssetPropertyValueResponseSchema = z.infer<
  typeof BatchPutAssetPropertyValueResponseSchema
>

export const AssetPropertyValuesSchema = z.array(AssetPropertyValueSchema)

export type AssetPropertyValuesSchema = z.infer<typeof AssetPropertyValuesSchema>

export const PutAssetPropertyValueEntrySchema = z
  .object({
    entryId: z.intersection(
      EntryIdSchema,
      z
        .any()
        .meta({
          description:
            'The user specified ID for the entry. You can use this ID to identify which entries failed.',
        }),
    ),
    assetId: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset to update.' }))
      .exactOptional(),
    propertyId: z
      .intersection(
        IDSchema,
        z.any().meta({ description: 'The ID of the asset property for this entry.' }),
      )
      .exactOptional(),
    propertyAlias: z
      .intersection(
        AssetPropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    propertyValues: z.intersection(
      AssetPropertyValuesSchema,
      z
        .any()
        .meta({
          description:
            'The list of property values to upload. You can specify up to 10 <code>propertyValues</code> array elements. ',
        }),
    ),
  })
  .meta({
    description:
      'Contains a list of value updates for an asset property in the list of asset entries consumed by the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_BatchPutAssetPropertyValue.html">BatchPutAssetPropertyValue</a> API operation.',
  })

export type PutAssetPropertyValueEntrySchema = z.infer<typeof PutAssetPropertyValueEntrySchema>

export const ARNSchema = z.string().regex(/.*/).min(1).max(1600)

export type ARNSchema = z.infer<typeof ARNSchema>

export const CreateAccessPolicyResponseSchema = z.object({
  accessPolicyId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the access policy.' }),
  ),
  accessPolicyArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
      }),
  ),
})

export type CreateAccessPolicyResponseSchema = z.infer<typeof CreateAccessPolicyResponseSchema>

export const IdentityIdSchema = z.string().regex(/\S+/).min(1).max(256)

export type IdentityIdSchema = z.infer<typeof IdentityIdSchema>

export const UserIdentitySchema = z
  .object({
    id: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'The IAM Identity Center ID of the user.' }),
    ),
  })
  .meta({ description: 'Contains information for a user identity in an access policy.' })

export type UserIdentitySchema = z.infer<typeof UserIdentitySchema>

export const GroupIdentitySchema = z
  .object({
    id: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'The IAM Identity Center ID of the group.' }),
    ),
  })
  .meta({ description: 'Contains information for a group identity in an access policy.' })

export type GroupIdentitySchema = z.infer<typeof GroupIdentitySchema>

export const IAMUserIdentitySchema = z
  .object({
    arn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the IAM user. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.</p> <note> <p>If you delete the IAM user, access policies that contain this identity include an empty <code>arn</code>. You can delete the access policy for the IAM user that no longer exists.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'Contains information about an Identity and Access Management user.' })

export type IAMUserIdentitySchema = z.infer<typeof IAMUserIdentitySchema>

export const IAMRoleIdentitySchema = z
  .object({
    arn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM ARNs</a> in the <i>IAM User Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about an Identity and Access Management role. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the <i>IAM User Guide</i>.',
  })

export type IAMRoleIdentitySchema = z.infer<typeof IAMRoleIdentitySchema>

export const PortalResourceSchema = z
  .object({ id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the portal.' })) })
  .meta({ description: 'Identifies an IoT SiteWise Monitor portal.' })

export type PortalResourceSchema = z.infer<typeof PortalResourceSchema>

export const ProjectResourceSchema = z
  .object({ id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the project.' })) })
  .meta({ description: 'Identifies a specific IoT SiteWise Monitor project.' })

export type ProjectResourceSchema = z.infer<typeof ProjectResourceSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const AssetStateSchema = z.enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'FAILED'])

export type AssetStateSchema = z.infer<typeof AssetStateSchema>

export const ErrorCodeSchema = z.enum(['VALIDATION_ERROR', 'INTERNAL_FAILURE'])

export type ErrorCodeSchema = z.infer<typeof ErrorCodeSchema>

export const DetailedErrorCodeSchema = z.enum([
  'INCOMPATIBLE_COMPUTE_LOCATION',
  'INCOMPATIBLE_FORWARDING_CONFIGURATION',
])

export type DetailedErrorCodeSchema = z.infer<typeof DetailedErrorCodeSchema>

export const DetailedErrorMessageSchema = z.string()

export type DetailedErrorMessageSchema = z.infer<typeof DetailedErrorMessageSchema>

export const DetailedErrorSchema = z
  .object({
    code: z.intersection(
      DetailedErrorCodeSchema,
      z.any().meta({ description: 'The error code. ' }),
    ),
    message: z.intersection(
      DetailedErrorMessageSchema,
      z.any().meta({ description: 'The error message. ' }),
    ),
  })
  .meta({ description: 'Contains detailed error information. ' })

export type DetailedErrorSchema = z.infer<typeof DetailedErrorSchema>

export const DetailedErrorsSchema = z.array(DetailedErrorSchema)

export type DetailedErrorsSchema = z.infer<typeof DetailedErrorsSchema>

export const ErrorDetailsSchema = z
  .object({
    code: z.intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' })),
    message: z.intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The error message.' }),
    ),
    details: z
      .intersection(
        DetailedErrorsSchema,
        z.any().meta({ description: ' A list of detailed errors. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the details of an IoT SiteWise error.' })

export type ErrorDetailsSchema = z.infer<typeof ErrorDetailsSchema>

export const AssetStatusSchema = z
  .object({
    state: z.intersection(
      AssetStateSchema,
      z.any().meta({ description: 'The current status of the asset.' }),
    ),
    error: z
      .intersection(
        ErrorDetailsSchema,
        z.any().meta({ description: 'Contains associated error information, if any.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the current status of an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type AssetStatusSchema = z.infer<typeof AssetStatusSchema>

export const CreateAssetResponseSchema = z.object({
  assetId: z.intersection(
    IDSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the asset. This ID uniquely identifies the asset within IoT SiteWise and can be used with other IoT SiteWise APIs.',
      }),
  ),
  assetArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      }),
  ),
  assetStatus: z.intersection(
    AssetStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the asset, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type CreateAssetResponseSchema = z.infer<typeof CreateAssetResponseSchema>

export const AssetModelStateSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'PROPAGATING',
  'DELETING',
  'FAILED',
])

export type AssetModelStateSchema = z.infer<typeof AssetModelStateSchema>

export const AssetModelStatusSchema = z
  .object({
    state: z.intersection(
      AssetModelStateSchema,
      z.any().meta({ description: 'The current state of the asset model.' }),
    ),
    error: z
      .intersection(
        ErrorDetailsSchema,
        z.any().meta({ description: 'Contains associated error information, if any.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains current status information for an asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-and-model-states.html">Asset and model states</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type AssetModelStatusSchema = z.infer<typeof AssetModelStatusSchema>

export const CreateAssetModelResponseSchema = z.object({
  assetModelId: z.intersection(
    IDSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the asset model. You can use this ID when you call other IoT SiteWise APIs.',
      }),
  ),
  assetModelArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      }),
  ),
  assetModelStatus: z.intersection(
    AssetModelStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the asset model, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type CreateAssetModelResponseSchema = z.infer<typeof CreateAssetModelResponseSchema>

export const NameSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)
  .max(256)

export type NameSchema = z.infer<typeof NameSchema>

export const PropertyDataTypeSchema = z.enum(['STRING', 'INTEGER', 'DOUBLE', 'BOOLEAN', 'STRUCT'])

export type PropertyDataTypeSchema = z.infer<typeof PropertyDataTypeSchema>

export const PropertyUnitSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)
  .max(256)

export type PropertyUnitSchema = z.infer<typeof PropertyUnitSchema>

export const DefaultValueSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)
  .max(1024)

export type DefaultValueSchema = z.infer<typeof DefaultValueSchema>

export const AttributeSchema = z
  .object({
    defaultValue: z
      .intersection(
        DefaultValueSchema,
        z
          .any()
          .meta({
            description:
              'The default value of the asset model property attribute. All assets that you create from the asset model contain this attribute value. You can update an attribute\'s value after you create an asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-attribute-values.html">Updating attribute values</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an asset attribute property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#attributes">Attributes</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type AttributeSchema = z.infer<typeof AttributeSchema>

export const ForwardingConfigStateSchema = z.enum(['DISABLED', 'ENABLED'])

export type ForwardingConfigStateSchema = z.infer<typeof ForwardingConfigStateSchema>

export const ForwardingConfigSchema = z
  .object({
    state: z.intersection(
      ForwardingConfigStateSchema,
      z.any().meta({ description: 'The forwarding state for the given property. ' }),
    ),
  })
  .meta({ description: 'The forwarding configuration for a given property.' })

export type ForwardingConfigSchema = z.infer<typeof ForwardingConfigSchema>

export const MeasurementProcessingConfigSchema = z
  .object({
    forwardingConfig: z.intersection(
      ForwardingConfigSchema,
      z
        .any()
        .meta({ description: 'The forwarding configuration for the given measurement property. ' }),
    ),
  })
  .meta({
    description:
      'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
  })

export type MeasurementProcessingConfigSchema = z.infer<typeof MeasurementProcessingConfigSchema>

export const MeasurementSchema = z
  .object({
    processingConfig: z
      .intersection(
        MeasurementProcessingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The processing configuration for the given measurement property. You can configure measurements to be kept at the edge or forwarded to the Amazon Web Services Cloud. By default, measurements are forwarded to the cloud.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an asset measurement property. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#measurements">Measurements</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type MeasurementSchema = z.infer<typeof MeasurementSchema>

export const ExpressionSchema = z.string().min(1).max(1024)

export type ExpressionSchema = z.infer<typeof ExpressionSchema>

export const VariableNameSchema = z
  .string()
  .regex(/^[a-z][a-z0-9_]*$/)
  .min(1)
  .max(64)

export type VariableNameSchema = z.infer<typeof VariableNameSchema>

export const MacroSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)
  .max(256)

export type MacroSchema = z.infer<typeof MacroSchema>

export const VariableValueSchema = z
  .object({
    propertyId: z.intersection(
      MacroSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the property to use as the variable. You can use the property <code>name</code> if it's from the same asset model.",
        }),
    ),
    hierarchyId: z
      .intersection(
        MacroSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the hierarchy to query for the property ID. You can use the hierarchy\'s name instead of the hierarchy\'s ID.</p> <p>You use a hierarchy ID instead of a model ID because you can have several hierarchies using the same model and therefore the same <code>propertyId</code>. For example, you might have separately grouped assets that come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identifies a property value used in an expression.' })

export type VariableValueSchema = z.infer<typeof VariableValueSchema>

export const ExpressionVariableSchema = z
  .object({
    name: z.intersection(
      VariableNameSchema,
      z
        .any()
        .meta({ description: 'The friendly name of the variable to be used in the expression.' }),
    ),
    value: z.intersection(
      VariableValueSchema,
      z
        .any()
        .meta({
          description: 'The variable that identifies an asset property from which to use values.',
        }),
    ),
  })
  .meta({ description: 'Contains expression variable information.' })

export type ExpressionVariableSchema = z.infer<typeof ExpressionVariableSchema>

export const ExpressionVariablesSchema = z.array(ExpressionVariableSchema)

export type ExpressionVariablesSchema = z.infer<typeof ExpressionVariablesSchema>

export const ComputeLocationSchema = z.enum(['EDGE', 'CLOUD'])

export type ComputeLocationSchema = z.infer<typeof ComputeLocationSchema>

export const TransformProcessingConfigSchema = z
  .object({
    computeLocation: z.intersection(
      ComputeLocationSchema,
      z.any().meta({ description: 'The compute location for the given transform property. ' }),
    ),
    forwardingConfig: ForwardingConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
  })

export type TransformProcessingConfigSchema = z.infer<typeof TransformProcessingConfigSchema>

export const TransformSchema = z
  .object({
    expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The mathematical expression that defines the transformation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
    ),
    variables: z.intersection(
      ExpressionVariablesSchema,
      z.any().meta({ description: 'The list of variables used in the expression.' }),
    ),
    processingConfig: z
      .intersection(
        TransformProcessingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The processing configuration for the given transform property. You can configure transforms to be kept at the edge or forwarded to the Amazon Web Services Cloud. You can also configure transforms to be computed at the edge or in the cloud.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains an asset transform property. A transform is a one-to-one mapping of a property\'s data points from one form to another. For example, you can use a transform to convert a Celsius data stream to Fahrenheit by applying the transformation expression to each data point of the Celsius stream. A transform can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#transforms">Transforms</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  })

export type TransformSchema = z.infer<typeof TransformSchema>

export const IntervalSchema = z.string().min(2).max(23)

export type IntervalSchema = z.infer<typeof IntervalSchema>

export const OffsetSchema = z.string().min(2).max(25)

export type OffsetSchema = z.infer<typeof OffsetSchema>

export const TumblingWindowSchema = z
  .object({
    interval: z.intersection(
      IntervalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time interval for the tumbling window. The interval time must be between 1 minute and 1 week.</p> <p>IoT SiteWise computes the <code>1w</code> interval the end of Sunday at midnight each week (UTC), the <code>1d</code> interval at the end of each day at midnight (UTC), the <code>1h</code> interval at the end of each hour, and so on. </p> <p>When IoT SiteWise aggregates data points for metric computations, the start of each interval is exclusive and the end of each interval is inclusive. IoT SiteWise places the computed data point at the end of the interval.</p>',
        }),
    ),
    offset: z
      .intersection(
        OffsetSchema,
        z
          .any()
          .meta({
            description:
              '<p>The offset for the tumbling window. The <code>offset</code> parameter accepts the following:</p> <ul> <li> <p>The offset time.</p> <p>For example, if you specify <code>18h</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The ISO 8601 format.</p> <p>For example, if you specify <code>PT18H</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (UTC), you get the first aggregation result at 6 PM (UTC) the next day.</p> </li> </ul> </li> <li> <p>The 24-hour clock.</p> <p>For example, if you specify <code>00:03:00</code> for <code>offset</code>, <code>5m</code> for <code>interval</code>, and you create the metric at 2 PM (UTC), you get the first aggregation result at 2:03 PM (UTC). You get the second aggregation result at 2:08 PM (UTC). </p> </li> <li> <p>The offset time zone.</p> <p>For example, if you specify <code>2021-07-23T18:00-08</code> for <code>offset</code> and <code>1d</code> for <code>interval</code>, IoT SiteWise aggregates data in one of the following ways:</p> <ul> <li> <p>If you create the metric before or at 6 PM (PST), you get the first aggregation result at 6 PM (PST) on the day when you create the metric.</p> </li> <li> <p>If you create the metric after 6 PM (PST), you get the first aggregation result at 6 PM (PST) the next day.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains a tumbling window, which is a repeating fixed-sized, non-overlapping, and contiguous time window. You can use this window in metrics to aggregate data from properties and other assets.</p> <p>You can use <code>m</code>, <code>h</code>, <code>d</code>, and <code>w</code> when you specify an interval or offset. Note that <code>m</code> represents minutes, <code>h</code> represents hours, <code>d</code> represents days, and <code>w</code> represents weeks. You can also use <code>s</code> to represent seconds in <code>offset</code>.</p> <p>The <code>interval</code> and <code>offset</code> parameters support the <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a>. For example, <code>PT5S</code> represents 5 seconds, <code>PT5M</code> represents 5 minutes, and <code>PT5H</code> represents 5 hours.</p>',
  })

export type TumblingWindowSchema = z.infer<typeof TumblingWindowSchema>

export const MetricWindowSchema = z
  .object({
    tumbling: z
      .intersection(
        TumblingWindowSchema,
        z.any().meta({ description: 'The tumbling time interval window.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a time interval window used for data aggregate computations (for example, average, sum, count, and so on).',
  })

export type MetricWindowSchema = z.infer<typeof MetricWindowSchema>

export const MetricProcessingConfigSchema = z
  .object({
    computeLocation: z.intersection(
      ComputeLocationSchema,
      z.any().meta({ description: 'The compute location for the given metric property. ' }),
    ),
  })
  .meta({
    description:
      'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
  })

export type MetricProcessingConfigSchema = z.infer<typeof MetricProcessingConfigSchema>

export const MetricSchema = z
  .object({
    expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The mathematical expression that defines the metric aggregation function. You can specify up to 10 variables per expression. You can specify up to 10 functions per expression. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
    ),
    variables: z.intersection(
      ExpressionVariablesSchema,
      z.any().meta({ description: 'The list of variables used in the expression.' }),
    ),
    window: z.intersection(
      MetricWindowSchema,
      z
        .any()
        .meta({
          description:
            "The window (time interval) over which IoT SiteWise computes the metric's aggregation expression. IoT SiteWise computes one data point per <code>window</code>.",
        }),
    ),
    processingConfig: z
      .intersection(
        MetricProcessingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The processing configuration for the given metric property. You can configure metrics to be computed at the edge or in the Amazon Web Services Cloud. By default, metrics are forwarded to the cloud.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains an asset metric property. With metrics, you can calculate aggregate functions, such as an average, maximum, or minimum, as specified through an expression. A metric maps several values to a single value (such as a sum).</p> <p>The maximum number of dependent/cascading variables used in any one metric calculation is 10. Therefore, a <i>root</i> metric can have up to 10 cascading metrics in its computational dependency tree. Additionally, a metric can only have a data type of <code>DOUBLE</code> and consume properties with data types of <code>INTEGER</code> or <code>DOUBLE</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html#metrics">Metrics</a> in the <i>IoT SiteWise User Guide</i>.</p>',
  })

export type MetricSchema = z.infer<typeof MetricSchema>

export const PropertyTypeSchema = z
  .object({
    attribute: z
      .intersection(
        AttributeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an asset attribute property. An attribute generally contains static information, such as the serial number of an <a href="https://en.wikipedia.org/wiki/Internet_of_things#Industrial_applications">IIoT</a> wind turbine.',
          }),
      )
      .exactOptional(),
    measurement: z
      .intersection(
        MeasurementSchema,
        z
          .any()
          .meta({
            description:
              "Specifies an asset measurement property. A measurement represents a device's raw sensor data stream, such as timestamped temperature values or timestamped power values.",
          }),
      )
      .exactOptional(),
    transform: z
      .intersection(
        TransformSchema,
        z
          .any()
          .meta({
            description:
              "Specifies an asset transform property. A transform contains a mathematical expression that maps a property's data points from one form to another, such as a unit conversion from Celsius to Fahrenheit.",
          }),
      )
      .exactOptional(),
    metric: z
      .intersection(
        MetricSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an asset metric property. A metric contains a mathematical expression that uses aggregate functions to process all input data points over a time interval and output a single data point, such as to calculate the average hourly temperature.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a property type, which can be one of <code>attribute</code>, <code>measurement</code>, <code>metric</code>, or <code>transform</code>.',
  })

export type PropertyTypeSchema = z.infer<typeof PropertyTypeSchema>

export const AssetModelPropertyDefinitionSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the property definition.' }),
    ),
    dataType: z.intersection(
      PropertyDataTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data type of the property definition.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this property.</p>',
        }),
    ),
    dataTypeSpec: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The data type of the structure for this property. This parameter is required on properties that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you define this property. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        PropertyUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit of the property definition, such as <code>Newtons</code> or <code>RPM</code>.',
          }),
      )
      .exactOptional(),
    type: z.intersection(
      PropertyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The property definition type (see <code>PropertyType</code>). You can only specify one type in a property definition.',
        }),
    ),
  })
  .meta({
    description:
      'Contains an asset model property definition. This property definition is applied to all assets created from the asset model.',
  })

export type AssetModelPropertyDefinitionSchema = z.infer<typeof AssetModelPropertyDefinitionSchema>

export const AssetModelHierarchyDefinitionSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the asset model hierarchy definition (as specified in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation).',
        }),
    ),
    childAssetModelId: z.intersection(
      IDSchema,
      z.any().meta({ description: 'The ID of an asset model for this hierarchy.' }),
    ),
  })
  .meta({
    description:
      'Contains an asset model hierarchy used in asset model creation. An asset model hierarchy determines the kind (or type) of asset that can belong to a hierarchy.',
  })

export type AssetModelHierarchyDefinitionSchema = z.infer<
  typeof AssetModelHierarchyDefinitionSchema
>

export const DescriptionSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)
  .max(2048)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const AssetModelCompositeModelDefinitionSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the composite model.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the composite model.' }),
      )
      .exactOptional(),
    type: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
        }),
    ),
    properties: z
      .any()
      .meta({ description: 'The asset property definitions for this composite model.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a composite model definition in an asset model. This composite model definition is applied to all assets created from the asset model.',
  })

export type AssetModelCompositeModelDefinitionSchema = z.infer<
  typeof AssetModelCompositeModelDefinitionSchema
>

export const JobStatusSchema = z.enum([
  'PENDING',
  'CANCELLED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'COMPLETED_WITH_FAILURES',
])

export type JobStatusSchema = z.infer<typeof JobStatusSchema>

export const CreateBulkImportJobResponseSchema = z.object({
  jobId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the job.' })),
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name that helps identify the job request.' }),
  ),
  jobStatus: z.intersection(
    JobStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      }),
  ),
})

export type CreateBulkImportJobResponseSchema = z.infer<typeof CreateBulkImportJobResponseSchema>

export const BucketSchema = z.string().min(3).max(63)

export type BucketSchema = z.infer<typeof BucketSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const FileSchema = z
  .object({
    bucket: z.intersection(
      BucketSchema,
      z
        .any()
        .meta({ description: 'The name of the Amazon S3 bucket from which data is imported.' }),
    ),
    key: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The key of the Amazon S3 object that contains your data. Each object has a key that is a unique identifier. Each object has exactly one key.',
        }),
    ),
    versionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version ID to identify a specific version of the Amazon S3 object that contains your data.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The file in Amazon S3 where your data is saved. ' })

export type FileSchema = z.infer<typeof FileSchema>

export const ColumnNameSchema = z.enum([
  'ALIAS',
  'ASSET_ID',
  'PROPERTY_ID',
  'DATA_TYPE',
  'TIMESTAMP_SECONDS',
  'TIMESTAMP_NANO_OFFSET',
  'QUALITY',
  'VALUE',
])

export type ColumnNameSchema = z.infer<typeof ColumnNameSchema>

export const ColumnNamesSchema = z.array(ColumnNameSchema)

export type ColumnNamesSchema = z.infer<typeof ColumnNamesSchema>

export const CsvSchema = z
  .object({
    columnNames: z
      .intersection(
        ColumnNamesSchema,
        z.any().meta({ description: 'The column names specified in the .csv file.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A .csv file.' })

export type CsvSchema = z.infer<typeof CsvSchema>

export const FileFormatSchema = z
  .object({
    csv: z
      .intersection(CsvSchema, z.any().meta({ description: 'The .csv file format.' }))
      .exactOptional(),
  })
  .meta({ description: 'The file format of the data.' })

export type FileFormatSchema = z.infer<typeof FileFormatSchema>

export const CreateDashboardResponseSchema = z.object({
  dashboardId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the dashboard.' })),
  dashboardArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
      }),
  ),
})

export type CreateDashboardResponseSchema = z.infer<typeof CreateDashboardResponseSchema>

export const CreateGatewayResponseSchema = z.object({
  gatewayId: z.intersection(
    IDSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the gateway device. You can use this ID when you call other IoT SiteWise APIs.',
      }),
  ),
  gatewayArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
      }),
  ),
})

export type CreateGatewayResponseSchema = z.infer<typeof CreateGatewayResponseSchema>

export const GreengrassSchema = z
  .object({
    groupArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Greengrass group. For more information about how to find a group\'s ARN, see <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/listgroups-get.html">ListGroups</a> and <a href="https://docs.aws.amazon.com/greengrass/latest/apireference/getgroup-get.html">GetGroup</a> in the <i>IoT Greengrass API Reference</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Contains details for a gateway that runs on IoT Greengrass. To create a gateway that runs on IoT Greengrass, you must add the IoT SiteWise connector to a Greengrass group and deploy it. Your Greengrass group must also have permissions to upload data to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type GreengrassSchema = z.infer<typeof GreengrassSchema>

export const CoreDeviceThingNameSchema = z.string().min(1).max(128)

export type CoreDeviceThingNameSchema = z.infer<typeof CoreDeviceThingNameSchema>

export const GreengrassV2Schema = z
  .object({
    coreDeviceThingName: z.intersection(
      CoreDeviceThingNameSchema,
      z
        .any()
        .meta({ description: 'The name of the IoT thing for your IoT Greengrass V2 core device.' }),
    ),
  })
  .meta({
    description:
      'Contains details for a gateway that runs on IoT Greengrass V2. To create a gateway that runs on IoT Greengrass V2, you must deploy the IoT SiteWise Edge component to your gateway device. Your <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/device-service-role.html">Greengrass device role</a> must use the <code>AWSIoTSiteWiseEdgeAccess</code> policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/sw-gateways.html">Using IoT SiteWise at the edge</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type GreengrassV2Schema = z.infer<typeof GreengrassV2Schema>

export const UrlSchema = z
  .string()
  .regex(/^(http|https)\:\/\/\S+/)
  .min(1)
  .max(256)

export type UrlSchema = z.infer<typeof UrlSchema>

export const PortalStateSchema = z.enum(['CREATING', 'UPDATING', 'DELETING', 'ACTIVE', 'FAILED'])

export type PortalStateSchema = z.infer<typeof PortalStateSchema>

export const MonitorErrorCodeSchema = z.enum([
  'INTERNAL_FAILURE',
  'VALIDATION_ERROR',
  'LIMIT_EXCEEDED',
])

export type MonitorErrorCodeSchema = z.infer<typeof MonitorErrorCodeSchema>

export const MonitorErrorMessageSchema = z.string()

export type MonitorErrorMessageSchema = z.infer<typeof MonitorErrorMessageSchema>

export const MonitorErrorDetailsSchema = z
  .object({
    code: z
      .intersection(MonitorErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    message: z
      .intersection(MonitorErrorMessageSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains IoT SiteWise Monitor error details.' })

export type MonitorErrorDetailsSchema = z.infer<typeof MonitorErrorDetailsSchema>

export const PortalStatusSchema = z
  .object({
    state: z.intersection(
      PortalStateSchema,
      z.any().meta({ description: 'The current state of the portal.' }),
    ),
    error: z
      .intersection(
        MonitorErrorDetailsSchema,
        z.any().meta({ description: 'Contains associated error information, if any.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the current status of a portal.' })

export type PortalStatusSchema = z.infer<typeof PortalStatusSchema>

export const SSOApplicationIdSchema = z
  .string()
  .regex(/^[!-~]*/)
  .min(1)
  .max(64)

export type SSOApplicationIdSchema = z.infer<typeof SSOApplicationIdSchema>

export const CreatePortalResponseSchema = z.object({
  portalId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the created portal.' }),
  ),
  portalArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
      }),
  ),
  portalStartUrl: z.intersection(
    UrlSchema,
    z
      .any()
      .meta({
        description:
          'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      }),
  ),
  portalStatus: z.intersection(
    PortalStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the portal, which contains a state (<code>CREATING</code> after successfully calling this operation) and any error message.',
      }),
  ),
  ssoApplicationId: z.intersection(
    SSOApplicationIdSchema,
    z
      .any()
      .meta({
        description:
          'The associated IAM Identity Center application ID, if the portal uses IAM Identity Center.',
      }),
  ),
})

export type CreatePortalResponseSchema = z.infer<typeof CreatePortalResponseSchema>

export const ImageFileDataSchema = z.string().min(1).max(1500000)

export type ImageFileDataSchema = z.infer<typeof ImageFileDataSchema>

export const ImageFileTypeSchema = z.literal('PNG')

export type ImageFileTypeSchema = z.infer<typeof ImageFileTypeSchema>

export const CreateProjectResponseSchema = z.object({
  projectId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the project.' })),
  projectArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
      }),
  ),
})

export type CreateProjectResponseSchema = z.infer<typeof CreateProjectResponseSchema>

export const DeleteAccessPolicyResponseSchema = z.object({})

export type DeleteAccessPolicyResponseSchema = z.infer<typeof DeleteAccessPolicyResponseSchema>

export const DeleteAssetResponseSchema = z.object({
  assetStatus: z.intersection(
    AssetStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the asset, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type DeleteAssetResponseSchema = z.infer<typeof DeleteAssetResponseSchema>

export const DeleteAssetModelResponseSchema = z.object({
  assetModelStatus: z.intersection(
    AssetModelStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the asset model, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type DeleteAssetModelResponseSchema = z.infer<typeof DeleteAssetModelResponseSchema>

export const DeleteDashboardResponseSchema = z.object({})

export type DeleteDashboardResponseSchema = z.infer<typeof DeleteDashboardResponseSchema>

export const DeletePortalResponseSchema = z.object({
  portalStatus: z.intersection(
    PortalStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the portal, which contains a state (<code>DELETING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type DeletePortalResponseSchema = z.infer<typeof DeletePortalResponseSchema>

export const DeleteProjectResponseSchema = z.object({})

export type DeleteProjectResponseSchema = z.infer<typeof DeleteProjectResponseSchema>

export const IdentitySchema = z
  .object({
    user: z
      .intersection(
        UserIdentitySchema,
        z.any().meta({ description: 'An IAM Identity Center user identity.' }),
      )
      .exactOptional(),
    group: z
      .intersection(
        GroupIdentitySchema,
        z.any().meta({ description: 'An IAM Identity Center group identity.' }),
      )
      .exactOptional(),
    iamUser: z
      .intersection(IAMUserIdentitySchema, z.any().meta({ description: 'An IAM user identity.' }))
      .exactOptional(),
    iamRole: z
      .intersection(IAMRoleIdentitySchema, z.any().meta({ description: 'An IAM role identity.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
  })

export type IdentitySchema = z.infer<typeof IdentitySchema>

export const ResourceSchema = z
  .object({
    portal: z
      .intersection(PortalResourceSchema, z.any().meta({ description: 'A portal resource.' }))
      .exactOptional(),
    project: z
      .intersection(ProjectResourceSchema, z.any().meta({ description: 'A project resource.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.' })

export type ResourceSchema = z.infer<typeof ResourceSchema>

export const PermissionSchema = z.enum(['ADMINISTRATOR', 'VIEWER'])

export type PermissionSchema = z.infer<typeof PermissionSchema>

export const DescribeAccessPolicyResponseSchema = z.object({
  accessPolicyId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the access policy.' }),
  ),
  accessPolicyArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the access policy, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:access-policy/${AccessPolicyId}</code> </p>',
      }),
  ),
  accessPolicyIdentity: z.intersection(
    IdentitySchema,
    z
      .any()
      .meta({
        description:
          'The identity (IAM Identity Center user, IAM Identity Center group, or IAM user) to which this access policy applies.',
      }),
  ),
  accessPolicyResource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description:
          'The IoT SiteWise Monitor resource (portal or project) to which this access policy provides access.',
      }),
  ),
  accessPolicyPermission: z.intersection(
    PermissionSchema,
    z
      .any()
      .meta({
        description:
          'The access policy permission. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
  ),
  accessPolicyCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the access policy was created, in Unix epoch time.' }),
  ),
  accessPolicyLastUpdateDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'The date the access policy was last updated, in Unix epoch time.' }),
  ),
})

export type DescribeAccessPolicyResponseSchema = z.infer<typeof DescribeAccessPolicyResponseSchema>

export const PropertyAliasSchema = z
  .string()
  .regex(/[^\u0000-\u001F\u007F]+/)
  .min(1)

export type PropertyAliasSchema = z.infer<typeof PropertyAliasSchema>

export const PropertyNotificationTopicSchema = z.string()

export type PropertyNotificationTopicSchema = z.infer<typeof PropertyNotificationTopicSchema>

export const PropertyNotificationStateSchema = z.enum(['ENABLED', 'DISABLED'])

export type PropertyNotificationStateSchema = z.infer<typeof PropertyNotificationStateSchema>

export const PropertyNotificationSchema = z
  .object({
    topic: z.intersection(
      PropertyNotificationTopicSchema,
      z
        .any()
        .meta({
          description:
            'The MQTT topic to which IoT SiteWise publishes property value update notifications.',
        }),
    ),
    state: z.intersection(
      PropertyNotificationStateSchema,
      z.any().meta({ description: 'The current notification state.' }),
    ),
  })
  .meta({
    description:
      'Contains asset property value notification information. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.',
  })

export type PropertyNotificationSchema = z.infer<typeof PropertyNotificationSchema>

export const AssetPropertySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' })),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the property.' })),
    alias: z
      .intersection(
        PropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    notification: z
      .intersection(
        PropertyNotificationSchema,
        z
          .any()
          .meta({
            description:
              'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
          }),
      )
      .exactOptional(),
    dataType: z.intersection(
      PropertyDataTypeSchema,
      z.any().meta({ description: 'The data type of the asset property.' }),
    ),
    dataTypeSpec: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        PropertyUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains asset property information.' })

export type AssetPropertySchema = z.infer<typeof AssetPropertySchema>

export const AssetPropertiesSchema = z.array(AssetPropertySchema)

export type AssetPropertiesSchema = z.infer<typeof AssetPropertiesSchema>

export const AssetHierarchySchema = z
  .object({
    id: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({ description: 'The ID of the hierarchy. This ID is a <code>hierarchyId</code>.' }),
      )
      .exactOptional(),
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The hierarchy name provided in the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
        }),
    ),
  })
  .meta({ description: "Describes an asset hierarchy that contains a hierarchy's name and ID." })

export type AssetHierarchySchema = z.infer<typeof AssetHierarchySchema>

export const AssetHierarchiesSchema = z.array(AssetHierarchySchema)

export type AssetHierarchiesSchema = z.infer<typeof AssetHierarchiesSchema>

export const AssetCompositeModelSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the composite model.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the composite model.' }),
      )
      .exactOptional(),
    type: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
        }),
    ),
    properties: z
      .any()
      .meta({ description: 'The asset properties that this composite model defines.' }),
    id: z
      .intersection(
        IDSchema,
        z.any().meta({ description: ' The ID of the asset composite model. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains information about a composite model in an asset. This object contains the asset's properties that you define in the composite model.",
  })

export type AssetCompositeModelSchema = z.infer<typeof AssetCompositeModelSchema>

export const AssetCompositeModelsSchema = z.array(AssetCompositeModelSchema)

export type AssetCompositeModelsSchema = z.infer<typeof AssetCompositeModelsSchema>

export const DescribeAssetResponseSchema = z.object({
  assetId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset.' })),
  assetArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
      }),
  ),
  assetName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the asset.' })),
  assetModelId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the asset model that was used to create the asset.' }),
  ),
  assetProperties: z.intersection(
    AssetPropertiesSchema,
    z
      .any()
      .meta({
        description:
          "<p>The list of asset properties for the asset.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetCompositeModels</code> object.</p>",
      }),
  ),
  assetHierarchies: z.intersection(
    AssetHierarchiesSchema,
    z
      .any()
      .meta({
        description:
          'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
      }),
  ),
  assetCompositeModels: z
    .intersection(
      AssetCompositeModelsSchema,
      z.any().meta({ description: 'The composite models for the asset.' }),
    )
    .exactOptional(),
  assetCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the asset was created, in Unix epoch time.' }),
  ),
  assetLastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the asset was last updated, in Unix epoch time.' }),
  ),
  assetStatus: z.intersection(
    AssetStatusSchema,
    z
      .any()
      .meta({
        description:
          'The current status of the asset, which contains a state and any error message.',
      }),
  ),
  assetDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description for the asset.' }))
    .exactOptional(),
})

export type DescribeAssetResponseSchema = z.infer<typeof DescribeAssetResponseSchema>

export const AssetModelPropertySchema = z
  .object({
    id: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset model property.' }))
      .exactOptional(),
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the asset model property.' }),
    ),
    dataType: z.intersection(
      PropertyDataTypeSchema,
      z.any().meta({ description: 'The data type of the asset model property.' }),
    ),
    dataTypeSpec: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        PropertyUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit of the asset model property, such as <code>Newtons</code> or <code>RPM</code>.',
          }),
      )
      .exactOptional(),
    type: z.intersection(
      PropertyTypeSchema,
      z.any().meta({ description: 'The property type (see <code>PropertyType</code>).' }),
    ),
  })
  .meta({ description: 'Contains information about an asset model property.' })

export type AssetModelPropertySchema = z.infer<typeof AssetModelPropertySchema>

export const AssetModelPropertiesSchema = z.array(AssetModelPropertySchema)

export type AssetModelPropertiesSchema = z.infer<typeof AssetModelPropertiesSchema>

export const AssetModelHierarchySchema = z
  .object({
    id: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the asset model hierarchy. This ID is a <code>hierarchyId</code>.',
          }),
      )
      .exactOptional(),
    name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the asset model hierarchy that you specify by using the <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_CreateAssetModel.html">CreateAssetModel</a> or <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetModel.html">UpdateAssetModel</a> API operation.',
        }),
    ),
    childAssetModelId: z.intersection(
      IDSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the asset model. All assets in this hierarchy must be instances of the <code>childAssetModelId</code> asset model.',
        }),
    ),
  })
  .meta({
    description:
      "Describes an asset hierarchy that contains a hierarchy's name, ID, and child asset model ID that specifies the type of asset that can be in this hierarchy.",
  })

export type AssetModelHierarchySchema = z.infer<typeof AssetModelHierarchySchema>

export const AssetModelHierarchiesSchema = z.array(AssetModelHierarchySchema)

export type AssetModelHierarchiesSchema = z.infer<typeof AssetModelHierarchiesSchema>

export const AssetModelCompositeModelSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the composite model.' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the composite model.' }),
      )
      .exactOptional(),
    type: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The type of the composite model. For alarm composite models, this type is <code>AWS/ALARM</code>.',
        }),
    ),
    properties: z
      .any()
      .meta({ description: 'The asset property definitions for this composite model.' })
      .exactOptional(),
    id: z
      .intersection(
        IDSchema,
        z.any().meta({ description: ' The ID of the asset model composite model. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a composite model in an asset model. This object contains the asset property definitions that you define in the composite model.',
  })

export type AssetModelCompositeModelSchema = z.infer<typeof AssetModelCompositeModelSchema>

export const AssetModelCompositeModelsSchema = z.array(AssetModelCompositeModelSchema)

export type AssetModelCompositeModelsSchema = z.infer<typeof AssetModelCompositeModelsSchema>

export const DescribeAssetModelResponseSchema = z.object({
  assetModelId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the asset model.' }),
  ),
  assetModelArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
      }),
  ),
  assetModelName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the asset model.' }),
  ),
  assetModelDescription: z.intersection(
    DescriptionSchema,
    z.any().meta({ description: "The asset model's description." }),
  ),
  assetModelProperties: z.intersection(
    AssetModelPropertiesSchema,
    z
      .any()
      .meta({
        description:
          "<p>The list of asset properties for the asset model.</p> <p>This object doesn't include properties that you define in composite models. You can find composite model properties in the <code>assetModelCompositeModels</code> object.</p>",
      }),
  ),
  assetModelHierarchies: z.intersection(
    AssetModelHierarchiesSchema,
    z
      .any()
      .meta({
        description:
          'A list of asset model hierarchies that each contain a <code>childAssetModelId</code> and a <code>hierarchyId</code> (named <code>id</code>). A hierarchy specifies allowed parent/child asset relationships for an asset model.',
      }),
  ),
  assetModelCompositeModels: z
    .intersection(
      AssetModelCompositeModelsSchema,
      z.any().meta({ description: 'The list of composite asset models for the asset model.' }),
    )
    .exactOptional(),
  assetModelCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the asset model was created, in Unix epoch time.' }),
  ),
  assetModelLastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the asset model was last updated, in Unix epoch time.' }),
  ),
  assetModelStatus: z.intersection(
    AssetModelStatusSchema,
    z
      .any()
      .meta({
        description:
          'The current status of the asset model, which contains a state and any error message.',
      }),
  ),
})

export type DescribeAssetModelResponseSchema = z.infer<typeof DescribeAssetModelResponseSchema>

export const PropertySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' })),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the property.' })),
    alias: z
      .intersection(
        PropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    notification: z
      .intersection(
        PropertyNotificationSchema,
        z
          .any()
          .meta({
            description:
              'The asset property\'s notification topic and state. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_UpdateAssetProperty.html">UpdateAssetProperty</a>.',
          }),
      )
      .exactOptional(),
    dataType: z.intersection(
      PropertyDataTypeSchema,
      z.any().meta({ description: 'The property data type.' }),
    ),
    unit: z
      .intersection(
        PropertyUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the asset property.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        PropertyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The property type (see <code>PropertyType</code>). A property contains one type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains asset property information.' })

export type PropertySchema = z.infer<typeof PropertySchema>

export const CompositeModelPropertySchema = z
  .object({
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the property.' })),
    type: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The type of the composite model that defines this property.' }),
    ),
    assetProperty: PropertySchema,
    id: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({ description: ' The ID of the composite model that contains the property. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a composite model property on an asset.' })

export type CompositeModelPropertySchema = z.infer<typeof CompositeModelPropertySchema>

export const DescribeAssetPropertyResponseSchema = z.object({
  assetId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset.' })),
  assetName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the asset.' })),
  assetModelId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the asset model.' }),
  ),
  assetProperty: z
    .intersection(
      PropertySchema,
      z
        .any()
        .meta({
          description:
            "<p>The asset property's definition, alias, and notification state.</p> <p>This response includes this object for normal asset properties. If you describe an asset property in a composite model, this response includes the asset property information in <code>compositeModel</code>.</p>",
        }),
    )
    .exactOptional(),
  compositeModel: z
    .intersection(
      CompositeModelPropertySchema,
      z
        .any()
        .meta({
          description:
            'The composite asset model that declares this asset property, if this asset property exists in a composite model.',
        }),
    )
    .exactOptional(),
})

export type DescribeAssetPropertyResponseSchema = z.infer<
  typeof DescribeAssetPropertyResponseSchema
>

export const FilesSchema = z.array(FileSchema)

export type FilesSchema = z.infer<typeof FilesSchema>

export const ErrorReportLocationSchema = z
  .object({
    bucket: z.intersection(
      BucketSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
        }),
    ),
    prefix: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon S3 destination where errors associated with the job creation request are saved.',
  })

export type ErrorReportLocationSchema = z.infer<typeof ErrorReportLocationSchema>

export const JobConfigurationSchema = z
  .object({
    fileFormat: z.intersection(
      FileFormatSchema,
      z.any().meta({ description: 'The file format of the data in Amazon S3.' }),
    ),
  })
  .meta({
    description:
      'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
  })

export type JobConfigurationSchema = z.infer<typeof JobConfigurationSchema>

export const DescribeBulkImportJobResponseSchema = z.object({
  jobId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the job.' })),
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name that helps identify the job request.' }),
  ),
  jobStatus: z.intersection(
    JobStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
      }),
  ),
  jobRoleArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      }),
  ),
  files: z.intersection(
    FilesSchema,
    z
      .any()
      .meta({ description: 'The files in the specified Amazon S3 bucket that contain your data.' }),
  ),
  errorReportLocation: z.intersection(
    ErrorReportLocationSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
      }),
  ),
  jobConfiguration: z.intersection(
    JobConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      }),
  ),
  jobCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the job was created, in Unix epoch TIME.' }),
  ),
  jobLastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the job was last updated, in Unix epoch time.' }),
  ),
})

export type DescribeBulkImportJobResponseSchema = z.infer<
  typeof DescribeBulkImportJobResponseSchema
>

export const DashboardDefinitionSchema = z.string().regex(/.+/).min(0).max(204800)

export type DashboardDefinitionSchema = z.infer<typeof DashboardDefinitionSchema>

export const DescribeDashboardResponseSchema = z.object({
  dashboardId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the dashboard.' })),
  dashboardArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the dashboard, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:dashboard/${DashboardId}</code> </p>',
      }),
  ),
  dashboardName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the dashboard.' }),
  ),
  projectId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the project that the dashboard is in.' }),
  ),
  dashboardDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: "The dashboard's description." }))
    .exactOptional(),
  dashboardDefinition: z.intersection(
    DashboardDefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The dashboard\'s definition JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  dashboardCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the dashboard was created, in Unix epoch time.' }),
  ),
  dashboardLastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the dashboard was last updated, in Unix epoch time.' }),
  ),
})

export type DescribeDashboardResponseSchema = z.infer<typeof DescribeDashboardResponseSchema>

export const EncryptionTypeSchema = z.enum(['SITEWISE_DEFAULT_ENCRYPTION', 'KMS_BASED_ENCRYPTION'])

export type EncryptionTypeSchema = z.infer<typeof EncryptionTypeSchema>

export const ConfigurationStateSchema = z.enum(['ACTIVE', 'UPDATE_IN_PROGRESS', 'UPDATE_FAILED'])

export type ConfigurationStateSchema = z.infer<typeof ConfigurationStateSchema>

export const ConfigurationErrorDetailsSchema = z
  .object({
    code: z.intersection(ErrorCodeSchema, z.any().meta({ description: 'The error code.' })),
    message: z.intersection(
      ErrorMessageSchema,
      z.any().meta({ description: 'The error message.' }),
    ),
  })
  .meta({ description: 'Contains the details of an IoT SiteWise configuration error.' })

export type ConfigurationErrorDetailsSchema = z.infer<typeof ConfigurationErrorDetailsSchema>

export const ConfigurationStatusSchema = z
  .object({
    state: z.intersection(
      ConfigurationStateSchema,
      z.any().meta({ description: 'The current state of the configuration.' }),
    ),
    error: z
      .intersection(
        ConfigurationErrorDetailsSchema,
        z.any().meta({ description: 'Contains associated error information, if any.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains current status information for the configuration.' })

export type ConfigurationStatusSchema = z.infer<typeof ConfigurationStatusSchema>

export const DescribeDefaultEncryptionConfigurationResponseSchema = z.object({
  encryptionType: z.intersection(
    EncryptionTypeSchema,
    z.any().meta({ description: 'The type of encryption used for the encryption configuration.' }),
  ),
  kmsKeyArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The key ARN of the customer managed key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
        }),
    )
    .exactOptional(),
  configurationStatus: z.intersection(
    ConfigurationStatusSchema,
    z
      .any()
      .meta({
        description:
          "The status of the account configuration. This contains the <code>ConfigurationState</code>. If there's an error, it also contains the <code>ErrorDetails</code>.",
      }),
  ),
})

export type DescribeDefaultEncryptionConfigurationResponseSchema = z.infer<
  typeof DescribeDefaultEncryptionConfigurationResponseSchema
>

export const GatewayPlatformSchema = z
  .object({
    greengrass: z
      .intersection(
        GreengrassSchema,
        z.any().meta({ description: 'A gateway that runs on IoT Greengrass.' }),
      )
      .exactOptional(),
    greengrassV2: z
      .intersection(
        GreengrassV2Schema,
        z.any().meta({ description: 'A gateway that runs on IoT Greengrass V2.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Contains a gateway's platform information." })

export type GatewayPlatformSchema = z.infer<typeof GatewayPlatformSchema>

export const CapabilityNamespaceSchema = z
  .string()
  .regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
  .min(1)
  .max(512)

export type CapabilityNamespaceSchema = z.infer<typeof CapabilityNamespaceSchema>

export const CapabilitySyncStatusSchema = z.enum([
  'IN_SYNC',
  'OUT_OF_SYNC',
  'SYNC_FAILED',
  'UNKNOWN',
])

export type CapabilitySyncStatusSchema = z.infer<typeof CapabilitySyncStatusSchema>

export const GatewayCapabilitySummarySchema = z
  .object({
    capabilityNamespace: z.intersection(
      CapabilityNamespaceSchema,
      z
        .any()
        .meta({
          description:
            'The namespace of the capability configuration. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
        }),
    ),
    capabilitySyncStatus: z.intersection(
      CapabilitySyncStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: 'Contains a summary of a gateway capability configuration.' })

export type GatewayCapabilitySummarySchema = z.infer<typeof GatewayCapabilitySummarySchema>

export const GatewayCapabilitySummariesSchema = z.array(GatewayCapabilitySummarySchema)

export type GatewayCapabilitySummariesSchema = z.infer<typeof GatewayCapabilitySummariesSchema>

export const DescribeGatewayResponseSchema = z.object({
  gatewayId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the gateway device.' }),
  ),
  gatewayName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the gateway.' }),
  ),
  gatewayArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the gateway, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:gateway/${GatewayId}</code> </p>',
      }),
  ),
  gatewayPlatform: z
    .intersection(GatewayPlatformSchema, z.any().meta({ description: "The gateway's platform." }))
    .exactOptional(),
  gatewayCapabilitySummaries: z.intersection(
    GatewayCapabilitySummariesSchema,
    z
      .any()
      .meta({
        description:
          'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
      }),
  ),
  creationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the gateway was created, in Unix epoch time.' }),
  ),
  lastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the gateway was last updated, in Unix epoch time.' }),
  ),
})

export type DescribeGatewayResponseSchema = z.infer<typeof DescribeGatewayResponseSchema>

export const CapabilityConfigurationSchema = z.string().min(1).max(104857600)

export type CapabilityConfigurationSchema = z.infer<typeof CapabilityConfigurationSchema>

export const DescribeGatewayCapabilityConfigurationResponseSchema = z.object({
  gatewayId: z.intersection(
    IDSchema,
    z
      .any()
      .meta({ description: 'The ID of the gateway that defines the capability configuration.' }),
  ),
  capabilityNamespace: z.intersection(
    CapabilityNamespaceSchema,
    z.any().meta({ description: 'The namespace of the gateway capability.' }),
  ),
  capabilityConfiguration: z.intersection(
    CapabilityConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The JSON document that defines the gateway capability\'s configuration. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  capabilitySyncStatus: z.intersection(
    CapabilitySyncStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul>",
      }),
  ),
})

export type DescribeGatewayCapabilityConfigurationResponseSchema = z.infer<
  typeof DescribeGatewayCapabilityConfigurationResponseSchema
>

export const LoggingLevelSchema = z.enum(['ERROR', 'INFO', 'OFF'])

export type LoggingLevelSchema = z.infer<typeof LoggingLevelSchema>

export const LoggingOptionsSchema = z
  .object({
    level: z.intersection(
      LoggingLevelSchema,
      z.any().meta({ description: 'The IoT SiteWise logging verbosity level.' }),
    ),
  })
  .meta({ description: 'Contains logging options.' })

export type LoggingOptionsSchema = z.infer<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = z.object({
  loggingOptions: z.intersection(
    LoggingOptionsSchema,
    z.any().meta({ description: 'The current logging options.' }),
  ),
})

export type DescribeLoggingOptionsResponseSchema = z.infer<
  typeof DescribeLoggingOptionsResponseSchema
>

export const PortalClientIdSchema = z
  .string()
  .regex(/^[!-~]*/)
  .min(1)
  .max(256)

export type PortalClientIdSchema = z.infer<typeof PortalClientIdSchema>

export const EmailSchema = z
  .string()
  .regex(/[^@]+@[^@]+/)
  .min(1)
  .max(255)

export type EmailSchema = z.infer<typeof EmailSchema>

export const ImageLocationSchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the image.' })),
    url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the image is available. The URL is valid for 15 minutes so that you can view and download the image',
        }),
    ),
  })
  .meta({
    description: 'Contains an image that is uploaded to IoT SiteWise and available at a URL.',
  })

export type ImageLocationSchema = z.infer<typeof ImageLocationSchema>

export const AuthModeSchema = z.enum(['IAM', 'SSO'])

export type AuthModeSchema = z.infer<typeof AuthModeSchema>

export const AlarmsSchema = z
  .object({
    alarmRoleArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
        }),
    ),
    notificationLambdaArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
  })

export type AlarmsSchema = z.infer<typeof AlarmsSchema>

export const DescribePortalResponseSchema = z.object({
  portalId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the portal.' })),
  portalArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the portal, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:portal/${PortalId}</code> </p>',
      }),
  ),
  portalName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the portal.' })),
  portalDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: "The portal's description." }))
    .exactOptional(),
  portalClientId: z.intersection(
    PortalClientIdSchema,
    z
      .any()
      .meta({
        description:
          'The IAM Identity Center application generated client ID (used with IAM Identity Center APIs). IoT SiteWise includes <code>portalClientId</code> for only portals that use IAM Identity Center to authenticate users.',
      }),
  ),
  portalStartUrl: z.intersection(
    UrlSchema,
    z
      .any()
      .meta({
        description:
          'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
      }),
  ),
  portalContactEmail: z.intersection(
    EmailSchema,
    z.any().meta({ description: "The Amazon Web Services administrator's contact email address." }),
  ),
  portalStatus: z.intersection(
    PortalStatusSchema,
    z
      .any()
      .meta({
        description:
          'The current status of the portal, which contains a state and any error message.',
      }),
  ),
  portalCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the portal was created, in Unix epoch time.' }),
  ),
  portalLastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the portal was last updated, in Unix epoch time.' }),
  ),
  portalLogoImageLocation: z
    .intersection(
      ImageLocationSchema,
      z.any().meta({ description: "The portal's logo image, which is available at a URL." }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
  portalAuthMode: z
    .intersection(
      AuthModeSchema,
      z.any().meta({ description: 'The service to use to authenticate users to the portal.' }),
    )
    .exactOptional(),
  notificationSenderEmail: z
    .intersection(
      EmailSchema,
      z.any().meta({ description: 'The email address that sends alarm notifications.' }),
    )
    .exactOptional(),
  alarms: z
    .intersection(
      AlarmsSchema,
      z
        .any()
        .meta({
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal.',
        }),
    )
    .exactOptional(),
})

export type DescribePortalResponseSchema = z.infer<typeof DescribePortalResponseSchema>

export const DescribeProjectResponseSchema = z.object({
  projectId: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the project.' })),
  projectArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the project, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:project/${ProjectId}</code> </p>',
      }),
  ),
  projectName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The name of the project.' }),
  ),
  portalId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the portal that the project is in.' }),
  ),
  projectDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: "The project's description." }))
    .exactOptional(),
  projectCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the project was created, in Unix epoch time.' }),
  ),
  projectLastUpdateDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date the project was last updated, in Unix epoch time.' }),
  ),
})

export type DescribeProjectResponseSchema = z.infer<typeof DescribeProjectResponseSchema>

export const StorageTypeSchema = z.enum(['SITEWISE_DEFAULT_STORAGE', 'MULTI_LAYER_STORAGE'])

export type StorageTypeSchema = z.infer<typeof StorageTypeSchema>

export const CustomerManagedS3StorageSchema = z
  .object({
    s3ResourceArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Amazon S3 object. For more information about how to find the ARN for an Amazon S3 object, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-arn-format.html">Amazon S3 resources</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
        }),
    ),
    roleArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Identity and Access Management role that allows IoT SiteWise to send data to Amazon S3.',
        }),
    ),
  })
  .meta({ description: 'Contains information about a customer managed Amazon S3 bucket.' })

export type CustomerManagedS3StorageSchema = z.infer<typeof CustomerManagedS3StorageSchema>

export const MultiLayerStorageSchema = z
  .object({
    customerManagedS3Storage: z.intersection(
      CustomerManagedS3StorageSchema,
      z
        .any()
        .meta({ description: 'Contains information about a customer managed Amazon S3 bucket.' }),
    ),
  })
  .meta({ description: 'Contains information about the storage destination.' })

export type MultiLayerStorageSchema = z.infer<typeof MultiLayerStorageSchema>

export const DisassociatedDataStorageStateSchema = z.enum(['ENABLED', 'DISABLED'])

export type DisassociatedDataStorageStateSchema = z.infer<
  typeof DisassociatedDataStorageStateSchema
>

export const NumberOfDaysSchema = z.int().min(30)

export type NumberOfDaysSchema = z.infer<typeof NumberOfDaysSchema>

export const UnlimitedSchema = z.boolean()

export type UnlimitedSchema = z.infer<typeof UnlimitedSchema>

export const RetentionPeriodSchema = z
  .object({
    numberOfDays: z
      .intersection(
        NumberOfDaysSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of days that your data is kept.</p> <note> <p>If you specified a value for this parameter, the <code>unlimited</code> parameter must be <code>false</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    unlimited: z
      .intersection(
        UnlimitedSchema,
        z
          .any()
          .meta({
            description:
              '<p>If true, your data is kept indefinitely.</p> <note> <p>If configured to <code>true</code>, you must not specify a value for the <code>numberOfDays</code> parameter.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
  })

export type RetentionPeriodSchema = z.infer<typeof RetentionPeriodSchema>

export const DescribeStorageConfigurationResponseSchema = z.object({
  storageType: z.intersection(
    StorageTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      }),
  ),
  multiLayerStorage: z
    .intersection(
      MultiLayerStorageSchema,
      z.any().meta({ description: 'Contains information about the storage destination.' }),
    )
    .exactOptional(),
  disassociatedDataStorage: z
    .intersection(
      DisassociatedDataStorageStateSchema,
      z
        .any()
        .meta({
          description:
            "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        }),
    )
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            'How many days your data is kept in the hot tier. By default, your data is kept indefinitely in the hot tier.',
        }),
    )
    .exactOptional(),
  configurationStatus: ConfigurationStatusSchema,
  lastUpdateDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date the storage configuration was last updated, in Unix epoch time.',
        }),
    )
    .exactOptional(),
})

export type DescribeStorageConfigurationResponseSchema = z.infer<
  typeof DescribeStorageConfigurationResponseSchema
>

export const TimeSeriesIdSchema = z.string().min(36).max(73)

export type TimeSeriesIdSchema = z.infer<typeof TimeSeriesIdSchema>

export const DescribeTimeSeriesResponseSchema = z.object({
  assetId: z
    .intersection(
      IDSchema,
      z.any().meta({ description: 'The ID of the asset in which the asset property was created.' }),
    )
    .exactOptional(),
  propertyId: z
    .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' }))
    .exactOptional(),
  alias: z
    .intersection(
      PropertyAliasSchema,
      z.any().meta({ description: 'The alias that identifies the time series.' }),
    )
    .exactOptional(),
  timeSeriesId: z.intersection(
    TimeSeriesIdSchema,
    z.any().meta({ description: 'The ID of the time series.' }),
  ),
  dataType: z.intersection(
    PropertyDataTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
      }),
  ),
  dataTypeSpec: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
        }),
    )
    .exactOptional(),
  timeSeriesCreationDate: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The date that the time series was created, in Unix epoch time.' }),
  ),
  timeSeriesLastUpdateDate: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({ description: 'The date that the time series was last updated, in Unix epoch time.' }),
  ),
  timeSeriesArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
      }),
  ),
})

export type DescribeTimeSeriesResponseSchema = z.infer<typeof DescribeTimeSeriesResponseSchema>

export const GetAssetPropertyAggregatesResponseSchema = z.object({
  aggregatedValues: z.intersection(
    AggregatedValuesSchema,
    z.any().meta({ description: 'The requested aggregated values.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type GetAssetPropertyAggregatesResponseSchema = z.infer<
  typeof GetAssetPropertyAggregatesResponseSchema
>

export const GetAssetPropertyValueResponseSchema = z.object({
  propertyValue: z
    .intersection(
      AssetPropertyValueSchema,
      z.any().meta({ description: 'The current asset property value.' }),
    )
    .exactOptional(),
})

export type GetAssetPropertyValueResponseSchema = z.infer<
  typeof GetAssetPropertyValueResponseSchema
>

export const GetAssetPropertyValueHistoryResponseSchema = z.object({
  assetPropertyValueHistory: z.intersection(
    AssetPropertyValueHistorySchema,
    z.any().meta({ description: "The asset property's value history." }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type GetAssetPropertyValueHistoryResponseSchema = z.infer<
  typeof GetAssetPropertyValueHistoryResponseSchema
>

export const InterpolatedAssetPropertyValueSchema = z
  .object({ timestamp: TimeInNanosSchema, value: VariantSchema })
  .meta({ description: 'Contains information about an interpolated asset property value.' })

export type InterpolatedAssetPropertyValueSchema = z.infer<
  typeof InterpolatedAssetPropertyValueSchema
>

export const InterpolatedAssetPropertyValuesSchema = z.array(InterpolatedAssetPropertyValueSchema)

export type InterpolatedAssetPropertyValuesSchema = z.infer<
  typeof InterpolatedAssetPropertyValuesSchema
>

export const GetInterpolatedAssetPropertyValuesResponseSchema = z.object({
  interpolatedAssetPropertyValues: z.intersection(
    InterpolatedAssetPropertyValuesSchema,
    z.any().meta({ description: 'The requested interpolated values.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type GetInterpolatedAssetPropertyValuesResponseSchema = z.infer<
  typeof GetInterpolatedAssetPropertyValuesResponseSchema
>

export const AccessPolicySummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the access policy.' })),
    identity: z.intersection(
      IdentitySchema,
      z
        .any()
        .meta({
          description:
            'The identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user).',
        }),
    ),
    resource: z.intersection(
      ResourceSchema,
      z.any().meta({ description: 'The IoT SiteWise Monitor resource (a portal or project).' }),
    ),
    permission: z.intersection(
      PermissionSchema,
      z
        .any()
        .meta({
          description:
            'The permissions for the access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        }),
    ),
    creationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date the access policy was created, in Unix epoch time.' }),
      )
      .exactOptional(),
    lastUpdateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date the access policy was last updated, in Unix epoch time.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Contains an access policy that defines an identity's access to an IoT SiteWise Monitor resource.",
  })

export type AccessPolicySummarySchema = z.infer<typeof AccessPolicySummarySchema>

export const AccessPolicySummariesSchema = z.array(AccessPolicySummarySchema)

export type AccessPolicySummariesSchema = z.infer<typeof AccessPolicySummariesSchema>

export const ListAccessPoliciesResponseSchema = z.object({
  accessPolicySummaries: z.intersection(
    AccessPolicySummariesSchema,
    z.any().meta({ description: 'A list that summarizes each access policy.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAccessPoliciesResponseSchema = z.infer<typeof ListAccessPoliciesResponseSchema>

export const AssetModelPropertySummarySchema = z
  .object({
    id: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the property.' }))
      .exactOptional(),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the property.' })),
    dataType: z.intersection(
      PropertyDataTypeSchema,
      z.any().meta({ description: 'The data type of the property.' }),
    ),
    dataTypeSpec: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The data type of the structure for this property. This parameter exists on properties that have the <code>STRUCT</code> data type.',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        PropertyUnitSchema,
        z
          .any()
          .meta({
            description:
              'The unit (such as <code>Newtons</code> or <code>RPM</code>) of the property.',
          }),
      )
      .exactOptional(),
    type: PropertyTypeSchema,
    assetModelCompositeModelId: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description: ' The ID of the composite model that contains the asset model property. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of a property associated with a model.' })

export type AssetModelPropertySummarySchema = z.infer<typeof AssetModelPropertySummarySchema>

export const AssetModelPropertySummariesSchema = z.array(AssetModelPropertySummarySchema)

export type AssetModelPropertySummariesSchema = z.infer<typeof AssetModelPropertySummariesSchema>

export const ListAssetModelPropertiesResponseSchema = z.object({
  assetModelPropertySummaries: z.intersection(
    AssetModelPropertySummariesSchema,
    z
      .any()
      .meta({
        description:
          'A list that summarizes the properties associated with the specified asset model.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAssetModelPropertiesResponseSchema = z.infer<
  typeof ListAssetModelPropertiesResponseSchema
>

export const AssetModelSummarySchema = z
  .object({
    id: z.intersection(
      IDSchema,
      z.any().meta({ description: 'The ID of the asset model (used with IoT SiteWise APIs).' }),
    ),
    arn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset model, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset-model/${AssetModelId}</code> </p>',
        }),
    ),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the asset model.' })),
    description: z.intersection(
      DescriptionSchema,
      z.any().meta({ description: 'The asset model description.' }),
    ),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the asset model was created, in Unix epoch time.' }),
    ),
    lastUpdateDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date the asset model was last updated, in Unix epoch time.' }),
    ),
    status: z.intersection(
      AssetModelStatusSchema,
      z.any().meta({ description: 'The current status of the asset model.' }),
    ),
  })
  .meta({ description: 'Contains a summary of an asset model.' })

export type AssetModelSummarySchema = z.infer<typeof AssetModelSummarySchema>

export const AssetModelSummariesSchema = z.array(AssetModelSummarySchema)

export type AssetModelSummariesSchema = z.infer<typeof AssetModelSummariesSchema>

export const ListAssetModelsResponseSchema = z.object({
  assetModelSummaries: z.intersection(
    AssetModelSummariesSchema,
    z.any().meta({ description: 'A list that summarizes each asset model.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAssetModelsResponseSchema = z.infer<typeof ListAssetModelsResponseSchema>

export const AssetPropertySummarySchema = z
  .object({
    id: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the property.' }))
      .exactOptional(),
    alias: z
      .intersection(
        PropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        PropertyUnitSchema,
        z
          .any()
          .meta({
            description: ' The unit of measure (such as Newtons or RPM) of the asset property. ',
          }),
      )
      .exactOptional(),
    notification: PropertyNotificationSchema.exactOptional(),
    assetCompositeModelId: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description: ' The ID of the composite model that contains the asset property. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of a property associated with an asset.' })

export type AssetPropertySummarySchema = z.infer<typeof AssetPropertySummarySchema>

export const AssetPropertySummariesSchema = z.array(AssetPropertySummarySchema)

export type AssetPropertySummariesSchema = z.infer<typeof AssetPropertySummariesSchema>

export const ListAssetPropertiesResponseSchema = z.object({
  assetPropertySummaries: z.intersection(
    AssetPropertySummariesSchema,
    z
      .any()
      .meta({
        description: 'A list that summarizes the properties associated with the specified asset.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAssetPropertiesResponseSchema = z.infer<typeof ListAssetPropertiesResponseSchema>

export const AssetHierarchyInfoSchema = z
  .object({
    parentAssetId: z
      .intersection(
        IDSchema,
        z.any().meta({ description: 'The ID of the parent asset in this asset relationship.' }),
      )
      .exactOptional(),
    childAssetId: z
      .intersection(
        IDSchema,
        z.any().meta({ description: 'The ID of the child asset in this asset relationship.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a parent asset and a child asset that are related through an asset hierarchy.',
  })

export type AssetHierarchyInfoSchema = z.infer<typeof AssetHierarchyInfoSchema>

export const AssetRelationshipTypeSchema = z.literal('HIERARCHY')

export type AssetRelationshipTypeSchema = z.infer<typeof AssetRelationshipTypeSchema>

export const AssetRelationshipSummarySchema = z
  .object({
    hierarchyInfo: z
      .intersection(
        AssetHierarchyInfoSchema,
        z
          .any()
          .meta({
            description:
              '<p>The assets that are related through an asset hierarchy.</p> <p>This object is present if the <code>relationshipType</code> is <code>HIERARCHY</code>.</p>',
          }),
      )
      .exactOptional(),
    relationshipType: z.intersection(
      AssetRelationshipTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The relationship type of the assets in this relationship. This value is one of the following:</p> <ul> <li> <p> <code>HIERARCHY</code> – The assets are related through an asset hierarchy. If you specify this relationship type, this asset relationship includes the <code>hierarchyInfo</code> object.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Contains information about assets that are related to one another.' })

export type AssetRelationshipSummarySchema = z.infer<typeof AssetRelationshipSummarySchema>

export const AssetRelationshipSummariesSchema = z.array(AssetRelationshipSummarySchema)

export type AssetRelationshipSummariesSchema = z.infer<typeof AssetRelationshipSummariesSchema>

export const ListAssetRelationshipsResponseSchema = z.object({
  assetRelationshipSummaries: z.intersection(
    AssetRelationshipSummariesSchema,
    z.any().meta({ description: 'A list that summarizes each asset relationship.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAssetRelationshipsResponseSchema = z.infer<
  typeof ListAssetRelationshipsResponseSchema
>

export const AssetSummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset.' })),
    arn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
        }),
    ),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the asset.' })),
    assetModelId: z.intersection(
      IDSchema,
      z.any().meta({ description: 'The ID of the asset model used to create this asset.' }),
    ),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the asset was created, in Unix epoch time.' }),
    ),
    lastUpdateDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the asset was last updated, in Unix epoch time.' }),
    ),
    status: z.intersection(
      AssetStatusSchema,
      z.any().meta({ description: 'The current status of the asset.' }),
    ),
    hierarchies: z.intersection(
      AssetHierarchiesSchema,
      z
        .any()
        .meta({
          description:
            'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
        }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description for the asset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of an asset.' })

export type AssetSummarySchema = z.infer<typeof AssetSummarySchema>

export const AssetSummariesSchema = z.array(AssetSummarySchema)

export type AssetSummariesSchema = z.infer<typeof AssetSummariesSchema>

export const ListAssetsResponseSchema = z.object({
  assetSummaries: z.intersection(
    AssetSummariesSchema,
    z.any().meta({ description: 'A list that summarizes each asset.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAssetsResponseSchema = z.infer<typeof ListAssetsResponseSchema>

export const AssociatedAssetsSummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the asset.' })),
    arn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the asset, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:asset/${AssetId}</code> </p>',
        }),
    ),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the asset.' })),
    assetModelId: z.intersection(
      IDSchema,
      z.any().meta({ description: 'The ID of the asset model used to create the asset.' }),
    ),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the asset was created, in Unix epoch time.' }),
    ),
    lastUpdateDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the asset was last updated, in Unix epoch time.' }),
    ),
    status: z.intersection(
      AssetStatusSchema,
      z.any().meta({ description: 'The current status of the asset.' }),
    ),
    hierarchies: z.intersection(
      AssetHierarchiesSchema,
      z
        .any()
        .meta({
          description:
            'A list of asset hierarchies that each contain a <code>hierarchyId</code>. A hierarchy specifies allowed parent/child asset relationships.',
        }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description for the asset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a summary of an associated asset.' })

export type AssociatedAssetsSummarySchema = z.infer<typeof AssociatedAssetsSummarySchema>

export const AssociatedAssetsSummariesSchema = z.array(AssociatedAssetsSummarySchema)

export type AssociatedAssetsSummariesSchema = z.infer<typeof AssociatedAssetsSummariesSchema>

export const ListAssociatedAssetsResponseSchema = z.object({
  assetSummaries: z.intersection(
    AssociatedAssetsSummariesSchema,
    z.any().meta({ description: 'A list that summarizes the associated assets.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAssociatedAssetsResponseSchema = z.infer<typeof ListAssociatedAssetsResponseSchema>

export const JobSummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the job.' })),
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The unique name that helps identify the job request.' }),
    ),
    status: z.intersection(
      JobStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the bulk import job can be one of following values.</p> <ul> <li> <p> <code>PENDING</code> – IoT SiteWise is waiting for the current bulk import job to finish.</p> </li> <li> <p> <code>CANCELLED</code> – The bulk import job has been canceled.</p> </li> <li> <p> <code>RUNNING</code> – IoT SiteWise is processing your request to import your data from Amazon S3.</p> </li> <li> <p> <code>COMPLETED</code> – IoT SiteWise successfully completed your request to import data from Amazon S3.</p> </li> <li> <p> <code>FAILED</code> – IoT SiteWise couldn't process your request to import data from Amazon S3. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> <li> <p> <code>COMPLETED_WITH_FAILURES</code> – IoT SiteWise completed your request to import data from Amazon S3 with errors. You can use logs saved in the specified error report location in Amazon S3 to troubleshoot issues.</p> </li> </ul>",
        }),
    ),
  })
  .meta({ description: 'Contains a job summary information.' })

export type JobSummarySchema = z.infer<typeof JobSummarySchema>

export const JobSummariesSchema = z.array(JobSummarySchema)

export type JobSummariesSchema = z.infer<typeof JobSummariesSchema>

export const ListBulkImportJobsResponseSchema = z.object({
  jobSummaries: z.intersection(
    JobSummariesSchema,
    z.any().meta({ description: 'One or more job summaries to list.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListBulkImportJobsResponseSchema = z.infer<typeof ListBulkImportJobsResponseSchema>

export const DashboardSummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the dashboard.' })),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the dashboard' })),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: "The dashboard's description." }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the dashboard was created, in Unix epoch time.' }),
      )
      .exactOptional(),
    lastUpdateDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date the dashboard was last updated, in Unix epoch time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a dashboard summary.' })

export type DashboardSummarySchema = z.infer<typeof DashboardSummarySchema>

export const DashboardSummariesSchema = z.array(DashboardSummarySchema)

export type DashboardSummariesSchema = z.infer<typeof DashboardSummariesSchema>

export const ListDashboardsResponseSchema = z.object({
  dashboardSummaries: z.intersection(
    DashboardSummariesSchema,
    z.any().meta({ description: 'A list that summarizes each dashboard in the project.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListDashboardsResponseSchema = z.infer<typeof ListDashboardsResponseSchema>

export const GatewaySummarySchema = z
  .object({
    gatewayId: z.intersection(
      IDSchema,
      z.any().meta({ description: 'The ID of the gateway device.' }),
    ),
    gatewayName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the asset.' }),
    ),
    gatewayPlatform: GatewayPlatformSchema.exactOptional(),
    gatewayCapabilitySummaries: z
      .intersection(
        GatewayCapabilitySummariesSchema,
        z
          .any()
          .meta({
            description:
              'A list of gateway capability summaries that each contain a namespace and status. Each gateway capability defines data sources for the gateway. To retrieve a capability configuration\'s definition, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGatewayCapabilityConfiguration.html">DescribeGatewayCapabilityConfiguration</a>.',
          }),
      )
      .exactOptional(),
    creationDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the gateway was created, in Unix epoch time.' }),
    ),
    lastUpdateDate: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the gateway was last updated, in Unix epoch time.' }),
    ),
  })
  .meta({ description: 'Contains a summary of a gateway.' })

export type GatewaySummarySchema = z.infer<typeof GatewaySummarySchema>

export const GatewaySummariesSchema = z.array(GatewaySummarySchema)

export type GatewaySummariesSchema = z.infer<typeof GatewaySummariesSchema>

export const ListGatewaysResponseSchema = z.object({
  gatewaySummaries: z.intersection(
    GatewaySummariesSchema,
    z.any().meta({ description: 'A list that summarizes each gateway.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListGatewaysResponseSchema = z.infer<typeof ListGatewaysResponseSchema>

export const PortalSummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the portal.' })),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the portal.' })),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: "The portal's description." }))
      .exactOptional(),
    startUrl: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL for the IoT SiteWise Monitor portal. You can use this URL to access portals that use IAM Identity Center for authentication. For portals that use IAM for authentication, you must use the IoT SiteWise console to get a URL that you can use to access the portal.',
        }),
    ),
    creationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the portal was created, in Unix epoch time.' }),
      )
      .exactOptional(),
    lastUpdateDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the portal was last updated, in Unix epoch time.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
      )
      .exactOptional(),
    status: PortalStatusSchema,
  })
  .meta({ description: 'Contains a portal summary.' })

export type PortalSummarySchema = z.infer<typeof PortalSummarySchema>

export const PortalSummariesSchema = z.array(PortalSummarySchema)

export type PortalSummariesSchema = z.infer<typeof PortalSummariesSchema>

export const ListPortalsResponseSchema = z.object({
  portalSummaries: z
    .intersection(
      PortalSummariesSchema,
      z.any().meta({ description: 'A list that summarizes each portal.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListPortalsResponseSchema = z.infer<typeof ListPortalsResponseSchema>

export const AssetIDsSchema = z.array(IDSchema)

export type AssetIDsSchema = z.infer<typeof AssetIDsSchema>

export const ListProjectAssetsResponseSchema = z.object({
  assetIds: z.intersection(
    AssetIDsSchema,
    z
      .any()
      .meta({
        description: 'A list that contains the IDs of each asset associated with the project.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListProjectAssetsResponseSchema = z.infer<typeof ListProjectAssetsResponseSchema>

export const ProjectSummarySchema = z
  .object({
    id: z.intersection(IDSchema, z.any().meta({ description: 'The ID of the project.' })),
    name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the project.' })),
    description: z
      .intersection(DescriptionSchema, z.any().meta({ description: "The project's description." }))
      .exactOptional(),
    creationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the project was created, in Unix epoch time.' }),
      )
      .exactOptional(),
    lastUpdateDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the project was last updated, in Unix epoch time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains project summary information.' })

export type ProjectSummarySchema = z.infer<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = z.array(ProjectSummarySchema)

export type ProjectSummariesSchema = z.infer<typeof ProjectSummariesSchema>

export const ListProjectsResponseSchema = z.object({
  projectSummaries: z.intersection(
    ProjectSummariesSchema,
    z.any().meta({ description: 'A list that summarizes each project in the portal.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListProjectsResponseSchema = z.infer<typeof ListProjectsResponseSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedExceptionSchema = z.infer<typeof UnauthorizedExceptionSchema>

export const TimeSeriesSummarySchema = z
  .object({
    assetId: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({ description: 'The ID of the asset in which the asset property was created.' }),
      )
      .exactOptional(),
    propertyId: z
      .intersection(IDSchema, z.any().meta({ description: 'The ID of the asset property.' }))
      .exactOptional(),
    alias: z
      .intersection(
        PropertyAliasSchema,
        z.any().meta({ description: 'The alias that identifies the time series.' }),
      )
      .exactOptional(),
    timeSeriesId: z.intersection(
      TimeSeriesIdSchema,
      z.any().meta({ description: 'The ID of the time series.' }),
    ),
    dataType: z.intersection(
      PropertyDataTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The data type of the time series.</p> <p>If you specify <code>STRUCT</code>, you must also specify <code>dataTypeSpec</code> to identify the type of the structure for this time series.</p>',
        }),
    ),
    dataTypeSpec: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The data type of the structure for this time series. This parameter is required for time series that have the <code>STRUCT</code> data type.</p> <p>The options for this parameter depend on the type of the composite model in which you created the asset property that is associated with your time series. Use <code>AWS/ALARM_STATE</code> for alarm state in alarm composite models.</p>',
          }),
      )
      .exactOptional(),
    timeSeriesCreationDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date that the time series was created, in Unix epoch time.' }),
    ),
    timeSeriesLastUpdateDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date that the time series was last updated, in Unix epoch time.',
        }),
    ),
    timeSeriesArn: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the time series, which has the following format.</p> <p> <code>arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}</code> </p>',
        }),
    ),
  })
  .meta({ description: 'Contains a summary of a time series (data stream).' })

export type TimeSeriesSummarySchema = z.infer<typeof TimeSeriesSummarySchema>

export const TimeSeriesSummariesSchema = z.array(TimeSeriesSummarySchema)

export type TimeSeriesSummariesSchema = z.infer<typeof TimeSeriesSummariesSchema>

export const ListTimeSeriesResponseSchema = z.object({
  TimeSeriesSummaries: z.intersection(
    TimeSeriesSummariesSchema,
    z.any().meta({ description: 'One or more time series summaries to list.' }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListTimeSeriesResponseSchema = z.infer<typeof ListTimeSeriesResponseSchema>

export const PutDefaultEncryptionConfigurationResponseSchema = z.object({
  encryptionType: z.intersection(
    EncryptionTypeSchema,
    z.any().meta({ description: 'The type of encryption used for the encryption configuration.' }),
  ),
  kmsKeyArn: z
    .intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The Key ARN of the KMS key used for KMS encryption if you use <code>KMS_BASED_ENCRYPTION</code>.',
        }),
    )
    .exactOptional(),
  configurationStatus: z.intersection(
    ConfigurationStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the account configuration. This contains the <code>ConfigurationState</code>. If there is an error, it also contains the <code>ErrorDetails</code>.',
      }),
  ),
})

export type PutDefaultEncryptionConfigurationResponseSchema = z.infer<
  typeof PutDefaultEncryptionConfigurationResponseSchema
>

export const PutLoggingOptionsResponseSchema = z.object({})

export type PutLoggingOptionsResponseSchema = z.infer<typeof PutLoggingOptionsResponseSchema>

export const PutStorageConfigurationResponseSchema = z.object({
  storageType: z.intersection(
    StorageTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      }),
  ),
  multiLayerStorage: z
    .intersection(
      MultiLayerStorageSchema,
      z.any().meta({ description: 'Contains information about the storage destination.' }),
    )
    .exactOptional(),
  disassociatedDataStorage: z
    .intersection(
      DisassociatedDataStorageStateSchema,
      z
        .any()
        .meta({
          description:
            "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        }),
    )
    .exactOptional(),
  retentionPeriod: RetentionPeriodSchema.exactOptional(),
  configurationStatus: ConfigurationStatusSchema,
})

export type PutStorageConfigurationResponseSchema = z.infer<
  typeof PutStorageConfigurationResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsExceptionSchema = z.infer<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const UpdateAccessPolicyResponseSchema = z.object({})

export type UpdateAccessPolicyResponseSchema = z.infer<typeof UpdateAccessPolicyResponseSchema>

export const UpdateAssetResponseSchema = z.object({
  assetStatus: z.intersection(
    AssetStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the asset, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type UpdateAssetResponseSchema = z.infer<typeof UpdateAssetResponseSchema>

export const UpdateAssetModelResponseSchema = z.object({
  assetModelStatus: z.intersection(
    AssetModelStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the asset model, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type UpdateAssetModelResponseSchema = z.infer<typeof UpdateAssetModelResponseSchema>

export const UpdateDashboardResponseSchema = z.object({})

export type UpdateDashboardResponseSchema = z.infer<typeof UpdateDashboardResponseSchema>

export const UpdateGatewayCapabilityConfigurationResponseSchema = z.object({
  capabilityNamespace: z.intersection(
    CapabilityNamespaceSchema,
    z.any().meta({ description: 'The namespace of the gateway capability.' }),
  ),
  capabilitySyncStatus: z.intersection(
    CapabilitySyncStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The synchronization status of the capability configuration. The sync status can be one of the following:</p> <ul> <li> <p> <code>IN_SYNC</code> – The gateway is running the capability configuration.</p> </li> <li> <p> <code>OUT_OF_SYNC</code> – The gateway hasn't received the capability configuration.</p> </li> <li> <p> <code>SYNC_FAILED</code> – The gateway rejected the capability configuration.</p> </li> </ul> <p>After you update a capability configuration, its sync status is <code>OUT_OF_SYNC</code> until the gateway receives and applies or rejects the updated configuration.</p>",
      }),
  ),
})

export type UpdateGatewayCapabilityConfigurationResponseSchema = z.infer<
  typeof UpdateGatewayCapabilityConfigurationResponseSchema
>

export const UpdatePortalResponseSchema = z.object({
  portalStatus: z.intersection(
    PortalStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the portal, which contains a state (<code>UPDATING</code> after successfully calling this operation) and any error message.',
      }),
  ),
})

export type UpdatePortalResponseSchema = z.infer<typeof UpdatePortalResponseSchema>

export const ImageFileSchema = z
  .object({
    data: z.intersection(
      ImageFileDataSchema,
      z
        .any()
        .meta({
          description:
            'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
        }),
    ),
    type: z.intersection(
      ImageFileTypeSchema,
      z.any().meta({ description: 'The file type of the image.' }),
    ),
  })
  .meta({ description: 'Contains an image file.' })

export type ImageFileSchema = z.infer<typeof ImageFileSchema>

export const UpdateProjectResponseSchema = z.object({})

export type UpdateProjectResponseSchema = z.infer<typeof UpdateProjectResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceNameSchema = z.infer<typeof AmazonResourceNameSchema>

export const AssetModelCompositeModelDefinitionsSchema = z.array(
  AssetModelCompositeModelDefinitionSchema,
)

export type AssetModelCompositeModelDefinitionsSchema = z.infer<
  typeof AssetModelCompositeModelDefinitionsSchema
>

export const AssetModelHierarchyDefinitionsSchema = z.array(AssetModelHierarchyDefinitionSchema)

export type AssetModelHierarchyDefinitionsSchema = z.infer<
  typeof AssetModelHierarchyDefinitionsSchema
>

export const AssetModelPropertyDefinitionsSchema = z.array(AssetModelPropertyDefinitionSchema)

export type AssetModelPropertyDefinitionsSchema = z.infer<
  typeof AssetModelPropertyDefinitionsSchema
>

export const ClientTokenSchema = z
  .string()
  .regex(/\S{36,64}/)
  .min(36)
  .max(64)

export type ClientTokenSchema = z.infer<typeof ClientTokenSchema>

export const AssociateAssetsRequestSchema = z.object({
  hierarchyId: z.intersection(
    IDSchema,
    z
      .any()
      .meta({
        description:
          'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  childAssetId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the child asset to be associated.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type AssociateAssetsRequestSchema = z.infer<typeof AssociateAssetsRequestSchema>

export const AssociateTimeSeriesToAssetPropertyRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type AssociateTimeSeriesToAssetPropertyRequestSchema = z.infer<
  typeof AssociateTimeSeriesToAssetPropertyRequestSchema
>

export const IDsSchema = z.array(IDSchema).min(1).max(100)

export type IDsSchema = z.infer<typeof IDsSchema>

export const BatchAssociateProjectAssetsRequestSchema = z.object({
  assetIds: z.intersection(
    IDsSchema,
    z.any().meta({ description: 'The IDs of the assets to be associated to the project.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type BatchAssociateProjectAssetsRequestSchema = z.infer<
  typeof BatchAssociateProjectAssetsRequestSchema
>

export const BatchDisassociateProjectAssetsRequestSchema = z.object({
  assetIds: z.intersection(
    IDsSchema,
    z.any().meta({ description: 'The IDs of the assets to be disassociated from the project.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type BatchDisassociateProjectAssetsRequestSchema = z.infer<
  typeof BatchDisassociateProjectAssetsRequestSchema
>

export const BatchGetAssetPropertyAggregatesEntriesSchema = z.array(
  BatchGetAssetPropertyAggregatesEntrySchema,
)

export type BatchGetAssetPropertyAggregatesEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesEntriesSchema
>

export const BatchGetAssetPropertyAggregatesMaxResultsSchema = z.int().min(1)

export type BatchGetAssetPropertyAggregatesMaxResultsSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesMaxResultsSchema
>

export const BatchGetAssetPropertyAggregatesRequestSchema = z.object({
  entries: z.intersection(
    BatchGetAssetPropertyAggregatesEntriesSchema,
    z
      .any()
      .meta({
        description:
          'The list of asset property aggregate entries for the batch get request. You can specify up to 16 entries per request.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to be used for the next set of paginated results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      BatchGetAssetPropertyAggregatesMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type BatchGetAssetPropertyAggregatesRequestSchema = z.infer<
  typeof BatchGetAssetPropertyAggregatesRequestSchema
>

export const BatchGetAssetPropertyValueEntriesSchema = z.array(
  BatchGetAssetPropertyValueEntrySchema,
)

export type BatchGetAssetPropertyValueEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryEntriesSchema = z.array(
  BatchGetAssetPropertyValueHistoryEntrySchema,
)

export type BatchGetAssetPropertyValueHistoryEntriesSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryEntriesSchema
>

export const BatchGetAssetPropertyValueHistoryMaxResultsSchema = z.int().min(1)

export type BatchGetAssetPropertyValueHistoryMaxResultsSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryMaxResultsSchema
>

export const BatchGetAssetPropertyValueHistoryRequestSchema = z.object({
  entries: z.intersection(
    BatchGetAssetPropertyValueHistoryEntriesSchema,
    z
      .any()
      .meta({
        description:
          'The list of asset property historical value entries for the batch get request. You can specify up to 16 entries per request.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to be used for the next set of paginated results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      BatchGetAssetPropertyValueHistoryMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first.</p> <ul> <li> <p>The size of the result set is less than 1 MB.</p> </li> <li> <p>The number of data points in the result set is less than the value of <code>maxResults</code>. The maximum value of <code>maxResults</code> is 4000.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type BatchGetAssetPropertyValueHistoryRequestSchema = z.infer<
  typeof BatchGetAssetPropertyValueHistoryRequestSchema
>

export const BatchGetAssetPropertyValueRequestSchema = z.object({
  entries: z.intersection(
    BatchGetAssetPropertyValueEntriesSchema,
    z
      .any()
      .meta({
        description:
          'The list of asset property value entries for the batch get request. You can specify up to 128 entries per request.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to be used for the next set of paginated results.' }),
    )
    .exactOptional(),
})

export type BatchGetAssetPropertyValueRequestSchema = z.infer<
  typeof BatchGetAssetPropertyValueRequestSchema
>

export const PutAssetPropertyValueEntriesSchema = z.array(PutAssetPropertyValueEntrySchema)

export type PutAssetPropertyValueEntriesSchema = z.infer<typeof PutAssetPropertyValueEntriesSchema>

export const BatchPutAssetPropertyValueRequestSchema = z.object({
  entries: z.intersection(
    PutAssetPropertyValueEntriesSchema,
    z
      .any()
      .meta({
        description:
          'The list of asset property value entries for the batch put request. You can specify up to 10 entries per request.',
      }),
  ),
})

export type BatchPutAssetPropertyValueRequestSchema = z.infer<
  typeof BatchPutAssetPropertyValueRequestSchema
>

export const CreateAccessPolicyRequestSchema = z.object({
  accessPolicyIdentity: z.intersection(
    IdentitySchema,
    z
      .any()
      .meta({
        description:
          'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
      }),
  ),
  accessPolicyResource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description:
          'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
      }),
  ),
  accessPolicyPermission: z.intersection(
    PermissionSchema,
    z
      .any()
      .meta({
        description:
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateAccessPolicyRequestSchema = z.infer<typeof CreateAccessPolicyRequestSchema>

export const CreateAssetModelRequestSchema = z.object({
  assetModelName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique, friendly name for the asset model.' }),
  ),
  assetModelDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the asset model.' }),
    )
    .exactOptional(),
  assetModelProperties: z
    .intersection(
      AssetModelPropertyDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  assetModelHierarchies: z
    .intersection(
      AssetModelHierarchyDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  assetModelCompositeModels: z
    .intersection(
      AssetModelCompositeModelDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateAssetModelRequestSchema = z.infer<typeof CreateAssetModelRequestSchema>

export const CreateAssetRequestSchema = z.object({
  assetName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A friendly name for the asset.' }),
  ),
  assetModelId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the asset model from which to create the asset.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the asset. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
  assetDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description for the asset.' }))
    .exactOptional(),
})

export type CreateAssetRequestSchema = z.infer<typeof CreateAssetRequestSchema>

export const CreateBulkImportJobRequestSchema = z.object({
  jobName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name that helps identify the job request.' }),
  ),
  jobRoleArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
      }),
  ),
  files: z.intersection(
    FilesSchema,
    z
      .any()
      .meta({ description: 'The files in the specified Amazon S3 bucket that contain your data.' }),
  ),
  errorReportLocation: z.intersection(
    ErrorReportLocationSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
      }),
  ),
  jobConfiguration: z.intersection(
    JobConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
      }),
  ),
})

export type CreateBulkImportJobRequestSchema = z.infer<typeof CreateBulkImportJobRequestSchema>

export const CreateDashboardRequestSchema = z.object({
  projectId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the project in which to create the dashboard.' }),
  ),
  dashboardName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A friendly name for the dashboard.' }),
  ),
  dashboardDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the dashboard.' }),
    )
    .exactOptional(),
  dashboardDefinition: z.intersection(
    DashboardDefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The dashboard definition specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the dashboard. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateDashboardRequestSchema = z.infer<typeof CreateDashboardRequestSchema>

export const CreateGatewayRequestSchema = z.object({
  gatewayName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique, friendly name for the gateway.' }),
  ),
  gatewayPlatform: z.intersection(
    GatewayPlatformSchema,
    z
      .any()
      .meta({
        description: "The gateway's platform. You can only specify one platform in a gateway.",
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateGatewayRequestSchema = z.infer<typeof CreateGatewayRequestSchema>

export const CreatePortalRequestSchema = z.object({
  portalName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A friendly name for the portal.' }),
  ),
  portalDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description for the portal.' }))
    .exactOptional(),
  portalContactEmail: z.intersection(
    EmailSchema,
    z.any().meta({ description: "The Amazon Web Services administrator's contact email address." }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  portalLogoImageFile: z
    .intersection(
      ImageFileSchema,
      z
        .any()
        .meta({
          description:
            'A logo image to display in the portal. Upload a square, high-resolution image. The image is displayed on a dark background.',
        }),
    )
    .exactOptional(),
  roleArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
  portalAuthMode: z
    .intersection(
      AuthModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
        }),
    )
    .exactOptional(),
  notificationSenderEmail: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
        }),
    )
    .exactOptional(),
  alarms: z
    .intersection(
      AlarmsSchema,
      z
        .any()
        .meta({
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreatePortalRequestSchema = z.infer<typeof CreatePortalRequestSchema>

export const CreateProjectRequestSchema = z.object({
  portalId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the portal in which to create the project.' }),
  ),
  projectName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A friendly name for the project.' }),
  ),
  projectDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the project.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateProjectRequestSchema = z.infer<typeof CreateProjectRequestSchema>

export const DeleteAccessPolicyRequestSchema = z.object({})

export type DeleteAccessPolicyRequestSchema = z.infer<typeof DeleteAccessPolicyRequestSchema>

export const DeleteAssetModelRequestSchema = z.object({})

export type DeleteAssetModelRequestSchema = z.infer<typeof DeleteAssetModelRequestSchema>

export const DeleteAssetRequestSchema = z.object({})

export type DeleteAssetRequestSchema = z.infer<typeof DeleteAssetRequestSchema>

export const DeleteDashboardRequestSchema = z.object({})

export type DeleteDashboardRequestSchema = z.infer<typeof DeleteDashboardRequestSchema>

export const DeleteGatewayRequestSchema = z.object({})

export type DeleteGatewayRequestSchema = z.infer<typeof DeleteGatewayRequestSchema>

export const DeletePortalRequestSchema = z.object({})

export type DeletePortalRequestSchema = z.infer<typeof DeletePortalRequestSchema>

export const DeleteProjectRequestSchema = z.object({})

export type DeleteProjectRequestSchema = z.infer<typeof DeleteProjectRequestSchema>

export const DeleteTimeSeriesRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type DeleteTimeSeriesRequestSchema = z.infer<typeof DeleteTimeSeriesRequestSchema>

export const DescribeAccessPolicyRequestSchema = z.object({})

export type DescribeAccessPolicyRequestSchema = z.infer<typeof DescribeAccessPolicyRequestSchema>

export const ExcludePropertiesSchema = z.boolean()

export type ExcludePropertiesSchema = z.infer<typeof ExcludePropertiesSchema>

export const DescribeAssetModelRequestSchema = z.object({})

export type DescribeAssetModelRequestSchema = z.infer<typeof DescribeAssetModelRequestSchema>

export const DescribeAssetPropertyRequestSchema = z.object({})

export type DescribeAssetPropertyRequestSchema = z.infer<typeof DescribeAssetPropertyRequestSchema>

export const DescribeAssetRequestSchema = z.object({})

export type DescribeAssetRequestSchema = z.infer<typeof DescribeAssetRequestSchema>

export const DescribeBulkImportJobRequestSchema = z.object({})

export type DescribeBulkImportJobRequestSchema = z.infer<typeof DescribeBulkImportJobRequestSchema>

export const DescribeDashboardRequestSchema = z.object({})

export type DescribeDashboardRequestSchema = z.infer<typeof DescribeDashboardRequestSchema>

export const DescribeDefaultEncryptionConfigurationRequestSchema = z.object({})

export type DescribeDefaultEncryptionConfigurationRequestSchema = z.infer<
  typeof DescribeDefaultEncryptionConfigurationRequestSchema
>

export const DescribeGatewayCapabilityConfigurationRequestSchema = z.object({})

export type DescribeGatewayCapabilityConfigurationRequestSchema = z.infer<
  typeof DescribeGatewayCapabilityConfigurationRequestSchema
>

export const DescribeGatewayRequestSchema = z.object({})

export type DescribeGatewayRequestSchema = z.infer<typeof DescribeGatewayRequestSchema>

export const DescribeLoggingOptionsRequestSchema = z.object({})

export type DescribeLoggingOptionsRequestSchema = z.infer<
  typeof DescribeLoggingOptionsRequestSchema
>

export const DescribePortalRequestSchema = z.object({})

export type DescribePortalRequestSchema = z.infer<typeof DescribePortalRequestSchema>

export const DescribeProjectRequestSchema = z.object({})

export type DescribeProjectRequestSchema = z.infer<typeof DescribeProjectRequestSchema>

export const DescribeStorageConfigurationRequestSchema = z.object({})

export type DescribeStorageConfigurationRequestSchema = z.infer<
  typeof DescribeStorageConfigurationRequestSchema
>

export const DescribeTimeSeriesRequestSchema = z.object({})

export type DescribeTimeSeriesRequestSchema = z.infer<typeof DescribeTimeSeriesRequestSchema>

export const DisassociateAssetsRequestSchema = z.object({
  hierarchyId: z.intersection(
    IDSchema,
    z
      .any()
      .meta({
        description:
          'The ID of a hierarchy in the parent asset\'s model. Hierarchies allow different groupings of assets to be formed that all come from the same asset model. You can use the hierarchy ID to identify the correct asset to disassociate. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  childAssetId: z.intersection(
    IDSchema,
    z.any().meta({ description: 'The ID of the child asset to disassociate.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type DisassociateAssetsRequestSchema = z.infer<typeof DisassociateAssetsRequestSchema>

export const DisassociateTimeSeriesFromAssetPropertyRequestSchema = z.object({
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type DisassociateTimeSeriesFromAssetPropertyRequestSchema = z.infer<
  typeof DisassociateTimeSeriesFromAssetPropertyRequestSchema
>

export const MaxResultsSchema = z.int().min(1).max(250)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const GetAssetPropertyAggregatesRequestSchema = z.object({})

export type GetAssetPropertyAggregatesRequestSchema = z.infer<
  typeof GetAssetPropertyAggregatesRequestSchema
>

export const GetAssetPropertyValueHistoryRequestSchema = z.object({})

export type GetAssetPropertyValueHistoryRequestSchema = z.infer<
  typeof GetAssetPropertyValueHistoryRequestSchema
>

export const GetAssetPropertyValueRequestSchema = z.object({})

export type GetAssetPropertyValueRequestSchema = z.infer<typeof GetAssetPropertyValueRequestSchema>

export const IntervalInSecondsSchema = z.int().min(1).max(320000000)

export type IntervalInSecondsSchema = z.infer<typeof IntervalInSecondsSchema>

export const MaxInterpolatedResultsSchema = z.int().min(1)

export type MaxInterpolatedResultsSchema = z.infer<typeof MaxInterpolatedResultsSchema>

export const InterpolationTypeSchema = z.string().min(1).max(256)

export type InterpolationTypeSchema = z.infer<typeof InterpolationTypeSchema>

export const IntervalWindowInSecondsSchema = z.int().min(1).max(320000000)

export type IntervalWindowInSecondsSchema = z.infer<typeof IntervalWindowInSecondsSchema>

export const GetInterpolatedAssetPropertyValuesRequestSchema = z.object({})

export type GetInterpolatedAssetPropertyValuesRequestSchema = z.infer<
  typeof GetInterpolatedAssetPropertyValuesRequestSchema
>

export const IdentityTypeSchema = z.enum(['USER', 'GROUP', 'IAM'])

export type IdentityTypeSchema = z.infer<typeof IdentityTypeSchema>

export const ImageSchema = z
  .object({
    id: z
      .intersection(
        IDSchema,
        z
          .any()
          .meta({
            description:
              'The ID of an existing image. Specify this parameter to keep an existing image.',
          }),
      )
      .exactOptional(),
    file: ImageFileSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
  })

export type ImageSchema = z.infer<typeof ImageSchema>

export const KmsKeyIdSchema = z.string().min(1).max(2048)

export type KmsKeyIdSchema = z.infer<typeof KmsKeyIdSchema>

export const ResourceTypeSchema = z.enum(['PORTAL', 'PROJECT'])

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const ListAccessPoliciesRequestSchema = z.object({})

export type ListAccessPoliciesRequestSchema = z.infer<typeof ListAccessPoliciesRequestSchema>

export const ListAssetModelPropertiesFilterSchema = z.enum(['ALL', 'BASE'])

export type ListAssetModelPropertiesFilterSchema = z.infer<
  typeof ListAssetModelPropertiesFilterSchema
>

export const ListAssetModelPropertiesRequestSchema = z.object({})

export type ListAssetModelPropertiesRequestSchema = z.infer<
  typeof ListAssetModelPropertiesRequestSchema
>

export const ListAssetModelsRequestSchema = z.object({})

export type ListAssetModelsRequestSchema = z.infer<typeof ListAssetModelsRequestSchema>

export const ListAssetPropertiesFilterSchema = z.enum(['ALL', 'BASE'])

export type ListAssetPropertiesFilterSchema = z.infer<typeof ListAssetPropertiesFilterSchema>

export const ListAssetPropertiesRequestSchema = z.object({})

export type ListAssetPropertiesRequestSchema = z.infer<typeof ListAssetPropertiesRequestSchema>

export const TraversalTypeSchema = z.literal('PATH_TO_ROOT')

export type TraversalTypeSchema = z.infer<typeof TraversalTypeSchema>

export const ListAssetRelationshipsRequestSchema = z.object({})

export type ListAssetRelationshipsRequestSchema = z.infer<
  typeof ListAssetRelationshipsRequestSchema
>

export const ListAssetsFilterSchema = z.enum(['ALL', 'TOP_LEVEL'])

export type ListAssetsFilterSchema = z.infer<typeof ListAssetsFilterSchema>

export const ListAssetsRequestSchema = z.object({})

export type ListAssetsRequestSchema = z.infer<typeof ListAssetsRequestSchema>

export const TraversalDirectionSchema = z.enum(['PARENT', 'CHILD'])

export type TraversalDirectionSchema = z.infer<typeof TraversalDirectionSchema>

export const ListAssociatedAssetsRequestSchema = z.object({})

export type ListAssociatedAssetsRequestSchema = z.infer<typeof ListAssociatedAssetsRequestSchema>

export const ListBulkImportJobsFilterSchema = z.enum([
  'ALL',
  'PENDING',
  'RUNNING',
  'CANCELLED',
  'FAILED',
  'COMPLETED_WITH_FAILURES',
  'COMPLETED',
])

export type ListBulkImportJobsFilterSchema = z.infer<typeof ListBulkImportJobsFilterSchema>

export const ListBulkImportJobsRequestSchema = z.object({})

export type ListBulkImportJobsRequestSchema = z.infer<typeof ListBulkImportJobsRequestSchema>

export const ListDashboardsRequestSchema = z.object({})

export type ListDashboardsRequestSchema = z.infer<typeof ListDashboardsRequestSchema>

export const ListGatewaysRequestSchema = z.object({})

export type ListGatewaysRequestSchema = z.infer<typeof ListGatewaysRequestSchema>

export const ListPortalsRequestSchema = z.object({})

export type ListPortalsRequestSchema = z.infer<typeof ListPortalsRequestSchema>

export const ListProjectAssetsRequestSchema = z.object({})

export type ListProjectAssetsRequestSchema = z.infer<typeof ListProjectAssetsRequestSchema>

export const ListProjectsRequestSchema = z.object({})

export type ListProjectsRequestSchema = z.infer<typeof ListProjectsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTimeSeriesTypeSchema = z.enum(['ASSOCIATED', 'DISASSOCIATED'])

export type ListTimeSeriesTypeSchema = z.infer<typeof ListTimeSeriesTypeSchema>

export const ListTimeSeriesRequestSchema = z.object({})

export type ListTimeSeriesRequestSchema = z.infer<typeof ListTimeSeriesRequestSchema>

export const PutDefaultEncryptionConfigurationRequestSchema = z.object({
  encryptionType: z.intersection(
    EncryptionTypeSchema,
    z.any().meta({ description: 'The type of encryption used for the encryption configuration.' }),
  ),
  kmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'The Key ID of the customer managed key used for KMS encryption. This is required if you use <code>KMS_BASED_ENCRYPTION</code>.',
        }),
    )
    .exactOptional(),
})

export type PutDefaultEncryptionConfigurationRequestSchema = z.infer<
  typeof PutDefaultEncryptionConfigurationRequestSchema
>

export const PutLoggingOptionsRequestSchema = z.object({
  loggingOptions: z.intersection(
    LoggingOptionsSchema,
    z.any().meta({ description: 'The logging options to set.' }),
  ),
})

export type PutLoggingOptionsRequestSchema = z.infer<typeof PutLoggingOptionsRequestSchema>

export const PutStorageConfigurationRequestSchema = z.object({
  storageType: z.intersection(
    StorageTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The storage tier that you specified for your data. The <code>storageType</code> parameter can be one of the following values:</p> <ul> <li> <p> <code>SITEWISE_DEFAULT_STORAGE</code> – IoT SiteWise saves your data into the hot tier. The hot tier is a service-managed database.</p> </li> <li> <p> <code>MULTI_LAYER_STORAGE</code> – IoT SiteWise saves your data in both the cold tier and the hot tier. The cold tier is a customer-managed Amazon S3 bucket.</p> </li> </ul>',
      }),
  ),
  multiLayerStorage: z
    .intersection(
      MultiLayerStorageSchema,
      z
        .any()
        .meta({
          description:
            'Identifies a storage destination. If you specified <code>MULTI_LAYER_STORAGE</code> for the storage type, you must specify a <code>MultiLayerStorage</code> object.',
        }),
    )
    .exactOptional(),
  disassociatedDataStorage: z
    .intersection(
      DisassociatedDataStorageStateSchema,
      z
        .any()
        .meta({
          description:
            "<p>Contains the storage configuration for time series (data streams) that aren't associated with asset properties. The <code>disassociatedDataStorage</code> can be one of the following values:</p> <ul> <li> <p> <code>ENABLED</code> – IoT SiteWise accepts time series that aren't associated with asset properties.</p> <important> <p>After the <code>disassociatedDataStorage</code> is enabled, you can't disable it.</p> </important> </li> <li> <p> <code>DISABLED</code> – IoT SiteWise doesn't accept time series (data streams) that aren't associated with asset properties.</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/iot-sitewise/latest/userguide/data-streams.html\">Data streams</a> in the <i>IoT SiteWise User Guide</i>.</p>",
        }),
    )
    .exactOptional(),
  retentionPeriod: RetentionPeriodSchema.exactOptional(),
})

export type PutStorageConfigurationRequestSchema = z.infer<
  typeof PutStorageConfigurationRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccessPolicyRequestSchema = z.object({
  accessPolicyIdentity: z.intersection(
    IdentitySchema,
    z
      .any()
      .meta({
        description:
          'The identity for this access policy. Choose an IAM Identity Center user, an IAM Identity Center group, or an IAM user.',
      }),
  ),
  accessPolicyResource: z.intersection(
    ResourceSchema,
    z
      .any()
      .meta({
        description:
          'The IoT SiteWise Monitor resource for this access policy. Choose either a portal or a project.',
      }),
  ),
  accessPolicyPermission: z.intersection(
    PermissionSchema,
    z
      .any()
      .meta({
        description:
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type UpdateAccessPolicyRequestSchema = z.infer<typeof UpdateAccessPolicyRequestSchema>

export const UpdateAssetModelRequestSchema = z.object({
  assetModelName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique, friendly name for the asset model.' }),
  ),
  assetModelDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description for the asset model.' }),
    )
    .exactOptional(),
  assetModelProperties: z
    .intersection(
      AssetModelPropertiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  assetModelHierarchies: z
    .intersection(
      AssetModelHierarchiesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  assetModelCompositeModels: z
    .intersection(
      AssetModelCompositeModelsSchema,
      z
        .any()
        .meta({
          description:
            'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type UpdateAssetModelRequestSchema = z.infer<typeof UpdateAssetModelRequestSchema>

export const UpdateAssetPropertyRequestSchema = z.object({
  propertyAlias: z
    .intersection(
      PropertyAliasSchema,
      z
        .any()
        .meta({
          description:
            '<p>The alias that identifies the property, such as an OPC-UA server data stream path (for example, <code>/company/windfarm/3/turbine/7/temperature</code>). For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/connect-data-streams.html">Mapping industrial data streams to asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the alias is removed from the property.</p>',
        }),
    )
    .exactOptional(),
  propertyNotificationState: z
    .intersection(
      PropertyNotificationStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The MQTT notification state (enabled or disabled) for this asset property. When the notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/interact-with-other-services.html">Interacting with other services</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>If you omit this parameter, the notification state is set to <code>DISABLED</code>.</p>',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  propertyUnit: z
    .intersection(
      PropertyUnitSchema,
      z
        .any()
        .meta({
          description:
            "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the <code>assetModelProperty</code> in the asset model.",
        }),
    )
    .exactOptional(),
})

export type UpdateAssetPropertyRequestSchema = z.infer<typeof UpdateAssetPropertyRequestSchema>

export const UpdateAssetRequestSchema = z.object({
  assetName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A friendly name for the asset.' }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  assetDescription: z
    .intersection(DescriptionSchema, z.any().meta({ description: 'A description for the asset.' }))
    .exactOptional(),
})

export type UpdateAssetRequestSchema = z.infer<typeof UpdateAssetRequestSchema>

export const UpdateDashboardRequestSchema = z.object({
  dashboardName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A new friendly name for the dashboard.' }),
  ),
  dashboardDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the dashboard.' }),
    )
    .exactOptional(),
  dashboardDefinition: z.intersection(
    DashboardDefinitionSchema,
    z
      .any()
      .meta({
        description:
          'The new dashboard definition, as specified in a JSON literal. For detailed information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/create-dashboards-using-aws-cli.html">Creating dashboards (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type UpdateDashboardRequestSchema = z.infer<typeof UpdateDashboardRequestSchema>

export const UpdateGatewayCapabilityConfigurationRequestSchema = z.object({
  capabilityNamespace: z.intersection(
    CapabilityNamespaceSchema,
    z
      .any()
      .meta({
        description:
          'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
      }),
  ),
  capabilityConfiguration: z.intersection(
    CapabilityConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
})

export type UpdateGatewayCapabilityConfigurationRequestSchema = z.infer<
  typeof UpdateGatewayCapabilityConfigurationRequestSchema
>

export const UpdateGatewayRequestSchema = z.object({
  gatewayName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A unique, friendly name for the gateway.' }),
  ),
})

export type UpdateGatewayRequestSchema = z.infer<typeof UpdateGatewayRequestSchema>

export const UpdatePortalRequestSchema = z.object({
  portalName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A new friendly name for the portal.' }),
  ),
  portalDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the portal.' }),
    )
    .exactOptional(),
  portalContactEmail: z.intersection(
    EmailSchema,
    z.any().meta({ description: "The Amazon Web Services administrator's contact email address." }),
  ),
  portalLogoImage: ImageSchema.exactOptional(),
  roleArn: z.intersection(
    ARNSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
  ),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
  notificationSenderEmail: z
    .intersection(
      EmailSchema,
      z.any().meta({ description: 'The email address that sends alarm notifications.' }),
    )
    .exactOptional(),
  alarms: z
    .intersection(
      AlarmsSchema,
      z
        .any()
        .meta({
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type UpdatePortalRequestSchema = z.infer<typeof UpdatePortalRequestSchema>

export const UpdateProjectRequestSchema = z.object({
  projectName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A new friendly name for the project.' }),
  ),
  projectDescription: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A new description for the project.' }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
        }),
    )
    .exactOptional(),
})

export type UpdateProjectRequestSchema = z.infer<typeof UpdateProjectRequestSchema>

import { Schema, SchemaTransformation } from 'effect'

export const ObjectTypeDefinitionSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural form label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular form label for the object type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeDefinitionSchema = Schema.Schema.Type<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = Schema.Struct({
  allLabels: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'A list of all association labels.',
    jsonSchemaExamples: [null],
  }),
  fromObjectType: ObjectTypeDefinitionSchema,
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of association labels allowed.',
      jsonSchemaExamples: [null],
    }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the association label limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  toObjectType: ObjectTypeDefinitionSchema,
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The current number of association labels used.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssociationLabelLimitResponseSchema = Schema.Schema.Type<
  typeof AssociationLabelLimitResponseSchema
>

export const AtLimitRecordSampleSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The label associated with a record that is at its limit.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The objectId of the object that is at its limit.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type AtLimitRecordSampleSchema = Schema.Schema.Type<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The primary identifier of the record.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The unique identifier for the object.', jsonSchemaExamples: [null] }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The number of records currently in use.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type NearLimitRecordSampleSchema = Schema.Schema.Type<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = Schema.Struct({
  atLimitFromRecordSamples: Schema.Array(AtLimitRecordSampleSchema).annotate({
    description:
      'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
    jsonSchemaExamples: [null],
  }),
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of associations allowed for records.',
      jsonSchemaExamples: [null],
    }),
  nearLimitFromRecordSamples: Schema.Array(NearLimitRecordSampleSchema).annotate({
    description:
      'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
    jsonSchemaExamples: [null],
  }),
  totalRecordsAtLimit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of records that have reached their association limit.',
    jsonSchemaExamples: [null],
  }),
  totalRecordsNearLimit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of records that are approaching their association limit.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type AssociationRecordLimitResponseSchema = Schema.Schema.Type<
  typeof AssociationRecordLimitResponseSchema
>

export const UsageForObjectTypeSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The number of records used for the object type.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type UsageForObjectTypeSchema = Schema.Schema.Type<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = Schema.Struct({
  byObjectType: Schema.Array(UsageForObjectTypeSchema).annotate({
    description:
      'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
    jsonSchemaExamples: [null],
  }),
  overallLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of calculated properties allowed.',
      jsonSchemaExamples: [null],
    }),
  overallPercentage: Schema.Number.annotate({
    description:
      'The percentage of the overall limit that is currently being used for calculated properties.',
    jsonSchemaExamples: [null],
  }),
  overallUsage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total number of calculated properties currently in use.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CalculatedPropertyLimitResponseSchema = Schema.Schema.Type<
  typeof CalculatedPropertyLimitResponseSchema
>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = Schema.Struct({
  results: Schema.Array(AssociationLabelLimitResponseSchema).annotate({
    description:
      'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseAssociationLabelLimitResponseNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = Schema.Struct({
  hasRecordsAtLimit: Schema.Boolean.annotate({
    description: 'Indicates whether there are records that have reached the association limit.',
    jsonSchemaExamples: [null],
  }),
  hasRecordsNearLimit: Schema.Boolean.annotate({
    description: 'Indicates whether there are records that are approaching the association limit.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular form of the label for the object type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectTypeNearOrAtAssociationLimitSchema = Schema.Schema.Type<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = Schema.Struct({
  results: Schema.Array(ObjectTypeNearOrAtAssociationLimitSchema).annotate({
    description:
      'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = Schema.Struct({
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of custom objects allowed.',
      jsonSchemaExamples: [null],
    }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the custom object limit that is currently used.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The current number of custom objects used.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CustomObjectLimitResponseSchema = Schema.Schema.Type<
  typeof CustomObjectLimitResponseSchema
>

export const CustomObjectRecordLimitResponseSchema = Schema.Struct({
  byObjectType: Schema.Array(UsageForObjectTypeSchema).annotate({
    description:
      'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
    jsonSchemaExamples: [null],
  }),
  overallLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum number of custom object records allowed.',
      jsonSchemaExamples: [null],
    }),
  overallPercentage: Schema.Number.annotate({
    description: 'The percentage of the overall custom object record limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  overallUsage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total number of custom object records currently in use.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CustomObjectRecordLimitResponseSchema = Schema.Schema.Type<
  typeof CustomObjectRecordLimitResponseSchema
>

export const LimitAndUsageForObjectTypeSchema = Schema.Struct({
  limit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The maximum allowed count for the object type.',
      jsonSchemaExamples: [null],
    }),
  objectTypeId: Schema.String.annotate({
    description: 'The unique identifier for the object type.',
    jsonSchemaExamples: [null],
  }),
  percentage: Schema.Number.annotate({
    description: 'The percentage of the limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  pluralLabel: Schema.String.annotate({
    description: 'The plural label for the object type.',
    jsonSchemaExamples: [null],
  }),
  singularLabel: Schema.String.annotate({
    description: 'The singular label for the object type.',
    jsonSchemaExamples: [null],
  }),
  usage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The current usage count for the object type.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type LimitAndUsageForObjectTypeSchema = Schema.Schema.Type<
  typeof LimitAndUsageForObjectTypeSchema
>

export const CustomPropertyLimitResponseSchema = Schema.Struct({
  byObjectType: Schema.Array(LimitAndUsageForObjectTypeSchema).annotate({
    description:
      'An array detailing the limit and usage of custom properties for each specific object type.',
    jsonSchemaExamples: [null],
  }),
  overallLimit: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total limit for custom properties across all objects.',
      jsonSchemaExamples: [null],
    }),
  overallPercentage: Schema.Number.annotate({
    description: 'The percentage of the overall custom property limit that has been used.',
    jsonSchemaExamples: [null],
  }),
  overallUsage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The total number of custom properties currently in use across all objects.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type CustomPropertyLimitResponseSchema = Schema.Schema.Type<
  typeof CustomPropertyLimitResponseSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetailSchema = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const PipelineLimitResponseSchema = Schema.Struct({
  customObjectTypes: CustomObjectRecordLimitResponseSchema,
  hubspotDefinedObjectTypes: Schema.Array(LimitAndUsageForObjectTypeSchema).annotate({
    description:
      'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PipelineLimitResponseSchema = Schema.Schema.Type<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = Schema.Struct({
  customObjectTypes: CustomObjectRecordLimitResponseSchema,
  hubspotDefinedObjectTypes: Schema.Array(LimitAndUsageForObjectTypeSchema).annotate({
    description:
      'An array of objects detailing the limits and usage for HubSpot-defined object types.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordLimitResponseSchema = Schema.Schema.Type<typeof RecordLimitResponseSchema>

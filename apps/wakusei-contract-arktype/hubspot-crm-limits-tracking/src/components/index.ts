import { type } from 'arktype'

export const ObjectTypeDefinitionSchema = type({
  objectTypeId: type('string').describe('The unique identifier for the object type.'),
  pluralLabel: type('string').describe('The plural form label for the object type.'),
  singularLabel: type('string').describe('The singular form label for the object type.'),
})

export type ObjectTypeDefinitionSchema = typeof ObjectTypeDefinitionSchema.infer

export const AssociationLabelLimitResponseSchema = type({
  allLabels: type('string[]').describe('A list of all association labels.'),
  fromObjectType: ObjectTypeDefinitionSchema,
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of association labels allowed.'),
  percentage: type('number').describe(
    'The percentage of the association label limit that has been used.',
  ),
  toObjectType: ObjectTypeDefinitionSchema,
  usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current number of association labels used.'),
})

export type AssociationLabelLimitResponseSchema = typeof AssociationLabelLimitResponseSchema.infer

export const AtLimitRecordSampleSchema = type({
  label: type('string').describe('The label associated with a record that is at its limit.'),
  objectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The objectId of the object that is at its limit.'),
})

export type AtLimitRecordSampleSchema = typeof AtLimitRecordSampleSchema.infer

export const NearLimitRecordSampleSchema = type({
  label: type('string').describe('The primary identifier of the record.'),
  objectId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the object.'),
  percentage: type('number').describe('The percentage of the limit that has been used.'),
  usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of records currently in use.'),
})

export type NearLimitRecordSampleSchema = typeof NearLimitRecordSampleSchema.infer

export const AssociationRecordLimitResponseSchema = type({
  atLimitFromRecordSamples: type(AtLimitRecordSampleSchema)
    .array()
    .describe(
      'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
    ),
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of associations allowed for records.'),
  nearLimitFromRecordSamples: type(NearLimitRecordSampleSchema)
    .array()
    .describe(
      'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
    ),
  totalRecordsAtLimit: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records that have reached their association limit.'),
  totalRecordsNearLimit: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of records that are approaching their association limit.'),
})

export type AssociationRecordLimitResponseSchema = typeof AssociationRecordLimitResponseSchema.infer

export const UsageForObjectTypeSchema = type({
  objectTypeId: type('string').describe('The unique identifier for the object type.'),
  pluralLabel: type('string').describe('The plural form of the label for the object type.'),
  singularLabel: type('string').describe('The singular form of the label for the object type.'),
  usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of records used for the object type.'),
})

export type UsageForObjectTypeSchema = typeof UsageForObjectTypeSchema.infer

export const CalculatedPropertyLimitResponseSchema = type({
  byObjectType: type(UsageForObjectTypeSchema)
    .array()
    .describe(
      'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
    ),
  overallLimit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of calculated properties allowed.'),
  overallPercentage: type('number').describe(
    'The percentage of the overall limit that is currently being used for calculated properties.',
  ),
  overallUsage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of calculated properties currently in use.'),
})

export type CalculatedPropertyLimitResponseSchema =
  typeof CalculatedPropertyLimitResponseSchema.infer

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = type({
  results: type(AssociationLabelLimitResponseSchema)
    .array()
    .describe(
      'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
    ),
})

export type CollectionResponseAssociationLabelLimitResponseNoPagingSchema =
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema.infer

export const ObjectTypeNearOrAtAssociationLimitSchema = type({
  hasRecordsAtLimit: type('boolean').describe(
    'Indicates whether there are records that have reached the association limit.',
  ),
  hasRecordsNearLimit: type('boolean').describe(
    'Indicates whether there are records that are approaching the association limit.',
  ),
  objectTypeId: type('string').describe('The unique identifier for the object type.'),
  pluralLabel: type('string').describe('The plural form of the label for the object type.'),
  singularLabel: type('string').describe('The singular form of the label for the object type.'),
})

export type ObjectTypeNearOrAtAssociationLimitSchema =
  typeof ObjectTypeNearOrAtAssociationLimitSchema.infer

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = type({
  results: type(ObjectTypeNearOrAtAssociationLimitSchema)
    .array()
    .describe(
      'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
    ),
})

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema =
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema.infer

export const CustomObjectLimitResponseSchema = type({
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of custom objects allowed.'),
  percentage: type('number').describe(
    'The percentage of the custom object limit that is currently used.',
  ),
  usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current number of custom objects used.'),
})

export type CustomObjectLimitResponseSchema = typeof CustomObjectLimitResponseSchema.infer

export const CustomObjectRecordLimitResponseSchema = type({
  byObjectType: type(UsageForObjectTypeSchema)
    .array()
    .describe(
      'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
    ),
  overallLimit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of custom object records allowed.'),
  overallPercentage: type('number').describe(
    'The percentage of the overall custom object record limit that has been used.',
  ),
  overallUsage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of custom object records currently in use.'),
})

export type CustomObjectRecordLimitResponseSchema =
  typeof CustomObjectRecordLimitResponseSchema.infer

export const LimitAndUsageForObjectTypeSchema = type({
  limit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum allowed count for the object type.'),
  objectTypeId: type('string').describe('The unique identifier for the object type.'),
  percentage: type('number').describe('The percentage of the limit that has been used.'),
  pluralLabel: type('string').describe('The plural label for the object type.'),
  singularLabel: type('string').describe('The singular label for the object type.'),
  usage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current usage count for the object type.'),
})

export type LimitAndUsageForObjectTypeSchema = typeof LimitAndUsageForObjectTypeSchema.infer

export const CustomPropertyLimitResponseSchema = type({
  byObjectType: type(LimitAndUsageForObjectTypeSchema)
    .array()
    .describe(
      'An array detailing the limit and usage of custom properties for each specific object type.',
    ),
  overallLimit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total limit for custom properties across all objects.'),
  overallPercentage: type('number').describe(
    'The percentage of the overall custom property limit that has been used.',
  ),
  overallUsage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of custom properties currently in use across all objects.'),
})

export type CustomPropertyLimitResponseSchema = typeof CustomPropertyLimitResponseSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type ErrorSchema = typeof ErrorSchema.infer

export const PipelineLimitResponseSchema = type({
  customObjectTypes: CustomObjectRecordLimitResponseSchema,
  hubspotDefinedObjectTypes: type(LimitAndUsageForObjectTypeSchema)
    .array()
    .describe(
      'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
    ),
})

export type PipelineLimitResponseSchema = typeof PipelineLimitResponseSchema.infer

export const RecordLimitResponseSchema = type({
  customObjectTypes: CustomObjectRecordLimitResponseSchema,
  hubspotDefinedObjectTypes: type(LimitAndUsageForObjectTypeSchema)
    .array()
    .describe(
      'An array of objects detailing the limits and usage for HubSpot-defined object types.',
    ),
})

export type RecordLimitResponseSchema = typeof RecordLimitResponseSchema.infer

import * as v from 'valibot'

export const ObjectTypeDefinitionSchema = v.pipe(
  v.object({
    objectTypeId: v.pipe(
      v.string(),
      v.description('The unique identifier for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    pluralLabel: v.pipe(
      v.string(),
      v.description('The plural form label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    singularLabel: v.pipe(
      v.string(),
      v.description('The singular form label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectTypeDefinitionSchema = v.InferOutput<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = v.pipe(
  v.object({
    allLabels: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A list of all association labels.'),
      v.metadata({ examples: [null] }),
    ),
    fromObjectType: ObjectTypeDefinitionSchema,
    limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of association labels allowed.'),
      v.metadata({ examples: [null] }),
    ),
    percentage: v.pipe(
      v.number(),
      v.description('The percentage of the association label limit that has been used.'),
      v.metadata({ examples: [null] }),
    ),
    toObjectType: ObjectTypeDefinitionSchema,
    usage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current number of association labels used.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AssociationLabelLimitResponseSchema = v.InferOutput<
  typeof AssociationLabelLimitResponseSchema
>

export const AtLimitRecordSampleSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The label associated with a record that is at its limit.'),
      v.metadata({ examples: [null] }),
    ),
    objectId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The objectId of the object that is at its limit.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AtLimitRecordSampleSchema = v.InferOutput<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The primary identifier of the record.'),
      v.metadata({ examples: [null] }),
    ),
    objectId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier for the object.'),
      v.metadata({ examples: [null] }),
    ),
    percentage: v.pipe(
      v.number(),
      v.description('The percentage of the limit that has been used.'),
      v.metadata({ examples: [null] }),
    ),
    usage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of records currently in use.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type NearLimitRecordSampleSchema = v.InferOutput<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = v.pipe(
  v.object({
    atLimitFromRecordSamples: v.pipe(
      v.array(AtLimitRecordSampleSchema),
      v.description(
        'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
      ),
      v.metadata({ examples: [null] }),
    ),
    limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of associations allowed for records.'),
      v.metadata({ examples: [null] }),
    ),
    nearLimitFromRecordSamples: v.pipe(
      v.array(NearLimitRecordSampleSchema),
      v.description(
        'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
      ),
      v.metadata({ examples: [null] }),
    ),
    totalRecordsAtLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of records that have reached their association limit.'),
      v.metadata({ examples: [null] }),
    ),
    totalRecordsNearLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of records that are approaching their association limit.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type AssociationRecordLimitResponseSchema = v.InferOutput<
  typeof AssociationRecordLimitResponseSchema
>

export const UsageForObjectTypeSchema = v.pipe(
  v.object({
    objectTypeId: v.pipe(
      v.string(),
      v.description('The unique identifier for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    pluralLabel: v.pipe(
      v.string(),
      v.description('The plural form of the label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    singularLabel: v.pipe(
      v.string(),
      v.description('The singular form of the label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    usage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of records used for the object type.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type UsageForObjectTypeSchema = v.InferOutput<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = v.pipe(
  v.object({
    byObjectType: v.pipe(
      v.array(UsageForObjectTypeSchema),
      v.description(
        'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    overallLimit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of calculated properties allowed.'),
      v.metadata({ examples: [null] }),
    ),
    overallPercentage: v.pipe(
      v.number(),
      v.description(
        'The percentage of the overall limit that is currently being used for calculated properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
    overallUsage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of calculated properties currently in use.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CalculatedPropertyLimitResponseSchema = v.InferOutput<
  typeof CalculatedPropertyLimitResponseSchema
>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(AssociationLabelLimitResponseSchema),
      v.description(
        'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseAssociationLabelLimitResponseNoPagingSchema = v.InferOutput<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = v.pipe(
  v.object({
    hasRecordsAtLimit: v.pipe(
      v.boolean(),
      v.description('Indicates whether there are records that have reached the association limit.'),
      v.metadata({ examples: [null] }),
    ),
    hasRecordsNearLimit: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether there are records that are approaching the association limit.',
      ),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('The unique identifier for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    pluralLabel: v.pipe(
      v.string(),
      v.description('The plural form of the label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    singularLabel: v.pipe(
      v.string(),
      v.description('The singular form of the label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectTypeNearOrAtAssociationLimitSchema = v.InferOutput<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(ObjectTypeNearOrAtAssociationLimitSchema),
      v.description(
        'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = v.InferOutput<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of custom objects allowed.'),
      v.metadata({ examples: [null] }),
    ),
    percentage: v.pipe(
      v.number(),
      v.description('The percentage of the custom object limit that is currently used.'),
      v.metadata({ examples: [null] }),
    ),
    usage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current number of custom objects used.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CustomObjectLimitResponseSchema = v.InferOutput<typeof CustomObjectLimitResponseSchema>

export const CustomObjectRecordLimitResponseSchema = v.pipe(
  v.object({
    byObjectType: v.pipe(
      v.array(UsageForObjectTypeSchema),
      v.description(
        'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    overallLimit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum number of custom object records allowed.'),
      v.metadata({ examples: [null] }),
    ),
    overallPercentage: v.pipe(
      v.number(),
      v.description('The percentage of the overall custom object record limit that has been used.'),
      v.metadata({ examples: [null] }),
    ),
    overallUsage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of custom object records currently in use.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CustomObjectRecordLimitResponseSchema = v.InferOutput<
  typeof CustomObjectRecordLimitResponseSchema
>

export const LimitAndUsageForObjectTypeSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The maximum allowed count for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.string(),
      v.description('The unique identifier for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    percentage: v.pipe(
      v.number(),
      v.description('The percentage of the limit that has been used.'),
      v.metadata({ examples: [null] }),
    ),
    pluralLabel: v.pipe(
      v.string(),
      v.description('The plural label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    singularLabel: v.pipe(
      v.string(),
      v.description('The singular label for the object type.'),
      v.metadata({ examples: [null] }),
    ),
    usage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The current usage count for the object type.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type LimitAndUsageForObjectTypeSchema = v.InferOutput<
  typeof LimitAndUsageForObjectTypeSchema
>

export const CustomPropertyLimitResponseSchema = v.pipe(
  v.object({
    byObjectType: v.pipe(
      v.array(LimitAndUsageForObjectTypeSchema),
      v.description(
        'An array detailing the limit and usage of custom properties for each specific object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    overallLimit: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total limit for custom properties across all objects.'),
      v.metadata({ examples: [null] }),
    ),
    overallPercentage: v.pipe(
      v.number(),
      v.description('The percentage of the overall custom property limit that has been used.'),
      v.metadata({ examples: [null] }),
    ),
    overallUsage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The total number of custom properties currently in use across all objects.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CustomPropertyLimitResponseSchema = v.InferOutput<
  typeof CustomPropertyLimitResponseSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetailSchema = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const PipelineLimitResponseSchema = v.pipe(
  v.object({
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: v.pipe(
      v.array(LimitAndUsageForObjectTypeSchema),
      v.description(
        'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PipelineLimitResponseSchema = v.InferOutput<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = v.pipe(
  v.object({
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: v.pipe(
      v.array(LimitAndUsageForObjectTypeSchema),
      v.description(
        'An array of objects detailing the limits and usage for HubSpot-defined object types.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type RecordLimitResponseSchema = v.InferOutput<typeof RecordLimitResponseSchema>

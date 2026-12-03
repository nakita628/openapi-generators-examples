import * as z from 'zod'

export const ObjectTypeDefinitionSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural form label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({ description: 'The singular form label for the object type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ObjectTypeDefinitionSchema = z.infer<typeof ObjectTypeDefinitionSchema>

export const AssociationLabelLimitResponseSchema = z
  .object({
    allLabels: z
      .array(z.string().meta({ examples: [null] }))
      .meta({ description: 'A list of all association labels.', examples: [null] }),
    fromObjectType: ObjectTypeDefinitionSchema,
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum number of association labels allowed.', examples: [null] }),
    percentage: z
      .number()
      .meta({
        description: 'The percentage of the association label limit that has been used.',
        examples: [null],
      }),
    toObjectType: ObjectTypeDefinitionSchema,
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of association labels used.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AssociationLabelLimitResponseSchema = z.infer<
  typeof AssociationLabelLimitResponseSchema
>

export const AtLimitRecordSampleSchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'The label associated with a record that is at its limit.',
        examples: [null],
      }),
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The objectId of the object that is at its limit.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type AtLimitRecordSampleSchema = z.infer<typeof AtLimitRecordSampleSchema>

export const NearLimitRecordSampleSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The primary identifier of the record.', examples: [null] }),
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier for the object.', examples: [null] }),
    percentage: z
      .number()
      .meta({ description: 'The percentage of the limit that has been used.', examples: [null] }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of records currently in use.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type NearLimitRecordSampleSchema = z.infer<typeof NearLimitRecordSampleSchema>

export const AssociationRecordLimitResponseSchema = z
  .object({
    atLimitFromRecordSamples: z
      .array(AtLimitRecordSampleSchema)
      .meta({
        description:
          'An array of AtLimitRecordSample objects, each representing a sample record that is at the association limit.',
        examples: [null],
      }),
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of associations allowed for records.',
        examples: [null],
      }),
    nearLimitFromRecordSamples: z
      .array(NearLimitRecordSampleSchema)
      .meta({
        description:
          'An array of NearLimitRecordSample objects, each representing a sample record that is near the association limit.',
        examples: [null],
      }),
    totalRecordsAtLimit: z
      .int32()
      .meta({
        description: 'The total number of records that have reached their association limit.',
        examples: [null],
      }),
    totalRecordsNearLimit: z
      .int32()
      .meta({
        description: 'The total number of records that are approaching their association limit.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type AssociationRecordLimitResponseSchema = z.infer<
  typeof AssociationRecordLimitResponseSchema
>

export const UsageForObjectTypeSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural form of the label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({
        description: 'The singular form of the label for the object type.',
        examples: [null],
      }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of records used for the object type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type UsageForObjectTypeSchema = z.infer<typeof UsageForObjectTypeSchema>

export const CalculatedPropertyLimitResponseSchema = z
  .object({
    byObjectType: z
      .array(UsageForObjectTypeSchema)
      .meta({
        description:
          'An array detailing the usage of calculated properties by object type, with each entry providing specific usage information for an object type.',
        examples: [null],
      }),
    overallLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of calculated properties allowed.',
        examples: [null],
      }),
    overallPercentage: z
      .number()
      .meta({
        description:
          'The percentage of the overall limit that is currently being used for calculated properties.',
        examples: [null],
      }),
    overallUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of calculated properties currently in use.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CalculatedPropertyLimitResponseSchema = z.infer<
  typeof CalculatedPropertyLimitResponseSchema
>

export const CollectionResponseAssociationLabelLimitResponseNoPagingSchema = z
  .object({
    results: z
      .array(AssociationLabelLimitResponseSchema)
      .meta({
        description:
          'An array of AssociationLabelLimitResponse objects, each detailing the limits and usage of association labels between object types.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseAssociationLabelLimitResponseNoPagingSchema = z.infer<
  typeof CollectionResponseAssociationLabelLimitResponseNoPagingSchema
>

export const ObjectTypeNearOrAtAssociationLimitSchema = z
  .object({
    hasRecordsAtLimit: z
      .boolean()
      .meta({
        description: 'Indicates whether there are records that have reached the association limit.',
        examples: [null],
      }),
    hasRecordsNearLimit: z
      .boolean()
      .meta({
        description:
          'Indicates whether there are records that are approaching the association limit.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural form of the label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({
        description: 'The singular form of the label for the object type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ObjectTypeNearOrAtAssociationLimitSchema = z.infer<
  typeof ObjectTypeNearOrAtAssociationLimitSchema
>

export const CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = z
  .object({
    results: z
      .array(ObjectTypeNearOrAtAssociationLimitSchema)
      .meta({
        description:
          'An array containing details of object types that are near or at their association limits. Each item in the array is an ObjectTypeNearOrAtAssociationLimit object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema = z.infer<
  typeof CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema
>

export const CustomObjectLimitResponseSchema = z
  .object({
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum number of custom objects allowed.', examples: [null] }),
    percentage: z
      .number()
      .meta({
        description: 'The percentage of the custom object limit that is currently used.',
        examples: [null],
      }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current number of custom objects used.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CustomObjectLimitResponseSchema = z.infer<typeof CustomObjectLimitResponseSchema>

export const CustomObjectRecordLimitResponseSchema = z
  .object({
    byObjectType: z
      .array(UsageForObjectTypeSchema)
      .meta({
        description:
          'An array containing usage details for each object type, with each entry providing specific usage information for a particular object type.',
        examples: [null],
      }),
    overallLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The maximum number of custom object records allowed.',
        examples: [null],
      }),
    overallPercentage: z
      .number()
      .meta({
        description: 'The percentage of the overall custom object record limit that has been used.',
        examples: [null],
      }),
    overallUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of custom object records currently in use.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CustomObjectRecordLimitResponseSchema = z.infer<
  typeof CustomObjectRecordLimitResponseSchema
>

export const LimitAndUsageForObjectTypeSchema = z
  .object({
    limit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The maximum allowed count for the object type.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({ description: 'The unique identifier for the object type.', examples: [null] }),
    percentage: z
      .number()
      .meta({ description: 'The percentage of the limit that has been used.', examples: [null] }),
    pluralLabel: z
      .string()
      .meta({ description: 'The plural label for the object type.', examples: [null] }),
    singularLabel: z
      .string()
      .meta({ description: 'The singular label for the object type.', examples: [null] }),
    usage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The current usage count for the object type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type LimitAndUsageForObjectTypeSchema = z.infer<typeof LimitAndUsageForObjectTypeSchema>

export const CustomPropertyLimitResponseSchema = z
  .object({
    byObjectType: z
      .array(LimitAndUsageForObjectTypeSchema)
      .meta({
        description:
          'An array detailing the limit and usage of custom properties for each specific object type.',
        examples: [null],
      }),
    overallLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total limit for custom properties across all objects.',
        examples: [null],
      }),
    overallPercentage: z
      .number()
      .meta({
        description: 'The percentage of the overall custom property limit that has been used.',
        examples: [null],
      }),
    overallUsage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of custom properties currently in use across all objects.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CustomPropertyLimitResponseSchema = z.infer<typeof CustomPropertyLimitResponseSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetailSchema = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const PipelineLimitResponseSchema = z
  .object({
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: z
      .array(LimitAndUsageForObjectTypeSchema)
      .meta({
        description:
          'An array of objects representing the limits and usage for HubSpot-defined object types. Each object includes details such as the object type ID, singular and plural labels, limit, usage, and percentage of usage.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PipelineLimitResponseSchema = z.infer<typeof PipelineLimitResponseSchema>

export const RecordLimitResponseSchema = z
  .object({
    customObjectTypes: CustomObjectRecordLimitResponseSchema,
    hubspotDefinedObjectTypes: z
      .array(LimitAndUsageForObjectTypeSchema)
      .meta({
        description:
          'An array of objects detailing the limits and usage for HubSpot-defined object types.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordLimitResponseSchema = z.infer<typeof RecordLimitResponseSchema>

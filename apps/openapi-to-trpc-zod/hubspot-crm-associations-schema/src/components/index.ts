import * as z from 'zod'

export const AssociationSpecWithLabelSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "The category of the association, which can be 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', or 'WORK'.",
        examples: [null],
      }),
    fromObjectTypeId: z
      .string()
      .meta({
        description:
          'A string indicating the object type ID from which the association originates.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A string representing the label for the association, which is optional.',
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description: 'A string indicating the object type ID to which the association points.',
        examples: [null],
      })
      .exactOptional(),
    typeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the type of association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  })

export type AssociationSpecWithLabelSchema = z.infer<typeof AssociationSpecWithLabelSchema>

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      }),
    maxToObjectIds: z
      .int32()
      .meta({
        description:
          'The maximum number of target object IDs that can be associated with a single source object.',
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description:
          'An integer used to uniquely identify a specific association type within its category.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionConfigurationCreateRequestSchema = z.infer<
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = z
  .object({
    inputs: z
      .array(PublicAssociationDefinitionConfigurationCreateRequestSchema)
      .meta({
        description:
          'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = z.infer<
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema
>

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      }),
    maxToObjectIds: z
      .int32()
      .meta({
        description: 'Defines the maximum number of target object IDs that can be associated.',
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({ description: 'A unique identifier for the association type.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateRequestSchema = z.infer<
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = z
  .object({
    inputs: z
      .array(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
      .meta({
        description:
          'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = z.infer<
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema
>

export const PublicAssociationSpecSchema = z
  .object({
    category: z
      .string()
      .meta({
        description:
          'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description:
          'A unique integer identifier for the specific association type within its category.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationSpecSchema = z.infer<typeof PublicAssociationSpecSchema>

export const BatchInputPublicAssociationSpecSchema = z
  .object({
    inputs: z
      .array(PublicAssociationSpecSchema)
      .meta({
        description:
          'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicAssociationSpecSchema = z.infer<
  typeof BatchInputPublicAssociationSpecSchema
>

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

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string that categorizes the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, with each key mapping to an array of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for this error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string indicating the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
    examples: [null],
  })

export type StandardErrorSchema = z.infer<typeof StandardErrorSchema>

export const BatchResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation. Each error provides details about the issue.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information about the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An array containing the results of the batch operation. Each result corresponds to an object processed in the batch.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseSchema = z.infer<typeof BatchResponseSchema>

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      }),
    typeId: z
      .int32()
      .meta({
        description:
          'An integer value used to uniquely identify a specific association type within its Association Category.',
        examples: [null],
      }),
    userEnforcedMaxToObjectIds: z
      .int32()
      .meta({
        description: 'The maximum number of object IDs that a user can enforce for associations.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionConfigurationUpdateResultSchema = z.infer<
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch update operation was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'URLs linking to documentation or resources associated with the batch update operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch update operation was requested.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionConfigurationUpdateResultSchema)
      .meta({
        description:
          'An array of results from the batch update operation. Each item in the array is a PublicAssociationDefinitionConfigurationUpdateResult object.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch update operation started.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch update operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = z.infer<
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema
>

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each detailing a specific issue that occurred.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionConfigurationUpdateResultSchema)
      .meta({
        description:
          'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  z.infer<typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema>

export const PublicAssociationDefinitionUserConfigurationSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description:
          'A descriptor providing context about the relationship between associated records.',
        examples: [null],
      })
      .exactOptional(),
    typeId: z
      .int32()
      .meta({
        description: 'A unique integer identifier for the association type within its category.',
        examples: [null],
      }),
    userEnforcedMaxToObjectIds: z
      .int32()
      .meta({
        description:
          'The maximum number of target object IDs that a user can enforce in an association.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionUserConfigurationSchema = z.infer<
  typeof PublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation was completed.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A collection of URLs linking to related documentation or resources associated with the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation was requested.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionUserConfigurationSchema)
      .meta({
        description:
          'An array of user configurations for public association definitions, representing the outcome of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The current status of the batch operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfigurationSchema = z.infer<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema
>

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each item detailing a specific error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs where each key is a link name and each value is a URI string related to the operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicAssociationDefinitionUserConfigurationSchema)
      .meta({
        description:
          'An array of results from the batch operation, each item representing a public association definition user configuration.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = z.infer<
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema
>

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = z
  .object({
    results: z
      .array(AssociationSpecWithLabelSchema)
      .meta({
        description:
          'An array of association specifications with labels, where each item defines a specific association type between two object types. Each specification includes details such as category, typeId, and labels.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseAssociationSpecWithLabelNoPagingSchema = z.infer<
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema
>

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema = z
  .object({
    results: z
      .array(PublicAssociationDefinitionUserConfigurationSchema)
      .meta({
        description:
          'An array of PublicAssociationDefinitionUserConfiguration objects, each representing a user configuration for an association definition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema = z.infer<
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema
>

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

export const PublicAssociationDefinitionCreateRequestSchema = z
  .object({
    inverseLabel: z
      .string()
      .meta({
        description:
          'An optional descriptor that clarifies the reverse relationship in the association.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'A descriptor that provides context about the relationship between two associated CRM objects.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The unique identifier for the association definition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionCreateRequestSchema = z.infer<
  typeof PublicAssociationDefinitionCreateRequestSchema
>

export const PublicAssociationDefinitionUpdateRequestSchema = z
  .object({
    associationTypeId: z
      .int32()
      .meta({ description: 'The unique identifier for the association type.', examples: [null] }),
    inverseLabel: z
      .string()
      .meta({
        description:
          'An optional descriptor for the inverse relationship between associated records.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'A descriptor that provides context about the relationship between associated records.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicAssociationDefinitionUpdateRequestSchema = z.infer<
  typeof PublicAssociationDefinitionUpdateRequestSchema
>

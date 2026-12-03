import * as z from 'zod'

export const AssociatedIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the association.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description:
          'A string indicating the type of association, which categorizes the relationship between objects.',
        examples: ['deal_to_contact'],
      }),
  })
  .meta({ description: 'Contains the id and type of an association', examples: [null] })

export type AssociatedIdSchema = z.infer<typeof AssociatedIdSchema>

export const AssociationSpecSchema = z
  .object({
    associationCategory: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "The category of the association, indicating its origin or definition. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    associationTypeId: z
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

export type AssociationSpecSchema = z.infer<typeof AssociationSpecSchema>

export const AssociationSpecWithLabelSchema = z
  .object({
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          'The category of the association, which can be HUBSPOT_DEFINED, USER_DEFINED, or INTEGRATOR_DEFINED.',
        examples: [null],
      }),
    fromObjectTypeId: z
      .string()
      .meta({
        description: 'The object type ID of the source object in the association.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'A human-readable name for the association.', examples: [null] })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description: 'The object type ID of the target object in the association.',
        examples: [null],
      })
      .exactOptional(),
    typeId: z
      .int32()
      .meta({
        description: 'The unique identifier for the type of association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  })

export type AssociationSpecWithLabelSchema = z.infer<typeof AssociationSpecWithLabelSchema>

export const SimplePublicObjectBatchInputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
        examples: [null],
      }),
    idProperty: z
      .string()
      .meta({
        description: 'The name of a property whose values are unique for this object',
        examples: ['my_unique_property_name'],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({
        description:
          'A string used to trace the write operation for debugging or logging purposes.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and the value is the property's value.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
    examples: [null],
  })

export type SimplePublicObjectBatchInputSchema = z.infer<typeof SimplePublicObjectBatchInputSchema>

export const BatchInputSimplePublicObjectBatchInputSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectBatchInputSchema)
      .meta({
        description:
          'An array of SimplePublicObjectBatchInput objects. Each object contains the properties and identifiers needed to update a CRM object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectBatchInputSchema = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputSchema
>

export const PublicObjectIdSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier for the object.', examples: [null] }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type PublicObjectIdSchema = z.infer<typeof PublicObjectIdSchema>

export const PublicAssociationsForObjectSchema = z
  .object({
    to: PublicObjectIdSchema,
    types: z
      .array(AssociationSpecSchema)
      .meta({
        description:
          'An array of association specifications, each defining the category and type of association between the objects.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
    examples: [null],
  })

export type PublicAssociationsForObjectSchema = z.infer<typeof PublicAssociationsForObjectSchema>

export const SimplePublicObjectBatchInputForCreateSchema = z
  .object({
    associations: z
      .array(PublicAssociationsForObjectSchema)
      .meta({
        description:
          'An array of associations to be created for the objects. Each association specifies the relationship between objects, using the PublicAssociationsForObject schema.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A unique identifier for tracing the creation request.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'Key-value pairs representing the properties of the object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'An input object that contains a collection of objects to be created together in a batch.',
    examples: [null],
  })

export type SimplePublicObjectBatchInputForCreateSchema = z.infer<
  typeof SimplePublicObjectBatchInputForCreateSchema
>

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectBatchInputForCreateSchema)
      .meta({
        description:
          'An array of SimplePublicObjectBatchInputForCreate objects, each containing the properties and associations necessary to create a single CRM object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectBatchInputForCreateSchema = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema
>

export const SimplePublicObjectBatchInputUpsertSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the CRM object.',
        examples: [null],
      }),
    idProperty: z
      .string()
      .meta({
        description: 'The name of a property whose values are unique for this object',
        examples: [null],
      })
      .exactOptional(),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A string identifier used for tracing the write operation of the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs where keys are property names and values are the corresponding property values. These properties define the attributes of the CRM object.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
    examples: [null],
  })

export type SimplePublicObjectBatchInputUpsertSchema = z.infer<
  typeof SimplePublicObjectBatchInputUpsertSchema
>

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectBatchInputUpsertSchema)
      .meta({
        description:
          'An array of objects, each representing a single CRM object to be upserted. Each object must conform to the SimplePublicObjectBatchInputUpsert schema.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectBatchInputUpsertSchema = z.infer<
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema
>

export const SimplePublicObjectIdSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID of the object.', examples: ['430001'] }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type SimplePublicObjectIdSchema = z.infer<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of SimplePublicObjectId objects. Each object in the array contains the ID of a CRM object to be processed in the batch operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectIdSchema = z.infer<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const BatchReadInputSimplePublicObjectIdSchema = z
  .object({
    idProperty: z
      .string()
      .meta({
        description:
          'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
        examples: [null],
      })
      .exactOptional(),
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of SimplePublicObjectId objects, each representing an object ID to be included in the batch read operation.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
    examples: [null],
  })

export type BatchReadInputSimplePublicObjectIdSchema = z.infer<
  typeof BatchReadInputSimplePublicObjectIdSchema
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
          'An object containing additional context about the error, with each property being an array of strings.',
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
        description: 'An object providing more specific categorization of the error.',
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

export const PublicDefaultAssociationSchema = z
  .object({
    associationSpec: AssociationSpecSchema,
    from: PublicObjectIdSchema,
    to: PublicObjectIdSchema,
  })
  .meta({
    description:
      'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
    examples: [null],
  })

export type PublicDefaultAssociationSchema = z.infer<typeof PublicDefaultAssociationSchema>

export const BatchResponsePublicDefaultAssociationSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing relevant links related to the batch request.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch processing.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch request was initially made, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PublicDefaultAssociationSchema)
      .meta({
        description:
          'An array of PublicDefaultAssociation objects representing the associations created or processed in the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the batch processing began, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          'The status of the batch processing request: "PENDING", "PROCESSING", "CANCELED", or "COMPLETE".',
        examples: [null],
      }),
  })
  .meta({
    description: 'The response returned after performing a batch operation on associations.',
    examples: [null],
  })

export type BatchResponsePublicDefaultAssociationSchema = z.infer<
  typeof BatchResponsePublicDefaultAssociationSchema
>

export const ValueWithTimestampSchema = z
  .object({
    sourceId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the source from which the value was obtained.',
        examples: [null],
      })
      .exactOptional(),
    sourceLabel: z
      .string()
      .meta({
        description: 'A string providing a human-readable label for the source of the value.',
        examples: [null],
      })
      .exactOptional(),
    sourceType: z
      .string()
      .meta({
        description:
          'A string indicating the type of source from which the value was obtained. This property is required.',
        examples: [null],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the value was recorded, in ISO 8601 format.',
        examples: [null],
      }),
    updatedByUserId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who last updated the value.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value associated with the timestamp. It is a string representing the data captured at a specific point in time.',
        examples: [null],
      }),
  })
  .meta({ description: 'Property model that includes timestamp.', examples: [null] })

export type ValueWithTimestampSchema = z.infer<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string indicating the category of the warning.', examples: [null] }),
    context: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object providing additional context about the warning, with string properties.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({ description: 'A string containing the warning message.', examples: [null] }),
  })
  .meta({
    description:
      'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
    examples: [null],
  })

export type PublicObjectWarningSchema = z.infer<typeof PublicObjectWarningSchema>

export const SimplePublicObjectSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this object, represented as a string.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'An identifier used for tracing the creation or update request of the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their values, where each value is a string.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to arrays of historical values, each containing a value and a timestamp.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'A string representing the URL of this object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'A simple public object.', examples: [null] })

export type SimplePublicObjectSchema = z.infer<typeof SimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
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
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of SimplePublicObject items representing the results of the batch operation.',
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
  .meta({ description: 'A public object batch response object', examples: [null] })

export type BatchResponseSimplePublicObjectSchema = z.infer<
  typeof BatchResponseSimplePublicObjectSchema
>

export const BatchResponseSimplePublicObjectWithErrorsSchema = z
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
        description: 'An array of standard errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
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
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of simple public objects that were processed in the batch operation.',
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
  .meta({
    description:
      'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
    examples: [null],
  })

export type BatchResponseSimplePublicObjectWithErrorsSchema = z.infer<
  typeof BatchResponseSimplePublicObjectWithErrorsSchema
>

export const SimplePublicUpsertObjectSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object has been archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this object, represented as a string.',
        examples: [null],
      }),
    new: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object is newly created.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'An identifier used for tracing the creation or update request of the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their values, where each value is a string.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to arrays of historical values, each containing a value and its associated timestamp.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'The URL of this object, represented as a string.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each containing a category, message, and context.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a CRM object that has either been created or updated (upserted)',
    examples: [null],
  })

export type SimplePublicUpsertObjectSchema = z.infer<typeof SimplePublicUpsertObjectSchema>

export const BatchResponseSimplePublicUpsertObjectSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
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
      .array(SimplePublicUpsertObjectSchema)
      .meta({
        description:
          'An array of SimplePublicUpsertObject items, representing the individual results of the upsert operation for each object in the batch.',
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
  .meta({
    description:
      'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
    examples: [null],
  })

export type BatchResponseSimplePublicUpsertObjectSchema = z.infer<
  typeof BatchResponseSimplePublicUpsertObjectSchema
>

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = z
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
          'An array of StandardError objects, each detailing an error encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional context or resources related to the batch operation.',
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
      .array(SimplePublicUpsertObjectSchema)
      .meta({
        description:
          'An array of SimplePublicUpsertObject items, each representing the result of an individual upsert operation within the batch.',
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
  .meta({
    description:
      'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
    examples: [null],
  })

export type BatchResponseSimplePublicUpsertObjectWithErrorsSchema = z.infer<
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A string token used as a cursor to fetch the next page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPageSchema = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A string token used to retrieve the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({ description: 'A URL link to the previous page of results.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPageSchema = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type PagingSchema = z.infer<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(AssociatedIdSchema)
      .meta({
        description:
          'An array of associated IDs, each represented by an object that includes the ID and type of the association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
    examples: [null],
  })

export type CollectionResponseAssociatedIdSchema = z.infer<
  typeof CollectionResponseAssociatedIdSchema
>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPagingSchema = z.infer<typeof ForwardPagingSchema>

export const MultiAssociatedObjectWithLabelSchema = z
  .object({
    associationTypes: z
      .array(AssociationSpecWithLabelSchema)
      .meta({
        description:
          'An array of association specifications, each including a label and type information. This defines the types of associations between the objects.',
        examples: [null],
      }),
    toObjectId: z
      .string()
      .meta({
        description: 'The ID of the object to which the associations are made.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an object that is associated with multiple other objects, with optional context.',
    examples: [null],
  })

export type MultiAssociatedObjectWithLabelSchema = z.infer<
  typeof MultiAssociatedObjectWithLabelSchema
>

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(MultiAssociatedObjectWithLabelSchema)
      .meta({
        description:
          'An array of objects, each representing an association with multiple labels. Each object includes details about the associated object and its labels.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
    examples: [null],
  })

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = z.infer<
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema
>

export const SimplePublicObjectWithAssociationsSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this object is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    associations: z
      .record(z.string(), CollectionResponseAssociatedIdSchema)
      .meta({
        description:
          'A map of associated object types to their associated IDs, each represented by a CollectionResponseAssociatedId object.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this object, represented as a string.',
        examples: [null],
      }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'An identifier used for tracing the write operations on the object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to their current values, where each value is a string.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to arrays of their historical values, each represented by a ValueWithTimestamp object.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'A string representing the URL of this object.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each represented by a PublicObjectWarning object.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
    examples: [null],
  })

export type SimplePublicObjectWithAssociationsSchema = z.infer<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(SimplePublicObjectWithAssociationsSchema)
      .meta({
        description:
          'An array of SimplePublicObjectWithAssociations, each representing a CRM object with its properties and associated data.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    examples: [null],
  })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = z.infer<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const CollectionResponseWithTotalSimplePublicObjectSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array containing the simple public objects returned in the current response.',
        examples: [null],
      }),
    total: z.int32().meta({ description: 'The number of available results', examples: [null] }),
  })
  .meta({
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
    examples: [null],
  })

export type CollectionResponseWithTotalSimplePublicObjectSchema = z.infer<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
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

export const FilterSchema = z
  .object({
    highValue: z
      .string()
      .meta({
        description: 'An optional string value used in range queries to specify the upper bound.',
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum([
        'BETWEEN',
        'CONTAINS_TOKEN',
        'EQ',
        'GT',
        'GTE',
        'HAS_PROPERTY',
        'IN',
        'LT',
        'LTE',
        'NEQ',
        'NOT_CONTAINS_TOKEN',
        'NOT_HAS_PROPERTY',
        'NOT_IN',
      ])
      .meta({
        description:
          "The operator used to compare the property and value(s). Valid operators include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        examples: [null],
      }),
    propertyName: z
      .string()
      .meta({
        description: 'The name of the property to filter on. This is a string value.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'The value to compare against the property specified. This is a string value.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of string values used for filters that require multiple values, such as 'IN' or 'NOT_IN' operators.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  })

export type FilterSchema = z.infer<typeof FilterSchema>

export const FilterGroupSchema = z
  .object({
    filters: z
      .array(FilterSchema)
      .meta({
        description:
          'An array of filter objects that define the criteria for the search. Each filter specifies a property, an operator, and a value to filter by.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  })

export type FilterGroupSchema = z.infer<typeof FilterGroupSchema>

export const LabelsBetweenObjectPairSchema = z
  .object({
    fromObjectId: z
      .string()
      .meta({ description: 'The ID of the source object in the relationship.', examples: [null] }),
    fromObjectTypeId: z
      .string()
      .meta({
        description: 'The type ID of the source object in the relationship.',
        examples: [null],
      }),
    labels: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'A list of labels describing the relationship between the objects.',
        examples: [null],
      }),
    toObjectId: z
      .string()
      .meta({ description: 'The ID of the target object in the relationship.', examples: [null] }),
    toObjectTypeId: z
      .string()
      .meta({
        description: 'The type ID of the target object in the relationship.',
        examples: [null],
      }),
  })
  .meta({
    description: 'The relationship descriptors applicable between two object types.',
    examples: [null],
  })

export type LabelsBetweenObjectPairSchema = z.infer<typeof LabelsBetweenObjectPairSchema>

export const PublicGdprDeleteInputSchema = z
  .object({
    idProperty: z
      .string()
      .meta({
        description: 'The name of a property whose values are unique for this object',
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({
        description: 'The unique identifier of the object to be deleted.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'An input that contains the information required to process a public GDPR data deletion request.',
    examples: [null],
  })

export type PublicGdprDeleteInputSchema = z.infer<typeof PublicGdprDeleteInputSchema>

export const PublicMergeInputSchema = z
  .object({
    objectIdToMerge: z
      .string()
      .meta({
        description: 'The ID of the object that will be merged into the primary object.',
        examples: [null],
      }),
    primaryObjectId: z
      .string()
      .meta({
        description: 'The ID of the object that will remain after the merge.',
        examples: [null],
      }),
  })
  .meta({ description: 'Input data for merging two records.', examples: [null] })

export type PublicMergeInputSchema = z.infer<typeof PublicMergeInputSchema>

export const PublicObjectSearchRequestSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string representing the paging cursor token for pagination. It is used to retrieve the next set of results after the current page.',
        examples: [null],
      }),
    filterGroups: z
      .array(FilterGroupSchema)
      .meta({
        description:
          'An array of filter groups used to define the search criteria. Each filter group contains filters that determine which CRM objects are included in the search results.',
        examples: [null],
      }),
    limit: z
      .int32()
      .meta({
        description:
          'An integer indicating the maximum number of results to return per page. This property controls the pagination of the search results.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the properties of the CRM objects to be returned in the search results. If a specified property is not present on the objects, it will be ignored.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({
        description:
          'A string representing a search query to filter the CRM objects. This is an optional field that can be used to perform a text-based search.',
        examples: [null],
      })
      .exactOptional(),
    sorts: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying the sorting order of the search results. Each string represents a property by which the results should be sorted.',
        examples: [null],
      }),
  })
  .meta({ description: 'Describes a search request', examples: [null] })

export type PublicObjectSearchRequestSchema = z.infer<typeof PublicObjectSearchRequestSchema>

export const SimplePublicObjectInputSchema = z
  .object({
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to their values, where each property is a string. This object contains the properties of the CRM object that need to be updated.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
    examples: [null],
  })

export type SimplePublicObjectInputSchema = z.infer<typeof SimplePublicObjectInputSchema>

export const SimplePublicObjectInputForCreateSchema = z
  .object({
    associations: z
      .array(PublicAssociationsForObjectSchema)
      .meta({
        description:
          "An array of associations for the object, where each association specifies the related object and the types of associations. Each item in the array is a 'PublicAssociationsForObject' object.",
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs representing the properties of the CRM object. Each key is a property name, and each value is the property's value, both represented as strings.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
    examples: [null],
  })

export type SimplePublicObjectInputForCreateSchema = z.infer<
  typeof SimplePublicObjectInputForCreateSchema
>

import * as z from 'zod'

export const AssociatedIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the associated object. It is a string.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'The type of association between the objects. It is a string.',
        examples: ['deal_to_contact'],
      }),
  })
  .meta({ description: 'Contains the id and type of an association', examples: [null] })

export type AssociatedIdSchema = z.infer<typeof AssociatedIdSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A string token used to retrieve the next page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides the link to the next page of results.',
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
        description:
          'A string token that indicates the position before the current page, used for navigating to the previous page in a paginated list.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the previous page of results.',
        examples: [null],
      })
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
          'An array of associated IDs, each represented by an object of type AssociatedId.',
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

export const ValueWithTimestampSchema = z
  .object({
    sourceId: z
      .string()
      .meta({
        description:
          'The unique identifier of the source from which the value originated, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    sourceLabel: z
      .string()
      .meta({
        description: 'A label describing the source of the value, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    sourceType: z
      .string()
      .meta({
        description: 'The type of source from which the value originated, represented as a string.',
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
        description: 'The ID of the user who updated the value, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The value associated with the timestamp, represented as a string.',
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
          'An object containing additional context about the warning, with string properties.',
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

export const SimplePublicObjectWithAssociationsSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this CRM object is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this CRM object was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    associations: z
      .record(z.string(), CollectionResponseAssociatedIdSchema)
      .meta({
        description:
          'A map of associated object types to their associated IDs for this CRM object.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this CRM object was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this CRM object.', examples: [null] }),
    objectWriteTraceId: z
      .string()
      .meta({
        description: 'A trace ID used for tracking changes to this CRM object.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of property names to their current values for this CRM object.',
        examples: [null],
      }),
    propertiesWithHistory: z
      .record(z.string(), z.array(ValueWithTimestampSchema).meta({ examples: [null] }))
      .meta({
        description:
          'A map of property names to their values along with a history of changes, including timestamps.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this CRM object was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({ description: 'The URL where this CRM object can be accessed.', examples: [null] })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this CRM object, each containing a category, message, and context.',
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
          'An array of SimplePublicObjectWithAssociations, each representing a CRM object and its associated data.',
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
        description: 'A string representing the trace ID for write operations on this object.',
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
          'A map of property names to their historical values, each represented as an array of ValueWithTimestamp objects.',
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
      .meta({
        description: 'A string containing the URL associated with this object.',
        examples: [null],
      })
      .exactOptional(),
    warnings: z
      .array(PublicObjectWarningSchema)
      .meta({
        description:
          'An array of warnings related to this object, each represented as a PublicObjectWarning.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'A simple public object.', examples: [null] })

export type SimplePublicObjectSchema = z.infer<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(SimplePublicObjectSchema)
      .meta({
        description:
          'An array of SimplePublicObject items, each representing an individual object in the collection.',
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

export const FilterSchema = z
  .object({
    highValue: z
      .string()
      .meta({
        description: 'The upper bound value used for range queries. It is a string.',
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
          "The operator that defines the type of comparison to be performed. Valid values include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        examples: [null],
      }),
    propertyName: z
      .string()
      .meta({
        description: 'The name of the property on which the filter is applied. It is a string.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'The value to compare against the property specified by propertyName. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of string values used for multi-value comparisons.',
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
          'An array of filter objects that define the criteria for the search. Each filter specifies a property, an operator, and a value to match against.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  })

export type FilterGroupSchema = z.infer<typeof FilterGroupSchema>

export const PublicObjectSearchRequestSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string used as a paging cursor token to retrieve results after a specific point.',
        examples: [null],
      }),
    filterGroups: z
      .array(FilterGroupSchema)
      .meta({
        description:
          'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
        examples: [null],
      }),
    limit: z
      .int32()
      .meta({
        description: 'An integer specifying the maximum number of results to return.',
        examples: [null],
      }),
    properties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings specifying which properties of the objects should be returned in the search results.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({
        description: 'A string representing the search query to be applied.',
        examples: [null],
      })
      .exactOptional(),
    sorts: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings indicating the sorting order of the search results.',
        examples: [null],
      }),
  })
  .meta({ description: 'Describes a search request', examples: [null] })

export type PublicObjectSearchRequestSchema = z.infer<typeof PublicObjectSearchRequestSchema>

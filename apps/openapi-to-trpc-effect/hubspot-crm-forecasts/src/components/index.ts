import { Schema } from 'effect'

export const AssociatedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the associated object. It is a string.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'The type of association between the objects. It is a string.',
    jsonSchemaExamples: ['deal_to_contact'],
  }),
}).annotate({
  description: 'Contains the id and type of an association',
  jsonSchemaExamples: [null],
})

export type AssociatedIdSchema = Schema.Schema.Type<typeof AssociatedIdSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A string token used to retrieve the next page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides the link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPageSchema = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'A string token that indicates the position before the current page, used for navigating to the previous page in a paginated list.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPageSchema = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type PagingSchema = Schema.Schema.Type<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(AssociatedIdSchema).annotate({
    description: 'An array of associated IDs, each represented by an object of type AssociatedId.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
  jsonSchemaExamples: [null],
})

export type CollectionResponseAssociatedIdSchema = Schema.Schema.Type<
  typeof CollectionResponseAssociatedIdSchema
>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPagingSchema = Schema.Schema.Type<typeof ForwardPagingSchema>

export const ValueWithTimestampSchema = Schema.Struct({
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the source from which the value originated, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A label describing the source of the value, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceType: Schema.String.annotate({
    description: 'The type of source from which the value originated, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the value was recorded, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who updated the value, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description: 'The value associated with the timestamp, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Property model that includes timestamp.', jsonSchemaExamples: [null] })

export type ValueWithTimestampSchema = Schema.Schema.Type<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string indicating the category of the warning.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing additional context about the warning, with string properties.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing the warning message.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
  jsonSchemaExamples: [null],
})

export type PublicObjectWarningSchema = Schema.Schema.Type<typeof PublicObjectWarningSchema>

export const SimplePublicObjectWithAssociationsSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this CRM object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this CRM object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  associations: Schema.optionalKey(
    Schema.Record(Schema.String, CollectionResponseAssociatedIdSchema).annotate({
      description: 'A map of associated object types to their associated IDs for this CRM object.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this CRM object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this CRM object.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A trace ID used for tracking changes to this CRM object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A map of property names to their current values for this CRM object.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'A map of property names to their values along with a history of changes, including timestamps.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this CRM object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where this CRM object can be accessed.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to this CRM object, each containing a category, message, and context.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  jsonSchemaExamples: [null],
})

export type SimplePublicObjectWithAssociationsSchema = Schema.Schema.Type<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  Schema.Struct({
    paging: Schema.optionalKey(ForwardPagingSchema),
    results: Schema.Array(SimplePublicObjectWithAssociationsSchema).annotate({
      description:
        'An array of SimplePublicObjectWithAssociations, each representing a CRM object and its associated data.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    jsonSchemaExamples: [null],
  })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  Schema.Schema.Type<typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema>

export const SimplePublicObjectSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this object is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this object was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this object was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this object, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  objectWriteTraceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the trace ID for write operations on this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A map of property names to their values, where each value is a string.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(ValueWithTimestampSchema).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'A map of property names to their historical values, each represented as an array of ValueWithTimestamp objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when this object was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the URL associated with this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to this object, each represented as a PublicObjectWarning.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A simple public object.', jsonSchemaExamples: [null] })

export type SimplePublicObjectSchema = Schema.Schema.Type<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(SimplePublicObjectSchema).annotate({
    description:
      'An array of SimplePublicObject items, each representing an individual object in the collection.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of available results',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  jsonSchemaExamples: [null],
})

export type CollectionResponseWithTotalSimplePublicObjectSchema = Schema.Schema.Type<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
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

export const FilterSchema = Schema.Struct({
  highValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The upper bound value used for range queries. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals([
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
  ]).annotate({
    description:
      "The operator that defines the type of comparison to be performed. Valid values include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
    jsonSchemaExamples: [null],
  }),
  propertyName: Schema.String.annotate({
    description: 'The name of the property on which the filter is applied. It is a string.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value to compare against the property specified by propertyName. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of string values used for multi-value comparisons.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  jsonSchemaExamples: [null],
})

export type FilterSchema = Schema.Schema.Type<typeof FilterSchema>

export const FilterGroupSchema = Schema.Struct({
  filters: Schema.Array(FilterSchema).annotate({
    description:
      'An array of filter objects that define the criteria for the search. Each filter specifies a property, an operator, and a value to match against.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  jsonSchemaExamples: [null],
})

export type FilterGroupSchema = Schema.Schema.Type<typeof FilterGroupSchema>

export const PublicObjectSearchRequestSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string used as a paging cursor token to retrieve results after a specific point.',
    jsonSchemaExamples: [null],
  }),
  filterGroups: Schema.Array(FilterGroupSchema).annotate({
    description:
      'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
    jsonSchemaExamples: [null],
  }),
  limit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the maximum number of results to return.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings specifying which properties of the objects should be returned in the search results.',
    jsonSchemaExamples: [null],
  }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the search query to be applied.',
      jsonSchemaExamples: [null],
    }),
  ),
  sorts: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings indicating the sorting order of the search results.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Describes a search request', jsonSchemaExamples: [null] })

export type PublicObjectSearchRequestSchema = Schema.Schema.Type<
  typeof PublicObjectSearchRequestSchema
>

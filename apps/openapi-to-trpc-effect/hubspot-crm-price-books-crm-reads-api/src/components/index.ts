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

export const SimplePublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the object, represented as a string.',
    jsonSchemaExamples: ['430001'],
  }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type SimplePublicObjectIdSchema = Schema.Schema.Type<typeof SimplePublicObjectIdSchema>

export const BatchReadInputSimplePublicObjectIdSchema = Schema.Struct({
  idProperty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the name of a property whose values are unique for this object type.',
      jsonSchemaExamples: [null],
    }),
  ),
  inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
    description:
      'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be read.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
    jsonSchemaExamples: [null],
  }),
  propertiesWithHistory: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored. Using this parameter may reduce the maximum number of objects that can be read in a single request.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
  jsonSchemaExamples: [null],
})

export type BatchReadInputSimplePublicObjectIdSchema = Schema.Schema.Type<
  typeof BatchReadInputSimplePublicObjectIdSchema
>

export const ValueWithTimestampSchema = Schema.Struct({
  sourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier of the source.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a label or description for the source.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceType: Schema.String.annotate({
    description: 'A string indicating the type of source from which the value was obtained.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'A string representing the date and time when the value was recorded, in date-time format.',
    jsonSchemaExamples: [null],
  }),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the user who updated the value.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description: 'A string representing the value associated with the timestamp.',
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
      'An object providing additional context about the warning, with properties as key-value pairs.',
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

export const SimplePublicObjectSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this object has been archived.',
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
      description: 'A string used to trace the write operations for this object.',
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
        'A map of property names to arrays of their historical values, each with a timestamp and source information.',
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
      description: 'A string representing the URL of this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to this object, each containing a category, message, and context.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A simple public object.', jsonSchemaExamples: [null] })

export type SimplePublicObjectSchema = Schema.Schema.Type<typeof SimplePublicObjectSchema>

export const BatchResponseSimplePublicObjectSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicObjectSchema).annotate({
    description:
      'An array of SimplePublicObject items representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'A public object batch response object', jsonSchemaExamples: [null] })

export type BatchResponseSimplePublicObjectSchema = Schema.Schema.Type<
  typeof BatchResponseSimplePublicObjectSchema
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

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string that categorizes the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error, with properties as arrays of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier for the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs for documentation or remediation steps.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific categorization of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
  jsonSchemaExamples: [null],
})

export type StandardErrorSchema = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseSimplePublicObjectWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description: 'An array of standard errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs that provide additional information or actions related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(SimplePublicObjectSchema).annotate({
    description: 'An array of simple public objects that were processed in the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
  jsonSchemaExamples: [null],
})

export type BatchResponseSimplePublicObjectWithErrorsSchema = Schema.Schema.Type<
  typeof BatchResponseSimplePublicObjectWithErrorsSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A string token representing the paging cursor for the next page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides the link to access the next page of results.',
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
      'A string token that indicates the position of the last item on the previous page. It is used to retrieve the previous set of results in a paginated list.',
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
    description: "An array of associated IDs, each represented by an 'AssociatedId' object.",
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

export const SimplePublicObjectWithAssociationsSchema = Schema.Struct({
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
  associations: Schema.optionalKey(
    Schema.Record(Schema.String, CollectionResponseAssociatedIdSchema).annotate({
      description: 'A map of associated object types to their collection of associated IDs.',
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
      description: 'A string representing the trace ID for the object write operation.',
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
        'A map of property names to their historical values, where each value is an array of objects containing the value and timestamp.',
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
      description: 'A string representing the URL of the object.',
      jsonSchemaExamples: [null],
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(PublicObjectWarningSchema).annotate({
      description:
        'An array of warnings related to the object, each containing a category, message, and context.',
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
        'An array of SimplePublicObjectWithAssociations, each representing a CRM object along with its associated data.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    jsonSchemaExamples: [null],
  })

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  Schema.Schema.Type<typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema>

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

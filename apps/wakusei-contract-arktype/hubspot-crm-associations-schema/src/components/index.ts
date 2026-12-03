import { type } from 'arktype'

export const AssociationSpecWithLabelSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "The category of the association, which can be 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', or 'WORK'.",
  ),
  'fromObjectTypeId?': type('string').describe(
    'A string indicating the object type ID from which the association originates.',
  ),
  'label?': type('string').describe(
    'A string representing the label for the association, which is optional.',
  ),
  'toObjectTypeId?': type('string').describe(
    'A string indicating the object type ID to which the association points.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the type of association.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpecWithLabelSchema = typeof AssociationSpecWithLabelSchema.infer

export const PublicAssociationDefinitionConfigurationCreateRequestSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
  ),
  maxToObjectIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of target object IDs that can be associated with a single source object.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer used to uniquely identify a specific association type within its category.',
  ),
})

export type PublicAssociationDefinitionConfigurationCreateRequestSchema =
  typeof PublicAssociationDefinitionConfigurationCreateRequestSchema.infer

export const BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema = type({
  inputs: type(PublicAssociationDefinitionConfigurationCreateRequestSchema)
    .array()
    .describe(
      'An array of PublicAssociationDefinitionConfigurationCreateRequest objects. Each item in the array specifies the configuration details for creating an association definition.',
    ),
})

export type BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema =
  typeof BatchInputPublicAssociationDefinitionConfigurationCreateRequestSchema.infer

export const PublicAssociationDefinitionConfigurationUpdateRequestSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
  ),
  maxToObjectIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines the maximum number of target object IDs that can be associated.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique identifier for the association type.',
  ),
})

export type PublicAssociationDefinitionConfigurationUpdateRequestSchema =
  typeof PublicAssociationDefinitionConfigurationUpdateRequestSchema.infer

export const BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema = type({
  inputs: type(PublicAssociationDefinitionConfigurationUpdateRequestSchema)
    .array()
    .describe(
      'An array of PublicAssociationDefinitionConfigurationUpdateRequest objects. Each object in the array specifies the configuration details to be updated.',
    ),
})

export type BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema =
  typeof BatchInputPublicAssociationDefinitionConfigurationUpdateRequestSchema.infer

export const PublicAssociationSpecSchema = type({
  category: type('string').describe(
    'Specifies the category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique integer identifier for the specific association type within its category.',
  ),
})

export type PublicAssociationSpecSchema = typeof PublicAssociationSpecSchema.infer

export const BatchInputPublicAssociationSpecSchema = type({
  inputs: type(PublicAssociationSpecSchema)
    .array()
    .describe(
      'An array of PublicAssociationSpec objects, each defining the specifications for an association. This property is required and allows multiple association specifications to be processed in a single batch operation.',
    ),
})

export type BatchInputPublicAssociationSpecSchema =
  typeof BatchInputPublicAssociationSpecSchema.infer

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

export const StandardErrorSchema = type({
  category: type('string').describe('A string that categorizes the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, with each key mapping to an array of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string representing the unique identifier for this error.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string indicating the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific details about the error category.',
  ),
}).describe(
  'Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request.',
)

export type StandardErrorSchema = typeof StandardErrorSchema.infer

export const BatchResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation. Each error provides details about the issue.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information about the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(type({}))
    .array()
    .describe(
      'An array containing the results of the batch operation. Each result corresponds to an object processed in the batch.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseSchema = typeof BatchResponseSchema.infer

export const PublicAssociationDefinitionConfigurationUpdateResultSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer value used to uniquely identify a specific association type within its Association Category.',
  ),
  'userEnforcedMaxToObjectIds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of object IDs that a user can enforce for associations.'),
})

export type PublicAssociationDefinitionConfigurationUpdateResultSchema =
  typeof PublicAssociationDefinitionConfigurationUpdateResultSchema.infer

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch update operation was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'URLs linking to documentation or resources associated with the batch update operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch update operation was requested.'),
  results: type(PublicAssociationDefinitionConfigurationUpdateResultSchema)
    .array()
    .describe(
      'An array of results from the batch update operation. Each item in the array is a PublicAssociationDefinitionConfigurationUpdateResult object.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch update operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch update operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
  ),
})

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema =
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultSchema.infer

export const BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  type({
    completedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
    'errors?': type(StandardErrorSchema)
      .array()
      .describe(
        'An array of errors encountered during the batch operation, each detailing a specific issue that occurred.',
      ),
    'links?': type({ '[string]': 'string' }).describe(
      'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
    ),
    'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The total number of errors encountered during the batch operation.',
    ),
    'requestedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
    results: type(PublicAssociationDefinitionConfigurationUpdateResultSchema)
      .array()
      .describe(
        'An array of results from the batch operation, each representing an update result for a public association definition configuration.',
      ),
    startedAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
    status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    ),
  })

export type BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema =
  typeof BatchResponsePublicAssociationDefinitionConfigurationUpdateResultWithErrorsSchema.infer

export const PublicAssociationDefinitionUserConfigurationSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    'The category of the association, which can be HUBSPOT_DEFINED, INTEGRATOR_DEFINED, or USER_DEFINED.',
  ),
  'label?': type('string').describe(
    'A descriptor providing context about the relationship between associated records.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique integer identifier for the association type within its category.',
  ),
  'userEnforcedMaxToObjectIds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of target object IDs that a user can enforce in an association.'),
})

export type PublicAssociationDefinitionUserConfigurationSchema =
  typeof PublicAssociationDefinitionUserConfigurationSchema.infer

export const BatchResponsePublicAssociationDefinitionUserConfigurationSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of URLs linking to related documentation or resources associated with the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested.'),
  results: type(PublicAssociationDefinitionUserConfigurationSchema)
    .array()
    .describe(
      'An array of user configurations for public association definitions, representing the outcome of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, which can be CANCELED, COMPLETE, PENDING, or PROCESSING.',
  ),
})

export type BatchResponsePublicAssociationDefinitionUserConfigurationSchema =
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationSchema.infer

export const BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each item detailing a specific error.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs where each key is a link name and each value is a URI string related to the operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicAssociationDefinitionUserConfigurationSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each item representing a public association definition user configuration.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema =
  typeof BatchResponsePublicAssociationDefinitionUserConfigurationWithErrorsSchema.infer

export const CollectionResponseAssociationSpecWithLabelNoPagingSchema = type({
  results: type(AssociationSpecWithLabelSchema)
    .array()
    .describe(
      'An array of association specifications with labels, where each item defines a specific association type between two object types. Each specification includes details such as category, typeId, and labels.',
    ),
})

export type CollectionResponseAssociationSpecWithLabelNoPagingSchema =
  typeof CollectionResponseAssociationSpecWithLabelNoPagingSchema.infer

export const CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema = type({
  results: type(PublicAssociationDefinitionUserConfigurationSchema)
    .array()
    .describe(
      'An array of PublicAssociationDefinitionUserConfiguration objects, each representing a user configuration for an association definition.',
    ),
})

export type CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema =
  typeof CollectionResponsePublicAssociationDefinitionUserConfigurationNoPagingSchema.infer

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

export const PublicAssociationDefinitionCreateRequestSchema = type({
  'inverseLabel?': type('string').describe(
    'An optional descriptor that clarifies the reverse relationship in the association.',
  ),
  label: type('string').describe(
    'A descriptor that provides context about the relationship between two associated CRM objects.',
  ),
  name: type('string').describe('The unique identifier for the association definition.'),
})

export type PublicAssociationDefinitionCreateRequestSchema =
  typeof PublicAssociationDefinitionCreateRequestSchema.infer

export const PublicAssociationDefinitionUpdateRequestSchema = type({
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the association type.',
  ),
  'inverseLabel?': type('string').describe(
    'An optional descriptor for the inverse relationship between associated records.',
  ),
  label: type('string').describe(
    'A descriptor that provides context about the relationship between associated records.',
  ),
})

export type PublicAssociationDefinitionUpdateRequestSchema =
  typeof PublicAssociationDefinitionUpdateRequestSchema.infer

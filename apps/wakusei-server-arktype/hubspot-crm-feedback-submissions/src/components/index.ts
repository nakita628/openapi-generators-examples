import { type } from 'arktype'

export const AssociatedIdSchema = type({
  id: type('string').describe(
    'The unique identifier for the associated object. It is a string value.',
  ),
  type: type('string').describe('The type of the associated object. It is a string value.'),
}).describe('Contains the id and type of an association')

export type AssociatedIdSchema = typeof AssociatedIdSchema.infer

export const AssociationSpecSchema = type({
  associationCategory: type(
    "'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'",
  ).describe(
    "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the type of association.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpecSchema = typeof AssociationSpecSchema.infer

export const AssociationSpecWithLabelSchema = type({
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "The category of the association, indicating its origin or purpose. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  'fromObjectTypeId?': type('string').describe(
    'A string indicating the type ID of the source object in the association.',
  ),
  'label?': type('string').describe(
    'A string representing the label for the association, which can be used to describe the nature of the relationship between the objects.',
  ),
  'toObjectTypeId?': type('string').describe(
    'A string indicating the type ID of the target object in the association.',
  ),
  typeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the association type.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpecWithLabelSchema = typeof AssociationSpecWithLabelSchema.infer

export const SimplePublicObjectBatchInputSchema = type({
  id: type('string').describe(
    'The id to be updated. This can be the object id, or the unique property value of the idProperty property',
  ),
  'idProperty?': type('string').describe(
    'The name of a property whose values are unique for this object',
  ),
  'objectWriteTraceId?': type('string').describe(
    'A string identifier used to trace the write operation for the object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their values for the object. Each property is a key-value pair where the key is a string and the value is also a string.',
  ),
}).describe(
  'Contains an array of CRM object records to be processed in a batch operation, each defined by their ID and properties.',
)

export type SimplePublicObjectBatchInputSchema = typeof SimplePublicObjectBatchInputSchema.infer

export const BatchInputSimplePublicObjectBatchInputSchema = type({
  inputs: type(SimplePublicObjectBatchInputSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectBatchInput objects, each representing a CRM object to be included in the batch operation.',
    ),
}).describe(
  'Represents a batch input component used to handle multiple simple public objects in a single API request. This component is typically used when performing batch operations to create, update, or delete multiple records simultaneously.',
)

export type BatchInputSimplePublicObjectBatchInputSchema =
  typeof BatchInputSimplePublicObjectBatchInputSchema.infer

export const PublicObjectIdSchema = type({
  id: type('string').describe('A string representing the unique identifier for the public object.'),
}).describe('Contains the Id of a Public Object')

export type PublicObjectIdSchema = typeof PublicObjectIdSchema.infer

export const PublicAssociationsForObjectSchema = type({
  to: PublicObjectIdSchema,
  types: type(AssociationSpecSchema)
    .array()
    .describe(
      'An array of association specifications detailing the types of associations between the objects. Each item follows the AssociationSpec schema.',
    ),
}).describe(
  'Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved.',
)

export type PublicAssociationsForObjectSchema = typeof PublicAssociationsForObjectSchema.infer

export const SimplePublicObjectBatchInputForCreateSchema = type({
  associations: type(PublicAssociationsForObjectSchema)
    .array()
    .describe(
      'An array of associations that define relationships between the CRM objects being created and other objects. Each association specifies the target object and the type of association.',
    ),
  'objectWriteTraceId?': type('string').describe(
    'A string used to trace the write operation for debugging or logging purposes.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs where each key is a property name and each value is the property value. This defines the attributes of the CRM objects being created.',
  ),
}).describe(
  'An input object that contains a collection of objects to be created together in a batch.',
)

export type SimplePublicObjectBatchInputForCreateSchema =
  typeof SimplePublicObjectBatchInputForCreateSchema.infer

export const BatchInputSimplePublicObjectBatchInputForCreateSchema = type({
  inputs: type(SimplePublicObjectBatchInputForCreateSchema)
    .array()
    .describe(
      'An array of objects to be created, each defined by the SimplePublicObjectBatchInputForCreate schema. This property is required and allows for the specification of multiple objects to be created in a batch.',
    ),
}).describe(
  'Represents a batch input for creating multiple simple public objects in a single request. This component is used to streamline the process of adding new objects to a HubSpot account by allowing multiple entries to be created at once.',
)

export type BatchInputSimplePublicObjectBatchInputForCreateSchema =
  typeof BatchInputSimplePublicObjectBatchInputForCreateSchema.infer

export const SimplePublicObjectBatchInputUpsertSchema = type({
  id: type('string').describe(
    'A string representing the unique identifier for the object, used to specify which object to update.',
  ),
  'idProperty?': type('string').describe(
    'The name of a property whose values are unique for this object',
  ),
  'objectWriteTraceId?': type('string').describe(
    'A string used to trace the write operation for debugging or logging purposes.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their values, representing the data fields of the object. Each property is a string.',
  ),
}).describe(
  'Represents an object used in batch upsert operations, containing an object’s unique identifier, its properties, and optionally the unique property name and a write trace ID.',
)

export type SimplePublicObjectBatchInputUpsertSchema =
  typeof SimplePublicObjectBatchInputUpsertSchema.infer

export const BatchInputSimplePublicObjectBatchInputUpsertSchema = type({
  inputs: type(SimplePublicObjectBatchInputUpsertSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectBatchInputUpsert objects, each representing an individual CRM object to be created or updated. This property is required.',
    ),
}).describe(
  'Represents a batch input operation for upserting simple public objects in HubSpot. This component is used to process multiple upsert operations in a single request, improving efficiency and performance.',
)

export type BatchInputSimplePublicObjectBatchInputUpsertSchema =
  typeof BatchInputSimplePublicObjectBatchInputUpsertSchema.infer

export const SimplePublicObjectIdSchema = type({
  id: type('string').describe('The unique identifier for the object, represented as a string.'),
}).describe('Contains the Id of a Public Object')

export type SimplePublicObjectIdSchema = typeof SimplePublicObjectIdSchema.infer

export const BatchInputSimplePublicObjectIdSchema = type({
  inputs: type(SimplePublicObjectIdSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be processed. This is a required field.',
    ),
}).describe(
  'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
)

export type BatchInputSimplePublicObjectIdSchema = typeof BatchInputSimplePublicObjectIdSchema.infer

export const BatchReadInputSimplePublicObjectIdSchema = type({
  'idProperty?': type('string').describe(
    'When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID.',
  ),
  inputs: type(SimplePublicObjectIdSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectId objects, each representing an object to be read by its ID.',
    ),
  properties: type('string[]').describe(
    'An array of strings specifying the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
  ),
  propertiesWithHistory: type('string[]').describe(
    'An array of strings specifying the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
  ),
}).describe(
  'Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property.',
)

export type BatchReadInputSimplePublicObjectIdSchema =
  typeof BatchReadInputSimplePublicObjectIdSchema.infer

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
  category: type('string').describe('A string indicating the category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, with each key mapping to an array of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string representing the unique identifier for the error.'),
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

export const PublicDefaultAssociationSchema = type({
  associationSpec: AssociationSpecSchema,
  from: PublicObjectIdSchema,
  to: PublicObjectIdSchema,
}).describe(
  'The PublicDefaultAssociation component represents the default association configuration between two objects in HubSpot. It is used to define how objects are related to each other within the platform.',
)

export type PublicDefaultAssociationSchema = typeof PublicDefaultAssociationSchema.infer

export const BatchResponsePublicDefaultAssociationSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional resources or information related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicDefaultAssociationSchema)
    .array()
    .describe(
      'An array of PublicDefaultAssociation objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe('The response returned after performing a batch operation on associations.')

export type BatchResponsePublicDefaultAssociationSchema =
  typeof BatchResponsePublicDefaultAssociationSchema.infer

export const ValueWithTimestampSchema = type({
  'sourceId?': type('string').describe(
    'A string representing the unique identifier of the source.',
  ),
  'sourceLabel?': type('string').describe('A string providing a label or name for the source.'),
  sourceType: type('string').describe(
    'A string indicating the type of source from which the value originated.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the value was recorded, in ISO 8601 format.'),
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who last updated the value.',
  ),
  value: type('string').describe('A string representing the value associated with the timestamp.'),
}).describe('Property model that includes timestamp.')

export type ValueWithTimestampSchema = typeof ValueWithTimestampSchema.infer

export const PublicObjectWarningSchema = type({
  category: type('string').describe('A string indicating the category of the warning.'),
  context: type({ '[string]': 'string' }).describe(
    'An object providing additional context for the warning, with string properties.',
  ),
  message: type('string').describe('A string containing the warning message.'),
}).describe(
  'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
)

export type PublicObjectWarningSchema = typeof PublicObjectWarningSchema.infer

export const SimplePublicObjectSchema = type({
  archived: type('boolean').describe('A boolean indicating whether the object is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this object, represented as a string.'),
  'objectWriteTraceId?': type('string').describe(
    'A string representing the trace ID for write operations on this object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their values, where each value is a string.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'A map of property names to arrays of historical values, each containing a timestamp and value.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('A string containing the URL of this object.'),
  'warnings?': type(PublicObjectWarningSchema)
    .array()
    .describe(
      'An array of warnings related to this object, each containing a category, message, and context.',
    ),
}).describe('A simple public object.')

export type SimplePublicObjectSchema = typeof SimplePublicObjectSchema.infer

export const BatchResponseSimplePublicObjectSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SimplePublicObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicObject items representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe('A public object batch response object')

export type BatchResponseSimplePublicObjectSchema =
  typeof BatchResponseSimplePublicObjectSchema.infer

export const BatchResponseSimplePublicObjectWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError items detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SimplePublicObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicObject items representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe(
  'Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation.',
)

export type BatchResponseSimplePublicObjectWithErrorsSchema =
  typeof BatchResponseSimplePublicObjectWithErrorsSchema.infer

export const SimplePublicUpsertObjectSchema = type({
  archived: type('boolean').describe('Indicates whether this object is archived. A boolean value.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was archived, in ISO 8601 format.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this object.'),
  new: type('boolean').describe(
    'Indicates whether this object was newly created during the upsert operation. A boolean value.',
  ),
  'objectWriteTraceId?': type('string').describe(
    'A unique identifier for tracing the write operation that created or modified this object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their current values for this object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'A map of property names to arrays of historical values, each with a timestamp.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('The URL for accessing this object in the HubSpot system.'),
  'warnings?': type(PublicObjectWarningSchema)
    .array()
    .describe(
      'An array of warnings related to the object, each containing a category, message, and context.',
    ),
}).describe('Represents a CRM object that has either been created or updated (upserted)')

export type SimplePublicUpsertObjectSchema = typeof SimplePublicUpsertObjectSchema.infer

export const BatchResponseSimplePublicUpsertObjectSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information or resources related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SimplePublicUpsertObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicUpsertObject items, representing the objects that were created or updated in the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe(
  'Represents the result of a batch upsert operation, including the operation’s status, timestamps, and a list of successfully created or updated objects.',
)

export type BatchResponseSimplePublicUpsertObjectSchema =
  typeof BatchResponseSimplePublicUpsertObjectSchema.infer

export const BatchResponseSimplePublicUpsertObjectWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs providing additional information about the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(SimplePublicUpsertObjectSchema)
    .array()
    .describe(
      'An array of SimplePublicUpsertObject items representing the objects that were successfully processed in the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
}).describe(
  'Represents the response from a batch upsert operation, including the status, timestamps, successfully processed objects, and any errors that occurred during processing.',
)

export type BatchResponseSimplePublicUpsertObjectWithErrorsSchema =
  typeof BatchResponseSimplePublicUpsertObjectWithErrorsSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token that indicates the position after the last item on the current page. This token can be used to retrieve the next page of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPageSchema = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string token used to identify the position of the previous page in the pagination sequence.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the previous page of results.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPageSchema = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type PagingSchema = typeof PagingSchema.infer

export const CollectionResponseAssociatedIdSchema = type({
  'paging?': PagingSchema,
  results: type(AssociatedIdSchema)
    .array()
    .describe(
      "An array of associated IDs, each represented by an 'AssociatedId' object. This property is required.",
    ),
}).describe(
  'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
)

export type CollectionResponseAssociatedIdSchema = typeof CollectionResponseAssociatedIdSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPagingSchema = typeof ForwardPagingSchema.infer

export const MultiAssociatedObjectWithLabelSchema = type({
  associationTypes: type(AssociationSpecWithLabelSchema)
    .array()
    .describe(
      'An array of association specifications, each including a type and label. These define the nature of the association between the objects.',
    ),
  toObjectId: type('string').describe(
    'The unique identifier of the object that is being associated. It is a string value.',
  ),
}).describe(
  'Represents an object that is associated with multiple other objects, with optional context.',
)

export type MultiAssociatedObjectWithLabelSchema = typeof MultiAssociatedObjectWithLabelSchema.infer

export const CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(MultiAssociatedObjectWithLabelSchema)
    .array()
    .describe(
      'An array of objects, each representing a multi-associated object with labels. Each item includes the associated object ID and the types of associations with labels.',
    ),
}).describe(
  'Represents a paginated collection of objects that are associated with multiple labels, including the results and pagination details. This component is used when retrieving associated objects with specific labels in a forward-paging manner.',
)

export type CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema =
  typeof CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema.infer

export const SimplePublicObjectWithAssociationsSchema = type({
  archived: type('boolean').describe('Indicates whether the object is archived. A boolean value.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the object was archived, in ISO 8601 format.'),
  'associations?': type({ '[string]': CollectionResponseAssociatedIdSchema }).describe(
    'A map of associated object types to their respective associated IDs.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the object was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for the CRM object.'),
  'objectWriteTraceId?': type('string').describe(
    'An identifier for tracing the write operations on the object.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of property names to their current values for the object.',
  ),
  'propertiesWithHistory?': type({ '[string]': type(ValueWithTimestampSchema).array() }).describe(
    'A map of property names to arrays of historical values, each with a timestamp.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the object was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('The URL link to access the object.'),
  'warnings?': type(PublicObjectWarningSchema)
    .array()
    .describe(
      'An array of warnings related to the object, each containing a category, message, and context.',
    ),
}).describe(
  'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
)

export type SimplePublicObjectWithAssociationsSchema =
  typeof SimplePublicObjectWithAssociationsSchema.infer

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(SimplePublicObjectWithAssociationsSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectWithAssociations, each representing a CRM object and its associated data.',
    ),
}).describe(
  'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema =
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema.infer

export const CollectionResponseWithTotalSimplePublicObjectSchema = type({
  'paging?': PagingSchema,
  results: type(SimplePublicObjectSchema)
    .array()
    .describe('An array containing the simple public objects returned in the current page.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of available results',
  ),
}).describe(
  'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
)

export type CollectionResponseWithTotalSimplePublicObjectSchema =
  typeof CollectionResponseWithTotalSimplePublicObjectSchema.infer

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

export const FilterSchema = type({
  'highValue?': type('string').describe(
    'An optional string value used in range-based filters to specify the upper bound of the range.',
  ),
  operator: type(
    "'BETWEEN' | 'CONTAINS_TOKEN' | 'EQ' | 'GT' | 'GTE' | 'HAS_PROPERTY' | 'IN' | 'LT' | 'LTE' | 'NEQ' | 'NOT_CONTAINS_TOKEN' | 'NOT_HAS_PROPERTY' | 'NOT_IN'",
  ).describe(
    "The operator used to compare the property value with the specified value(s). It is a string and can be one of several predefined operators such as 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', or 'NOT_CONTAINS_TOKEN'.",
  ),
  propertyName: type('string').describe(
    'The name of the property to which the filter is applied. It is a string that identifies the specific property of the object.',
  ),
  'value?': type('string').describe(
    "The value to be compared against the object's property. It is a string used in conjunction with the operator to filter results.",
  ),
  'values?': type('string[]').describe(
    "An array of strings representing multiple values for comparison. This is used with operators that support multiple values, such as 'IN' or 'NOT_IN'.",
  ),
}).describe(
  'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
)

export type FilterSchema = typeof FilterSchema.infer

export const FilterGroupSchema = type({
  filters: type(FilterSchema)
    .array()
    .describe(
      'An array of filter objects that define the criteria for the search. Each filter specifies a property, an operator, and a value to match against.',
    ),
}).describe(
  'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
)

export type FilterGroupSchema = typeof FilterGroupSchema.infer

export const LabelsBetweenObjectPairSchema = type({
  fromObjectId: type('string').describe(
    'The unique identifier of the source object in the association. It is a string.',
  ),
  fromObjectTypeId: type('string').describe(
    'The type identifier of the source object in the association. It is a string.',
  ),
  labels: type('string[]').describe(
    'An array of strings representing the labels associated with the association between the two objects.',
  ),
  toObjectId: type('string').describe(
    'The unique identifier of the target object in the association. It is a string.',
  ),
  toObjectTypeId: type('string').describe(
    'The type identifier of the target object in the association. It is a string.',
  ),
}).describe('The relationship descriptors applicable between two object types.')

export type LabelsBetweenObjectPairSchema = typeof LabelsBetweenObjectPairSchema.infer

export const PublicGdprDeleteInputSchema = type({
  'idProperty?': type('string').describe(
    'The name of a property whose values are unique for this object',
  ),
  objectId: type('string').describe(
    'A string representing the unique identifier of the object to be deleted. This property is required.',
  ),
}).describe(
  'An input that contains the information required to process a public GDPR data deletion request.',
)

export type PublicGdprDeleteInputSchema = typeof PublicGdprDeleteInputSchema.infer

export const PublicMergeInputSchema = type({
  objectIdToMerge: type('string').describe(
    'The unique identifier of the object that will be merged into the primary object. This is a string.',
  ),
  primaryObjectId: type('string').describe(
    'The unique identifier of the primary object that will remain after the merge. This is a string.',
  ),
}).describe('Input data for merging two records.')

export type PublicMergeInputSchema = typeof PublicMergeInputSchema.infer

export const PublicObjectSearchRequestSchema = type({
  after: type('string').describe(
    'A string representing the paging cursor token to retrieve the next set of results in a paginated response.',
  ),
  filterGroups: type(FilterGroupSchema)
    .array()
    .describe(
      'An array of FilterGroup objects that define the filtering criteria for the search. Each FilterGroup contains multiple filters that are combined using logical AND operations.',
    ),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the maximum number of results to return in the search response.',
  ),
  properties: type('string[]').describe(
    'An array of strings specifying the properties to be included in the search results. Only the specified properties will be returned.',
  ),
  'query?': type('string').describe(
    'A string representing a search query to match against the CRM objects.',
  ),
  sorts: type('string[]').describe(
    'An array of strings specifying the properties by which the search results should be sorted. The sorting order is determined by the order of the strings in the array.',
  ),
}).describe('Describes a search request')

export type PublicObjectSearchRequestSchema = typeof PublicObjectSearchRequestSchema.infer

export const SimplePublicObjectInputSchema = type({
  properties: type({ '[string]': 'string' }).describe(
    "An object containing key-value pairs where each key is a property name and each value is the property's value. All properties are represented as strings.",
  ),
}).describe(
  'Represents the input required to update a CRM object, containing an object with property names and their corresponding values.',
)

export type SimplePublicObjectInputSchema = typeof SimplePublicObjectInputSchema.infer

export const SimplePublicObjectInputForCreateSchema = type({
  associations: type(PublicAssociationsForObjectSchema)
    .array()
    .describe(
      'An array of associations that link the CRM object to other objects. Each association is defined using the PublicAssociationsForObject schema.',
    ),
  properties: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs where keys are property names and values are the corresponding property values for the CRM object. Each property is a string.',
  ),
}).describe(
  'Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects.',
)

export type SimplePublicObjectInputForCreateSchema =
  typeof SimplePublicObjectInputForCreateSchema.infer

import { type } from 'arktype'

export const TimelineEventIFrameSchema = type({
  headerLabel: type('string').describe(
    'The label of the modal window that displays the iframe contents.',
  ),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the modal window in pixels.',
  ),
  linkLabel: type('string').describe('The text displaying the link that will display the iframe.'),
  url: type('string').describe('The URI of the iframe contents.'),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the modal window in pixels.',
  ),
})

export type TimelineEventIFrameSchema = typeof TimelineEventIFrameSchema.infer

export const AppEventOccurrenceSchema = type({
  'domain?': type('string').describe(
    'The domain associated with the event occurrence, represented as a string.',
  ),
  'email?': type('string').describe(
    'The email address associated with the event occurrence, represented as a string.',
  ),
  eventTypeName: type('string').describe('The name of the event type, represented as a string.'),
  'extraData?': type({}).describe(
    'An object containing additional data related to the event occurrence.',
  ),
  id: type('string').describe(
    'The unique identifier for this event occurrence, represented as a string.',
  ),
  'objectId?': type('string').describe(
    'The unique identifier of the object related to the event, represented as a string.',
  ),
  'objectTypeFullyQualifiedName?': type('string').describe(
    'The fully qualified name of the object type associated with the event, represented as a string.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values, represented as an object with string values.',
  ),
  'timelineIFrame?': TimelineEventIFrameSchema,
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the event occurred, represented in ISO 8601 format.'),
  'utk?': type('string').describe(
    'The user token key (utk) associated with the event, represented as a string.',
  ),
})

export type AppEventOccurrenceSchema = typeof AppEventOccurrenceSchema.infer

export const DeveloperQualifiedSymbolSchema = type({
  developerSymbol: type('string').describe(
    "A string representing the developer's unique symbol or identifier within the project. This symbol is used in conjunction with the project name to resolve the fully qualified name of an App Event Type.",
  ),
  projectName: type('string').describe(
    "The name of the project associated with the developer. It is a string that identifies the project within the developer's scope.",
  ),
})

export type DeveloperQualifiedSymbolSchema = typeof DeveloperQualifiedSymbolSchema.infer

export const AppEventResolutionResponseSchema = type({
  developerQualifiedSymbol: DeveloperQualifiedSymbolSchema,
  fullyQualifiedName: type('string').describe(
    'A string representing the fully qualified name of the App Event Type.',
  ),
})

export type AppEventResolutionResponseSchema = typeof AppEventResolutionResponseSchema.infer

export const BatchInputAppEventOccurrenceSchema = type({
  inputs: type(AppEventOccurrenceSchema)
    .array()
    .describe(
      'An array of AppEventOccurrence objects, each representing an individual app event occurrence to be included in the batch. This property is required.',
    ),
})

export type BatchInputAppEventOccurrenceSchema = typeof BatchInputAppEventOccurrenceSchema.infer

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
  category: type('string').describe('The category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'The context of the error, potentially including occurrence information.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('The error ID, if any.'),
  links: type({ '[string]': 'string' }).describe('Links to any helpful documentation.'),
  message: type('string').describe('The error message, if any.'),
  status: type('string').describe('The resulting status of the batch operation.'),
  'subCategory?': type({}).describe('Sub category of the error, if any.'),
}).describe('Ye olde error')

export type StandardErrorSchema = typeof StandardErrorSchema.infer

export const BatchResponseAppEventOccurrenceSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs that provide additional information about the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(AppEventOccurrenceSchema)
    .array()
    .describe(
      'An array of AppEventOccurrence objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseAppEventOccurrenceSchema =
  typeof BatchResponseAppEventOccurrenceSchema.infer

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

export const ExternalAppEventResolutionRequestSchema = type({
  developerSymbol: type('string').describe(
    'The developer symbol used to identify the App Event Type. It is a string.',
  ),
  projectName: type('string').describe(
    'The name of the project associated with the App Event Type. It is a string.',
  ),
})

export type ExternalAppEventResolutionRequestSchema =
  typeof ExternalAppEventResolutionRequestSchema.infer

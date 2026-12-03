import { Schema } from 'effect'

export const PublicPropertyValidationRuleSchema = Schema.Struct({
  ruleArguments: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'A list of arguments that define the specific conditions or parameters for the validation rule.',
    jsonSchemaExamples: [null],
  }),
  ruleType: Schema.Literals([
    'AFTER_DATETIME_DURATION',
    'AFTER_DURATION',
    'ALPHANUMERIC',
    'BEFORE_DATETIME_DURATION',
    'BEFORE_DURATION',
    'DAYS_OF_WEEK',
    'DECIMAL',
    'DOMAIN',
    'EMAIL',
    'EMAIL_ALLOWED_DOMAINS',
    'EMAIL_BLOCKED_DOMAINS',
    'END_DATE',
    'END_DATETIME',
    'FORMAT',
    'MAX_LENGTH',
    'MAX_NUMBER',
    'MIN_LENGTH',
    'MIN_NUMBER',
    'PHONE_NUMBER_WITH_EXPLICIT_COUNTRY_CODE',
    'REGEX',
    'SPECIAL_CHARACTERS',
    'START_DATE',
    'START_DATETIME',
    'URL',
    'URL_ALLOWED_DOMAINS',
    'URL_BLOCKED_DOMAINS',
    'WHITESPACE',
  ]).annotate({
    description:
      'The category of validation applied to the property, such as FORMAT, ALPHANUMERIC, or MAX_LENGTH.',
    jsonSchemaExamples: [null],
  }),
  shouldApplyNormalization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether normalization should be applied to the property value before validation.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicPropertyValidationRuleSchema = Schema.Schema.Type<
  typeof PublicPropertyValidationRuleSchema
>

export const PublicPropertyValidationRuleMapSchema = Schema.Struct({
  propertyName: Schema.String.annotate({
    description: 'The name of the property for which validation rules are defined.',
    jsonSchemaExamples: [null],
  }),
  propertyValidationRules: Schema.Array(PublicPropertyValidationRuleSchema).annotate({
    description: 'A list of validation rules applicable to the property.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicPropertyValidationRuleMapSchema = Schema.Schema.Type<
  typeof PublicPropertyValidationRuleMapSchema
>

export const CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = Schema.Struct({
  results: Schema.Array(PublicPropertyValidationRuleMapSchema).annotate({
    description:
      'Collection of properties with their validation rules. Each item maps a property name to its configured validation rules for the specified object type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema
>

export const CollectionResponsePublicPropertyValidationRuleNoPagingSchema = Schema.Struct({
  results: Schema.Array(PublicPropertyValidationRuleSchema).annotate({
    description:
      'Collection of validation rules configured for the specified property. Each rule defines a constraint that property values must satisfy (e.g., format requirements, length limits, allowed values).',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicPropertyValidationRuleNoPagingSchema = Schema.Schema.Type<
  typeof CollectionResponsePublicPropertyValidationRuleNoPagingSchema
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

export const PublicPropertyValidationRuleUpdateSchema = Schema.Struct({
  ruleArguments: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'A list of arguments that define the constraints for the validation rule.',
    jsonSchemaExamples: [null],
  }),
  shouldApplyNormalization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether normalization should be applied to the property value as part of the validation process.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicPropertyValidationRuleUpdateSchema = Schema.Schema.Type<
  typeof PublicPropertyValidationRuleUpdateSchema
>

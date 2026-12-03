import * as z from 'zod'

export const PublicPropertyValidationRuleSchema = z
  .object({
    ruleArguments: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A list of arguments that define the specific conditions or parameters for the validation rule.',
        examples: [null],
      }),
    ruleType: z
      .enum([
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
      ])
      .meta({
        description:
          'The category of validation applied to the property, such as FORMAT, ALPHANUMERIC, or MAX_LENGTH.',
        examples: [null],
      }),
    shouldApplyNormalization: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether normalization should be applied to the property value before validation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicPropertyValidationRuleSchema = z.infer<typeof PublicPropertyValidationRuleSchema>

export const PublicPropertyValidationRuleMapSchema = z
  .object({
    propertyName: z
      .string()
      .meta({
        description: 'The name of the property for which validation rules are defined.',
        examples: [null],
      }),
    propertyValidationRules: z
      .array(PublicPropertyValidationRuleSchema)
      .meta({
        description: 'A list of validation rules applicable to the property.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicPropertyValidationRuleMapSchema = z.infer<
  typeof PublicPropertyValidationRuleMapSchema
>

export const CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = z
  .object({
    results: z
      .array(PublicPropertyValidationRuleMapSchema)
      .meta({
        description:
          'Collection of properties with their validation rules. Each item maps a property name to its configured validation rules for the specified object type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = z.infer<
  typeof CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema
>

export const CollectionResponsePublicPropertyValidationRuleNoPagingSchema = z
  .object({
    results: z
      .array(PublicPropertyValidationRuleSchema)
      .meta({
        description:
          'Collection of validation rules configured for the specified property. Each rule defines a constraint that property values must satisfy (e.g., format requirements, length limits, allowed values).',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicPropertyValidationRuleNoPagingSchema = z.infer<
  typeof CollectionResponsePublicPropertyValidationRuleNoPagingSchema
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

export const PublicPropertyValidationRuleUpdateSchema = z
  .object({
    ruleArguments: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'A list of arguments that define the constraints for the validation rule.',
        examples: [null],
      }),
    shouldApplyNormalization: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether normalization should be applied to the property value as part of the validation process.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicPropertyValidationRuleUpdateSchema = z.infer<
  typeof PublicPropertyValidationRuleUpdateSchema
>

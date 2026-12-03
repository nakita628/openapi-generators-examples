import * as v from 'valibot'

export const PublicPropertyValidationRuleSchema = v.pipe(
  v.object({
    ruleArguments: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A list of arguments that define the specific conditions or parameters for the validation rule.',
      ),
      v.metadata({ examples: [null] }),
    ),
    ruleType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The category of validation applied to the property, such as FORMAT, ALPHANUMERIC, or MAX_LENGTH.',
      ),
      v.metadata({ examples: [null] }),
    ),
    shouldApplyNormalization: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether normalization should be applied to the property value before validation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicPropertyValidationRuleSchema = v.InferOutput<
  typeof PublicPropertyValidationRuleSchema
>

export const PublicPropertyValidationRuleMapSchema = v.pipe(
  v.object({
    propertyName: v.pipe(
      v.string(),
      v.description('The name of the property for which validation rules are defined.'),
      v.metadata({ examples: [null] }),
    ),
    propertyValidationRules: v.pipe(
      v.array(PublicPropertyValidationRuleSchema),
      v.description('A list of validation rules applicable to the property.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicPropertyValidationRuleMapSchema = v.InferOutput<
  typeof PublicPropertyValidationRuleMapSchema
>

export const CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicPropertyValidationRuleMapSchema),
      v.description(
        'Collection of properties with their validation rules. Each item maps a property name to its configured validation rules for the specified object type.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema = v.InferOutput<
  typeof CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema
>

export const CollectionResponsePublicPropertyValidationRuleNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicPropertyValidationRuleSchema),
      v.description(
        'Collection of validation rules configured for the specified property. Each rule defines a constraint that property values must satisfy (e.g., format requirements, length limits, allowed values).',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicPropertyValidationRuleNoPagingSchema = v.InferOutput<
  typeof CollectionResponsePublicPropertyValidationRuleNoPagingSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetailSchema = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const PublicPropertyValidationRuleUpdateSchema = v.pipe(
  v.object({
    ruleArguments: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A list of arguments that define the constraints for the validation rule.'),
      v.metadata({ examples: [null] }),
    ),
    shouldApplyNormalization: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether normalization should be applied to the property value as part of the validation process.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicPropertyValidationRuleUpdateSchema = v.InferOutput<
  typeof PublicPropertyValidationRuleUpdateSchema
>

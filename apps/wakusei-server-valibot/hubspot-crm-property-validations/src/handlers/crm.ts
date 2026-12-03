import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema,
  CollectionResponsePublicPropertyValidationRuleNoPagingSchema,
  PublicPropertyValidationRuleSchema,
} from '../components'

export const getCrmPropertyValidations202609ObjectTypeId = os
  .route({
    method: 'GET',
    path: '/crm/property-validations/2026-09/{objectTypeId}',
    tags: ['Basic'],
    summary: 'Read all property validation rules for an object',
    description: 'Read all properties with validation rules for a given object.',
    successDescription: 'successful operation',
  })
  .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPropertyValidations202609ObjectTypeIdPropertyName = os
  .route({
    method: 'GET',
    path: '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}',
    tags: ['Basic'],
    summary: 'Read validation rules for a property',
    description: "Read a property's validation rules identified by {propertyName}.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  )
  .output(CollectionResponsePublicPropertyValidationRuleNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType = os
  .route({
    method: 'GET',
    path: '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    tags: ['Basic'],
    summary:
      'Retrieve a validation rule for a specific property and rule type, providing details on how property values should be formatted.',
    description:
      'Retrieve a specific validation rule for a property identified by its name and rule type.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
        v.metadata({ examples: [null] }),
      ),
    }),
  )
  .output(PublicPropertyValidationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType = os
  .route({
    method: 'PUT',
    path: '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    tags: ['Basic'],
    summary:
      'Update a validation rule for a specific property and rule type, allowing customization of property value constraints.',
    description:
      'Update a specific validation rule for a property identified by its name and rule type.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    v.object({
      objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
        v.metadata({ examples: [null] }),
      ),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

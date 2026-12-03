import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema,
  CollectionResponsePublicPropertyValidationRuleNoPagingSchema,
  PublicPropertyValidationRuleSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPropertyValidations202609ObjectTypeId: t.procedure
    .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyName: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        propertyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponsePublicPropertyValidationRuleNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

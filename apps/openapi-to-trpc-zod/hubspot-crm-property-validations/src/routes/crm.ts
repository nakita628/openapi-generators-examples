import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema,
  CollectionResponsePublicPropertyValidationRuleNoPagingSchema,
  PublicPropertyValidationRuleSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPropertyValidations202609ObjectTypeId: t.procedure
    .input(z.object({ objectTypeId: z.string().meta({ examples: [null] }) }))
    .output(CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyName: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePublicPropertyValidationRuleNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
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
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicPropertyValidationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        propertyName: z.string().meta({ examples: [null] }),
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
          .meta({ examples: [null] }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

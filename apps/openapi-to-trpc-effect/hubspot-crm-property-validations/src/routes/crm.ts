import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema,
  CollectionResponsePublicPropertyValidationRuleNoPagingSchema,
  PublicPropertyValidationRuleSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPropertyValidations202609ObjectTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(CollectionResponsePublicPropertyValidationRuleMapNoPagingSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicPropertyValidationRuleNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicPropertyValidationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          propertyName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
          ]).annotate({ jsonSchemaExamples: [null] }),
          ruleArguments: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

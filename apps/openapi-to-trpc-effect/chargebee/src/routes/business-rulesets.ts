import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BusinessRulesetRuleSchema, BusinessRulesetSchema } from '../components'

const t = initTRPC.create()

export const businessRulesetsRouter = t.router({
  getBusinessRulesetsBusinessRulesetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdRemoveRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesetsBusinessRulesetIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          active: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
          ),
          'business-ruleset-id': Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset_rule: BusinessRulesetRuleSchema.annotate({
            description:
              "The membership of one rule in the ruleset. It carries `rule_id`, the identifier of the [business rule](/docs/api/business_rules), and `priority`, the number that fixes the position of that rule in the ruleset's evaluation order. Priorities are unique within a ruleset.\n\nThe definition of the rule is not included. Use `rule_id` with [Retrieve a business rule](/docs/api/business_rules/retrieve-a-business-rule) to read its expression and actions.\n",
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          active: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              business_ruleset: BusinessRulesetSchema.annotate({
                description: 'Resource object representing business_ruleset',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesets: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesetsBusinessRulesetIdAddRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-ruleset-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_ruleset: BusinessRulesetSchema.annotate({
            description:
              'The business ruleset with the rules added to its membership. Its `name`, `description`, `execute_mode`, and `active` attributes are unchanged.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

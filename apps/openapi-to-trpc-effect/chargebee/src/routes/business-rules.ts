import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ApplyRuleSchema, BusinessRuleSchema } from '../components'

const t = initTRPC.create()

export const businessRulesRouter = t.router({
  postBusinessRulesApplyRules: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apply_rule: ApplyRuleSchema.annotate({
            description:
              "The outcome of the evaluation. It echoes back the `context` you passed and carries one entry in `rules[]` for each rule that was evaluated.\n\nEach entry in `rules[]` holds the following.\n\n* `id` and `version`: the rule that was evaluated, and the released version that was used.\n* `name` and `description`: carried over from the rule.\n* `evaluation_result`: `true` when the rule expression matched the context, and `false` when it did not.\n* `actions`: the actions produced when `evaluation_result` is `true`, each carrying its `type`, the `action_template_id` of the template it was built from, and that template's parameters in `input`. It is absent for a rule that did not match. See [Actions](/docs/api/business_rules#actions) for what each template returns.\n* `error_message`: the reason a rule could not be evaluated, such as an operator used on a field of another type. It is returned when `skip_failed_rules` is `true`.\n\nWhen you pass `ruleset_id`, which of the evaluated rules appear in `rules[]` depends on the `execute_mode` of the [ruleset](/docs/api/business_rulesets). See [Evaluation results](/docs/api/business_rules#evaluation-results) for an annotated response, and [Context](/docs/api/business_rules#context) for the fields the echoed context can carry.\n",
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDeleteDraft: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdRelease: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesBusinessRuleIdDraft: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDraft: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessRulesBusinessRuleIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRulesBusinessRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'business-rule-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessRules: t.procedure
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
          draft: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['true'], jsonSchemaDeprecated: false }),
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
              business_rule: BusinessRuleSchema.annotate({
                description: 'Resource object representing business_rule',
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
  postBusinessRules: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_rule: BusinessRuleSchema.annotate({
            description:
              'The newly created business rule, with its first version released so `latest_version` is `1`, and with `active` set to `false`.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

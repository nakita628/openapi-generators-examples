import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  IdReadOnlySchema,
  IdSchema,
  LabelSchema,
  LocationRuleParametersSchema,
  LocationRuleSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RuleEnabledSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const locationrulesRouter = t.router({
  getLocationrules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_id: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          before_id: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          from_id: Schema.optionalKey(Schema.String),
          id_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          populate: Schema.optionalKey(Schema.String),
          results_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          select: Schema.optionalKey(Schema.String),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-id'))),
          until: Schema.optionalKey(Schema.String),
          until_id: Schema.optionalKey(Schema.String),
          timeout_s: Schema.optionalKey(Schema.Number),
          id: Schema.optionalKey(IdReadOnlySchema),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          time_updated: Schema.optionalKey(TimeUpdatedSchema),
          label: Schema.optionalKey(LabelSchema),
          type: Schema.optionalKey(LocationRuleTypeSchema),
          enabled: Schema.optionalKey(RuleEnabledSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ResponseEnvelopeSchema
          const M1 = Schema.Struct({
            results: Schema.optionalKey(Schema.Array(LocationRuleSchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationrules: t.procedure
    .input(Schema.toStandardSchemaV1(LocationRuleUpdateSchema))
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationrulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LocationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationrulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          conditions: Schema.optionalKey(
            Schema.Struct({
              from_location: Schema.optionalKey(IdSchema),
              to_location: Schema.optionalKey(IdSchema),
            }).annotate({
              description:
                'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
            }),
          ),
          enabled: Schema.optionalKey(RuleEnabledSchema),
          label: Schema.optionalKey(LabelSchema),
          parameters: Schema.optionalKey(LocationRuleParametersSchema),
          type: Schema.optionalKey(LocationRuleTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationrulesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

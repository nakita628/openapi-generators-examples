import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ConfigRuleNamesSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          ConfigRuleNames: Schema.optionalKey(
            (() => {
              const M0 = ConfigRuleNamesSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeConfigRuleEvaluationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

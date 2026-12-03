import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  DescribeRetentionConfigurationsResponseSchema,
  RetentionConfigurationNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRetentionConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(Schema.String),
          RetentionConfigurationNames: Schema.optionalKey(
            (() => {
              const M0 = RetentionConfigurationNameListSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  '<p>A list of names of retention configurations for which you want details. If you do not specify a name, Config returns details for all the retention configurations for that account.</p> <note> <p>Currently, Config supports only one retention configuration per region in your account.</p> </note>',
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
    .output(Schema.toStandardSchemaV1(DescribeRetentionConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

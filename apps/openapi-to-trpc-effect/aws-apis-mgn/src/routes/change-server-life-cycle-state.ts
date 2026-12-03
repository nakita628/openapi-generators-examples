import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
  SourceServerSchema,
} from '../components'

const t = initTRPC.create()

export const ChangeServerLifeCycleStateRouter = t.router({
  postChangeServerLifeCycleState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lifeCycle: Schema.Struct({
            state: Schema.optionalKey(
              (() => {
                const M0 = ChangeServerLifeCycleStateSourceServerLifecycleStateSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The request to change the source server migration lifecycle state.',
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
          }).annotate({
            description: 'The request to change the source server migration lifecycle state.',
          }),
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({
            description:
              'The request to change the source server migration lifecycle state by source server ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceServerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

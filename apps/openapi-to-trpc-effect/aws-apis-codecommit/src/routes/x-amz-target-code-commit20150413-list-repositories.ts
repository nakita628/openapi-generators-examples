import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            (() => {
              const M0 = SortByEnumSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The criteria used to sort the results of a list repositories operation.',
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
          order: Schema.optionalKey(
            (() => {
              const M0 = OrderEnumSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The order in which to sort the results of a list repositories operation.',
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
    .output(Schema.toStandardSchemaV1(ListRepositoriesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { ActionIDsSchema, ListSourceServerActionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListSourceServerActionsRouter = t.router({
  postListSourceServerActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Struct({
              actionIDs: Schema.optionalKey(
                (() => {
                  const M0 = ActionIDsSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Action IDs to filter source server post migration custom actions by.',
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({ description: 'Source server post migration custom action filters.' }),
          ),
          sourceServerID: Schema.String.check(
            Schema.isPattern(/^s-[0-9a-zA-Z]{17}$/),
            Schema.makeFilter((input) => [...input].length === 19, {
              expected: 'a string of 19 characters',
            }),
          ).annotate({ description: 'Source server ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSourceServerActionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

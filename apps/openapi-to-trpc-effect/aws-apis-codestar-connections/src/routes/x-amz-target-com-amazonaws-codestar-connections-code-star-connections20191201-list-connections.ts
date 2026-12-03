import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { HostArnSchema, ListConnectionsOutputSchema, ProviderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              MaxResults: Schema.optionalKey(Schema.String),
              NextToken: Schema.optionalKey(Schema.String),
              ProviderTypeFilter: Schema.optionalKey(
                (() => {
                  const M0 = ProviderTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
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
              HostArnFilter: Schema.optionalKey(
                (() => {
                  const M0 = HostArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Filters the list of connections to those associated with a specified host.',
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
            }),
          ),
        )
        .output(Schema.toStandardSchemaV1(ListConnectionsOutputSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })

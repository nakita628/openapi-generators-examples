import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { EventSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const eventsListRouter = t.router({
  postEventsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = SortingSchema
          const M2 = Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
              }),
            ),
            actorId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Filter to events performed by the selected user',
              }),
            ),
            documentId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Filter to events performed in the selected document',
              }),
            ),
            collectionId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Filter to events performed in the selected collection',
              }),
            ),
            auditLog: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(EventSchema)),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const markAllAsReadRouter = t.router({
  postMarkAllAsRead: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = JsonSuccessBaseSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              result: Schema.optionalKey(Schema.Unknown),
              msg: Schema.optionalKey(Schema.Unknown),
              ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
              complete: Schema.Boolean.annotate({
                description:
                  'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['result', 'msg', 'ignored_parameters_unsupported', 'complete'].includes(key),
                ),
              ),
            )
            .annotate({ jsonSchemaExamples: [{ msg: '', result: 'success', complete: true }] })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

const t = initTRPC.create()

export const appsURouter = t.router({
  getAppsUGuestEntryByCustomPathCustomPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_path: Schema.String })))
    .output(Schema.toStandardSchemaV1(GuestEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUPublicAppByCustomPathCustomPath: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_path: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = AppWithLastVersionSchema
          const M1 = Schema.Struct({ workspace_id: Schema.optionalKey(Schema.String) })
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
  getAppsUEmbedTokenByCustomPathCustomPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_path: Schema.String,
          sdk_consent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmbedTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

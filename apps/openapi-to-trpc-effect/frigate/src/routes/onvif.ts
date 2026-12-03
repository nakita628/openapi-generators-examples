import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const onvifRouter = t.router({
  getOnvifProbe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.optionalKey(Schema.String),
          port: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(80)),
          ),
          username: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          test: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          auth_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('basic'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const reolinkRouter = t.router({
  getReolinkDetect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          username: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

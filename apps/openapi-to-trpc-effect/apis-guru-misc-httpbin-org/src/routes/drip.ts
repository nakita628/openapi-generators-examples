import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const dripRouter = t.router({
  getDrip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(2))),
          numbytes: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          code: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          delay: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(2))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

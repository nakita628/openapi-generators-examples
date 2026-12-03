import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const peersRouter = t.router({
  getPeersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unreachable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          closedApi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

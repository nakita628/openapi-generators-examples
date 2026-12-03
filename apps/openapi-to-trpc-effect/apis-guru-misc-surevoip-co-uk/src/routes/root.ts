import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hypermedia: Schema.Literals(['yes', 'no']).pipe(
            Schema.withDecodingDefault(Effect.succeed('yes')),
          ),
          'content-type': Schema.Literals([
            'application/json',
            'text/html',
            'text/xml',
            'application/xml',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('application/json'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

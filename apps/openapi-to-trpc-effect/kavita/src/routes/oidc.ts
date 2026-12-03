import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const OidcRouter = t.router({
  getOidcLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnUrl: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOidcLogout: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

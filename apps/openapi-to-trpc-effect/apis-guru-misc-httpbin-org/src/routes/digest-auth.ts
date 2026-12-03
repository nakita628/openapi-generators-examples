import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const digestAuthRouter = t.router({
  getDigestAuthQopUserPasswd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ qop: Schema.String, user: Schema.String, passwd: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qop: Schema.String,
          user: Schema.String,
          passwd: Schema.String,
          algorithm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('MD5'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDigestAuthQopUserPasswdAlgorithmStaleAfter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qop: Schema.String,
          user: Schema.String,
          passwd: Schema.String,
          algorithm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('MD5'))),
          stale_after: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('never'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

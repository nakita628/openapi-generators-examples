import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AuthTokenSchema, UserDataSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsUserTokenAccountTypeAccountName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userToken: Schema.String,
          accountType: Schema.String,
          accountName: Schema.String,
          authTokens: Schema.optionalKey(Schema.Array(AuthTokenSchema)),
          features: Schema.optionalKey(Schema.Array(Schema.String)),
          password: Schema.optionalKey(Schema.String),
          userData: Schema.optionalKey(Schema.Array(UserDataSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

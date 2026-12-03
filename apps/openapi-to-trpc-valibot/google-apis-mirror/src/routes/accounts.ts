import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthTokenSchema, UserDataSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsUserTokenAccountTypeAccountName: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userToken: v.string(),
        accountType: v.string(),
        accountName: v.string(),
        authTokens: v.optional(v.array(AuthTokenSchema)),
        features: v.optional(v.array(v.string())),
        password: v.optional(v.string()),
        userData: v.optional(v.array(UserDataSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

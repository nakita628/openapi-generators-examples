import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthTokenSchema, UserDataSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  postAccountsUserTokenAccountTypeAccountName: t.procedure
    .input(
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userToken: z.string(),
        accountType: z.string(),
        accountName: z.string(),
        authTokens: z.array(AuthTokenSchema).exactOptional(),
        features: z.array(z.string()).exactOptional(),
        password: z.string().exactOptional(),
        userData: z.array(UserDataSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

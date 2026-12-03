import { initTRPC, TRPCError } from '@trpc/server'
import { OAuthTokenForGrantTypesObjectSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthTokens: t.procedure.output(OAuthTokenForGrantTypesObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

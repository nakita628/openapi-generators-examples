import { initTRPC, TRPCError } from '@trpc/server'
import { TokenRequestSchema, TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Token: t.procedure
    .input(TokenRequestSchema)
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

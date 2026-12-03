import { initTRPC, TRPCError } from '@trpc/server'
import { TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2ApiV1Token: t.procedure.output(TokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

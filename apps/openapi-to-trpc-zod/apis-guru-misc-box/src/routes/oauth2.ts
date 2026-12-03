import { initTRPC, TRPCError } from '@trpc/server'
import { AccessTokenSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2Revoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2Token: t.procedure.output(AccessTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauth2TokenRefresh: t.procedure.output(AccessTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

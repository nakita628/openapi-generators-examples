import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthenticationTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(v.object({ client_id: v.string(), client_secret: v.string() }))
    .output(AuthenticationTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

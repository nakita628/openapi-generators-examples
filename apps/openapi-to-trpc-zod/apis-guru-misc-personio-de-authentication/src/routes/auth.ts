import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthenticationTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(z.object({ client_id: z.string(), client_secret: z.string() }))
    .output(AuthenticationTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

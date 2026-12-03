import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const changepasswordRouter = t.router({
  postChangepassword: t.procedure
    .input(z.object({ forgotten_password_token: z.string(), password: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

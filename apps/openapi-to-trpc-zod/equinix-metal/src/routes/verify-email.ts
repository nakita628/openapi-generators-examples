import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const verifyEmailRouter = t.router({
  putVerifyEmail: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        user_token: z.string().meta({ description: 'User verification token', writeOnly: true }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyEmail: t.procedure
    .input(z.object({ login: z.string(), include: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

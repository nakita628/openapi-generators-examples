import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const emailsRouter = t.router({
  postEmailsUnsubscribe: t.procedure
    .input(z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }))
    .output(z.object({ message: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsUnsubscribeResubscribe: t.procedure
    .input(z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }))
    .output(
      z.object({
        status: z.enum(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const emailsRouter = t.router({
  postEmailsUnsubscribe: t.procedure
    .input(v.partial(v.object({ email: v.string(), token: v.string() })))
    .output(v.object({ message: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsUnsubscribeResubscribe: t.procedure
    .input(v.partial(v.object({ email: v.string(), token: v.string() })))
    .output(
      v.object({
        status: v.picklist(['resubscribed', 'already-subscribed', 'blocked', 'unknown', 'invalid']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

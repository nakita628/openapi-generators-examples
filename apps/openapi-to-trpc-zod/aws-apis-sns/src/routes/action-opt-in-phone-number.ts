import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionOptInPhoneNumberRouter = t.router({
  getActionOptInPhoneNumber: t.procedure
    .input(
      z.object({
        phoneNumber: z.string(),
        Action: z.literal('OptInPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionOptInPhoneNumber: t.procedure
    .input(z.object({ Action: z.literal('OptInPhoneNumber'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

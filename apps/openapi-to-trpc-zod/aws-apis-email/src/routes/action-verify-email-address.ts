import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionVerifyEmailAddressRouter = t.router({
  getActionVerifyEmailAddress: t.procedure
    .input(
      z.object({
        EmailAddress: z.string(),
        Action: z.literal('VerifyEmailAddress'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyEmailAddress: t.procedure
    .input(z.object({ Action: z.literal('VerifyEmailAddress'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

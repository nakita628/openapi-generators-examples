import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionVerifyEmailAddressRouter = t.router({
  getActionVerifyEmailAddress: t.procedure
    .input(
      v.object({
        EmailAddress: v.string(),
        Action: v.literal('VerifyEmailAddress'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyEmailAddress: t.procedure
    .input(v.object({ Action: v.literal('VerifyEmailAddress'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionVerifyEmailIdentityRouter = t.router({
  getActionVerifyEmailIdentity: t.procedure
    .input(
      v.object({
        EmailAddress: v.string(),
        Action: v.literal('VerifyEmailIdentity'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyEmailIdentity: t.procedure
    .input(v.object({ Action: v.literal('VerifyEmailIdentity'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

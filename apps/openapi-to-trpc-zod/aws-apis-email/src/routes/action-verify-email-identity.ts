import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionVerifyEmailIdentityRouter = t.router({
  getActionVerifyEmailIdentity: t.procedure
    .input(
      z.object({
        EmailAddress: z.string(),
        Action: z.literal('VerifyEmailIdentity'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyEmailIdentity: t.procedure
    .input(z.object({ Action: z.literal('VerifyEmailIdentity'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

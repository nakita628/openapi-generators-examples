import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVerifiedEmailAddressRouter = t.router({
  getActionDeleteVerifiedEmailAddress: t.procedure
    .input(
      z.object({
        EmailAddress: z.string(),
        Action: z.literal('DeleteVerifiedEmailAddress'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedEmailAddress: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteVerifiedEmailAddress'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

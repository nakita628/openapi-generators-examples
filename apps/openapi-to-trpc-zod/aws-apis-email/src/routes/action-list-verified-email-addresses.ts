import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListVerifiedEmailAddressesRouter = t.router({
  getActionListVerifiedEmailAddresses: t.procedure
    .input(
      z.object({
        Action: z.literal('ListVerifiedEmailAddresses'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListVerifiedEmailAddresses: t.procedure
    .input(
      z.object({
        Action: z.literal('ListVerifiedEmailAddresses'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

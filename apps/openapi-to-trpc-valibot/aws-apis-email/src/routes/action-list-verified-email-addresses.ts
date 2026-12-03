import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListVerifiedEmailAddressesRouter = t.router({
  getActionListVerifiedEmailAddresses: t.procedure
    .input(
      v.object({
        Action: v.literal('ListVerifiedEmailAddresses'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListVerifiedEmailAddresses: t.procedure
    .input(
      v.object({
        Action: v.literal('ListVerifiedEmailAddresses'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateAccountSendingEnabledRouter = t.router({
  getActionUpdateAccountSendingEnabled: t.procedure
    .input(
      v.object({
        Enabled: v.optional(v.boolean()),
        Action: v.literal('UpdateAccountSendingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountSendingEnabled: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateAccountSendingEnabled'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

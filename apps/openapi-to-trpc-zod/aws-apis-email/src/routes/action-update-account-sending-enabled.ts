import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateAccountSendingEnabledRouter = t.router({
  getActionUpdateAccountSendingEnabled: t.procedure
    .input(
      z.object({
        Enabled: z.boolean().exactOptional(),
        Action: z.literal('UpdateAccountSendingEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountSendingEnabled: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateAccountSendingEnabled'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetSMSSandboxAccountStatusRouter = t.router({
  getActionGetSMSSandboxAccountStatus: t.procedure
    .input(
      z.object({
        Action: z.literal('GetSMSSandboxAccountStatus'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSMSSandboxAccountStatus: t.procedure
    .input(
      z.object({
        Action: z.literal('GetSMSSandboxAccountStatus'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetSMSSandboxAccountStatusRouter = t.router({
  getActionGetSMSSandboxAccountStatus: t.procedure
    .input(
      v.object({
        Action: v.literal('GetSMSSandboxAccountStatus'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSMSSandboxAccountStatus: t.procedure
    .input(
      v.object({
        Action: v.literal('GetSMSSandboxAccountStatus'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

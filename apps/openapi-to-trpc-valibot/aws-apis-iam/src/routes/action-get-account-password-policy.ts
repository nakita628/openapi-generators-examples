import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetAccountPasswordPolicyRouter = t.router({
  getActionGetAccountPasswordPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('GetAccountPasswordPolicy'), Version: v.literal('2010-05-08') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountPasswordPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('GetAccountPasswordPolicy'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

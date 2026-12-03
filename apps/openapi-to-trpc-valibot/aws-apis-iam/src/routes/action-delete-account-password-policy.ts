import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteAccountPasswordPolicyRouter = t.router({
  getActionDeleteAccountPasswordPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteAccountPasswordPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAccountPasswordPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteAccountPasswordPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

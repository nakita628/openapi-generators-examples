import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetDataProtectionPolicyRouter = t.router({
  getActionGetDataProtectionPolicy: t.procedure
    .input(
      v.object({
        ResourceArn: v.string(),
        Action: v.literal('GetDataProtectionPolicy'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDataProtectionPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('GetDataProtectionPolicy'), Version: v.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

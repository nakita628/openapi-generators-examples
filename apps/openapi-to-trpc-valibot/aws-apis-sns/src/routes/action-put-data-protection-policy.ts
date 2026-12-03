import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionPutDataProtectionPolicyRouter = t.router({
  getActionPutDataProtectionPolicy: t.procedure
    .input(
      v.object({
        ResourceArn: v.string(),
        DataProtectionPolicy: v.string(),
        Action: v.literal('PutDataProtectionPolicy'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDataProtectionPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('PutDataProtectionPolicy'), Version: v.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

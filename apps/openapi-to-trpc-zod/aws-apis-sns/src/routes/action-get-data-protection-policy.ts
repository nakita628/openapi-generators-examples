import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetDataProtectionPolicyRouter = t.router({
  getActionGetDataProtectionPolicy: t.procedure
    .input(
      z.object({
        ResourceArn: z.string(),
        Action: z.literal('GetDataProtectionPolicy'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetDataProtectionPolicy: t.procedure
    .input(
      z.object({ Action: z.literal('GetDataProtectionPolicy'), Version: z.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

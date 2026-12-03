import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionPutDataProtectionPolicyRouter = t.router({
  getActionPutDataProtectionPolicy: t.procedure
    .input(
      z.object({
        ResourceArn: z.string(),
        DataProtectionPolicy: z.string(),
        Action: z.literal('PutDataProtectionPolicy'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDataProtectionPolicy: t.procedure
    .input(
      z.object({ Action: z.literal('PutDataProtectionPolicy'), Version: z.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

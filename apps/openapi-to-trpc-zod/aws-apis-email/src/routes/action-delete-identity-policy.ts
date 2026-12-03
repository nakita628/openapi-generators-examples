import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteIdentityPolicyRouter = t.router({
  getActionDeleteIdentityPolicy: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        PolicyName: z.string().min(1).max(64),
        Action: z.literal('DeleteIdentityPolicy'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIdentityPolicy: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteIdentityPolicy'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

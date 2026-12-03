import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListIdentityPoliciesRouter = t.router({
  getActionListIdentityPolicies: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        Action: z.literal('ListIdentityPolicies'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentityPolicies: t.procedure
    .input(
      z.object({ Action: z.literal('ListIdentityPolicies'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

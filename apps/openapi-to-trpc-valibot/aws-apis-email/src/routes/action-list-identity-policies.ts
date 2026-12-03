import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListIdentityPoliciesRouter = t.router({
  getActionListIdentityPolicies: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        Action: v.literal('ListIdentityPolicies'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentityPolicies: t.procedure
    .input(
      v.object({ Action: v.literal('ListIdentityPolicies'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

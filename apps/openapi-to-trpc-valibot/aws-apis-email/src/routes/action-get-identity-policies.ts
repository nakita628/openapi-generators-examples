import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityPoliciesRouter = t.router({
  getActionGetIdentityPolicies: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        PolicyNames: v.array(PolicyNameSchema),
        Action: v.literal('GetIdentityPolicies'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityPolicies: t.procedure
    .input(v.object({ Action: v.literal('GetIdentityPolicies'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

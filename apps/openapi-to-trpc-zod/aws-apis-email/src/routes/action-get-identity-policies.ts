import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyNameSchema } from '../components'

const t = initTRPC.create()

export const ActionGetIdentityPoliciesRouter = t.router({
  getActionGetIdentityPolicies: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        PolicyNames: z.array(PolicyNameSchema),
        Action: z.literal('GetIdentityPolicies'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetIdentityPolicies: t.procedure
    .input(z.object({ Action: z.literal('GetIdentityPolicies'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

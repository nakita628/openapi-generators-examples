import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const principalPoliciesRouter = t.router({
  putPrincipalPoliciesPolicyNameXAmznIotPrincipal: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalPoliciesPolicyNameXAmznIotPrincipal: t.procedure
    .input(
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

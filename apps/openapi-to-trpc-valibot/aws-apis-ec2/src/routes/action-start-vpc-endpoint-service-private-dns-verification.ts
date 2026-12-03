import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionStartVpcEndpointServicePrivateDnsVerificationRouter = t.router({
  getActionStartVpcEndpointServicePrivateDnsVerification: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.string(),
        Action: v.literal('StartVpcEndpointServicePrivateDnsVerification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartVpcEndpointServicePrivateDnsVerification: t.procedure
    .input(
      v.object({
        Action: v.literal('StartVpcEndpointServicePrivateDnsVerification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

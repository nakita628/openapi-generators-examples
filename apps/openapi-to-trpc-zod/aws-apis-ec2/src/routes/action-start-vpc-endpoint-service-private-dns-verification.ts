import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionStartVpcEndpointServicePrivateDnsVerificationRouter = t.router({
  getActionStartVpcEndpointServicePrivateDnsVerification: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string(),
        Action: z.literal('StartVpcEndpointServicePrivateDnsVerification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartVpcEndpointServicePrivateDnsVerification: t.procedure
    .input(
      z.object({
        Action: z.literal('StartVpcEndpointServicePrivateDnsVerification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

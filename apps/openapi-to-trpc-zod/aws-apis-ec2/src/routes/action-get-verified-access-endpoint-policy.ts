import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetVerifiedAccessEndpointPolicyRouter = t.router({
  getActionGetVerifiedAccessEndpointPolicy: t.procedure
    .input(
      z.object({
        VerifiedAccessEndpointId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetVerifiedAccessEndpointPolicy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVerifiedAccessEndpointPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('GetVerifiedAccessEndpointPolicy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

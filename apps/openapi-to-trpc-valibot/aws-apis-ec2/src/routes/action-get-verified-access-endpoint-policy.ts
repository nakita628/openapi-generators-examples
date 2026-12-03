import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetVerifiedAccessEndpointPolicyRouter = t.router({
  getActionGetVerifiedAccessEndpointPolicy: t.procedure
    .input(
      v.object({
        VerifiedAccessEndpointId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetVerifiedAccessEndpointPolicy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetVerifiedAccessEndpointPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('GetVerifiedAccessEndpointPolicy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

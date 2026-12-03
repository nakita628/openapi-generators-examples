import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessEndpointPolicyRouter = t.router({
  getActionModifyVerifiedAccessEndpointPolicy: t.procedure
    .input(
      v.object({
        VerifiedAccessEndpointId: v.string(),
        PolicyEnabled: v.boolean(),
        PolicyDocument: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVerifiedAccessEndpointPolicy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessEndpointPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVerifiedAccessEndpointPolicy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAttachVerifiedAccessTrustProviderRouter = t.router({
  getActionAttachVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        VerifiedAccessInstanceId: v.string(),
        VerifiedAccessTrustProviderId: v.string(),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AttachVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        Action: v.literal('AttachVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

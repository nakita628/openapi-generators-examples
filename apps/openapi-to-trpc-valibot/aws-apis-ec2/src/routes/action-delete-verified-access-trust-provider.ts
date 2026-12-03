import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessTrustProviderRouter = t.router({
  getActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        VerifiedAccessTrustProviderId: v.string(),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('DeleteVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

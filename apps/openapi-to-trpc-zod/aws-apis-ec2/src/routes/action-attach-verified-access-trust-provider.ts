import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAttachVerifiedAccessTrustProviderRouter = t.router({
  getActionAttachVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        VerifiedAccessInstanceId: z.string(),
        VerifiedAccessTrustProviderId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AttachVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        Action: z.literal('AttachVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

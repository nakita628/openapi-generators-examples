import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDetachVerifiedAccessTrustProviderRouter = t.router({
  getActionDetachVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        VerifiedAccessInstanceId: z.string(),
        VerifiedAccessTrustProviderId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DetachVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        Action: z.literal('DetachVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

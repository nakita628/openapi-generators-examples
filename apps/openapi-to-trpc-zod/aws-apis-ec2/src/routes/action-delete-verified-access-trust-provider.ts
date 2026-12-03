import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessTrustProviderRouter = t.router({
  getActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        VerifiedAccessTrustProviderId: z.string(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('DeleteVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

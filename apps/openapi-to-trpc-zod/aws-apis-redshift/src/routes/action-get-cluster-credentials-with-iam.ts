import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetClusterCredentialsWithIAMRouter = t.router({
  getActionGetClusterCredentialsWithIAM: t.procedure
    .input(
      z.object({
        DbName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        DurationSeconds: z.int().exactOptional(),
        Action: z.literal('GetClusterCredentialsWithIAM'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetClusterCredentialsWithIAM: t.procedure
    .input(
      z.object({
        Action: z.literal('GetClusterCredentialsWithIAM'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

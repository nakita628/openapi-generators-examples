import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetClusterCredentialsWithIAMRouter = t.router({
  getActionGetClusterCredentialsWithIAM: t.procedure
    .input(
      v.object({
        DbName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        DurationSeconds: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('GetClusterCredentialsWithIAM'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetClusterCredentialsWithIAM: t.procedure
    .input(
      v.object({
        Action: v.literal('GetClusterCredentialsWithIAM'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetClusterCredentialsRouter = t.router({
  getActionGetClusterCredentials: t.procedure
    .input(
      v.object({
        DbUser: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        DbName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        DurationSeconds: v.optional(v.pipe(v.number(), v.integer())),
        AutoCreate: v.optional(v.boolean()),
        DbGroups: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('GetClusterCredentials'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetClusterCredentials: t.procedure
    .input(
      v.object({ Action: v.literal('GetClusterCredentials'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

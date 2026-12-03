import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigureShardSchema } from '../components'

const t = initTRPC.create()

export const ActionIncreaseReplicaCountRouter = t.router({
  getActionIncreaseReplicaCount: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        NewReplicaCount: v.optional(v.pipe(v.number(), v.integer())),
        ReplicaConfiguration: v.optional(v.array(v.intersect([ConfigureShardSchema, v.any()]))),
        ApplyImmediately: v.boolean(),
        Action: v.literal('IncreaseReplicaCount'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionIncreaseReplicaCount: t.procedure
    .input(
      v.object({ Action: v.literal('IncreaseReplicaCount'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

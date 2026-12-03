import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigureShardSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseReplicaCountRouter = t.router({
  getActionDecreaseReplicaCount: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        NewReplicaCount: v.optional(v.pipe(v.number(), v.integer())),
        ReplicaConfiguration: v.optional(v.array(v.intersect([ConfigureShardSchema, v.any()]))),
        ReplicasToRemove: v.optional(v.array(StringSchema)),
        ApplyImmediately: v.boolean(),
        Action: v.literal('DecreaseReplicaCount'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseReplicaCount: t.procedure
    .input(
      v.object({ Action: v.literal('DecreaseReplicaCount'), Version: v.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

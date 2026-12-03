import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigureShardSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseReplicaCountRouter = t.router({
  getActionDecreaseReplicaCount: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        NewReplicaCount: z.int().exactOptional(),
        ReplicaConfiguration: z
          .array(z.intersection(ConfigureShardSchema, z.any()))
          .exactOptional(),
        ReplicasToRemove: z.array(StringSchema).exactOptional(),
        ApplyImmediately: z.boolean(),
        Action: z.literal('DecreaseReplicaCount'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseReplicaCount: t.procedure
    .input(
      z.object({ Action: z.literal('DecreaseReplicaCount'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

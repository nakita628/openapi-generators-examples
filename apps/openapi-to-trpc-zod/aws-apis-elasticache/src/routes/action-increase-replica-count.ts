import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigureShardSchema } from '../components'

const t = initTRPC.create()

export const ActionIncreaseReplicaCountRouter = t.router({
  getActionIncreaseReplicaCount: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        NewReplicaCount: z.int().exactOptional(),
        ReplicaConfiguration: z
          .array(z.intersection(ConfigureShardSchema, z.any()))
          .exactOptional(),
        ApplyImmediately: z.boolean(),
        Action: z.literal('IncreaseReplicaCount'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionIncreaseReplicaCount: t.procedure
    .input(
      z.object({ Action: z.literal('IncreaseReplicaCount'), Version: z.literal('2015-02-02') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

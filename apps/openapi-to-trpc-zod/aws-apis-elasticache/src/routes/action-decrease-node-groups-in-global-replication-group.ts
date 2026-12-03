import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseNodeGroupsInGlobalReplicationGroupRouter = t.router({
  getActionDecreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        NodeGroupCount: z.int(),
        GlobalNodeGroupsToRemove: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        GlobalNodeGroupsToRetain: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ApplyImmediately: z.boolean(),
        Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

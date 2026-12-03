import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegionalConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionIncreaseNodeGroupsInGlobalReplicationGroupRouter = t.router({
  getActionIncreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        NodeGroupCount: z.int(),
        RegionalConfigurations: z
          .array(z.intersection(RegionalConfigurationSchema, z.any()))
          .exactOptional(),
        ApplyImmediately: z.boolean(),
        Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionIncreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

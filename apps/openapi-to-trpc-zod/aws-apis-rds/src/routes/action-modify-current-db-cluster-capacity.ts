import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyCurrentDBClusterCapacityRouter = t.router({
  getActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Capacity: z.int().exactOptional(),
        SecondsBeforeTimeout: z.int().exactOptional(),
        TimeoutAction: z.string().exactOptional(),
        Action: z.literal('ModifyCurrentDBClusterCapacity'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyCurrentDBClusterCapacity'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

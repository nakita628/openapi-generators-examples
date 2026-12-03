import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyCurrentDBClusterCapacityRouter = t.router({
  getActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        Capacity: v.optional(v.pipe(v.number(), v.integer())),
        SecondsBeforeTimeout: v.optional(v.pipe(v.number(), v.integer())),
        TimeoutAction: v.optional(v.string()),
        Action: v.literal('ModifyCurrentDBClusterCapacity'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyCurrentDBClusterCapacity'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

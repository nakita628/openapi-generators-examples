import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyGlobalClusterRouter = t.router({
  getActionModifyGlobalCluster: t.procedure
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        NewGlobalClusterIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        DeletionProtection: v.optional(v.boolean()),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(v.boolean()),
        Action: v.literal('ModifyGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalCluster: t.procedure
    .input(v.object({ Action: v.literal('ModifyGlobalCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

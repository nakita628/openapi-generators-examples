import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateGlobalClusterRouter = t.router({
  getActionCreateGlobalCluster: t.procedure
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        SourceDBClusterIdentifier: v.optional(v.string()),
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        DeletionProtection: v.optional(v.boolean()),
        DatabaseName: v.optional(v.string()),
        StorageEncrypted: v.optional(v.boolean()),
        Action: v.literal('CreateGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalCluster: t.procedure
    .input(v.object({ Action: v.literal('CreateGlobalCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

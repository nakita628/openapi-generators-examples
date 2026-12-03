import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetManagedPrefixListEntriesRouter = t.router({
  getActionGetManagedPrefixListEntries: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PrefixListId: v.string(),
        TargetVersion: v.optional(v.pipe(v.number(), v.integer())),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetManagedPrefixListEntries'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetManagedPrefixListEntries: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetManagedPrefixListEntries'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

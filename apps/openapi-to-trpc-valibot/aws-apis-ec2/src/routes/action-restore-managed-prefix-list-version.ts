import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRestoreManagedPrefixListVersionRouter = t.router({
  getActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PrefixListId: v.string(),
        PreviousVersion: v.pipe(v.number(), v.integer()),
        CurrentVersion: v.pipe(v.number(), v.integer()),
        Action: v.literal('RestoreManagedPrefixListVersion'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreManagedPrefixListVersion'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

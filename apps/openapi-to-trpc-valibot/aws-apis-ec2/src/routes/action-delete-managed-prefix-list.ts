import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteManagedPrefixListRouter = t.router({
  getActionDeleteManagedPrefixList: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PrefixListId: v.string(),
        Action: v.literal('DeleteManagedPrefixList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteManagedPrefixList: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteManagedPrefixList'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

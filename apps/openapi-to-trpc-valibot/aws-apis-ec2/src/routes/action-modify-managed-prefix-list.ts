import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionModifyManagedPrefixListRouter = t.router({
  getActionModifyManagedPrefixList: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PrefixListId: v.string(),
        CurrentVersion: v.optional(v.pipe(v.number(), v.integer())),
        PrefixListName: v.optional(v.string()),
        AddEntry: v.optional(
          v.pipe(v.array(AddPrefixListEntrySchema), v.minLength(0), v.maxLength(100)),
        ),
        RemoveEntry: v.optional(
          v.pipe(v.array(RemovePrefixListEntrySchema), v.minLength(0), v.maxLength(100)),
        ),
        MaxEntries: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('ModifyManagedPrefixList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyManagedPrefixList: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyManagedPrefixList'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

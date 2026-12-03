import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionModifyManagedPrefixListRouter = t.router({
  getActionModifyManagedPrefixList: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PrefixListId: z.string(),
        CurrentVersion: z.int().exactOptional(),
        PrefixListName: z.string().exactOptional(),
        AddEntry: z.array(AddPrefixListEntrySchema).min(0).max(100).exactOptional(),
        RemoveEntry: z.array(RemovePrefixListEntrySchema).min(0).max(100).exactOptional(),
        MaxEntries: z.int().exactOptional(),
        Action: z.literal('ModifyManagedPrefixList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyManagedPrefixList: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyManagedPrefixList'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

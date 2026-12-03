import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetManagedPrefixListEntriesRouter = t.router({
  getActionGetManagedPrefixListEntries: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PrefixListId: z.string(),
        TargetVersion: z.int().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetManagedPrefixListEntries'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetManagedPrefixListEntries: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetManagedPrefixListEntries'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

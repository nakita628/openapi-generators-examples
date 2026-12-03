import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetManagedPrefixListAssociationsRouter = t.router({
  getActionGetManagedPrefixListAssociations: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PrefixListId: z.string(),
        MaxResults: z.int().min(5).max(255).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetManagedPrefixListAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetManagedPrefixListAssociations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetManagedPrefixListAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

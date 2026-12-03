import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRestoreManagedPrefixListVersionRouter = t.router({
  getActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PrefixListId: z.string(),
        PreviousVersion: z.int(),
        CurrentVersion: z.int(),
        Action: z.literal('RestoreManagedPrefixListVersion'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreManagedPrefixListVersion'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

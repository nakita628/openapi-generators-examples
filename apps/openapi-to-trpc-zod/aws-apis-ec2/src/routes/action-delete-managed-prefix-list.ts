import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteManagedPrefixListRouter = t.router({
  getActionDeleteManagedPrefixList: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PrefixListId: z.string(),
        Action: z.literal('DeleteManagedPrefixList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteManagedPrefixList: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteManagedPrefixList'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

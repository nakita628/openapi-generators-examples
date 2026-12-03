import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeletePlacementGroupRouter = t.router({
  getActionDeletePlacementGroup: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        GroupName: z.string(),
        Action: z.literal('DeletePlacementGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlacementGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeletePlacementGroup'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteInstanceEventWindowRouter = t.router({
  getActionDeleteInstanceEventWindow: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ForceDelete: z.boolean().exactOptional(),
        InstanceEventWindowId: z.string(),
        Action: z.literal('DeleteInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInstanceEventWindow: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

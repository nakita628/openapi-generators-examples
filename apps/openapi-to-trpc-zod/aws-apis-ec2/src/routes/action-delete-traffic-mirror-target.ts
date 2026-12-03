import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorTargetRouter = t.router({
  getActionDeleteTrafficMirrorTarget: t.procedure
    .input(
      z.object({
        TrafficMirrorTargetId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTrafficMirrorTarget'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorTarget: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTrafficMirrorTarget'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

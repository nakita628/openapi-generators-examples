import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorSessionRouter = t.router({
  getActionDeleteTrafficMirrorSession: t.procedure
    .input(
      z.object({
        TrafficMirrorSessionId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTrafficMirrorSession'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorSession: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTrafficMirrorSession'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

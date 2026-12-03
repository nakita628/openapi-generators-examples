import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionBacktrackDBClusterRouter = t.router({
  getActionBacktrackDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        BacktrackTo: z.iso.datetime({ offset: true }),
        Force: z.boolean().exactOptional(),
        UseEarliestTimeOnPointInTimeUnavailable: z.boolean().exactOptional(),
        Action: z.literal('BacktrackDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBacktrackDBCluster: t.procedure
    .input(z.object({ Action: z.literal('BacktrackDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

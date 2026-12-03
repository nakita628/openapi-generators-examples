import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBClusterRouter = t.router({
  getActionDeleteDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        SkipFinalSnapshot: z.boolean().exactOptional(),
        FinalDBSnapshotIdentifier: z.string().exactOptional(),
        DeleteAutomatedBackups: z.boolean().exactOptional(),
        Action: z.literal('DeleteDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBCluster: t.procedure
    .input(z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

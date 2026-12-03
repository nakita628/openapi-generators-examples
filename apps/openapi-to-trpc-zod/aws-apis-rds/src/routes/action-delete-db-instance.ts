import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBInstanceRouter = t.router({
  getActionDeleteDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        SkipFinalSnapshot: z.boolean().exactOptional(),
        FinalDBSnapshotIdentifier: z.string().exactOptional(),
        DeleteAutomatedBackups: z.boolean().exactOptional(),
        Action: z.literal('DeleteDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBInstance: t.procedure
    .input(z.object({ Action: z.literal('DeleteDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

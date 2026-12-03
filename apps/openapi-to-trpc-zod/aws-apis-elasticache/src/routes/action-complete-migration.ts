import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCompleteMigrationRouter = t.router({
  getActionCompleteMigration: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        Force: z.boolean().exactOptional(),
        Action: z.literal('CompleteMigration'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCompleteMigration: t.procedure
    .input(z.object({ Action: z.literal('CompleteMigration'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

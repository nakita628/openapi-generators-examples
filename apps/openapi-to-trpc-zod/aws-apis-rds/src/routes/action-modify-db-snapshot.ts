import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyDBSnapshotRouter = t.router({
  getActionModifyDBSnapshot: t.procedure
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        EngineVersion: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        Action: z.literal('ModifyDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSnapshot: t.procedure
    .input(z.object({ Action: z.literal('ModifyDBSnapshot'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

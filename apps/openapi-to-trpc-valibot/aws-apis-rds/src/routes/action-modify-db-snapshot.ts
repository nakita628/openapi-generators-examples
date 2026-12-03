import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyDBSnapshotRouter = t.router({
  getActionModifyDBSnapshot: t.procedure
    .input(
      v.object({
        DBSnapshotIdentifier: v.string(),
        EngineVersion: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        Action: v.literal('ModifyDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSnapshot: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBSnapshot'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

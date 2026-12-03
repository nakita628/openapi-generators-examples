import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBSnapshotAttributeRouter = t.router({
  getActionModifyDBSnapshotAttribute: t.procedure
    .input(
      v.object({
        DBSnapshotIdentifier: v.string(),
        AttributeName: v.string(),
        ValuesToAdd: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ValuesToRemove: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('ModifyDBSnapshotAttribute'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSnapshotAttribute: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyDBSnapshotAttribute'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

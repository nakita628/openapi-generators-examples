import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBSnapshotAttributeRouter = t.router({
  getActionModifyDBSnapshotAttribute: t.procedure
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        AttributeName: z.string(),
        ValuesToAdd: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ValuesToRemove: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('ModifyDBSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSnapshotAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyDBSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

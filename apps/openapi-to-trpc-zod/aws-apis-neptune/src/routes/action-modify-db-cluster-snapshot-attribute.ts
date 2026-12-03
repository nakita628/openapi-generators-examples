import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterSnapshotAttributeRouter = t.router({
  getActionModifyDBClusterSnapshotAttribute: t.procedure
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        AttributeName: z.string(),
        ValuesToAdd: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        ValuesToRemove: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('ModifyDBClusterSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterSnapshotAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyDBClusterSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

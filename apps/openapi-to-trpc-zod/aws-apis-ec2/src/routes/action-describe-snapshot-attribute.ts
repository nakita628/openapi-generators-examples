import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeSnapshotAttributeRouter = t.router({
  getActionDescribeSnapshotAttribute: t.procedure
    .input(
      z.object({
        Attribute: z.enum(['productCodes', 'createVolumePermission']),
        SnapshotId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeSnapshotAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshotAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeSnapshotAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

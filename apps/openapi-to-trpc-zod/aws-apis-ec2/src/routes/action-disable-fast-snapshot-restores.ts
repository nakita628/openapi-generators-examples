import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SnapshotIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableFastSnapshotRestoresRouter = t.router({
  getActionDisableFastSnapshotRestores: t.procedure
    .input(
      z.object({
        AvailabilityZone: z.array(z.intersection(StringSchema, z.any())),
        SourceSnapshotId: z.array(z.intersection(SnapshotIdSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableFastSnapshotRestores'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastSnapshotRestores: t.procedure
    .input(
      z.object({
        Action: z.literal('DisableFastSnapshotRestores'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

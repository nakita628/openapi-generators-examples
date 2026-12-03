import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SnapshotInfoSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .input(
      v.object({
        sandboxID: v.optional(
          v.pipe(v.string(), v.description('Filter snapshots by source sandbox ID')),
        ),
        name: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          100,
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(v.array(SnapshotInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

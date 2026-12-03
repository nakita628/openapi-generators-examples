import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsageSnapshotEntitySchema } from '../components'

const t = initTRPC.create()

export const usageSnapshotsRouter = t.router({
  getUsageSnapshots: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(UsageSnapshotEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

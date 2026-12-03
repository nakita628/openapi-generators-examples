import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsageSnapshotEntitySchema } from '../components'

const t = initTRPC.create()

export const usageSnapshotsRouter = t.router({
  getUsageSnapshots: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(UsageSnapshotEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

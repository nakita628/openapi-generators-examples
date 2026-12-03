import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SnapshotInfoSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .input(
      z.object({
        sandboxID: z
          .string()
          .meta({ description: 'Filter snapshots by source sandbox ID' })
          .exactOptional(),
        name: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(z.array(SnapshotInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

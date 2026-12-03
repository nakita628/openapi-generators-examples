import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShuttlePathEntriesSchema } from '../components'

const t = initTRPC.create()

export const shuttlePathEntriesRouter = t.router({
  getShuttlePathEntries: t.procedure
    .input(
      z.object({
        job_id: z.string(),
        side: z.enum(['source', 'target']),
        path: z.string().min(1).exactOptional(),
        path_id: z.string().exactOptional(),
        account_email: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttlePathEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

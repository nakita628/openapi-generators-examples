import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShuttleRunSchema, ShuttleRunsSchema } from '../components'

const t = initTRPC.create()

export const shuttleRunsRouter = t.router({
  getShuttleRuns: t.procedure
    .input(
      z.object({
        job_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttleRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleRunsShuttleRunId: t.procedure
    .input(z.object({ shuttle_run_id: z.string() }))
    .output(ShuttleRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

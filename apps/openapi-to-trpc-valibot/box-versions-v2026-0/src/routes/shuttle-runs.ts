import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ShuttleRunSchema, ShuttleRunsSchema } from '../components'

const t = initTRPC.create()

export const shuttleRunsRouter = t.router({
  getShuttleRuns: t.procedure
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleRunsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleRunsShuttleRunId: t.procedure
    .input(v.object({ shuttle_run_id: v.string() }))
    .output(ShuttleRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

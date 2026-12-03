import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ShuttlePathEntriesSchema } from '../components'

const t = initTRPC.create()

export const shuttlePathEntriesRouter = t.router({
  getShuttlePathEntries: t.procedure
    .input(
      v.object({
        job_id: v.string(),
        side: v.picklist(['source', 'target']),
        path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        path_id: v.optional(v.string()),
        account_email: v.optional(v.string()),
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
    .output(ShuttlePathEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

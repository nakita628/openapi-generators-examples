import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShuttleReportCreateRequestSchema,
  ShuttleReportSchema,
  ShuttleReportsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleReportsRouter = t.router({
  getShuttleReports: t.procedure
    .input(
      v.object({
        run_id: v.string(),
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
    .output(ShuttleReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleReports: t.procedure
    .input(ShuttleReportCreateRequestSchema)
    .output(ShuttleReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleReportsShuttleReportId: t.procedure
    .input(v.object({ shuttle_report_id: v.string() }))
    .output(ShuttleReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

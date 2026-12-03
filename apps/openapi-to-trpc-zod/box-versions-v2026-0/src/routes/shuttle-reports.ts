import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShuttleReportCreateRequestSchema,
  ShuttleReportSchema,
  ShuttleReportsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleReportsRouter = t.router({
  getShuttleReports: t.procedure
    .input(
      z.object({
        run_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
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
    .input(z.object({ shuttle_report_id: z.string() }))
    .output(ShuttleReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

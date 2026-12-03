import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reportingDatesRouter = t.router({
  getReportingDates: t.procedure
    .input(
      z.object({
        max_update_date: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        max_due_date: z.iso.date().exactOptional(),
        min_create_date: z.iso.date().exactOptional(),
        min_due_date: z.iso.date().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_update_date: z.iso.date().exactOptional(),
        max_create_date: z.iso.date().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-due_date').exactOptional(),
        report_year: z.array(z.int32()).exactOptional(),
        report_type: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

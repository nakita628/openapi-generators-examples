import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const calendarDatesRouter = t.router({
  getCalendarDates: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_start_date: z.iso.date().exactOptional(),
        calendar_category_id: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_end_date: z.iso.date().exactOptional(),
        event_id: z.int32().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        description: z.array(z.string()).exactOptional(),
        sort: z.string().default('-start_date').exactOptional(),
        max_end_date: z.iso.date().exactOptional(),
        summary: z.array(z.string()).exactOptional(),
        max_start_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCalendarDatesExport: t.procedure
    .input(
      z.object({
        renderer: z.enum(['ics', 'csv']).default('ics').exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_start_date: z.iso.date().exactOptional(),
        calendar_category_id: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_end_date: z.iso.date().exactOptional(),
        event_id: z.int32().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        description: z.array(z.string()).exactOptional(),
        sort: z.string().default('-start_date').exactOptional(),
        max_end_date: z.iso.date().exactOptional(),
        summary: z.array(z.string()).exactOptional(),
        max_start_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

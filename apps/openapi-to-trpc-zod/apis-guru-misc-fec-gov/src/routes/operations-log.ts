import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const operationsLogRouter = t.router({
  getOperationsLog: t.procedure
    .input(
      z.object({
        max_coverage_end_date: z.iso.date().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        amendment_indicator: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        min_transaction_data_complete_date: z.iso.date().exactOptional(),
        form_type: z.array(z.string()).exactOptional(),
        max_transaction_data_complete_date: z.iso.date().exactOptional(),
        beginning_image_number: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_coverage_end_date: z.iso.date().exactOptional(),
        sort: z.array(z.string()).default(['-report_year']).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        candidate_committee_id: z.array(z.string()).exactOptional(),
        report_type: z.array(z.string()).exactOptional(),
        report_year: z.array(z.int32()).exactOptional(),
        status_num: z.array(z.enum(['0', '1'])).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

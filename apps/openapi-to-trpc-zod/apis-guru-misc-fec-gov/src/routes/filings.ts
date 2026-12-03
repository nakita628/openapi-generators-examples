import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const filingsRouter = t.router({
  getFilings: t.procedure
    .input(
      z.object({
        office: z.array(z.enum(['', 'H', 'S', 'P'])).exactOptional(),
        file_number: z.array(z.int32()).exactOptional(),
        form_category: z.array(z.string()).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        document_type: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        amendment_indicator: z.array(z.enum(['', 'N', 'A', 'T', 'C', 'M', 'S'])).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        is_amended: z.boolean().exactOptional(),
        filer_type: z.enum(['e-file', 'paper']).exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        primary_general_indicator: z.array(z.string()).exactOptional(),
        request_type: z.array(z.string()).exactOptional(),
        report_year: z.array(z.int32()).exactOptional(),
        form_type: z.array(z.string()).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        committee_type: z.string().exactOptional(),
        beginning_image_number: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.array(z.string()).default(['-receipt_date']).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        q_filer: z.array(z.string()).exactOptional(),
        report_type: z.array(z.string()).exactOptional(),
        party: z.array(z.string()).exactOptional(),
        most_recent: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

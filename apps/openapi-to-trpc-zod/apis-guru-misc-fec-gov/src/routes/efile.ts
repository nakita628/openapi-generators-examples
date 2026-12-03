import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const efileRouter = t.router({
  getEfileFilings: t.procedure
    .input(
      z.object({
        file_number: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        q_filer: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-receipt_date').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEfileReportsHouseSenate: t.procedure
    .input(
      z.object({
        file_number: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        q_filer: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-receipt_date').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEfileReportsPacParty: t.procedure
    .input(
      z.object({
        file_number: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        q_filer: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-receipt_date').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEfileReportsPresidential: t.procedure
    .input(
      z.object({
        file_number: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        max_receipt_date: z.iso.date().exactOptional(),
        q_filer: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-receipt_date').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

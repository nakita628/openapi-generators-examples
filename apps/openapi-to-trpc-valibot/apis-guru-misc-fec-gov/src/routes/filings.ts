import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const filingsRouter = t.router({
  getFilings: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        file_number: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        form_category: v.optional(v.array(v.string())),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.array(v.string())),
        document_type: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        state: v.optional(v.array(v.string())),
        amendment_indicator: v.optional(v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S']))),
        sort_nulls_last: v.optional(v.boolean(), false),
        is_amended: v.optional(v.boolean()),
        filer_type: v.optional(v.picklist(['e-file', 'paper'])),
        max_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        primary_general_indicator: v.optional(v.array(v.string())),
        request_type: v.optional(v.array(v.string())),
        report_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        form_type: v.optional(v.array(v.string())),
        candidate_id: v.optional(v.array(v.string())),
        committee_type: v.optional(v.string()),
        beginning_image_number: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort: v.optional(v.array(v.string()), ['-receipt_date']),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        q_filer: v.optional(v.array(v.string())),
        report_type: v.optional(v.array(v.string())),
        party: v.optional(v.array(v.string())),
        most_recent: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

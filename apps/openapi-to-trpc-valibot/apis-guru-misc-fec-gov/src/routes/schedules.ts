import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedulesScheduleA: t.procedure
    .input(
      v.object({
        max_load_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        contributor_occupation: v.optional(v.array(v.string())),
        recipient_committee_designation: v.optional(
          v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        is_individual: v.optional(v.boolean()),
        line_number: v.optional(v.string()),
        contributor_type: v.optional(v.array(v.picklist(['individual', 'committee']))),
        recipient_committee_type: v.optional(
          v.array(
            v.picklist([
              '',
              'C',
              'D',
              'E',
              'H',
              'I',
              'N',
              'O',
              'P',
              'Q',
              'S',
              'U',
              'V',
              'W',
              'X',
              'Y',
              'Z',
            ]),
          ),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        contributor_zip: v.optional(v.array(v.string())),
        contributor_city: v.optional(v.array(v.string())),
        last_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        last_contribution_receipt_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        contributor_id: v.optional(v.array(v.string())),
        recipient_committee_org_type: v.optional(
          v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
        ),
        contributor_state: v.optional(v.array(v.string())),
        sort: v.optional(v.string(), '-contribution_receipt_date'),
        two_year_transaction_period: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        contributor_employer: v.optional(v.array(v.string())),
        min_load_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        last_contribution_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        min_image_number: v.optional(v.string()),
        contributor_name: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByEmployer: t.procedure
    .input(
      v.object({
        employer: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByOccupation: t.procedure
    .input(
      v.object({
        occupation: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleABySize: t.procedure
    .input(
      v.object({
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        size: v.optional(
          v.array(
            v.union([
              v.literal(0),
              v.literal(200),
              v.literal(500),
              v.literal(1000),
              v.literal(2000),
            ]),
          ),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleABySizeByCandidate: t.procedure
    .input(
      v.object({
        candidate_id: v.array(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        cycle: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByState: t.procedure
    .input(
      v.object({
        hide_null: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        state: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string(), '-total'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateByCandidate: t.procedure
    .input(
      v.object({
        candidate_id: v.array(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        cycle: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateByCandidateTotals: t.procedure
    .input(
      v.object({
        candidate_id: v.array(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        cycle: v.array(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateTotals: t.procedure
    .input(
      v.object({
        committee_type: v.optional(v.array(v.string())),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        state: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string(), 'cycle'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByZip: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        zip: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        state: v.optional(v.array(v.string())),
        committee_id: v.optional(v.array(v.string())),
        sort_nulls_last: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAEfile: t.procedure
    .input(
      v.object({
        max_amount: v.optional(v.string()),
        contributor_occupation: v.optional(v.array(v.string())),
        max_image_number: v.optional(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        line_number: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        contributor_city: v.optional(v.array(v.string())),
        contributor_state: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort: v.optional(v.string(), '-contribution_receipt_date'),
        committee_id: v.optional(v.array(v.string())),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        contributor_employer: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        contributor_name: v.optional(v.array(v.string())),
        min_image_number: v.optional(v.string()),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleASubId: t.procedure
    .input(
      v.object({
        max_load_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        contributor_occupation: v.optional(v.array(v.string())),
        recipient_committee_designation: v.optional(
          v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        is_individual: v.optional(v.boolean()),
        line_number: v.optional(v.string()),
        contributor_type: v.optional(v.array(v.picklist(['individual', 'committee']))),
        recipient_committee_type: v.optional(
          v.array(
            v.picklist([
              '',
              'C',
              'D',
              'E',
              'H',
              'I',
              'N',
              'O',
              'P',
              'Q',
              'S',
              'U',
              'V',
              'W',
              'X',
              'Y',
              'Z',
            ]),
          ),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        contributor_zip: v.optional(v.array(v.string())),
        contributor_city: v.optional(v.array(v.string())),
        last_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        last_contribution_receipt_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        contributor_id: v.optional(v.array(v.string())),
        recipient_committee_org_type: v.optional(
          v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
        ),
        contributor_state: v.optional(v.array(v.string())),
        sort: v.optional(v.string(), '-contribution_receipt_date'),
        two_year_transaction_period: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        contributor_employer: v.optional(v.array(v.string())),
        min_load_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        last_contribution_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        min_image_number: v.optional(v.string()),
        contributor_name: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sub_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleB: t.procedure
    .input(
      v.object({
        disbursement_description: v.optional(v.array(v.string())),
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        image_number: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        last_disbursement_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        line_number: v.optional(v.string()),
        spender_committee_designation: v.optional(
          v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
        ),
        last_disbursement_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        last_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        spender_committee_type: v.optional(
          v.array(
            v.picklist([
              '',
              'C',
              'D',
              'E',
              'H',
              'I',
              'N',
              'O',
              'P',
              'Q',
              'S',
              'U',
              'V',
              'W',
              'X',
              'Y',
              'Z',
            ]),
          ),
        ),
        sort: v.optional(v.string(), '-disbursement_date'),
        two_year_transaction_period: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        disbursement_purpose_category: v.optional(v.array(v.string())),
        recipient_name: v.optional(v.array(v.string())),
        recipient_state: v.optional(v.array(v.string())),
        recipient_city: v.optional(v.array(v.string())),
        min_image_number: v.optional(v.string()),
        spender_committee_org_type: v.optional(
          v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        recipient_committee_id: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByPurpose: t.procedure
    .input(
      v.object({
        purpose: v.optional(v.array(v.string())),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByRecipient: t.procedure
    .input(
      v.object({
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        recipient_name: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByRecipientId: t.procedure
    .input(
      v.object({
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        recipient_id: v.optional(v.array(v.string())),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBEfile: t.procedure
    .input(
      v.object({
        disbursement_description: v.optional(v.array(v.string())),
        max_amount: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), '-disbursement_date'),
        sort_hide_null: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        recipient_state: v.optional(v.array(v.string())),
        recipient_city: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        image_number: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBSubId: t.procedure
    .input(
      v.object({
        disbursement_description: v.optional(v.array(v.string())),
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        image_number: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        last_disbursement_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        line_number: v.optional(v.string()),
        spender_committee_designation: v.optional(
          v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
        ),
        last_disbursement_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        last_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        spender_committee_type: v.optional(
          v.array(
            v.picklist([
              '',
              'C',
              'D',
              'E',
              'H',
              'I',
              'N',
              'O',
              'P',
              'Q',
              'S',
              'U',
              'V',
              'W',
              'X',
              'Y',
              'Z',
            ]),
          ),
        ),
        sort: v.optional(v.string(), '-disbursement_date'),
        two_year_transaction_period: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        disbursement_purpose_category: v.optional(v.array(v.string())),
        recipient_name: v.optional(v.array(v.string())),
        recipient_state: v.optional(v.array(v.string())),
        recipient_city: v.optional(v.array(v.string())),
        min_image_number: v.optional(v.string()),
        spender_committee_org_type: v.optional(
          v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        recipient_committee_id: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sub_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleC: t.procedure
    .input(
      v.object({
        min_incurred_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        candidate_name: v.optional(v.array(v.string())),
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        sort_nulls_last: v.optional(v.boolean(), true),
        sort_hide_null: v.optional(v.boolean(), false),
        line_number: v.optional(v.string()),
        max_incurred_date: v.optional(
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
        last_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        loan_source_name: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort: v.optional(v.string(), '-incurred_date'),
        max_payment_to_date: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        min_payment_to_date: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_image_number: v.optional(v.string()),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleCSubId: t.procedure
    .input(
      v.object({
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort_null_only: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string()),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sub_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleD: t.procedure
    .input(
      v.object({
        creditor_debtor_name: v.optional(v.array(v.string())),
        max_image_number: v.optional(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        max_amount_outstanding_beginning: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        min_payment_period: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        max_amount_incurred: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        nature_of_debt: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_amount_outstanding_close: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        candidate_id: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        min_amount_outstanding_close: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        max_payment_period: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        min_image_number: v.optional(v.string()),
        min_amount_incurred: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        sort: v.optional(v.string(), 'load_date'),
        min_amount_outstanding_beginning: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleDSubId: t.procedure
    .input(
      v.object({
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort_null_only: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), 'load_date'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sub_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleE: t.procedure
    .input(
      v.object({
        max_dissemination_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        payee_name: v.optional(v.array(v.string())),
        q_spender: v.optional(v.array(v.string())),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        last_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        min_dissemination_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        candidate_office_state: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        filing_form: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        min_filing_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        support_oppose_indicator: v.optional(v.array(v.picklist(['S', 'O']))),
        candidate_office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        is_notice: v.optional(v.array(v.boolean())),
        line_number: v.optional(v.string()),
        last_expenditure_amount: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        last_expenditure_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        candidate_id: v.optional(v.array(v.string())),
        last_office_total_ytd: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        last_support_oppose_indicator: v.optional(v.string()),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        candidate_party: v.optional(v.array(v.string())),
        committee_id: v.optional(v.array(v.string())),
        min_image_number: v.optional(v.string()),
        max_filing_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        candidate_office_district: v.optional(v.array(v.string())),
        min_amount: v.optional(v.string()),
        image_number: v.optional(v.array(v.string())),
        sort: v.optional(v.string(), '-expenditure_date'),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        most_recent: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleEByCandidate: t.procedure
    .input(
      v.object({
        office: v.optional(v.picklist(['house', 'senate', 'president'])),
        candidate_id: v.optional(v.array(v.string())),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.string()),
        state: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        support_oppose: v.optional(v.picklist(['S', 'O'])),
        election_full: v.optional(v.boolean(), true),
        committee_id: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleEEfile: t.procedure
    .input(
      v.object({
        spender_name: v.optional(v.array(v.string())),
        min_expenditure_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        max_dissemination_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        support_oppose_indicator: v.optional(v.array(v.picklist(['S', 'O']))),
        sort_hide_null: v.optional(v.boolean(), false),
        candidate_office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
        is_notice: v.optional(v.boolean()),
        payee_name: v.optional(v.array(v.string())),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        candidate_search: v.optional(v.array(v.string())),
        max_expenditure_amount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        min_dissemination_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        min_filed_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        candidate_id: v.optional(v.array(v.string())),
        candidate_office_state: v.optional(v.array(v.string())),
        max_filed_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        min_expenditure_amount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        committee_id: v.optional(v.array(v.string())),
        candidate_party: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        max_expenditure_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        filing_form: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        candidate_office_district: v.optional(v.array(v.string())),
        image_number: v.optional(v.array(v.string())),
        sort: v.optional(v.string(), '-expenditure_date'),
        most_recent: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleETotalsByCandidate: t.procedure
    .input(
      v.object({
        candidate_id: v.optional(v.array(v.string())),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleF: t.procedure
    .input(
      v.object({
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        line_number: v.optional(v.string()),
        payee_name: v.optional(v.array(v.string())),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        candidate_id: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_amount: v.optional(v.string()),
        min_image_number: v.optional(v.string()),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        sort: v.optional(v.string(), 'expenditure_date'),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleFSubId: t.procedure
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sub_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

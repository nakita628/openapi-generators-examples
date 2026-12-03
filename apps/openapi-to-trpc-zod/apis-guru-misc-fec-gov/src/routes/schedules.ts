import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedulesScheduleA: t.procedure
    .input(
      z.object({
        max_load_date: z.iso.date().exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        contributor_occupation: z.array(z.string()).exactOptional(),
        recipient_committee_designation: z
          .array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D']))
          .exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        is_individual: z.boolean().exactOptional(),
        line_number: z.string().exactOptional(),
        contributor_type: z.array(z.enum(['individual', 'committee'])).exactOptional(),
        recipient_committee_type: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        contributor_zip: z.array(z.string()).exactOptional(),
        contributor_city: z.array(z.string()).exactOptional(),
        last_index: z.int32().exactOptional(),
        last_contribution_receipt_amount: z.float32().exactOptional(),
        contributor_id: z.array(z.string()).exactOptional(),
        recipient_committee_org_type: z
          .array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W']))
          .exactOptional(),
        contributor_state: z.array(z.string()).exactOptional(),
        sort: z.string().default('-contribution_receipt_date').exactOptional(),
        two_year_transaction_period: z.array(z.int32()).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        contributor_employer: z.array(z.string()).exactOptional(),
        min_load_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        last_contribution_receipt_date: z.iso.date().exactOptional(),
        min_image_number: z.string().exactOptional(),
        contributor_name: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByEmployer: t.procedure
    .input(
      z.object({
        employer: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByOccupation: t.procedure
    .input(
      z.object({
        occupation: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleABySize: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        size: z
          .array(
            z.union([
              z.literal(0),
              z.literal(200),
              z.literal(500),
              z.literal(1000),
              z.literal(2000),
            ]),
          )
          .exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleABySizeByCandidate: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        cycle: z.array(z.int32()),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByState: t.procedure
    .input(
      z.object({
        hide_null: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-total').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateByCandidate: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        cycle: z.array(z.int32()),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateByCandidateTotals: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        cycle: z.array(z.int32()),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByStateTotals: t.procedure
    .input(
      z.object({
        committee_type: z.array(z.string()).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('cycle').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAByZip: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        zip: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleAEfile: t.procedure
    .input(
      z.object({
        max_amount: z.string().exactOptional(),
        contributor_occupation: z.array(z.string()).exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        line_number: z.string().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        contributor_city: z.array(z.string()).exactOptional(),
        contributor_state: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.string().default('-contribution_receipt_date').exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        contributor_employer: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        contributor_name: z.array(z.string()).exactOptional(),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleASubId: t.procedure
    .input(
      z.object({
        max_load_date: z.iso.date().exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        contributor_occupation: z.array(z.string()).exactOptional(),
        recipient_committee_designation: z
          .array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D']))
          .exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        is_individual: z.boolean().exactOptional(),
        line_number: z.string().exactOptional(),
        contributor_type: z.array(z.enum(['individual', 'committee'])).exactOptional(),
        recipient_committee_type: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        contributor_zip: z.array(z.string()).exactOptional(),
        contributor_city: z.array(z.string()).exactOptional(),
        last_index: z.int32().exactOptional(),
        last_contribution_receipt_amount: z.float32().exactOptional(),
        contributor_id: z.array(z.string()).exactOptional(),
        recipient_committee_org_type: z
          .array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W']))
          .exactOptional(),
        contributor_state: z.array(z.string()).exactOptional(),
        sort: z.string().default('-contribution_receipt_date').exactOptional(),
        two_year_transaction_period: z.array(z.int32()).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        contributor_employer: z.array(z.string()).exactOptional(),
        min_load_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        last_contribution_receipt_date: z.iso.date().exactOptional(),
        min_image_number: z.string().exactOptional(),
        contributor_name: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        sub_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleB: t.procedure
    .input(
      z.object({
        disbursement_description: z.array(z.string()).exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        last_disbursement_date: z.iso.date().exactOptional(),
        line_number: z.string().exactOptional(),
        spender_committee_designation: z
          .array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D']))
          .exactOptional(),
        last_disbursement_amount: z.float32().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        last_index: z.int32().exactOptional(),
        spender_committee_type: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        sort: z.string().default('-disbursement_date').exactOptional(),
        two_year_transaction_period: z.array(z.int32()).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        disbursement_purpose_category: z.array(z.string()).exactOptional(),
        recipient_name: z.array(z.string()).exactOptional(),
        recipient_state: z.array(z.string()).exactOptional(),
        recipient_city: z.array(z.string()).exactOptional(),
        min_image_number: z.string().exactOptional(),
        spender_committee_org_type: z
          .array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W']))
          .exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        recipient_committee_id: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByPurpose: t.procedure
    .input(
      z.object({
        purpose: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByRecipient: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        recipient_name: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBByRecipientId: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        recipient_id: z.array(z.string()).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBEfile: t.procedure
    .input(
      z.object({
        disbursement_description: z.array(z.string()).exactOptional(),
        max_amount: z.string().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-disbursement_date').exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        recipient_state: z.array(z.string()).exactOptional(),
        recipient_city: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleBSubId: t.procedure
    .input(
      z.object({
        disbursement_description: z.array(z.string()).exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        last_disbursement_date: z.iso.date().exactOptional(),
        line_number: z.string().exactOptional(),
        spender_committee_designation: z
          .array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D']))
          .exactOptional(),
        last_disbursement_amount: z.float32().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        last_index: z.int32().exactOptional(),
        spender_committee_type: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        sort: z.string().default('-disbursement_date').exactOptional(),
        two_year_transaction_period: z.array(z.int32()).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        disbursement_purpose_category: z.array(z.string()).exactOptional(),
        recipient_name: z.array(z.string()).exactOptional(),
        recipient_state: z.array(z.string()).exactOptional(),
        recipient_city: z.array(z.string()).exactOptional(),
        min_image_number: z.string().exactOptional(),
        spender_committee_org_type: z
          .array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W']))
          .exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        recipient_committee_id: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        sub_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleC: t.procedure
    .input(
      z.object({
        min_incurred_date: z.iso.date().exactOptional(),
        candidate_name: z.array(z.string()).exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.boolean().default(true).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        line_number: z.string().exactOptional(),
        max_incurred_date: z.iso.date().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        last_index: z.int32().exactOptional(),
        loan_source_name: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.string().default('-incurred_date').exactOptional(),
        max_payment_to_date: z.int32().exactOptional(),
        min_payment_to_date: z.int32().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleCSubId: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z.int32().default(1).exactOptional(),
        sub_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleD: t.procedure
    .input(
      z.object({
        creditor_debtor_name: z.array(z.string()).exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        max_amount_outstanding_beginning: z.float32().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        min_payment_period: z.float32().exactOptional(),
        max_amount_incurred: z.float32().exactOptional(),
        nature_of_debt: z.string().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_amount_outstanding_close: z.float32().exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        min_amount_outstanding_close: z.float32().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        max_payment_period: z.float32().exactOptional(),
        min_image_number: z.string().exactOptional(),
        min_amount_incurred: z.float32().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort: z.string().default('load_date').exactOptional(),
        min_amount_outstanding_beginning: z.float32().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleDSubId: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().default('load_date').exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z.int32().default(1).exactOptional(),
        sub_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleE: t.procedure
    .input(
      z.object({
        max_dissemination_date: z.iso.date().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        payee_name: z.array(z.string()).exactOptional(),
        q_spender: z.array(z.string()).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        last_index: z.int32().exactOptional(),
        min_dissemination_date: z.iso.date().exactOptional(),
        candidate_office_state: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        filing_form: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        min_filing_date: z.iso.date().exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        support_oppose_indicator: z.array(z.enum(['S', 'O'])).exactOptional(),
        candidate_office: z.array(z.enum(['', 'H', 'S', 'P'])).exactOptional(),
        is_notice: z.array(z.boolean()).exactOptional(),
        line_number: z.string().exactOptional(),
        last_expenditure_amount: z.float32().exactOptional(),
        last_expenditure_date: z.iso.date().exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        last_office_total_ytd: z.float32().exactOptional(),
        last_support_oppose_indicator: z.string().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        candidate_party: z.array(z.string()).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        min_image_number: z.string().exactOptional(),
        max_filing_date: z.iso.date().exactOptional(),
        candidate_office_district: z.array(z.string()).exactOptional(),
        min_amount: z.string().exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort: z.string().default('-expenditure_date').exactOptional(),
        max_date: z.iso.date().exactOptional(),
        most_recent: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleEByCandidate: t.procedure
    .input(
      z.object({
        office: z.enum(['house', 'senate', 'president']).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.string().exactOptional(),
        state: z.string().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        support_oppose: z.enum(['S', 'O']).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleEEfile: t.procedure
    .input(
      z.object({
        spender_name: z.array(z.string()).exactOptional(),
        min_expenditure_date: z.iso.date().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        max_dissemination_date: z.iso.date().exactOptional(),
        support_oppose_indicator: z.array(z.enum(['S', 'O'])).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        candidate_office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
        is_notice: z.boolean().exactOptional(),
        payee_name: z.array(z.string()).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        candidate_search: z.array(z.string()).exactOptional(),
        max_expenditure_amount: z.int32().exactOptional(),
        min_dissemination_date: z.iso.date().exactOptional(),
        min_filed_date: z.iso.date().exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        candidate_office_state: z.array(z.string()).exactOptional(),
        max_filed_date: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_expenditure_amount: z.int32().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        candidate_party: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        max_expenditure_date: z.iso.date().exactOptional(),
        filing_form: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        candidate_office_district: z.array(z.string()).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort: z.string().default('-expenditure_date').exactOptional(),
        most_recent: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleETotalsByCandidate: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleF: t.procedure
    .input(
      z.object({
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        line_number: z.string().exactOptional(),
        payee_name: z.array(z.string()).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_amount: z.string().exactOptional(),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort: z.string().default('expenditure_date').exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchedulesScheduleFSubId: t.procedure
    .input(
      z.object({
        per_page: z.int32().default(20).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z.int32().default(1).exactOptional(),
        sub_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

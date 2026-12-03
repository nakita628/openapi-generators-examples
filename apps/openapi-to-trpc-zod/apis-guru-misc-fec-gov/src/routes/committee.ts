import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommitteeCommitteeId: t.procedure
    .input(
      z.object({
        designation: z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])).exactOptional(),
        committee_type: z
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
        page: z.int32().default(1).exactOptional(),
        filing_frequency: z
          .array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T']))
          .exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        year: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        organization_type: z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidates: t.procedure
    .input(
      z.object({
        office: z.array(z.enum(['', 'H', 'S', 'P'])).exactOptional(),
        candidate_status: z.array(z.enum(['', 'C', 'F', 'N', 'P'])).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        year: z.string().exactOptional(),
        name: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        federal_funds_flag: z.boolean().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        has_raised_funds: z.boolean().exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        incumbent_challenge: z.array(z.enum(['', 'I', 'C', 'O'])).exactOptional(),
        party: z.array(z.string()).exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistory: t.procedure
    .input(
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-two_year_period').exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistoryCycle: t.procedure
    .input(
      z.object({
        api_key: z.string().default('DEMO_KEY'),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-two_year_period').exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        committee_id: z.string(),
        cycle: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdFilings: t.procedure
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
        committee_type: z.string().exactOptional(),
        beginning_image_number: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.array(z.string()).default(['-receipt_date']).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_receipt_date: z.iso.date().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        q_filer: z.array(z.string()).exactOptional(),
        report_type: z.array(z.string()).exactOptional(),
        party: z.array(z.string()).exactOptional(),
        most_recent: z.boolean().exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistory: t.procedure
    .input(
      z.object({
        designation: z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistoryCycle: t.procedure
    .input(
      z.object({
        designation: z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
        committee_id: z.string(),
        cycle: z.int32(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdReports: t.procedure
    .input(
      z.object({
        min_debts_owed_amount: z.string().exactOptional(),
        max_disbursements_amount: z.string().exactOptional(),
        max_total_contributions: z.string().exactOptional(),
        max_debts_owed_expenditures: z.string().exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        year: z.array(z.int32()).exactOptional(),
        max_receipts_amount: z.string().exactOptional(),
        max_cash_on_hand_end_period_amount: z.string().exactOptional(),
        is_amended: z.boolean().exactOptional(),
        min_disbursements_amount: z.string().exactOptional(),
        max_party_coordinated_expenditures: z.string().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_independent_expenditures: z.string().exactOptional(),
        min_receipts_amount: z.string().exactOptional(),
        min_party_coordinated_expenditures: z.string().exactOptional(),
        candidate_id: z.string().exactOptional(),
        beginning_image_number: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        type: z.array(z.string()).exactOptional(),
        sort: z.array(z.string()).default(['-coverage_end_date']).exactOptional(),
        min_total_contributions: z.string().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_cash_on_hand_end_period_amount: z.string().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        min_independent_expenditures: z.string().exactOptional(),
        report_type: z.array(z.string()).exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdTotals: t.procedure
    .input(
      z.object({
        cycle: z.array(z.int32()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z.int32().default(1).exactOptional(),
        committee_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

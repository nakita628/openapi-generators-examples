import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const candidatesRouter = t.router({
  getCandidates: t.procedure
    .input(
      z.object({
        office: z.array(z.enum(['', 'H', 'S', 'P'])).exactOptional(),
        candidate_status: z.array(z.enum(['', 'C', 'F', 'N', 'P'])).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        year: z.string().exactOptional(),
        state: z.array(z.string()).exactOptional(),
        name: z.array(z.string()).exactOptional(),
        is_active_candidate: z.boolean().exactOptional(),
        q: z.array(z.string()).exactOptional(),
        federal_funds_flag: z.boolean().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        min_first_file_date: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        has_raised_funds: z.boolean().exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        incumbent_challenge: z.array(z.enum(['', 'I', 'C', 'O'])).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        max_first_file_date: z.iso.date().exactOptional(),
        party: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesSearch: t.procedure
    .input(
      z.object({
        office: z.array(z.enum(['', 'H', 'S', 'P'])).exactOptional(),
        candidate_status: z.array(z.enum(['', 'C', 'F', 'N', 'P'])).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        year: z.string().exactOptional(),
        state: z.array(z.string()).exactOptional(),
        name: z.array(z.string()).exactOptional(),
        is_active_candidate: z.boolean().exactOptional(),
        q: z.array(z.string()).exactOptional(),
        federal_funds_flag: z.boolean().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        min_first_file_date: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        has_raised_funds: z.boolean().exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        incumbent_challenge: z.array(z.enum(['', 'I', 'C', 'O'])).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        max_first_file_date: z.iso.date().exactOptional(),
        party: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotals: t.procedure
    .input(
      z.object({
        office: z.array(z.enum(['', 'H', 'S', 'P'])).exactOptional(),
        min_receipts: z.string().exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        max_receipts: z.string().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        max_debts_owed_by_committee: z.string().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        min_debts_owed_by_committee: z.string().exactOptional(),
        is_active_candidate: z.boolean().exactOptional(),
        q: z.array(z.string()).exactOptional(),
        federal_funds_flag: z.boolean().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_cash_on_hand_end_period: z.string().exactOptional(),
        max_disbursements: z.string().exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        has_raised_funds: z.boolean().exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        min_cash_on_hand_end_period: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        party: z.array(z.string()).exactOptional(),
        min_disbursements: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsAggregates: t.procedure
    .input(
      z.object({
        office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        min_election_cycle: z.int32().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        is_active_candidate: z.boolean().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_election_cycle: z.int32().exactOptional(),
        aggregate_by: z
          .enum(['office', 'office-state', 'office-state-district', 'office-party'])
          .exactOptional(),
        page: z.int32().default(1).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.array(z.string()).default(['-election_year']).exactOptional(),
        party: z.enum(['', 'DEM', 'REP', 'OTHER']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOffice: t.procedure
    .input(
      z.object({
        office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_election_cycle: z.int32().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        is_active_candidate: z.boolean().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_election_cycle: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOfficeByParty: t.procedure
    .input(
      z.object({
        office: z.enum(['', 'H', 'S', 'P']).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        is_active_candidate: z.boolean().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

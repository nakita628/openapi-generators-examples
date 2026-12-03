import { os } from '@orpc/server'
import * as z from 'zod'

export const getPresidentialContributionsByCandidate = os
  .route({
    method: 'GET',
    path: '/presidential/contributions/by_candidate/',
    tags: ['presidential'],
    description:
      "\nNet receipts per candidate.\n\nFilter with `contributor_state='US'` for national totals\n",
  })
  .input(
    z.object({
      contributor_state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().default('-net_receipts').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresidentialContributionsBySize = os
  .route({
    method: 'GET',
    path: '/presidential/contributions/by_size/',
    tags: ['presidential'],
    description:
      '\nContribution receipts by size per candidate.\n\nFilter by candidate_id, election_year and/or size\n',
  })
  .input(
    z.object({
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      size: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([
                z.literal(0),
                z.literal(200),
                z.literal(500),
                z.literal(1000),
                z.literal(2000),
              ]),
            ),
          ),
        )
        .exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().default('size').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresidentialContributionsByState = os
  .route({
    method: 'GET',
    path: '/presidential/contributions/by_state/',
    tags: ['presidential'],
    description:
      '\nContribution receipts by state per candidate.\n\nFilter by candidate_id and/or election_year\n',
  })
  .input(
    z.object({
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().default('-contribution_receipt_amount').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresidentialCoverageEndDate = os
  .route({
    method: 'GET',
    path: '/presidential/coverage_end_date/',
    tags: ['presidential'],
    description:
      '\nCoverage end date per candidate.\n\nFilter by candidate_id and/or election_year\n',
  })
  .input(
    z.object({
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().default('candidate_id').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresidentialFinancialSummary = os
  .route({
    method: 'GET',
    path: '/presidential/financial_summary/',
    tags: ['presidential'],
    description:
      '\nFinancial summary per candidate.\n\nFilter by candidate_id and/or election_year\n',
  })
  .input(
    z.object({
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_year: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().default('-net_receipts').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

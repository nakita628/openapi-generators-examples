import { os } from '@orpc/server'
import * as z from 'zod'

export const getCommunicationCosts = os
  .route({
    method: 'GET',
    path: '/communication_costs/',
    tags: ['communication cost'],
    description:
      '\n52 U.S.C. 30118 allows "communications by a corporation to its stockholders and executive or administrative personnel and their families or by a labor organization to its members and their families on any subject," including the express advocacy of the election or defeat of any Federal candidate.  The costs of such communications must be reported to the Federal Election Commission under certain circumstances.\n',
  })
  .input(
    z.object({
      max_amount: z.string().exactOptional(),
      max_image_number: z.string().exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      support_oppose_indicator: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['S', 'O'])),
        )
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      line_number: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      min_date: z.iso.date().exactOptional(),
      committee_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      min_amount: z.string().exactOptional(),
      min_image_number: z.string().exactOptional(),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      image_number: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      max_date: z.iso.date().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationCostsAggregates = os
  .route({
    method: 'GET',
    path: '/communication_costs/aggregates/',
    tags: ['communication cost'],
    description: 'Communication cost aggregated by candidate ID and committee ID.',
  })
  .input(
    z.object({
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      cycle: z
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
      support_oppose_indicator: z.enum(['S', 'O']).exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      committee_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      sort: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationCostsByCandidate = os
  .route({
    method: 'GET',
    path: '/communication_costs/by_candidate/',
    tags: ['communication cost'],
    description: 'Communication cost aggregated by candidate ID and committee ID.',
  })
  .input(
    z.object({
      office: z.enum(['house', 'senate', 'president']).exactOptional(),
      candidate_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      cycle: z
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
      district: z.string().exactOptional(),
      state: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      support_oppose: z.enum(['S', 'O']).exactOptional(),
      election_full: z.stringbool().default(true).exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationCostsTotalsByCandidate = os
  .route({
    method: 'GET',
    path: '/communication_costs/totals/by_candidate/',
    tags: ['communication cost'],
    description:
      '\nTotal communications costs aggregated across committees on supported or opposed candidates by cycle or candidate election year.\n',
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
      cycle: z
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
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_full: z.stringbool().default(true).exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      sort_null_only: z.stringbool().default(false).exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const getElections = os
  .route({
    method: 'GET',
    path: '/elections/',
    tags: ['financial'],
    description:
      '\nLook at the top-level financial information for all candidates running for the same\noffice.\n\nChoose a 2-year cycle, and `house`, `senate` or `presidential`.\n\nIf you are looking for a Senate seat, you will need to select the state using a two-letter\nabbreviation.\n\nHouse races require state and a two-digit district number.\n\nSince this endpoint reflects financial information, it will only have candidates once they file\nfinancial reporting forms. Query the `/candidates` endpoint to retrieve an-up-to-date list of all the\ncandidates that filed to run for a particular seat.\n',
  })
  .input(
    z.object({
      office: z.enum(['house', 'senate', 'president']),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      district: z.string().exactOptional(),
      state: z.string().exactOptional(),
      cycle: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      election_full: z.stringbool().default(true).exactOptional(),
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
      sort: z.string().default('-total_receipts').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getElectionsSearch = os
  .route({
    method: 'GET',
    path: '/elections/search/',
    tags: ['financial'],
    description: '\nList elections by cycle, office, state, and district.\n',
  })
  .input(
    z.object({
      office: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['house', 'senate', 'president'])),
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
      district: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      zip: z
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
      state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort_hide_null: z.stringbool().default(false).exactOptional(),
      sort_nulls_last: z.stringbool().default(false).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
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
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default(['sort_order', 'district'])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getElectionsSummary = os
  .route({
    method: 'GET',
    path: '/elections/summary/',
    tags: ['financial'],
    description: '\nList elections by cycle, office, state, and district.\n',
  })
  .input(
    z.object({
      office: z.enum(['house', 'senate', 'president']),
      cycle: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      district: z.string().exactOptional(),
      state: z.string().exactOptional(),
      api_key: z.string().default('DEMO_KEY'),
      election_full: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

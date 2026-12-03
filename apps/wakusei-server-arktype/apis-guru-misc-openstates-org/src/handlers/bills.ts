import { os } from '@orpc/server'
import { type } from 'arktype'
import { BillIncludeSchema, BillListSchema, BillSchema, BillSortOptionSchema } from '../components'

export const getBills = os
  .route({
    method: 'GET',
    path: '/bills',
    tags: ['bills'],
    summary: 'Bills Search',
    description:
      'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
      'session?': type('string').describe('Filter by session identifier.'),
      'chamber?': type('string').describe('Filter by chamber of origination.'),
      'identifier?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter to only include bills with this identifier.'),
      'classification?': type('string').describe(
        'Filter by classification, e.g. bill or resolution',
      ),
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Filter by one or more subjects.'),
      'updated_since?': type('string').describe(
        'Filter to only include bills with updates since a given date.',
      ),
      'created_since?': type('string').describe(
        'Filter to only include bills created since a given date.',
      ),
      'action_since?': type('string').describe(
        'Filter to only include bills with an action since a given date.',
      ),
      'sort?': BillSortOptionSchema.describe('Desired sort order for bill results.'),
      'sponsor?': type('string').describe(
        'Filter to only include bills sponsored by a given name or person ID.',
      ),
      'sponsor_classification?': type('string').describe(
        'Filter matched sponsors to only include particular types of sponsorships.',
      ),
      'q?': type('string').describe('Filter by full text search term.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        )
        .describe('Additional information to include in response.'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'apikey?': type('string'),
    }),
  )
  .output(BillListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillsOcdBillOpenstatesBillId = os
  .route({
    method: 'GET',
    path: '/bills/ocd-bill/{openstates_bill_id}',
    tags: ['bills'],
    summary: 'Bill Detail By Id',
    description: 'Obtain bill information by internal ID in the format ocd-bill/*uuid*.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      openstates_bill_id: type('string'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillIncludeSchema).array(),
      ),
      'apikey?': type('string'),
    }),
  )
  .output(BillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillsJurisdictionSessionBillId = os
  .route({
    method: 'GET',
    path: '/bills/{jurisdiction}/{session}/{bill_id}',
    tags: ['bills'],
    summary: 'Bill Detail',
    description: 'Obtain bill information based on (state, session, bill_id).',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      jurisdiction: type('string'),
      session: type('string'),
      bill_id: type('string'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BillIncludeSchema).array(),
      ),
      'apikey?': type('string'),
    }),
  )
  .output(BillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

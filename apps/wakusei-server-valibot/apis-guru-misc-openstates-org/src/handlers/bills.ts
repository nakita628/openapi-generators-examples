import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jurisdiction: v.optional(
        v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
      ),
      session: v.optional(v.pipe(v.string(), v.description('Filter by session identifier.'))),
      chamber: v.optional(v.pipe(v.string(), v.description('Filter by chamber of origination.'))),
      identifier: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
          v.description('Filter to only include bills with this identifier.'),
        ),
      ),
      classification: v.optional(
        v.pipe(v.string(), v.description('Filter by classification, e.g. bill or resolution')),
      ),
      subject: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
          v.description('Filter by one or more subjects.'),
        ),
      ),
      updated_since: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter to only include bills with updates since a given date.'),
        ),
      ),
      created_since: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter to only include bills created since a given date.'),
        ),
      ),
      action_since: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter to only include bills with an action since a given date.'),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(BillSortOptionSchema, 'updated_desc'),
          v.description('Desired sort order for bill results.'),
        ),
      ),
      sponsor: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter to only include bills sponsored by a given name or person ID.'),
        ),
      ),
      sponsor_classification: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filter matched sponsors to only include particular types of sponsorships.',
          ),
        ),
      ),
      q: v.optional(v.pipe(v.string(), v.description('Filter by full text search term.'))),
      include: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(BillIncludeSchema),
            ),
            [],
          ),
          v.description('Additional information to include in response.'),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      apikey: v.optional(v.string()),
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
    v.object({
      openstates_bill_id: v.string(),
      include: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BillIncludeSchema),
          ),
          [],
        ),
      ),
      apikey: v.optional(v.string()),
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
    v.object({
      jurisdiction: v.string(),
      session: v.string(),
      bill_id: v.string(),
      include: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(BillIncludeSchema),
          ),
          [],
        ),
      ),
      apikey: v.optional(v.string()),
    }),
  )
  .output(BillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jurisdiction: z
        .string()
        .meta({ description: 'Filter by jurisdiction name or ID.' })
        .exactOptional(),
      session: z.string().meta({ description: 'Filter by session identifier.' }).exactOptional(),
      chamber: z
        .string()
        .meta({ description: 'Filter by chamber of origination.' })
        .exactOptional(),
      identifier: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .meta({ description: 'Filter to only include bills with this identifier.' })
        .exactOptional(),
      classification: z
        .string()
        .meta({ description: 'Filter by classification, e.g. bill or resolution' })
        .exactOptional(),
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .meta({ description: 'Filter by one or more subjects.' })
        .exactOptional(),
      updated_since: z
        .string()
        .meta({ description: 'Filter to only include bills with updates since a given date.' })
        .exactOptional(),
      created_since: z
        .string()
        .meta({ description: 'Filter to only include bills created since a given date.' })
        .exactOptional(),
      action_since: z
        .string()
        .meta({ description: 'Filter to only include bills with an action since a given date.' })
        .exactOptional(),
      sort: BillSortOptionSchema.default('updated_desc')
        .meta({ description: 'Desired sort order for bill results.' })
        .exactOptional(),
      sponsor: z
        .string()
        .meta({
          description: 'Filter to only include bills sponsored by a given name or person ID.',
        })
        .exactOptional(),
      sponsor_classification: z
        .string()
        .meta({
          description: 'Filter matched sponsors to only include particular types of sponsorships.',
        })
        .exactOptional(),
      q: z.string().meta({ description: 'Filter by full text search term.' }).exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional information to include in response.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      apikey: z.string().exactOptional(),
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
    z.object({
      openstates_bill_id: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillIncludeSchema),
        )
        .default([])
        .exactOptional(),
      apikey: z.string().exactOptional(),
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
    z.object({
      jurisdiction: z.string(),
      session: z.string(),
      bill_id: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BillIncludeSchema),
        )
        .default([])
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  )
  .output(BillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { SummariesSchema } from '../components'

export const getSummaries = os
  .route({
    method: 'GET',
    path: '/summaries',
    tags: ['summaries'],
    summary: 'Returns a list of summaries sorted by date of last update.',
    description: 'Returns a list of summaries sorted by date of last update.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(SummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSummariesCongress = os
  .route({
    method: 'GET',
    path: '/summaries/{congress}',
    tags: ['summaries'],
    summary: 'Returns a list of summaries filtered by congress, sorted by date of last update.',
    description: 'Returns a list of summaries filtered by congress, sorted by date of last update.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(SummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSummariesCongressBillType = os
  .route({
    method: 'GET',
    path: '/summaries/{congress}/{billType}',
    tags: ['summaries'],
    summary:
      'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
    description:
      'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      congress: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(119),
      ),
      billType: z.enum(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fromDateTime: z.string().exactOptional(),
      toDateTime: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(SummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

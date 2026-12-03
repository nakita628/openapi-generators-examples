import { os } from '@orpc/server'
import * as z from 'zod'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

export const getDataGa = os
  .route({
    method: 'GET',
    path: '/data/ga',
    tags: ['data'],
    description: 'Returns Analytics data for a view (profile).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ids: z.string(),
      'start-date': z.string(),
      'end-date': z.string(),
      metrics: z.string(),
      dimensions: z.string().exactOptional(),
      filters: z.string().exactOptional(),
      'include-empty-rows': z.stringbool().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      output: z.enum(['dataTable', 'json']).exactOptional(),
      samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
      segment: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
  )
  .output(GaDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataMcf = os
  .route({
    method: 'GET',
    path: '/data/mcf',
    tags: ['data'],
    description: 'Returns Analytics Multi-Channel Funnels data for a view (profile).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ids: z.string(),
      'start-date': z.string(),
      'end-date': z.string(),
      metrics: z.string(),
      dimensions: z.string().exactOptional(),
      filters: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
      sort: z.string().exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
  )
  .output(McfDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataRealtime = os
  .route({
    method: 'GET',
    path: '/data/realtime',
    tags: ['data'],
    description: 'Returns real time data for a view (profile).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ids: z.string(),
      metrics: z.string(),
      dimensions: z.string().exactOptional(),
      filters: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(RealtimeDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

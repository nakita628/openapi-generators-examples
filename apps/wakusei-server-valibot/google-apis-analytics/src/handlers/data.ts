import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      ids: v.string(),
      'start-date': v.string(),
      'end-date': v.string(),
      metrics: v.string(),
      dimensions: v.optional(v.string()),
      filters: v.optional(v.string()),
      'include-empty-rows': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      output: v.optional(v.picklist(['dataTable', 'json'])),
      samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
      segment: v.optional(v.string()),
      sort: v.optional(v.string()),
      'start-index': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      ids: v.string(),
      'start-date': v.string(),
      'end-date': v.string(),
      metrics: v.string(),
      dimensions: v.optional(v.string()),
      filters: v.optional(v.string()),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
      sort: v.optional(v.string()),
      'start-index': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      ids: v.string(),
      metrics: v.string(),
      dimensions: v.optional(v.string()),
      filters: v.optional(v.string()),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(RealtimeDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

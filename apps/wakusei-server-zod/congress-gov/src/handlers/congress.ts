import { os } from '@orpc/server'
import * as z from 'zod'
import { CongressesSchema } from '../components'

export const getCongress = os
  .route({
    method: 'GET',
    path: '/congress',
    tags: ['congress'],
    summary: 'Returns a list of congresses and congressional sessions.',
    description: 'Returns a list of congresses and congressional sessions.',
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
    }),
  )
  .output(CongressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCongressCongress = os
  .route({
    method: 'GET',
    path: '/congress/{congress}',
    tags: ['congress'],
    summary: 'Returns a list of congresses and congressional sessions.',
    description: 'Returns a list of congresses and congressional sessions.',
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
    }),
  )
  .output(CongressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCongressCurrent = os
  .route({
    method: 'GET',
    path: '/congress/current',
    tags: ['congress'],
    summary: 'Returns a list of congresses and congressional sessions.',
    description: 'Returns a list of congresses and congressional sessions.',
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
    }),
  )
  .output(CongressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

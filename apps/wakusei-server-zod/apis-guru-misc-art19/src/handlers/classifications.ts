import { os } from '@orpc/server'
import * as z from 'zod'

export const getClassifications = os
  .route({
    method: 'GET',
    path: '/classifications',
    tags: ['Classification'],
    summary: 'Get a list of classifications',
    successDescription: 'Success',
  })
  .input(
    z.object({
      'ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      type: z
        .enum(['AlternateFeedType', 'Genre', 'Industry', 'Language', 'MediaRating'])
        .exactOptional(),
      q: z.string().exactOptional(),
      is_country: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['created_at', 'updated_at', 'value'])),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationsId = os
  .route({
    method: 'GET',
    path: '/classifications/{id}',
    tags: ['Classification'],
    summary: 'Get a specific classification',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

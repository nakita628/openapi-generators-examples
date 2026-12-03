import { os } from '@orpc/server'
import * as z from 'zod'
import { MovieSchema } from '../components'

export const getReviewsSearchJson = os
  .route({ method: 'GET', path: '/reviews/search.json', successDescription: 'An array of Movies' })
  .input(
    z.object({
      query: z.string().exactOptional(),
      'critics-pick': z.enum(['Y', 'N']).exactOptional(),
      reviewer: z.string().exactOptional(),
      'publication-date': z.string().exactOptional(),
      'opening-date': z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      order: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z.array(MovieSchema).exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewsResourceTypeJson = os
  .route({
    method: 'GET',
    path: '/reviews/{resource-type}.json',
    successDescription: 'An array of Movies',
  })
  .input(
    z.object({
      'resource-type': z.enum(['all', 'picks']),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      order: z
        .enum(['by-title', 'by-publication-date', 'by-opening-date'])
        .default('by-publication-date')
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z.array(MovieSchema).exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

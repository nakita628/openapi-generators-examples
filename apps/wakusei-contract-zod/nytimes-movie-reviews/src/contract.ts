import { oc } from '@orpc/contract'
import * as z from 'zod'
import { CriticSchema, MovieSchema } from './components'

export const contract = {
  getCriticsResourceTypeJson: oc
    .route({
      method: 'GET',
      path: '/critics/{resource-type}.json',
      successDescription: 'An array of Movie Critics',
    })
    .input(z.object({ 'resource-type': z.string() }))
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(CriticSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getReviewsSearchJson: oc
    .route({
      method: 'GET',
      path: '/reviews/search.json',
      successDescription: 'An array of Movies',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        'critics-pick': z.enum(['Y', 'N']).exactOptional(),
        reviewer: z.string().exactOptional(),
        'publication-date': z.string().exactOptional(),
        'opening-date': z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getReviewsResourceTypeJson: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
}

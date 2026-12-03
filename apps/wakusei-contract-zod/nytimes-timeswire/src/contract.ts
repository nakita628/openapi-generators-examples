import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ArticleSchema } from './components'

export const contract = {
  getContentJson: oc
    .route({ method: 'GET', path: '/content.json', successDescription: 'An array of Articles' })
    .input(z.object({ url: z.string() }))
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ArticleSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getContentSourceSectionJson: oc
    .route({
      method: 'GET',
      path: '/content/{source}/{section}.json',
      successDescription: 'An array of Articles',
    })
    .input(
      z.object({
        source: z.enum(['all', 'nyt', 'iht']),
        section: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ArticleSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getContentSourceSectionTimePeriodJson: oc
    .route({
      method: 'GET',
      path: '/content/{source}/{section}/{time-period}.json',
      successDescription: 'An array of Articles',
    })
    .input(
      z.object({
        source: z.enum(['all', 'nyt', 'iht']),
        section: z.string(),
        'time-period': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ArticleSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
}

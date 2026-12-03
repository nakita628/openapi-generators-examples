import { oc } from '@orpc/contract'
import * as z from 'zod'
import { FieldSchema, OrganicResultSchema, ScrapeResultSchema } from './components'

export const contract = {
  getSearchV1Fields: oc
    .route({
      method: 'GET',
      path: '/search/v1/fields',
      description: 'Fields that can be requested',
      successDescription: 'Fields that can be requested',
    })
    .input(z.object({ callback: z.string().exactOptional() }))
    .output(z.array(FieldSchema)),
  getSearchV1Organic: oc
    .route({
      method: 'GET',
      path: '/search/v1/organic',
      description: 'Return relevance-based results from search queries\n',
      successDescription: 'Organic Search API. Returns results in descending relevance order',
    })
    .input(
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(1000)
          .exactOptional(),
        total_only: z.stringbool().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .output(OrganicResultSchema),
  getSearchV1Scrape: oc
    .route({
      method: 'GET',
      path: '/search/v1/scrape',
      description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
      successDescription: 'Scaping API',
    })
    .input(
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        sort: z.string().min(5).max(250).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        total_only: z.stringbool().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    )
    .output(ScrapeResultSchema),
}

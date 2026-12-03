import { os } from '@orpc/server'
import * as v from 'valibot'
import { FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

export const getSearchV1Fields = os
  .route({
    method: 'GET',
    path: '/search/v1/fields',
    description: 'Fields that can be requested',
    successDescription: 'Fields that can be requested',
  })
  .input(v.object({ callback: v.optional(v.string()) }))
  .output(v.array(FieldSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchV1Organic = os
  .route({
    method: 'GET',
    path: '/search/v1/organic',
    description: 'Return relevance-based results from search queries\n',
    successDescription: 'Organic Search API. Returns results in descending relevance order',
  })
  .input(
    v.object({
      q: v.optional(v.string()),
      field: v.optional(
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)), 'identifier'),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      total_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      callback: v.optional(v.string()),
    }),
  )
  .output(OrganicResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchV1Scrape = os
  .route({
    method: 'GET',
    path: '/search/v1/scrape',
    description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
    successDescription: 'Scaping API',
  })
  .input(
    v.object({
      q: v.optional(v.string()),
      field: v.optional(
        v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)), 'identifier'),
      ),
      sort: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250))),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      cursor: v.optional(v.string()),
      total_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      callback: v.optional(v.string()),
    }),
  )
  .output(ScrapeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

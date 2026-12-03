import { os } from '@orpc/server'
import * as v from 'valibot'
import { SolrResponseSchema } from '../components'

export const getSelect = os
  .route({
    method: 'GET',
    path: '/select',
    tags: ['Search'],
    summary: 'Apache Solr powered search',
    description:
      'GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.',
    successDescription: 'Query performed successfully',
  })
  .input(
    v.object({
      q: v.optional(v.string()),
      fq: v.optional(v.string()),
      fl: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      rows: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      wt: v.optional(v.optional(v.picklist(['json', 'xml', 'csv']), 'xml')),
    }),
  )
  .output(SolrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelect = os
  .route({
    method: 'POST',
    path: '/select',
    tags: ['Search'],
    summary: 'Apache Solr powered search',
    description:
      'POST is more complex to use, but also allows for much for complex and lengthy queries.',
    successDescription: 'Query performed successfully',
  })
  .input(
    v.object({
      wt: v.optional(v.optional(v.picklist(['json', 'xml']), 'xml')),
      facet: v.optional(v.object({})),
      params: v.optional(
        v.partial(v.object({ fl: v.array(v.string()), rows: v.pipe(v.number(), v.integer()) })),
      ),
    }),
  )
  .output(SolrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

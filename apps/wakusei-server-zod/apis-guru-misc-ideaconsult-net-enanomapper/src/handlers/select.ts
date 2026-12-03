import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      q: z.string().exactOptional(),
      fq: z.string().exactOptional(),
      fl: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      wt: z.enum(['json', 'xml', 'csv']).default('xml').exactOptional(),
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
    z.object({
      wt: z.enum(['json', 'xml']).default('xml').exactOptional(),
      facet: z.object({}).exactOptional(),
      params: z
        .object({ fl: z.array(z.string()).exactOptional(), rows: z.int().exactOptional() })
        .exactOptional(),
    }),
  )
  .output(SolrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

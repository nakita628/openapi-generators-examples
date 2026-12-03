import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'q?': type('string'),
      'fq?': type('string'),
      'fl?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wt?': type("'json' | 'xml' | 'csv'"),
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
    type({
      'wt?': type("'json' | 'xml'"),
      'facet?': type({}),
      'params?': type({ 'fl?': 'string[]', 'rows?': 'number.integer' }),
    }),
  )
  .output(SolrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

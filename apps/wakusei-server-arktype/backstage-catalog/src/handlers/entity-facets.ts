import { os } from '@orpc/server'
import { type } from 'arktype'
import { EntityFacetsResponseSchema, JsonObjectSchema } from '../components'

export const getEntityFacets = os
  .route({
    method: 'GET',
    path: '/entity-facets',
    tags: ['Entity'],
    description: 'Get all entity facets that match the given filters.',
    successDescription: 'Ok',
  })
  .input(
    type({
      facet: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(EntityFacetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntityFacets = os
  .route({
    method: 'POST',
    path: '/entity-facets',
    tags: ['Entity'],
    description: 'Get entity facets using predicate-based filters.',
    successDescription: 'Ok',
  })
  .input(type({ facets: 'string[]', 'query?': JsonObjectSchema }))
  .output(EntityFacetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

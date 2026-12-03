import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      facet: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ facets: v.array(v.string()), query: v.optional(JsonObjectSchema) }))
  .output(EntityFacetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

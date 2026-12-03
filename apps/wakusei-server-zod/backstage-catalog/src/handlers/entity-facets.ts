import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      facet: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .input(z.object({ facets: z.array(z.string()), query: JsonObjectSchema.exactOptional() }))
  .output(EntityFacetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

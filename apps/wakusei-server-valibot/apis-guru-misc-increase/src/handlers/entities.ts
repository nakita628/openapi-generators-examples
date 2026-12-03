import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

export const getEntities = os
  .route({
    method: 'GET',
    path: '/entities',
    summary: 'List Entities',
    successDescription: 'Entity List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
    }),
  )
  .output(EntityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntities = os
  .route({
    method: 'POST',
    path: '/entities',
    summary: 'Create an Entity',
    successDescription: 'Entity',
  })
  .input(CreateAnEntityParametersSchema)
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesEntityId = os
  .route({
    method: 'GET',
    path: '/entities/{entity_id}',
    summary: 'Retrieve an Entity',
    successDescription: 'Entity',
  })
  .input(
    v.object({
      entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
    }),
  )
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntitiesEntityIdSupplementalDocuments = os
  .route({
    method: 'POST',
    path: '/entities/{entity_id}/supplemental_documents',
    summary: 'Create a supplemental document for an Entity',
    successDescription: 'Entity',
  })
  .input(
    v.object({
      entity_id: v.pipe(v.string(), v.description('The identifier of the Entity to retrieve.')),
      file_id: v.pipe(
        v.string(),
        v.description('The identifier of the File containing the document.'),
      ),
    }),
  )
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

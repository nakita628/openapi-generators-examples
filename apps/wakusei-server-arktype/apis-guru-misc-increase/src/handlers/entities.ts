import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

export const getEntities = os
  .route({
    method: 'GET',
    path: '/entities',
    summary: 'List Entities',
    successDescription: 'Entity List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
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
  .input(type({ entity_id: type('string').describe('The identifier of the Entity to retrieve.') }))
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
    type({
      entity_id: type('string').describe('The identifier of the Entity to retrieve.'),
      file_id: type('string').describe('The identifier of the File containing the document.'),
    }),
  )
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

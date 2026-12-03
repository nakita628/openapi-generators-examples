import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

export const getEntities = os
  .route({
    method: 'GET',
    path: '/entities',
    summary: 'List Entities',
    successDescription: 'Entity List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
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
    z.object({
      entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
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
    z.object({
      entity_id: z.string().meta({ description: 'The identifier of the Entity to retrieve.' }),
      file_id: z
        .string()
        .meta({ description: 'The identifier of the File containing the document.' }),
    }),
  )
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

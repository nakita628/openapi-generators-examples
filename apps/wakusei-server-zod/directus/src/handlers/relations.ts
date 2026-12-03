import { os } from '@orpc/server'
import * as z from 'zod'
import { RelationsSchema } from '../components'

export const getRelations = os
  .route({
    method: 'GET',
    path: '/relations',
    tags: ['Relations'],
    summary: 'List Relations',
    description: 'List the relations.',
    successDescription: 'Successful request',
  })
  .output(z.object({ data: z.array(RelationsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRelations = os
  .route({
    method: 'POST',
    path: '/relations',
    tags: ['Relations'],
    summary: 'Create a Relation',
    description: 'Create a new relation.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      collection_many: z
        .string()
        .meta({
          description: 'Collection that has the field that holds the foreign key.',
          examples: ['articles'],
        })
        .exactOptional(),
      collection_one: z
        .string()
        .meta({
          description: 'Collection on the _one_ side of the relationship.',
          examples: ['authors'],
        })
        .exactOptional(),
      field_many: z
        .string()
        .meta({
          description: 'Foreign key. Field that holds the primary key of the related collection.',
          examples: ['author'],
        })
        .exactOptional(),
      field_one: z
        .string()
        .meta({
          description: 'Alias column that serves as the _one_ side of the relationship.',
          examples: ['books'],
        })
        .exactOptional(),
      junction_field: z
        .string()
        .meta({
          description:
            'Field on the junction table that holds the primary key of the related collection.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RelationsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationsId = os
  .route({
    method: 'GET',
    path: '/relations/{id}',
    tags: ['Relations'],
    summary: 'Retrieve a Relation',
    description: 'Retrieve a single relation by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: RelationsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRelationsId = os
  .route({
    method: 'DELETE',
    path: '/relations/{id}',
    tags: ['Relations'],
    summary: 'Delete a Relation',
    description: 'Delete an existing relation.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRelationsId = os
  .route({
    method: 'PATCH',
    path: '/relations/{id}',
    tags: ['Relations'],
    summary: 'Update a Relation',
    description: 'Update an existing relation',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      collection_many: z
        .string()
        .meta({ description: 'Collection that has the field that holds the foreign key.' })
        .exactOptional(),
      collection_one: z
        .string()
        .meta({ description: 'Collection on the _one_ side of the relationship.' })
        .exactOptional(),
      field_many: z
        .string()
        .meta({
          description: 'Foreign key. Field that holds the primary key of the related collection.',
        })
        .exactOptional(),
      field_one: z
        .string()
        .meta({
          description: 'Alias column that serves as the _one_ side of the relationship.',
          examples: ['books'],
        })
        .exactOptional(),
      junction_field: z
        .string()
        .meta({
          description:
            'Field on the junction table that holds the primary key of the related collection.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RelationsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

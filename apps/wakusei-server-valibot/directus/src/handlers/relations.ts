import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: v.array(RelationsSchema) })))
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
    v.partial(
      v.object({
        collection_many: v.pipe(
          v.string(),
          v.description('Collection that has the field that holds the foreign key.'),
          v.metadata({ examples: ['articles'] }),
        ),
        collection_one: v.pipe(
          v.string(),
          v.description('Collection on the _one_ side of the relationship.'),
          v.metadata({ examples: ['authors'] }),
        ),
        field_many: v.pipe(
          v.string(),
          v.description('Foreign key. Field that holds the primary key of the related collection.'),
          v.metadata({ examples: ['author'] }),
        ),
        field_one: v.pipe(
          v.string(),
          v.description('Alias column that serves as the _one_ side of the relationship.'),
          v.metadata({ examples: ['books'] }),
        ),
        junction_field: v.pipe(
          v.string(),
          v.description(
            'Field on the junction table that holds the primary key of the related collection.',
          ),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: RelationsSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: RelationsSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      collection_many: v.optional(
        v.pipe(
          v.string(),
          v.description('Collection that has the field that holds the foreign key.'),
        ),
      ),
      collection_one: v.optional(
        v.pipe(v.string(), v.description('Collection on the _one_ side of the relationship.')),
      ),
      field_many: v.optional(
        v.pipe(
          v.string(),
          v.description('Foreign key. Field that holds the primary key of the related collection.'),
        ),
      ),
      field_one: v.optional(
        v.pipe(
          v.string(),
          v.description('Alias column that serves as the _one_ side of the relationship.'),
          v.metadata({ examples: ['books'] }),
        ),
      ),
      junction_field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Field on the junction table that holds the primary key of the related collection.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: RelationsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

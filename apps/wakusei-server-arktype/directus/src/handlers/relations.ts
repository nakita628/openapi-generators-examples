import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ 'data?': type(RelationsSchema).array() }))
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
    type({
      'collection_many?': type('string').describe(
        'Collection that has the field that holds the foreign key.',
      ),
      'collection_one?': type('string').describe(
        'Collection on the _one_ side of the relationship.',
      ),
      'field_many?': type('string').describe(
        'Foreign key. Field that holds the primary key of the related collection.',
      ),
      'field_one?': type('string').describe(
        'Alias column that serves as the _one_ side of the relationship.',
      ),
      'junction_field?': type('string').describe(
        'Field on the junction table that holds the primary key of the related collection.',
      ),
    }),
  )
  .output(type({ 'data?': RelationsSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': RelationsSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'collection_many?': type('string').describe(
        'Collection that has the field that holds the foreign key.',
      ),
      'collection_one?': type('string').describe(
        'Collection on the _one_ side of the relationship.',
      ),
      'field_many?': type('string').describe(
        'Foreign key. Field that holds the primary key of the related collection.',
      ),
      'field_one?': type('string').describe(
        'Alias column that serves as the _one_ side of the relationship.',
      ),
      'junction_field?': type('string').describe(
        'Field on the junction table that holds the primary key of the related collection.',
      ),
    }),
  )
  .output(type({ 'data?': RelationsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

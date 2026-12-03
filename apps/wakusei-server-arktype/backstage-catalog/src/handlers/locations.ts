import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EntitySchema,
  JsonObjectSchema,
  LocationSchema,
  LocationsQueryResponseSchema,
} from '../components'

export const getLocations = os
  .route({
    method: 'GET',
    path: '/locations',
    tags: ['Locations'],
    description: 'Get all locations',
    successDescription: 'Ok',
  })
  .output(type(type({ data: LocationSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocations = os
  .route({
    method: 'POST',
    path: '/locations',
    tags: ['Locations'],
    description: 'Create a location for a given target.',
    successStatus: 201,
  })
  .input(
    type({
      'dryRun?': type('string'),
      'onConflict?': type("'refresh' | 'reject'"),
      target: type('string'),
      type: type('string'),
    }),
  )
  .output(
    type({ 'exists?': 'boolean', entities: type(EntitySchema).array(), location: LocationSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsByQuery = os
  .route({
    method: 'POST',
    path: '/locations/by-query',
    tags: ['Locations'],
    description: 'Query for locations',
    successDescription: 'Ok',
  })
  .input(type({ 'cursor?': 'string', 'limit?': 'number', 'query?': JsonObjectSchema }))
  .output(LocationsQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsId = os
  .route({
    method: 'GET',
    path: '/locations/{id}',
    tags: ['Locations'],
    description: 'Get a location by id.',
    successDescription: 'Ok',
  })
  .input(type({ id: type('string') }))
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocationsId = os
  .route({
    method: 'PUT',
    path: '/locations/{id}',
    tags: ['Locations'],
    description: 'Update the type and target of an existing location by id.',
    successDescription: 'Ok',
  })
  .input(type({ id: type('string'), type: type('string'), target: type('string') }))
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationsId = os
  .route({
    method: 'DELETE',
    path: '/locations/{id}',
    tags: ['Locations'],
    description: 'Delete a location by id.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsByEntityKindNamespaceName = os
  .route({
    method: 'GET',
    path: '/locations/by-entity/{kind}/{namespace}/{name}',
    tags: ['Locations'],
    description: 'Get a location for entity.',
    successDescription: 'Ok',
  })
  .input(type({ kind: type('string'), namespace: type('string'), name: type('string') }))
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

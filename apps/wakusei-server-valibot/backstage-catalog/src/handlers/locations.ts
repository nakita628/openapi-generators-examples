import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(v.object({ data: LocationSchema })))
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
    v.object({
      dryRun: v.optional(v.string()),
      onConflict: v.optional(v.picklist(['refresh', 'reject'])),
      target: v.string(),
      type: v.string(),
    }),
  )
  .output(
    v.object({
      exists: v.optional(v.boolean()),
      entities: v.array(EntitySchema),
      location: LocationSchema,
    }),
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
  .input(v.partial(v.object({ cursor: v.string(), limit: v.number(), query: JsonObjectSchema })))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), type: v.string(), target: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsByEntityKindNamespaceName = os
  .route({
    method: 'GET',
    path: '/locations/by-entity/{kind}/{namespace}/{name}',
    tags: ['Locations'],
    description: 'Get a location for entity.',
    successDescription: 'Ok',
  })
  .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

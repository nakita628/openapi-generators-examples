import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(z.object({ data: LocationSchema })))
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
    z.object({
      dryRun: z.string().exactOptional(),
      onConflict: z.enum(['refresh', 'reject']).exactOptional(),
      target: z.string(),
      type: z.string(),
    }),
  )
  .output(
    z.object({
      exists: z.boolean().exactOptional(),
      entities: z.array(EntitySchema),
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
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z.number().exactOptional(),
      query: JsonObjectSchema.exactOptional(),
    }),
  )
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), type: z.string(), target: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsByEntityKindNamespaceName = os
  .route({
    method: 'GET',
    path: '/locations/by-entity/{kind}/{namespace}/{name}',
    tags: ['Locations'],
    description: 'Get a location for entity.',
    successDescription: 'Ok',
  })
  .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

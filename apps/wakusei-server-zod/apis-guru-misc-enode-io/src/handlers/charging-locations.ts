import { os } from '@orpc/server'
import * as z from 'zod'

export const getChargingLocations = os
  .route({
    method: 'GET',
    path: '/charging-locations',
    tags: ['Charging Locations'],
    summary: 'List Charging Locations',
    description: 'Returns a list of Charging Locations registered to the User',
    successDescription: 'Successful',
  })
  .output(z.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChargingLocations = os
  .route({
    method: 'POST',
    path: '/charging-locations',
    tags: ['Charging Locations'],
    summary: 'Create Charging Location',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .meta({
          description: 'Charging Location ID',
          examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
          readOnly: true,
        }),
      latitude: z
        .number()
        .meta({ description: 'Latitude in degrees', examples: [59.911491] })
        .exactOptional(),
      longitude: z
        .number()
        .meta({ description: 'Longitude in degrees', examples: [10.757933] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'User-supplied name for the Charging Location', examples: ['Home'] })
        .exactOptional(),
    }),
  )
  .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChargingLocationsChargingLocationId = os
  .route({
    method: 'GET',
    path: '/charging-locations/{chargingLocationId}',
    tags: ['Charging Locations'],
    summary: 'Get Charging Location',
    successDescription: 'Successful',
  })
  .input(z.object({ chargingLocationId: z.string() }))
  .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChargingLocationsChargingLocationId = os
  .route({
    method: 'PUT',
    path: '/charging-locations/{chargingLocationId}',
    tags: ['Charging Locations'],
    summary: 'Update Charging Location',
    description: 'Updates a charging location with new configuration',
    successDescription: 'Successful',
  })
  .input(z.object({ chargingLocationId: z.string() }))
  .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChargingLocationsChargingLocationId = os
  .route({
    method: 'DELETE',
    path: '/charging-locations/{chargingLocationId}',
    tags: ['Charging Locations'],
    summary: 'Delete Charging Location',
    description: 'Delete a Charging Location',
    successStatus: 204,
  })
  .input(z.object({ chargingLocationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

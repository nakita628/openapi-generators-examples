import { os } from '@orpc/server'
import { type } from 'arktype'

export const getChargingLocations = os
  .route({
    method: 'GET',
    path: '/charging-locations',
    tags: ['Charging Locations'],
    summary: 'List Charging Locations',
    description: 'Returns a list of Charging Locations registered to the User',
    successDescription: 'Successful',
  })
  .output(type(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema).array())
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
    type({
      id: type('string.uuid').describe('Charging Location ID'),
      'latitude?': type('number').describe('Latitude in degrees'),
      'longitude?': type('number').describe('Longitude in degrees'),
      'name?': type('string').describe('User-supplied name for the Charging Location'),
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
  .input(type({ chargingLocationId: type('string') }))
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
  .input(type({ chargingLocationId: type('string') }))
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
  .input(type({ chargingLocationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

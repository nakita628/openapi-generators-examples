import { os } from '@orpc/server'
import * as v from 'valibot'

export const getChargingLocations = os
  .route({
    method: 'GET',
    path: '/charging-locations',
    tags: ['Charging Locations'],
    summary: 'List Charging Locations',
    description: 'Returns a list of Charging Locations registered to the User',
    successDescription: 'Successful',
  })
  .output(v.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema))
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Charging Location ID'),
        v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'], readOnly: true }),
      ),
      latitude: v.optional(
        v.pipe(
          v.number(),
          v.description('Latitude in degrees'),
          v.metadata({ examples: [59.911491] }),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.number(),
          v.description('Longitude in degrees'),
          v.metadata({ examples: [10.757933] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('User-supplied name for the Charging Location'),
          v.metadata({ examples: ['Home'] }),
        ),
      ),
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
  .input(v.object({ chargingLocationId: v.string() }))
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
  .input(v.object({ chargingLocationId: v.string() }))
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
  .input(v.object({ chargingLocationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

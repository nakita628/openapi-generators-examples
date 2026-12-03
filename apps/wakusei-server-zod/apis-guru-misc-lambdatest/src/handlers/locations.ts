import { os } from '@orpc/server'
import { LocationsSchema } from '../components'

export const getLocations = os
  .route({
    method: 'GET',
    path: '/locations',
    tags: ['Get Locations'],
    summary: 'Fetch Locations',
    description: 'Fetch list of available Geolocations',
    successDescription: 'successful operation',
  })
  .output(LocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

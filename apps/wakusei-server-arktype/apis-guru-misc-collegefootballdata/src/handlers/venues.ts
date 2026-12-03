import { os } from '@orpc/server'
import { type } from 'arktype'
import { VenueSchema } from '../components'

export const getVenues = os
  .route({
    method: 'GET',
    path: '/venues',
    tags: ['venues'],
    summary: 'Arena and venue information',
    description: 'Venues',
    successDescription: 'successful operation',
  })
  .output(type(VenueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

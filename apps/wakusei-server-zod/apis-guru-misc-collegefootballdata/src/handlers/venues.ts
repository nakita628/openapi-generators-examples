import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(VenueSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

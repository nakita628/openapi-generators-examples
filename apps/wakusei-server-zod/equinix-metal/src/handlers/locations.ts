import { os } from '@orpc/server'
import * as z from 'zod'
import { MetroListSchema, MetroSchema } from '../components'

export const getLocationsMetros = os
  .route({
    method: 'GET',
    path: '/locations/metros',
    tags: ['Metros'],
    summary: 'Retrieve all metros',
    description: 'Provides a listing of available metros',
    successDescription: 'ok',
  })
  .output(MetroListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsMetrosId = os
  .route({
    method: 'GET',
    path: '/locations/metros/{id}',
    tags: ['Metros'],
    summary: "Retrieve a specific Metro's details",
    description: 'Show the details for a metro, including name, code, and country.',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .output(MetroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

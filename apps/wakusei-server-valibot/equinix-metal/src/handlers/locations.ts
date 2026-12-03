import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MetroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

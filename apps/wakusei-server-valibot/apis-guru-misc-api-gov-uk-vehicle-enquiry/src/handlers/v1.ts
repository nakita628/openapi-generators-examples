import { os } from '@orpc/server'
import { VehicleRequestSchema, VehicleSchema } from '../components'

export const postV1Vehicles = os
  .route({
    method: 'POST',
    path: '/v1/vehicles',
    tags: ['vehicle'],
    summary: 'Get vehicle details by registration number',
    description: 'Returns vehicle details based on registration number',
    successDescription: 'Successful response',
  })
  .input(VehicleRequestSchema)
  .output(VehicleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

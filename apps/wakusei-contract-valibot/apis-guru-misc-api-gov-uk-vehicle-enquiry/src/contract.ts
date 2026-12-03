import { oc } from '@orpc/contract'
import { VehicleRequestSchema, VehicleSchema } from './components'

export const contract = {
  postV1Vehicles: oc
    .route({
      method: 'POST',
      path: '/v1/vehicles',
      tags: ['vehicle'],
      summary: 'Get vehicle details by registration number',
      description: 'Returns vehicle details based on registration number',
      successDescription: 'Successful response',
    })
    .input(VehicleRequestSchema)
    .output(VehicleSchema),
}

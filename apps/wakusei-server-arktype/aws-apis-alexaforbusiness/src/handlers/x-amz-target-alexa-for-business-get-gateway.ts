import { os } from '@orpc/server'
import { GetGatewayRequestSchema, GetGatewayResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetGateway = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetGateway',
    description: 'Retrieves the details of a gateway.',
    successDescription: 'Success',
  })
  .input(GetGatewayRequestSchema)
  .output(GetGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { GetGatewayGroupRequestSchema, GetGatewayGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetGatewayGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
    description: 'Retrieves the details of a gateway group.',
    successDescription: 'Success',
  })
  .input(GetGatewayGroupRequestSchema)
  .output(GetGatewayGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

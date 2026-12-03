import { os } from '@orpc/server'
import { CreateGatewayGroupRequestSchema, CreateGatewayGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateGatewayGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
    description: 'Creates a gateway group with the specified details.',
    successDescription: 'Success',
  })
  .input(CreateGatewayGroupRequestSchema)
  .output(CreateGatewayGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

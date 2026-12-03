import { os } from '@orpc/server'
import { DeleteGatewayGroupRequestSchema, DeleteGatewayGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteGatewayGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
    description: 'Deletes a gateway group.',
    successDescription: 'Success',
  })
  .input(DeleteGatewayGroupRequestSchema)
  .output(DeleteGatewayGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

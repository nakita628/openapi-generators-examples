import { os } from '@orpc/server'
import { UpdateGatewayRequestSchema, UpdateGatewayResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateGateway = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
    description:
      'Updates the details of a gateway. If any optional field is not provided, the existing corresponding value is left unmodified.',
    successDescription: 'Success',
  })
  .input(UpdateGatewayRequestSchema)
  .output(UpdateGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

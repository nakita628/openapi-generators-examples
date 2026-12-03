import { os } from '@orpc/server'
import { UpdateGatewayGroupRequestSchema, UpdateGatewayGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateGatewayGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
    description:
      'Updates the details of a gateway group. If any optional field is not provided, the existing corresponding value is left unmodified.',
    successDescription: 'Success',
  })
  .input(UpdateGatewayGroupRequestSchema)
  .output(UpdateGatewayGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

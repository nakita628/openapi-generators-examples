import { os } from '@orpc/server'
import {
  UpdateGatewayInformationInputSchema,
  UpdateGatewayInformationOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateGatewayInformation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
    description:
      "<p>Updates a gateway's metadata, which includes the gateway's name and time zone. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p> <note> <p>For gateways activated after September 2, 2015, the gateway's ARN contains the gateway ID rather than the gateway name. However, changing the name of the gateway has no effect on the gateway's ARN.</p> </note>",
    successDescription: 'Success',
  })
  .input(UpdateGatewayInformationInputSchema)
  .output(UpdateGatewayInformationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

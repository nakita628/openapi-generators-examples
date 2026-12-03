import { os } from '@orpc/server'
import { ActivateGatewayInputSchema, ActivateGatewayOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ActivateGateway = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ActivateGateway',
    description:
      '<p>Activates the gateway you previously deployed on your host. In the activation process, you specify information such as the Amazon Web Services Region that you want to use for storing snapshots or tapes, the time zone for scheduled snapshots the gateway snapshot schedule window, an activation key, and a name for your gateway. The activation process also associates your gateway with your account. For more information, see <a>UpdateGatewayInformation</a>.</p> <note> <p>You must turn on the gateway VM before you can activate your gateway.</p> </note>',
    successDescription: 'Success',
  })
  .input(ActivateGatewayInputSchema)
  .output(ActivateGatewayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

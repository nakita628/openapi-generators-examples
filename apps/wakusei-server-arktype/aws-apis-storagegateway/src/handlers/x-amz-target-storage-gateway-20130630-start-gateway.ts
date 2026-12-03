import { os } from '@orpc/server'
import { StartGatewayInputSchema, StartGatewayOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630StartGateway = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.StartGateway',
    description:
      "<p>Starts a gateway that you previously shut down (see <a>ShutdownGateway</a>). After the gateway starts, you can then make other API calls, your applications can read from or write to the gateway's storage volumes and you will be able to take snapshot backups.</p> <note> <p>When you make a request, you will get a 200 OK success response immediately. However, it might take some time for the gateway to be ready. You should call <a>DescribeGatewayInformation</a> and check the status before making any additional API calls. For more information, see <a>ActivateGateway</a>.</p> </note> <p>To specify which gateway to start, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
    successDescription: 'Success',
  })
  .input(StartGatewayInputSchema)
  .output(StartGatewayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

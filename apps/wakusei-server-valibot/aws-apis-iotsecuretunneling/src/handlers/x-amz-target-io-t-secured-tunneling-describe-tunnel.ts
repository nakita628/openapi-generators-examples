import { os } from '@orpc/server'
import { DescribeTunnelRequestSchema, DescribeTunnelResponseSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingDescribeTunnel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
    description:
      '<p>Gets information about a tunnel identified by the unique tunnel id.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeTunnel</a> action.</p>',
    successDescription: 'Success',
  })
  .input(DescribeTunnelRequestSchema)
  .output(DescribeTunnelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

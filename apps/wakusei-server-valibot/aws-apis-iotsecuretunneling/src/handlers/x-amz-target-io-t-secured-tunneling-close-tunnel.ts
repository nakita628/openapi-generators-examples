import { os } from '@orpc/server'
import { CloseTunnelRequestSchema, CloseTunnelResponseSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingCloseTunnel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
    description:
      '<p>Closes a tunnel identified by the unique tunnel id. When a <code>CloseTunnel</code> request is received, we close the WebSocket connections between the client and proxy server so no data can be transmitted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CloseTunnel</a> action.</p>',
    successDescription: 'Success',
  })
  .input(CloseTunnelRequestSchema)
  .output(CloseTunnelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

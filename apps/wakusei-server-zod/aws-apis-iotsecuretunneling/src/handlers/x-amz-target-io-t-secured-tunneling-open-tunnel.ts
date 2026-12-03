import { os } from '@orpc/server'
import { OpenTunnelRequestSchema, OpenTunnelResponseSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingOpenTunnel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
    description:
      '<p>Creates a new tunnel, and returns two client access tokens for clients to use to connect to the IoT Secure Tunneling proxy server.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">OpenTunnel</a> action.</p>',
    successDescription: 'Success',
  })
  .input(OpenTunnelRequestSchema)
  .output(OpenTunnelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

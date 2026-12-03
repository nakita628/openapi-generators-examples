import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTunnelsResponseSchema, ThingNameSchema } from '../components'

export const postXAmzTargetIoTSecuredTunnelingListTunnels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
    description:
      '<p>List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in descending order, newer tunnels will be listed before older tunnels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTunnels</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      thingName: v.optional(
        v.intersect([
          ThingNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the IoT thing associated with the destination device.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListTunnelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

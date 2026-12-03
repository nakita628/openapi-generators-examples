import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CloseTunnelRequestSchema,
  CloseTunnelResponseSchema,
  DescribeTunnelRequestSchema,
  DescribeTunnelResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTunnelsResponseSchema,
  OpenTunnelRequestSchema,
  OpenTunnelResponseSchema,
  RotateTunnelAccessTokenRequestSchema,
  RotateTunnelAccessTokenResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  ThingNameSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetIoTSecuredTunnelingCloseTunnel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.CloseTunnel',
      description:
        '<p>Closes a tunnel identified by the unique tunnel id. When a <code>CloseTunnel</code> request is received, we close the WebSocket connections between the client and proxy server so no data can be transmitted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CloseTunnel</a> action.</p>',
      successDescription: 'Success',
    })
    .input(CloseTunnelRequestSchema)
    .output(CloseTunnelResponseSchema),
  postXAmzTargetIoTSecuredTunnelingDescribeTunnel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.DescribeTunnel',
      description:
        '<p>Gets information about a tunnel identified by the unique tunnel id.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeTunnel</a> action.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTunnelRequestSchema)
    .output(DescribeTunnelResponseSchema),
  postXAmzTargetIoTSecuredTunnelingListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.ListTagsForResource',
      description: 'Lists the tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetIoTSecuredTunnelingListTunnels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.ListTunnels',
      description:
        '<p>List all tunnels for an Amazon Web Services account. Tunnels are listed by creation time in descending order, newer tunnels will be listed before older tunnels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTunnels</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        thingName: z
          .intersection(
            ThingNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the IoT thing associated with the destination device.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTunnelsResponseSchema),
  postXAmzTargetIoTSecuredTunnelingOpenTunnel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.OpenTunnel',
      description:
        '<p>Creates a new tunnel, and returns two client access tokens for clients to use to connect to the IoT Secure Tunneling proxy server.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">OpenTunnel</a> action.</p>',
      successDescription: 'Success',
    })
    .input(OpenTunnelRequestSchema)
    .output(OpenTunnelResponseSchema),
  postXAmzTargetIoTSecuredTunnelingRotateTunnelAccessToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.RotateTunnelAccessToken',
      description:
        '<p>Revokes the current client access token (CAT) and returns new CAT for clients to use when reconnecting to secure tunneling to access the same tunnel.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RotateTunnelAccessToken</a> action.</p> <note> <p>Rotating the CAT doesn\'t extend the tunnel duration. For example, say the tunnel duration is 12 hours and the tunnel has already been open for 4 hours. When you rotate the access tokens, the new tokens that are generated can only be used for the remaining 8 hours.</p> </note>',
      successDescription: 'Success',
    })
    .input(RotateTunnelAccessTokenRequestSchema)
    .output(RotateTunnelAccessTokenResponseSchema),
  postXAmzTargetIoTSecuredTunnelingTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.TagResource',
      description: 'A resource tag.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetIoTSecuredTunnelingUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IoTSecuredTunneling.UntagResource',
      description: 'Removes a tag from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
}

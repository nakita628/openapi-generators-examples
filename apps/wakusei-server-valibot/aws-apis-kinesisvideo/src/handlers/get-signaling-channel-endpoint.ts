import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChannelRoleSchema,
  GetSignalingChannelEndpointOutputSchema,
  ListOfProtocolsSchema,
} from '../components'

export const postGetSignalingChannelEndpoint = os
  .route({
    method: 'POST',
    path: '/getSignalingChannelEndpoint',
    description:
      '<p>Provides an endpoint for the specified signaling channel to send and receive messages. This API uses the <code>SingleMasterChannelEndpointConfiguration</code> input parameter, which consists of the <code>Protocols</code> and <code>Role</code> properties.</p> <p> <code>Protocols</code> is used to determine the communication mechanism. For example, if you specify <code>WSS</code> as the protocol, this API produces a secure websocket endpoint. If you specify <code>HTTPS</code> as the protocol, this API generates an HTTPS endpoint. </p> <p> <code>Role</code> determines the messaging permissions. A <code>MASTER</code> role results in this API generating an endpoint that a client can use to communicate with any of the viewers on the channel. A <code>VIEWER</code> role results in this API generating an endpoint that a client can use to communicate only with a <code>MASTER</code>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ChannelARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
        ),
      ),
      SingleMasterChannelEndpointConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Protocols: v.intersect([
                ListOfProtocolsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
                  ),
                ),
              ]),
              Role: v.intersect([
                ChannelRoleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
          ),
        ),
      ),
    }),
  )
  .output(GetSignalingChannelEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

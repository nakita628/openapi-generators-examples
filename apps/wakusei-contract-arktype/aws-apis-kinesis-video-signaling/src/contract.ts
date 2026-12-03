import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  GetIceServerConfigResponseSchema,
  SendAlexaOfferToMasterResponseSchema,
} from './components'

export const contract = {
  postV1GetIceServerConfig: oc
    .route({
      method: 'POST',
      path: '/v1/get-ice-server-config',
      description:
        '<p>Gets the Interactive Connectivity Establishment (ICE) server configuration information, including URIs, username, and password which can be used to configure the WebRTC connection. The ICE component uses this configuration information to setup the WebRTC connection, including authenticating with the Traversal Using Relays around NAT (TURN) relay server. </p> <p>TURN is a protocol that is used to improve the connectivity of peer-to-peer applications. By providing a cloud-based relay service, TURN ensures that a connection can be established even when one or more peers are incapable of a direct peer-to-peer connection. For more information, see <a href="https://tools.ietf.org/html/draft-uberti-rtcweb-turn-rest-00">A REST API For Access To TURN Services</a>.</p> <p> You can invoke this API to establish a fallback mechanism in case either of the peers is unable to establish a direct peer-to-peer connection over a signaling channel. You must specify either a signaling channel ARN or the client ID in order to invoke this API.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ChannelARN: type('string')
          .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          ),
        'ClientId?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique identifier for the viewer. Must be unique within the signaling channel.',
          ),
        'Service?': type("'TURN'").describe(
          'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
        ),
        'Username?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('An optional user ID to be associated with the credentials.'),
      }),
    )
    .output(GetIceServerConfigResponseSchema),
  postV1SendAlexaOfferToMaster: oc
    .route({
      method: 'POST',
      path: '/v1/send-alexa-offer-to-master',
      description:
        'This API allows you to connect WebRTC-enabled devices with Alexa display devices. When invoked, it sends the Alexa Session Description Protocol (SDP) offer to the master peer. The offer is delivered as soon as the master is connected to the specified signaling channel. This API returns the SDP answer from the connected master. If the master is not connected to the signaling channel, redelivery requests are made until the message expires.',
      successDescription: 'Success',
    })
    .input(
      type({
        ChannelARN: type('string')
          .and(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          ),
        SenderClientId: type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The unique identifier for the sender client.'),
        MessagePayload: type('string')
          .and(/[a-zA-Z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The base64-encoded SDP offer content.'),
      }),
    )
    .output(SendAlexaOfferToMasterResponseSchema),
}

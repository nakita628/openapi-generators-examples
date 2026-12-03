import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetIceServerConfigResponseSchema,
  SendAlexaOfferToMasterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1GetIceServerConfig: t.procedure
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          ),
        ),
        ClientId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'Unique identifier for the viewer. Must be unique within the signaling channel.',
            ),
          ),
        ),
        Service: v.optional(
          v.pipe(
            v.literal('TURN'),
            v.description(
              'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
            ),
          ),
        ),
        Username: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('An optional user ID to be associated with the credentials.'),
          ),
        ),
      }),
    )
    .output(GetIceServerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SendAlexaOfferToMaster: t.procedure
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          ),
        ),
        SenderClientId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The unique identifier for the sender client.'),
        ),
        MessagePayload: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(10000),
          ),
          v.description('The base64-encoded SDP offer content.'),
        ),
      }),
    )
    .output(SendAlexaOfferToMasterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

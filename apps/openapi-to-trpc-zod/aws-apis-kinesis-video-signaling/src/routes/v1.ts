import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetIceServerConfigResponseSchema,
  SendAlexaOfferToMasterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1GetIceServerConfig: t.procedure
    .input(
      z.object({
        ChannelARN: z
          .string()
          .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          }),
        ClientId: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'Unique identifier for the viewer. Must be unique within the signaling channel.',
          })
          .exactOptional(),
        Service: z
          .literal('TURN')
          .meta({
            description:
              'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
          })
          .exactOptional(),
        Username: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({ description: 'An optional user ID to be associated with the credentials.' })
          .exactOptional(),
      }),
    )
    .output(GetIceServerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SendAlexaOfferToMaster: t.procedure
    .input(
      z.object({
        ChannelARN: z
          .string()
          .regex(/arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          }),
        SenderClientId: z
          .string()
          .regex(/[a-zA-Z0-9_.-]+/)
          .min(1)
          .max(256)
          .meta({ description: 'The unique identifier for the sender client.' }),
        MessagePayload: z
          .string()
          .regex(/[a-zA-Z0-9+\/=]+/)
          .min(1)
          .max(10000)
          .meta({ description: 'The base64-encoded SDP offer content.' }),
      }),
    )
    .output(SendAlexaOfferToMasterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChannelDetailsSchema,
  ExtrasSchema,
  MessageSchema,
  PresenceMessageSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        prefix: z.string().exactOptional(),
        by: z.enum(['value', 'id']).exactOptional(),
      }),
    )
    .output(z.xor([z.array(ChannelDetailsSchema), z.array(z.string())]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel_id: z.string(),
      }),
    )
    .output(ChannelDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdMessages: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel_id: z.string(),
        start: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      }),
    )
    .output(z.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdMessages: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel_id: z.string(),
        clientId: z
          .string()
          .meta({
            description:
              'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
          })
          .exactOptional(),
        connectionId: z
          .string()
          .meta({ description: 'The connection ID of the publisher of this message.' })
          .exactOptional(),
        data: z
          .string()
          .meta({ description: 'The string encoded payload, with the encoding specified below.' })
          .exactOptional(),
        encoding: z
          .string()
          .meta({
            description:
              'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
          })
          .exactOptional(),
        extras: ExtrasSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The event name, if provided.' }).exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ channel: z.string().exactOptional(), messageId: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresence: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel_id: z.string(),
        clientId: z.string().exactOptional(),
        connectionId: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
      }),
    )
    .output(z.array(PresenceMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresenceHistory: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel_id: z.string(),
        start: z.string().exactOptional(),
        limit: z.int().default(100).exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      }),
    )
    .output(z.array(PresenceMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

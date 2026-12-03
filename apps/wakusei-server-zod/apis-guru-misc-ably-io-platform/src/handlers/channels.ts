import { os } from '@orpc/server'
import * as z from 'zod'
import { ChannelDetailsSchema, ExtrasSchema, PresenceMessageSchema } from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    tags: ['Status'],
    summary: 'Enumerate all active channels of the application',
    description: 'Enumerate all active channels of the application',
  })
  .input(
    z.object({
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      prefix: z.string().exactOptional(),
      by: z.enum(['value', 'id']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}',
    tags: ['Status'],
    summary: 'Get metadata of a channel',
    description: 'Get metadata of a channel',
  })
  .input(
    z.object({
      channel_id: z.string(),
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
    }),
  )
  .output(ChannelDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdMessages = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/messages',
    tags: ['History'],
    summary: 'Get message history for a channel',
    description: 'Get message history for a channel',
  })
  .input(
    z.object({
      channel_id: z.string(),
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      start: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      end: z.string().default('now').exactOptional(),
      direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsChannelIdMessages = os
  .route({
    method: 'POST',
    path: '/channels/{channel_id}/messages',
    tags: ['Publishing'],
    summary: 'Publish a message to a channel',
    description: 'Publish a message to the specified channel',
    successStatus: 201,
  })
  .input(
    z.object({
      channel_id: z.string(),
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdPresence = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/presence',
    tags: ['Status'],
    summary: 'Get presence of a channel',
    description: 'Get presence on a channel',
  })
  .input(
    z.object({
      channel_id: z.string(),
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      clientId: z.string().exactOptional(),
      connectionId: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(PresenceMessageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdPresenceHistory = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/presence/history',
    tags: ['History'],
    summary: 'Get presence history of a channel',
    description: 'Get presence on a channel',
  })
  .input(
    z.object({
      channel_id: z.string(),
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      start: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      end: z.string().default('now').exactOptional(),
      direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

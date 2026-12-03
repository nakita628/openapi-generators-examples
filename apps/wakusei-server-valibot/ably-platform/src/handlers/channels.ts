import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChannelDetailsSchema, ExtrasSchema, PresenceMessageSchema } from '../components'

export const getChannelsChannelIdMessages = os
  .route({
    method: 'GET',
    path: '/channels/{channel_id}/messages',
    tags: ['History'],
    summary: 'Get message history for a channel',
    description: 'Get message history for a channel',
  })
  .input(
    v.object({
      channel_id: v.string(),
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      start: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      end: v.optional(v.optional(v.string(), 'now')),
      direction: v.optional(v.optional(v.picklist(['forwards', 'backwards']), 'backwards')),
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
    v.object({
      channel_id: v.string(),
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      name: v.optional(v.pipe(v.string(), v.description('The event name, if provided.'))),
      data: v.optional(
        v.pipe(
          v.string(),
          v.description('The string encoded payload, with the encoding specified below.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      encoding: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
          ),
        ),
      ),
      clientId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
          ),
        ),
      ),
      connectionId: v.optional(
        v.pipe(v.string(), v.description('The connection ID of the publisher of this message.')),
      ),
      extras: v.optional(ExtrasSchema),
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
    v.object({
      channel_id: v.string(),
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      clientId: v.optional(v.string()),
      connectionId: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.array(PresenceMessageSchema))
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
    v.object({
      channel_id: v.string(),
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      start: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      end: v.optional(v.optional(v.string(), 'now')),
      direction: v.optional(v.optional(v.picklist(['forwards', 'backwards']), 'backwards')),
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
    v.object({
      channel_id: v.string(),
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
    }),
  )
  .output(ChannelDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    tags: ['Status'],
    summary: 'Enumerate all active channels of the application',
    description: 'Enumerate all active channels of the application',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      prefix: v.optional(v.string()),
      by: v.optional(v.picklist(['value', 'id'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'prefix?': type('string'),
      'by?': type("'value' | 'id'"),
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
    type({ channel_id: type('string'), 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") }),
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
    type({
      channel_id: type('string'),
      'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
      'start?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': type('string'),
      'direction?': type("'forwards' | 'backwards'"),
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
    type({
      channel_id: type('string'),
      'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
      'clientId?': type('string').describe(
        'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
      ),
      'connectionId?': type('string').describe(
        'The connection ID of the publisher of this message.',
      ),
      'data?': type('string').describe(
        'The string encoded payload, with the encoding specified below.',
      ),
      'encoding?': type('string').describe(
        'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
      ),
      'extras?': ExtrasSchema,
      'id?': type('string').describe(
        'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
      ),
      'name?': type('string').describe('The event name, if provided.'),
      'timestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Timestamp when the message was received by the Ably, as milliseconds since the epoch.',
        ),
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
    type({
      channel_id: type('string'),
      'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
      'clientId?': type('string'),
      'connectionId?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PresenceMessageSchema).array())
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
    type({
      channel_id: type('string'),
      'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
      'start?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': type('string'),
      'direction?': type("'forwards' | 'backwards'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

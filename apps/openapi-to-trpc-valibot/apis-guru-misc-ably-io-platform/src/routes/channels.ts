import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        prefix: v.optional(v.string()),
        by: v.optional(v.picklist(['value', 'id'])),
      }),
    )
    .output(v.union([v.array(ChannelDetailsSchema), v.array(v.string())]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel_id: v.string(),
      }),
    )
    .output(ChannelDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdMessages: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel_id: v.string(),
        start: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        end: v.optional(v.string(), 'now'),
        direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
      }),
    )
    .output(v.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdMessages: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel_id: v.string(),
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
        data: v.optional(
          v.pipe(
            v.string(),
            v.description('The string encoded payload, with the encoding specified below.'),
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
        extras: v.optional(ExtrasSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The event name, if provided.'))),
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
      }),
    )
    .output(v.partial(v.object({ channel: v.string(), messageId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresence: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel_id: v.string(),
        clientId: v.optional(v.string()),
        connectionId: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .output(v.array(PresenceMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPresenceHistory: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel_id: v.string(),
        start: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        end: v.optional(v.string(), 'now'),
        direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
      }),
    )
    .output(v.array(PresenceMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

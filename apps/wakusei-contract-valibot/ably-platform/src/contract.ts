import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ChannelDetailsSchema,
  ExtrasSchema,
  PresenceMessageSchema,
  PushSchema,
  RecipientSchema,
} from './components'

export const contract = {
  getChannelsChannelIdMessages: oc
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
    ),
  postChannelsChannelIdMessages: oc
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
    ),
  getChannelsChannelIdPresence: oc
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
    .output(v.array(PresenceMessageSchema)),
  getChannelsChannelIdPresenceHistory: oc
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
    ),
  getChannelsChannelId: oc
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
    .output(ChannelDetailsSchema),
  getChannels: oc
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
    ),
  getPushDeviceRegistrations: oc
    .route({
      method: 'GET',
      path: '/push/deviceRegistrations',
      tags: ['Push'],
      summary: 'List devices registered for receiving push notifications',
      description: 'List of device details of devices registed for push notifications.',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        deviceId: v.optional(v.string()),
        clientId: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    ),
  postPushDeviceRegistrations: oc
    .route({
      method: 'POST',
      path: '/push/deviceRegistrations',
      tags: ['Push'],
      summary: 'Register a device for receiving push notifications',
      description:
        'Register a device’s details, including the information necessary to deliver push notifications to it. Requires "push-admin" capability.',
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier for the device generated by the device itself.'),
          ),
        ),
        clientId: v.optional(
          v.pipe(v.string(), v.description('Optional trusted client identifier for the device.')),
        ),
        formFactor: v.optional(
          v.pipe(
            v.picklist(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded']),
            v.description('Form factor of the push device.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(
            v.picklist(['ios', 'android', 'browser']),
            v.description('Platform of the push device.'),
          ),
        ),
        deviceSecret: v.optional(v.pipe(v.string(), v.description('Secret value for the device.'))),
        'push.recipient': v.optional(RecipientSchema),
        'push.state': v.optional(
          v.pipe(
            v.picklist(['Active', 'Failing', 'Failed']),
            v.description('the current state of the push device.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
  deletePushDeviceRegistrations: oc
    .route({
      method: 'DELETE',
      path: '/push/deviceRegistrations',
      tags: ['Push'],
      summary: 'Unregister matching devices for push notifications',
      description:
        'Unregisters devices. All their subscriptions for receiving push notifications through channels will also be deleted.',
      successStatus: 204,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        deviceId: v.optional(v.string()),
        clientId: v.optional(v.string()),
      }),
    ),
  getPushDeviceRegistrationsDeviceId: oc
    .route({
      method: 'GET',
      path: '/push/deviceRegistrations/{device_id}',
      tags: ['Push'],
      summary: 'Get a device registration',
      description: 'Get the full details of a device.',
    })
    .input(
      v.object({
        device_id: v.string(),
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  putPushDeviceRegistrationsDeviceId: oc
    .route({
      method: 'PUT',
      path: '/push/deviceRegistrations/{device_id}',
      tags: ['Push'],
      summary: 'Update a device registration',
      description:
        'Device registrations can be upserted (the existing registration is replaced entirely) with a PUT operation. Only clientId, metadata and push.recipient are mutable.',
    })
    .input(
      v.object({
        device_id: v.string(),
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier for the device generated by the device itself.'),
          ),
        ),
        clientId: v.optional(
          v.pipe(v.string(), v.description('Optional trusted client identifier for the device.')),
        ),
        formFactor: v.optional(
          v.pipe(
            v.picklist(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded']),
            v.description('Form factor of the push device.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(
            v.picklist(['ios', 'android', 'browser']),
            v.description('Platform of the push device.'),
          ),
        ),
        deviceSecret: v.optional(v.pipe(v.string(), v.description('Secret value for the device.'))),
        'push.recipient': v.optional(RecipientSchema),
        'push.state': v.optional(
          v.pipe(
            v.picklist(['Active', 'Failing', 'Failed']),
            v.description('the current state of the push device.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
  deletePushDeviceRegistrationsDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/push/deviceRegistrations/{device_id}',
      tags: ['Push'],
      summary: 'Unregister a single device for push notifications',
      description:
        'Unregisters a single device by its device ID. All its subscriptions for receiving push notifications through channels will also be deleted.',
      successStatus: 204,
    })
    .input(
      v.object({
        device_id: v.string(),
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  patchPushDeviceRegistrationsDeviceId: oc
    .route({
      method: 'PATCH',
      path: '/push/deviceRegistrations/{device_id}',
      tags: ['Push'],
      summary: 'Update a device registration',
      description:
        'Specific attributes of an existing registration can be updated. Only clientId, metadata and push.recipient are mutable.',
    })
    .input(
      v.object({
        device_id: v.string(),
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier for the device generated by the device itself.'),
          ),
        ),
        clientId: v.optional(
          v.pipe(v.string(), v.description('Optional trusted client identifier for the device.')),
        ),
        formFactor: v.optional(
          v.pipe(
            v.picklist(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded']),
            v.description('Form factor of the push device.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(
            v.picklist(['ios', 'android', 'browser']),
            v.description('Platform of the push device.'),
          ),
        ),
        deviceSecret: v.optional(v.pipe(v.string(), v.description('Secret value for the device.'))),
        'push.recipient': v.optional(RecipientSchema),
        'push.state': v.optional(
          v.pipe(
            v.picklist(['Active', 'Failing', 'Failed']),
            v.description('the current state of the push device.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
  getPushDeviceRegistrationsDeviceIdResetUpdateToken: oc
    .route({
      method: 'GET',
      path: '/push/deviceRegistrations/{device_id}/resetUpdateToken',
      tags: ['Push'],
      summary: "Reset a registered device's update token",
      description: 'Gets an updated device details object.',
    })
    .input(
      v.object({
        device_id: v.string(),
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  getPushChannelSubscriptions: oc
    .route({
      method: 'GET',
      path: '/push/channelSubscriptions',
      tags: ['Push'],
      summary: 'List channel subscriptions',
      description: 'Get a list of push notification subscriptions to channels.',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        clientId: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    ),
  postPushChannelSubscriptions: oc
    .route({
      method: 'POST',
      path: '/push/channelSubscriptions',
      tags: ['Push'],
      summary: 'Subscribe a device to a channel',
      description:
        'Subscribe either a single device or all devices associated with a client ID to receive push notifications from messages sent to a channel.',
      successStatus: 201,
    })
    .input(v.object({ format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])) })),
  deletePushChannelSubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/push/channelSubscriptions',
      tags: ['Push'],
      summary: "Delete a registered device's update token",
      description: 'Delete a device details object.',
      successStatus: 204,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        channel: v.optional(v.string()),
        deviceId: v.optional(v.string()),
        clientId: v.optional(v.string()),
      }),
    ),
  getPushChannels: oc
    .route({
      method: 'GET',
      path: '/push/channels',
      tags: ['Push'],
      summary: 'List all channels with at least one subscribed device',
      description: 'Returns a paginated response of channel names.',
    })
    .input(v.object({ format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])) })),
  postPushPublish: oc
    .route({
      method: 'POST',
      path: '/push/publish',
      tags: ['Push'],
      summary: 'Publish a push notification to device(s)',
      description:
        'A convenience endpoint to deliver a push notification payload to a single device or set of devices identified by their client identifier.',
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
        recipient: RecipientSchema,
        push: v.optional(PushSchema),
      }),
    ),
  postKeysKeyNameRequestToken: oc
    .route({
      method: 'POST',
      path: '/keys/{keyName}/requestToken',
      tags: ['Authentication'],
      summary: 'Request an access token',
      description:
        'This is the means by which clients obtain access tokens to use the service. You can see how to construct an Ably TokenRequest in the [Ably TokenRequest spec](https://www.ably.io/documentation/rest-api/token-request-spec) documentation, although we recommend you use an Ably SDK rather to create a TokenRequest, as the construction of a TokenRequest is complex. The resulting token response object contains the token properties as defined in Ably TokenRequest spec. Authentication is not required if using a Signed TokenRequest.',
      successStatus: 201,
    })
    .input(
      v.object({
        keyName: v.string(),
        format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  getStats: oc
    .route({
      method: 'GET',
      path: '/stats',
      tags: ['Stats'],
      summary: 'Retrieve usage statistics for an application',
      description:
        'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
    })
    .input(
      v.object({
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
        unit: v.optional(v.optional(v.picklist(['minute', 'hour', 'day', 'month']), 'minute')),
      }),
    ),
  getTime: oc
    .route({
      method: 'GET',
      path: '/time',
      tags: ['Stats'],
      summary: 'Get the service time',
      description: 'This returns the service time in milliseconds since the epoch.',
    })
    .input(v.object({ format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])) })),
}

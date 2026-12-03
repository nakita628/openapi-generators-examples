import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        channel_id: type('string'),
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'name?': type('string').describe('The event name, if provided.'),
        'data?': type('string').describe(
          'The string encoded payload, with the encoding specified below.',
        ),
        'id?': type('string').describe(
          'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
        ),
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
        'encoding?': type('string').describe(
          'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
        ),
        'clientId?': type('string').describe(
          'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
        ),
        'connectionId?': type('string').describe(
          'The connection ID of the publisher of this message.',
        ),
        'extras?': ExtrasSchema,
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
    .output(type(PresenceMessageSchema).array()),
  getChannelsChannelIdPresenceHistory: oc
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
      type({
        channel_id: type('string'),
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'prefix?': type('string'),
        'by?': type("'value' | 'id'"),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'deviceId?': type('string'),
        'clientId?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'id?': type('string').describe(
          'Unique identifier for the device generated by the device itself.',
        ),
        'clientId?': type('string').describe('Optional trusted client identifier for the device.'),
        'formFactor?': type(
          "'phone' | 'tablet' | 'desktop' | 'tv' | 'watch' | 'car' | 'embedded'",
        ).describe('Form factor of the push device.'),
        'metadata?': type({}).describe(
          'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
        ),
        'platform?': type("'ios' | 'android' | 'browser'").describe('Platform of the push device.'),
        'deviceSecret?': type('string').describe('Secret value for the device.'),
        'push.recipient?': RecipientSchema,
        'push.state?': type("'Active' | 'Failing' | 'Failed'").describe(
          'the current state of the push device.',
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'deviceId?': type('string'),
        'clientId?': type('string'),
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
      type({ device_id: type('string'), 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") }),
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
      type({
        device_id: type('string'),
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'id?': type('string').describe(
          'Unique identifier for the device generated by the device itself.',
        ),
        'clientId?': type('string').describe('Optional trusted client identifier for the device.'),
        'formFactor?': type(
          "'phone' | 'tablet' | 'desktop' | 'tv' | 'watch' | 'car' | 'embedded'",
        ).describe('Form factor of the push device.'),
        'metadata?': type({}).describe(
          'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
        ),
        'platform?': type("'ios' | 'android' | 'browser'").describe('Platform of the push device.'),
        'deviceSecret?': type('string').describe('Secret value for the device.'),
        'push.recipient?': RecipientSchema,
        'push.state?': type("'Active' | 'Failing' | 'Failed'").describe(
          'the current state of the push device.',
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
      type({ device_id: type('string'), 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") }),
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
      type({
        device_id: type('string'),
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'id?': type('string').describe(
          'Unique identifier for the device generated by the device itself.',
        ),
        'clientId?': type('string').describe('Optional trusted client identifier for the device.'),
        'formFactor?': type(
          "'phone' | 'tablet' | 'desktop' | 'tv' | 'watch' | 'car' | 'embedded'",
        ).describe('Form factor of the push device.'),
        'metadata?': type({}).describe(
          'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
        ),
        'platform?': type("'ios' | 'android' | 'browser'").describe('Platform of the push device.'),
        'deviceSecret?': type('string').describe('Secret value for the device.'),
        'push.recipient?': RecipientSchema,
        'push.state?': type("'Active' | 'Failing' | 'Failed'").describe(
          'the current state of the push device.',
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
      type({ device_id: type('string'), 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") }),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'channel?': type('string'),
        'deviceId?': type('string'),
        'clientId?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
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
    .input(type({ 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") })),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'channel?': type('string'),
        'deviceId?': type('string'),
        'clientId?': type('string'),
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
    .input(type({ 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") })),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        recipient: RecipientSchema,
        'push?': PushSchema,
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
      type({ keyName: type('string'), 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") }),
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
      type({
        'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
        'start?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'end?': type('string'),
        'direction?': type("'forwards' | 'backwards'"),
        'unit?': type("'minute' | 'hour' | 'day' | 'month'"),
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
    .input(type({ 'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'") })),
}

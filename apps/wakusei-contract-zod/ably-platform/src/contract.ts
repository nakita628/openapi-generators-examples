import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        channel_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        start: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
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
      z.object({
        channel_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        name: z.string().meta({ description: 'The event name, if provided.' }).exactOptional(),
        data: z
          .string()
          .meta({ description: 'The string encoded payload, with the encoding specified below.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
            readOnly: true,
          })
          .exactOptional(),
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
        encoding: z
          .string()
          .meta({
            description:
              'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
          })
          .exactOptional(),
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
        extras: ExtrasSchema.exactOptional(),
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
      z.object({
        channel_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        clientId: z.string().exactOptional(),
        connectionId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(z.array(PresenceMessageSchema)),
  getChannelsChannelIdPresenceHistory: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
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
      z.object({
        channel_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        by: z.enum(['value', 'id']).exactOptional(),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(100)
          .exactOptional(),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier for the device generated by the device itself.' })
          .exactOptional(),
        clientId: z
          .string()
          .meta({ description: 'Optional trusted client identifier for the device.' })
          .exactOptional(),
        formFactor: z
          .enum(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded'])
          .meta({ description: 'Form factor of the push device.' })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
          })
          .exactOptional(),
        platform: z
          .enum(['ios', 'android', 'browser'])
          .meta({ description: 'Platform of the push device.' })
          .exactOptional(),
        deviceSecret: z
          .string()
          .meta({ description: 'Secret value for the device.' })
          .exactOptional(),
        'push.recipient': RecipientSchema.exactOptional(),
        'push.state': z
          .enum(['Active', 'Failing', 'Failed'])
          .meta({ description: 'the current state of the push device.', readOnly: true })
          .exactOptional(),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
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
      z.object({
        device_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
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
      z.object({
        device_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier for the device generated by the device itself.' })
          .exactOptional(),
        clientId: z
          .string()
          .meta({ description: 'Optional trusted client identifier for the device.' })
          .exactOptional(),
        formFactor: z
          .enum(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded'])
          .meta({ description: 'Form factor of the push device.' })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
          })
          .exactOptional(),
        platform: z
          .enum(['ios', 'android', 'browser'])
          .meta({ description: 'Platform of the push device.' })
          .exactOptional(),
        deviceSecret: z
          .string()
          .meta({ description: 'Secret value for the device.' })
          .exactOptional(),
        'push.recipient': RecipientSchema.exactOptional(),
        'push.state': z
          .enum(['Active', 'Failing', 'Failed'])
          .meta({ description: 'the current state of the push device.', readOnly: true })
          .exactOptional(),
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
      z.object({
        device_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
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
      z.object({
        device_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        id: z
          .string()
          .meta({ description: 'Unique identifier for the device generated by the device itself.' })
          .exactOptional(),
        clientId: z
          .string()
          .meta({ description: 'Optional trusted client identifier for the device.' })
          .exactOptional(),
        formFactor: z
          .enum(['phone', 'tablet', 'desktop', 'tv', 'watch', 'car', 'embedded'])
          .meta({ description: 'Form factor of the push device.' })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Optional metadata object for this device. The metadata for a device may only be set by clients with push-admin privileges and will be used more extensively in the future with smart notifications.',
          })
          .exactOptional(),
        platform: z
          .enum(['ios', 'android', 'browser'])
          .meta({ description: 'Platform of the push device.' })
          .exactOptional(),
        deviceSecret: z
          .string()
          .meta({ description: 'Secret value for the device.' })
          .exactOptional(),
        'push.recipient': RecipientSchema.exactOptional(),
        'push.state': z
          .enum(['Active', 'Failing', 'Failed'])
          .meta({ description: 'the current state of the push device.', readOnly: true })
          .exactOptional(),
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
      z.object({
        device_id: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(100)
          .exactOptional(),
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
    .input(z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() })),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        channel: z.string().exactOptional(),
        deviceId: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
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
    .input(z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() })),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        recipient: RecipientSchema,
        push: PushSchema.exactOptional(),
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
      z.object({
        keyName: z.string(),
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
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
      z.object({
        format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
        start: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        end: z.string().default('now').exactOptional(),
        direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
        unit: z.enum(['minute', 'hour', 'day', 'month']).default('minute').exactOptional(),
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
    .input(z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() })),
}

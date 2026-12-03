import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1BannersId = os
  .route({
    method: 'GET',
    path: '/api/v1/banners/{id}',
    tags: ['Banners'],
    summary: 'Get Banner by ID',
    description: 'Gets the banner to be shown to the authenticated user.',
  })
  .input(type({ id: type('string'), platform: type('string') }))
  .output(type({ 'banners?': type(type({})).array(), 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Banners = os
  .route({
    method: 'GET',
    path: '/api/v1/banners',
    tags: ['Banners'],
    summary: 'Get Banners',
    description: 'Gets the banners to be shown to the authenticated user.',
  })
  .input(type({ platform: type('string') }))
  .output(type({ 'banners?': type(type({})).array(), 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BannersDismiss = os
  .route({
    method: 'POST',
    path: '/api/v1/banners.dismiss',
    tags: ['Banners'],
    summary: 'Dismiss a Banner',
  })
  .input(type({ bannerId: type('string').describe('The banner ID that you want to dismiss.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PushGet = os
  .route({
    method: 'GET',
    path: '/api/v1/push.get',
    tags: ['Push Notifications'],
    summary: 'Get Push Notification',
    description:
      'Get push notification for a message.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.5.0            | Added       |',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'data?': type({
        'message?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          '_updatedAt?': 'string',
        }),
        'notification?': type({
          'from?': 'string',
          'badge?': 'number.integer',
          'sound?': 'string',
          'priority?': 'number.integer',
          'title?': 'string',
          'text?': 'string',
          'payload?': type({
            'host?': 'string',
            'messageId?': 'string',
            'notificationType?': 'string',
            'rid?': 'string',
            'sender?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'senderName?': 'string',
            'type?': 'string',
            'name?': 'string',
          }),
          'userId?': 'string',
          'notId?': 'number.integer',
          'gcm?': type({ 'style?': 'string', 'image?': 'string' }),
          'apn?': type({ 'category?': 'string' }),
        }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PushToken = os
  .route({
    method: 'POST',
    path: '/api/v1/push.token',
    tags: ['Push Notifications'],
    summary: 'Create Push Token',
    description:
      '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Changed response to flat `tokenType` and `tokenValue`.       |\n|0.60.0            | Added       |',
  })
  .input(
    type({
      'id?': type('string').describe('Optional existing push token document ID to update.'),
      type: type('string').describe('The possible values are `apn` or `gcm`.'),
      value: type('string').describe('The token value.'),
      appName: type('string').describe('The name of the application to associate the token with.'),
      'voipToken?': type('string').describe(
        'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
      ),
    }),
  )
  .output(
    type({
      'result?': type({
        'tokenType?': type('string').describe('The token type: `apn`, `gcm`, or `voip`.'),
        'tokenValue?': type('string').describe('The device token.'),
        'appName?': 'string',
        'userId?': 'string',
        'enabled?': 'boolean',
        'createdAt?': 'string',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PushToken = os
  .route({
    method: 'DELETE',
    path: '/api/v1/push.token',
    tags: ['Push Notifications'],
    summary: 'Delete Push Token',
    description:
      'Removes push token from the workspace.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.0            | Added       |',
  })
  .input(type({ 'token?': 'string' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PushInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/push.info',
    tags: ['Push Notifications'],
    summary: 'Get Push Info',
    description: 'This endpoint returns the status of push gateway in your workspace.',
  })
  .output(
    type({
      'pushGatewayEnabled?': 'boolean',
      'defaultPushGateway?': 'boolean',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PushTest = os
  .route({
    method: 'POST',
    path: '/api/v1/push.test',
    tags: ['Push Notifications'],
    summary: 'Test Push Notifications',
    description:
      'Use this endpoint to test the push notifications configuration. The response indicates how many registered devices received the test notification.\n\nTo test successfully, make sure that you have logged into the workspace on the Rocket.Chat mobile app. By default, one request is allowed every 1000 milliseconds.\n\n**Permission required**:\n- `test-push-notifications`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added the `message` and `params` response fields. |',
  })
  .output(
    type({
      tokensCount: type('number.integer').describe(
        'The number of devices to which the test notification was sent.',
      ),
      message: type('string').describe('The translation key for the test result message.'),
      params: type('number.integer[]').describe(
        'Values used to format the translated result message.',
      ),
      success: 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

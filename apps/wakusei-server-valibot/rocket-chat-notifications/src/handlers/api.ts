import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1BannersId = os
  .route({
    method: 'GET',
    path: '/api/v1/banners/{id}',
    tags: ['Banners'],
    summary: 'Get Banner by ID',
    description: 'Gets the banner to be shown to the authenticated user.',
  })
  .input(v.object({ id: v.string(), platform: v.string() }))
  .output(v.partial(v.object({ banners: v.array(v.partial(v.object({}))), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Banners = os
  .route({
    method: 'GET',
    path: '/api/v1/banners',
    tags: ['Banners'],
    summary: 'Get Banners',
    description: 'Gets the banners to be shown to the authenticated user.',
  })
  .input(v.object({ platform: v.string() }))
  .output(v.partial(v.object({ banners: v.array(v.partial(v.object({}))), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BannersDismiss = os
  .route({
    method: 'POST',
    path: '/api/v1/banners.dismiss',
    tags: ['Banners'],
    summary: 'Dismiss a Banner',
  })
  .input(
    v.object({
      bannerId: v.pipe(
        v.string(),
        v.description('The banner ID that you want to dismiss.'),
        v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            message: v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                urls: v.array(v.partial(v.object({}))),
                mentions: v.array(v.partial(v.object({}))),
                channels: v.array(v.partial(v.object({}))),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                _updatedAt: v.string(),
              }),
            ),
            notification: v.partial(
              v.object({
                from: v.string(),
                badge: v.pipe(v.number(), v.integer()),
                sound: v.string(),
                priority: v.pipe(v.number(), v.integer()),
                title: v.string(),
                text: v.string(),
                payload: v.partial(
                  v.object({
                    host: v.string(),
                    messageId: v.string(),
                    notificationType: v.string(),
                    rid: v.string(),
                    sender: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    senderName: v.string(),
                    type: v.string(),
                    name: v.string(),
                  }),
                ),
                userId: v.string(),
                notId: v.pipe(v.number(), v.integer()),
                gcm: v.partial(v.object({ style: v.string(), image: v.string() })),
                apn: v.partial(v.object({ category: v.string() })),
              }),
            ),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      id: v.optional(
        v.pipe(v.string(), v.description('Optional existing push token document ID to update.')),
      ),
      type: v.pipe(v.string(), v.description('The possible values are `apn` or `gcm`.')),
      value: v.pipe(v.string(), v.description('The token value.')),
      appName: v.pipe(
        v.string(),
        v.description('The name of the application to associate the token with.'),
      ),
      voipToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            tokenType: v.pipe(
              v.string(),
              v.description('The token type: `apn`, `gcm`, or `voip`.'),
            ),
            tokenValue: v.pipe(v.string(), v.description('The device token.')),
            appName: v.string(),
            userId: v.string(),
            enabled: v.boolean(),
            createdAt: v.string(),
            _updatedAt: v.string(),
            _id: v.string(),
          }),
        ),
        success: v.boolean(),
      }),
    ),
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
  .input(v.partial(v.object({ token: v.string() })))
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.partial(
      v.object({
        pushGatewayEnabled: v.boolean(),
        defaultPushGateway: v.boolean(),
        success: v.boolean(),
      }),
    ),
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
    v.object({
      tokensCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of devices to which the test notification was sent.'),
      ),
      message: v.pipe(
        v.string(),
        v.description('The translation key for the test result message.'),
      ),
      params: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('Values used to format the translated result message.'),
      ),
      success: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV1BannersId = os
  .route({
    method: 'GET',
    path: '/api/v1/banners/{id}',
    tags: ['Banners'],
    summary: 'Get Banner by ID',
    description: 'Gets the banner to be shown to the authenticated user.',
  })
  .input(z.object({ id: z.string(), platform: z.string() }))
  .output(
    z.object({
      banners: z.array(z.object({})).exactOptional(),
      success: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Banners = os
  .route({
    method: 'GET',
    path: '/api/v1/banners',
    tags: ['Banners'],
    summary: 'Get Banners',
    description: 'Gets the banners to be shown to the authenticated user.',
  })
  .input(z.object({ platform: z.string() }))
  .output(
    z.object({
      banners: z.array(z.object({})).exactOptional(),
      success: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1BannersDismiss = os
  .route({
    method: 'POST',
    path: '/api/v1/banners.dismiss',
    tags: ['Banners'],
    summary: 'Dismiss a Banner',
  })
  .input(
    z.object({
      bannerId: z
        .string()
        .meta({
          description: 'The banner ID that you want to dismiss.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      data: z
        .object({
          message: z
            .object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              from: z.string().exactOptional(),
              badge: z.int().exactOptional(),
              sound: z.string().exactOptional(),
              priority: z.int().exactOptional(),
              title: z.string().exactOptional(),
              text: z.string().exactOptional(),
              payload: z
                .object({
                  host: z.string().exactOptional(),
                  messageId: z.string().exactOptional(),
                  notificationType: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  sender: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  senderName: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              userId: z.string().exactOptional(),
              notId: z.int().exactOptional(),
              gcm: z
                .object({ style: z.string().exactOptional(), image: z.string().exactOptional() })
                .exactOptional(),
              apn: z.object({ category: z.string().exactOptional() }).exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      id: z
        .string()
        .meta({ description: 'Optional existing push token document ID to update.' })
        .exactOptional(),
      type: z.string().meta({ description: 'The possible values are `apn` or `gcm`.' }),
      value: z.string().meta({ description: 'The token value.' }),
      appName: z
        .string()
        .meta({ description: 'The name of the application to associate the token with.' }),
      voipToken: z
        .string()
        .meta({
          description:
            'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          tokenType: z
            .string()
            .meta({ description: 'The token type: `apn`, `gcm`, or `voip`.' })
            .exactOptional(),
          tokenValue: z.string().meta({ description: 'The device token.' }).exactOptional(),
          appName: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          enabled: z.boolean().exactOptional(),
          createdAt: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          _id: z.string().exactOptional(),
        })
        .exactOptional(),
      success: z.boolean().exactOptional(),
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
  .input(z.object({ token: z.string().exactOptional() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      pushGatewayEnabled: z.boolean().exactOptional(),
      defaultPushGateway: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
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
    z.object({
      tokensCount: z
        .int()
        .meta({ description: 'The number of devices to which the test notification was sent.' }),
      message: z.string().meta({ description: 'The translation key for the test result message.' }),
      params: z
        .array(z.int())
        .meta({ description: 'Values used to format the translated result message.' }),
      success: z.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

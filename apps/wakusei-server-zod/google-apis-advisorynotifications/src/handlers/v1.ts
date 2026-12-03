import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema,
  GoogleCloudAdvisorynotificationsV1NotificationSchema,
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['organizations'],
    description: 'Gets a notification.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudAdvisorynotificationsV1NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentNotifications = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/notifications',
    tags: ['organizations'],
    description: 'Lists notifications under a given parent.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      languageCode: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      view: z.enum(['NOTIFICATION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
    }),
  )
  .output(GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

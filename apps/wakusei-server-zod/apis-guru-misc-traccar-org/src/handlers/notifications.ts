import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationSchema, NotificationTypeSchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Fetch a list of Notifications',
    description: 'Without params, it returns a list of Notifications the user has access to',
  })
  .input(
    z.object({
      all: z.stringbool().exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      refresh: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Create a Notification',
  })
  .input(NotificationSchema)
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsTest = os
  .route({
    method: 'POST',
    path: '/notifications/test',
    tags: ['Notifications'],
    summary: 'Send test notification to current user via Email and SMS',
    successStatus: 204,
    successDescription: 'Successful sending',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsTypes = os
  .route({
    method: 'GET',
    path: '/notifications/types',
    tags: ['Notifications'],
    summary: 'Fetch a list of available Notification types',
  })
  .output(z.array(NotificationTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsId = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Update a Notification',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      always: z.boolean().exactOptional(),
      attributes: z.object({}).exactOptional(),
      calendarId: z.int().exactOptional(),
      mail: z.boolean().exactOptional(),
      sms: z.boolean().exactOptional(),
      type: z.string().exactOptional(),
      web: z.boolean().exactOptional(),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Delete a Notification',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

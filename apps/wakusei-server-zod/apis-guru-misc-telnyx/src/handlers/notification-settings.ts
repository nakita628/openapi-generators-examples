import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationSettingSchema, PaginationMetaSchema } from '../components'

export const getNotificationSettings = os
  .route({
    method: 'GET',
    path: '/notification_settings',
    tags: ['Notifications'],
    summary: 'List notification settings',
    description: 'List notification settings.',
    successDescription: 'Returns a list of notification settings.',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[notification_profile_id][eq]': z
        .string()
        .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
        .exactOptional(),
      'filter[notification_channel][eq]': z
        .string()
        .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
        .exactOptional(),
      'filter[notification_event_condition_id][eq]': z
        .string()
        .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
        .exactOptional(),
      'filter[associated_record_type][eq]': z
        .enum(['account', 'phone_number'])
        .meta({ examples: ['phone_number'] })
        .exactOptional(),
      'filter[status][eq]': z
        .enum([
          'enabled',
          'enable-received',
          'enable-pending',
          'enable-submtited',
          'delete-received',
          'delete-pending',
          'delete-submitted',
          'deleted',
        ])
        .meta({ examples: ['enable-received'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NotificationSettingSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationSettings = os
  .route({
    method: 'POST',
    path: '/notification_settings',
    tags: ['Notifications'],
    summary: 'Add a Notification Setting',
    description: 'Add a notification setting.',
    successDescription: 'A Notification Setting response',
  })
  .input(NotificationSettingSchema)
  .output(z.object({ data: NotificationSettingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationSettingsId = os
  .route({
    method: 'GET',
    path: '/notification_settings/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification setting',
    description: 'Retrieve a notification setting.',
    successDescription: 'A Notification Setting response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: NotificationSettingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationSettingsId = os
  .route({
    method: 'DELETE',
    path: '/notification_settings/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification setting',
    description: 'Delete a notification setting.',
    successDescription: 'A Notification Setting response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: NotificationSettingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

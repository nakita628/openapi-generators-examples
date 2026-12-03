import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationChannelSchema, PaginationMetaSchema } from '../components'

export const getNotificationChannels = os
  .route({
    method: 'GET',
    path: '/notification_channels',
    tags: ['Notifications'],
    summary: 'List notification channels',
    description: 'List notification channels.',
    successDescription: 'Returns a list of notification channels.',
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
      'filter[channel_type_id][eq]': z
        .enum(['webhook', 'sms', 'email', 'voice'])
        .meta({ examples: ['webhook'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NotificationChannelSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationChannels = os
  .route({
    method: 'POST',
    path: '/notification_channels',
    tags: ['Notifications'],
    summary: 'Create a notification channel',
    description: 'Create a notification channel.',
    successDescription: 'A Notification Channel response',
  })
  .input(NotificationChannelSchema)
  .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationChannelsId = os
  .route({
    method: 'GET',
    path: '/notification_channels/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification channel',
    description: 'Retrieve a notification channel.',
    successDescription: 'A Notification Channel response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationChannelsId = os
  .route({
    method: 'DELETE',
    path: '/notification_channels/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification channel',
    description: 'Delete a notification channel.',
    successDescription: 'A Notification Channel response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationChannelsId = os
  .route({
    method: 'PATCH',
    path: '/notification_channels/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification channel',
    description: 'Update a notification channel.',
    successDescription: 'A Notification Channel response',
  })
  .input(
    z.object({
      id: z.uuid(),
      channel_destination: z
        .string()
        .meta({
          description: 'The destination associated with the channel type.',
          examples: ['+13125550000'],
        })
        .exactOptional(),
      channel_type_id: z
        .enum(['sms', 'voice', 'email', 'webhook'])
        .meta({ description: 'A Channel Type ID' })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'ISO 8601 formatted date indicating when the resource was created.',
          examples: ['2019-10-15T10:07:15.527Z'],
          readOnly: true,
        })
        .exactOptional(),
      notification_profile_id: z
        .string()
        .meta({
          description: 'A UUID reference to the associated Notification Profile.',
          examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'],
        })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'ISO 8601 formatted date indicating when the resource was updated.',
          examples: ['2019-10-15T10:07:15.527Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: NotificationChannelSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

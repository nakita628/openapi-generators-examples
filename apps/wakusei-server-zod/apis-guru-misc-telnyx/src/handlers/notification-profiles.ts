import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationProfileSchema, PaginationMetaSchema } from '../components'

export const getNotificationProfiles = os
  .route({
    method: 'GET',
    path: '/notification_profiles',
    tags: ['Notifications'],
    summary: 'List all Notifications Profiles',
    description: 'Returns a list of your notifications profiles.',
    successDescription: 'Returns a list of notification profiles.',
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
    }),
  )
  .output(
    z.object({
      data: z.array(NotificationProfileSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationProfiles = os
  .route({
    method: 'POST',
    path: '/notification_profiles',
    tags: ['Notifications'],
    summary: 'Create a notification profile',
    description: 'Create a notification profile.',
    successDescription: 'A Notification Profile response',
  })
  .input(NotificationProfileSchema)
  .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationProfilesId = os
  .route({
    method: 'GET',
    path: '/notification_profiles/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification profile',
    description: 'Retrieve a notification profile.',
    successDescription: 'A Notification Profile response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationProfilesId = os
  .route({
    method: 'DELETE',
    path: '/notification_profiles/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification profile',
    description: 'Delete a notification profile.',
    successDescription: 'A Notification Profile response',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationProfilesId = os
  .route({
    method: 'PATCH',
    path: '/notification_profiles/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification profile',
    description: 'Update a notification profile.',
    successDescription: 'A Notification Profile response',
  })
  .input(
    z.object({
      id: z.uuid(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'ISO 8601 formatted date indicating when the resource was created.',
          examples: ['2019-10-15T10:07:15.527Z'],
          readOnly: true,
        })
        .exactOptional(),
      name: z.string().meta({ description: 'A human readable name.' }).exactOptional(),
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
  .output(z.object({ data: NotificationProfileSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

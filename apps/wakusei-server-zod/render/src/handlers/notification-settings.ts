import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationOverrideWithCursorSchema } from '../components'

export const getNotificationSettingsOwnersOwnerId = os
  .route({
    method: 'GET',
    path: '/notification-settings/owners/{ownerId}',
    tags: ['Notification Settings'],
    summary: 'Retrieve notification settings',
    description:
      'Retrieve notification settings for the owner with the provided ID.\n\nNote that you provide an owner ID to this endpoint, not the ID for a particular resource.\n',
  })
  .input(z.object({ ownerId: z.string() }))
  .output(
    z.object({
      ownerId: z.string(),
      slackEnabled: z.boolean(),
      emailEnabled: z.boolean(),
      previewNotificationsEnabled: z.boolean(),
      notificationsToSend: z.lazy(
        () =>
          Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationSettingsOwnersOwnerId = os
  .route({
    method: 'PATCH',
    path: '/notification-settings/owners/{ownerId}',
    tags: ['Notification Settings'],
    summary: 'Update notification settings',
    description: 'Update notification settings for the owner with the provided ID.\n',
  })
  .input(
    z.object({
      ownerId: z.string(),
      emailEnabled: z.boolean().exactOptional(),
      previewNotificationsEnabled: z.boolean().exactOptional(),
      notificationsToSend: z.enum(['none', 'failure', 'all']).exactOptional(),
    }),
  )
  .output(Paths1notificationSettings1owners1OwnerIdGetResponses200ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationSettingsOverrides = os
  .route({
    method: 'GET',
    path: '/notification-settings/overrides',
    tags: ['Notification Settings'],
    summary: 'List notification overrides',
    description:
      'List notification overrides matching the provided filters. If no filters are provided, returns all notification overrides for all workspaces the user belongs to.\n',
  })
  .input(
    z.object({
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      serviceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(NotificationOverrideWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationSettingsOverridesServicesServiceId = os
  .route({
    method: 'GET',
    path: '/notification-settings/overrides/services/{serviceId}',
    tags: ['Notification Settings'],
    summary: 'Retrieve notification override',
    description:
      'Retrieve the notification override for the service with the provided ID.\n\nNote that you provide a service ID to this endpoint, not the ID for a particular override.\n',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(
    z.object({
      serviceId: z.string(),
      previewNotificationsEnabled: z.lazy(
        () =>
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
      ),
      notificationsToSend: z.lazy(
        () =>
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationSettingsOverridesServicesServiceId = os
  .route({
    method: 'PATCH',
    path: '/notification-settings/overrides/services/{serviceId}',
    tags: ['Notification Settings'],
    summary: 'Update notification override',
    description: 'Update the notification override for the service with the provided ID.\n',
  })
  .input(
    z.object({
      serviceId: z.string(),
      previewNotificationsEnabled: z.enum(['default', 'false', 'true']).exactOptional(),
      notificationsToSend: z.enum(['default', 'none', 'failure', 'all']).exactOptional(),
    }),
  )
  .output(
    Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

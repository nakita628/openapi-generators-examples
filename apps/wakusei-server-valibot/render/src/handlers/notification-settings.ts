import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ ownerId: v.string() }))
  .output(
    v.object({
      ownerId: v.string(),
      slackEnabled: v.boolean(),
      emailEnabled: v.boolean(),
      previewNotificationsEnabled: v.boolean(),
      notificationsToSend: v.lazy(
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
    v.object({
      ownerId: v.string(),
      emailEnabled: v.optional(v.boolean()),
      previewNotificationsEnabled: v.optional(v.boolean()),
      notificationsToSend: v.optional(v.picklist(['none', 'failure', 'all'])),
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
    v.object({
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      serviceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(NotificationOverrideWithCursorSchema))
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
  .input(v.object({ serviceId: v.string() }))
  .output(
    v.object({
      serviceId: v.string(),
      previewNotificationsEnabled: v.lazy(
        () =>
          Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
      ),
      notificationsToSend: v.lazy(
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
    v.object({
      serviceId: v.string(),
      previewNotificationsEnabled: v.optional(v.picklist(['default', 'false', 'true'])),
      notificationsToSend: v.optional(v.picklist(['default', 'none', 'failure', 'all'])),
    }),
  )
  .output(
    Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

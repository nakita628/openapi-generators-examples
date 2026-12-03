import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ ownerId: type('string') }))
  .output(
    type({
      ownerId: 'string',
      slackEnabled: 'boolean',
      emailEnabled: 'boolean',
      previewNotificationsEnabled: 'boolean',
      notificationsToSend:
        Paths1notificationSettings1owners1OwnerIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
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
    type({
      ownerId: type('string'),
      'emailEnabled?': type('boolean'),
      'previewNotificationsEnabled?': type('boolean'),
      'notificationsToSend?': type("'none' | 'failure' | 'all'"),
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
    type({
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'serviceId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(NotificationOverrideWithCursorSchema).array())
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
  .input(type({ serviceId: type('string') }))
  .output(
    type({
      serviceId: 'string',
      previewNotificationsEnabled:
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
      notificationsToSend:
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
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
    type({
      serviceId: type('string'),
      'previewNotificationsEnabled?': type("'default' | 'false' | 'true'"),
      'notificationsToSend?': type("'default' | 'none' | 'failure' | 'all'"),
    }),
  )
  .output(
    Paths1notificationSettings1overrides1services1ServiceIdGetResponses200ContentApplication1jsonSchema,
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

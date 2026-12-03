import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[notification_profile_id][eq]?': type('string'),
      'filter[notification_channel][eq]?': type('string'),
      'filter[notification_event_condition_id][eq]?': type('string'),
      'filter[associated_record_type][eq]?': type("'account' | 'phone_number'"),
      'filter[status][eq]?': type(
        "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
      ),
    }),
  )
  .output(type({ 'data?': type(NotificationSettingSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': NotificationSettingSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': NotificationSettingSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': NotificationSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

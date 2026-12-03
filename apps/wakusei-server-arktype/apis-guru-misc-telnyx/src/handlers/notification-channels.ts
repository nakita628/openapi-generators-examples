import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'filter[channel_type_id][eq]?': type("'webhook' | 'sms' | 'email' | 'voice'"),
    }),
  )
  .output(type({ 'data?': type(NotificationChannelSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': NotificationChannelSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': NotificationChannelSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': NotificationChannelSchema }))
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
    type({
      id: type('string.uuid'),
      'channel_destination?': type('string').describe(
        'The destination associated with the channel type.',
      ),
      'channel_type_id?': type("'sms' | 'voice' | 'email' | 'webhook'").describe(
        'A Channel Type ID',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 formatted date indicating when the resource was created.'),
      'notification_profile_id?': type('string').describe(
        'A UUID reference to the associated Notification Profile.',
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
    }),
  )
  .output(type({ 'data?': NotificationChannelSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

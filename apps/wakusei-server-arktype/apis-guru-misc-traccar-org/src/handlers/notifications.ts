import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deviceId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'groupId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(NotificationSchema).array())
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
  .output(type(NotificationTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsId = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Update a Notification',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'always?': type('boolean'),
      'attributes?': type({}),
      'calendarId?': type('number.integer'),
      'mail?': type('boolean'),
      'sms?': type('boolean'),
      'type?': type('string'),
      'web?': type('boolean'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

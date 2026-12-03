import { os } from '@orpc/server'
import { type } from 'arktype'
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
    }),
  )
  .output(type({ 'data?': type(NotificationProfileSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': NotificationProfileSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': NotificationProfileSchema }))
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': NotificationProfileSchema }))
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
    type({
      id: type('string.uuid'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 formatted date indicating when the resource was created.'),
      'name?': type('string').describe('A human readable name.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 formatted date indicating when the resource was updated.'),
    }),
  )
  .output(type({ 'data?': NotificationProfileSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

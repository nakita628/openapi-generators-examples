import { os } from '@orpc/server'
import { type } from 'arktype'
import { NotificationCountSchema, NotificationThreadSchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['notification'],
    summary: "List users's notification threads",
    successDescription: 'NotificationThreadList',
  })
  .input(
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status-types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subject-type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'issue' | 'pull' | 'commit' | 'repository'").array(),
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(NotificationThreadSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotifications = os
  .route({
    method: 'PUT',
    path: '/notifications',
    tags: ['notification'],
    summary: 'Mark notification threads as read, pinned or unread',
    successStatus: 205,
    successDescription: 'NotificationThreadList',
  })
  .input(
    type({
      'last_read_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'all?': type('string'),
      'status-types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'to-status?': type('string'),
    }),
  )
  .output(type(NotificationThreadSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsNew = os
  .route({
    method: 'GET',
    path: '/notifications/new',
    tags: ['notification'],
    summary: 'Check if unread notifications exist',
    successDescription: 'Number of unread notifications',
  })
  .output(NotificationCountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsThreadsId = os
  .route({
    method: 'GET',
    path: '/notifications/threads/{id}',
    tags: ['notification'],
    summary: 'Get notification thread by ID',
    successDescription: 'NotificationThread',
  })
  .input(type({ id: type('string') }))
  .output(NotificationThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationsThreadsId = os
  .route({
    method: 'PATCH',
    path: '/notifications/threads/{id}',
    tags: ['notification'],
    summary: 'Mark notification thread as read by ID',
    successStatus: 205,
    successDescription: 'NotificationThread',
  })
  .input(type({ id: type('string'), 'to-status?': type('string') }))
  .output(NotificationThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

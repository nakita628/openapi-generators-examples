import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'status-types': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'subject-type': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['issue', 'pull', 'commit', 'repository'])),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(NotificationThreadSchema))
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
    v.object({
      last_read_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      all: v.optional(v.string()),
      'status-types': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'to-status': v.optional(v.string()),
    }),
  )
  .output(v.array(NotificationThreadSchema))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), 'to-status': v.optional(v.optional(v.string(), 'read')) }))
  .output(NotificationThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      all: z.stringbool().exactOptional(),
      'status-types': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'subject-type': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
        )
        .exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(NotificationThreadSchema))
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
    z.object({
      last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
      all: z.string().exactOptional(),
      'status-types': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'to-status': z.string().exactOptional(),
    }),
  )
  .output(z.array(NotificationThreadSchema))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), 'to-status': z.string().default('read').exactOptional() }))
  .output(NotificationThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

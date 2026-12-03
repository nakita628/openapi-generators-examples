import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  NameIdPairSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
} from '../components'

export const postNotificationsAdmin = os
  .route({
    method: 'POST',
    path: '/Notifications/Admin',
    tags: ['Notifications'],
    summary: 'Sends a notification to all admins.',
    successStatus: 204,
    successDescription: 'Notification sent.',
  })
  .input(
    v.object({
      url: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The URL of the notification.')),
      ),
      level: v.optional(NotificationLevelSchema),
      name: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The name of the notification.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The description of the notification.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsServices = os
  .route({
    method: 'GET',
    path: '/Notifications/Services',
    tags: ['Notifications'],
    summary: 'Gets notification services.',
    successDescription: 'All notification services returned.',
  })
  .output(v.array(NameIdPairSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsTypes = os
  .route({
    method: 'GET',
    path: '/Notifications/Types',
    tags: ['Notifications'],
    summary: 'Gets notification types.',
    successDescription: 'All notification types returned.',
  })
  .output(v.array(NotificationTypeInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsUserId = os
  .route({
    method: 'GET',
    path: '/Notifications/{userId}',
    tags: ['Notifications'],
    summary: "Gets a user's notifications.",
    successDescription: 'Notifications returned.',
  })
  .input(v.object({ userId: v.string() }))
  .output(NotificationResultDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsUserIdRead = os
  .route({
    method: 'POST',
    path: '/Notifications/{userId}/Read',
    tags: ['Notifications'],
    summary: 'Sets notifications as read.',
    successStatus: 204,
    successDescription: 'Notifications set as read.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsUserIdSummary = os
  .route({
    method: 'GET',
    path: '/Notifications/{userId}/Summary',
    tags: ['Notifications'],
    summary: "Gets a user's notification summary.",
    successDescription: "Summary of user's notifications returned.",
  })
  .input(v.object({ userId: v.string() }))
  .output(NotificationsSummaryDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationsUserIdUnread = os
  .route({
    method: 'POST',
    path: '/Notifications/{userId}/Unread',
    tags: ['Notifications'],
    summary: 'Sets notifications as unread.',
    successStatus: 204,
    successDescription: 'Notifications set as unread.',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

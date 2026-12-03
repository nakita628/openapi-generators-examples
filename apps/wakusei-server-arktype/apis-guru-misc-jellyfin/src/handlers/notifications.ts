import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'url?': type('string | null').describe('The URL of the notification.'),
      'level?': NotificationLevelSchema,
      'name?': type('string | null').describe('The name of the notification.'),
      'description?': type('string | null').describe('The description of the notification.'),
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
  .output(type(NameIdPairSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsTypes = os
  .route({
    method: 'GET',
    path: '/Notifications/Types',
    tags: ['Notifications'],
    summary: 'Gets notification types.',
    successDescription: 'All notification types returned.',
  })
  .output(type(NotificationTypeInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsUserId = os
  .route({
    method: 'GET',
    path: '/Notifications/{userId}',
    tags: ['Notifications'],
    summary: "Gets a user's notifications.",
    successDescription: 'Notifications returned.',
  })
  .input(type({ userId: type('string') }))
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
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsUserIdSummary = os
  .route({
    method: 'GET',
    path: '/Notifications/{userId}/Summary',
    tags: ['Notifications'],
    summary: "Gets a user's notification summary.",
    successDescription: "Summary of user's notifications returned.",
  })
  .input(type({ userId: type('string') }))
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
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

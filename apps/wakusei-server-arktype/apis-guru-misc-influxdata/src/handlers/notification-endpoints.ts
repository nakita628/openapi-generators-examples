import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationEndpointSchema,
  NotificationEndpointsSchema,
  PostNotificationEndpointSchema,
} from '../components'

export const getNotificationEndpoints = os
  .route({
    method: 'GET',
    path: '/notificationEndpoints',
    tags: ['NotificationEndpoints'],
    summary: 'List all notification endpoints',
    successDescription: 'A list of notification endpoints',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      orgID: type('string'),
    }),
  )
  .output(NotificationEndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationEndpoints = os
  .route({
    method: 'POST',
    path: '/notificationEndpoints',
    tags: ['NotificationEndpoints'],
    summary: 'Add a notification endpoint',
    successStatus: 201,
    successDescription: 'Notification endpoint created',
  })
  .input(PostNotificationEndpointSchema)
  .output(NotificationEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationEndpointsEndpointID = os
  .route({
    method: 'GET',
    path: '/notificationEndpoints/{endpointID}',
    tags: ['NotificationEndpoints'],
    summary: 'Retrieve a notification endpoint',
    successDescription: 'The notification endpoint requested',
  })
  .input(type({ endpointID: type('string') }))
  .output(NotificationEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationEndpointsEndpointID = os
  .route({
    method: 'PUT',
    path: '/notificationEndpoints/{endpointID}',
    tags: ['NotificationEndpoints'],
    summary: 'Update a notification endpoint',
    successDescription: 'An updated notification endpoint',
  })
  .input(type({ endpointID: type('string') }))
  .output(NotificationEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationEndpointsEndpointID = os
  .route({
    method: 'DELETE',
    path: '/notificationEndpoints/{endpointID}',
    tags: ['NotificationEndpoints'],
    summary: 'Delete a notification endpoint',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ endpointID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationEndpointsEndpointID = os
  .route({
    method: 'PATCH',
    path: '/notificationEndpoints/{endpointID}',
    tags: ['NotificationEndpoints'],
    summary: 'Update a notification endpoint',
    successDescription: 'An updated notification endpoint',
  })
  .input(
    type({
      endpointID: type('string'),
      'description?': type('string'),
      'name?': type('string'),
      'status?': type("'active' | 'inactive'"),
    }),
  )
  .output(NotificationEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationEndpointsEndpointIDLabels = os
  .route({
    method: 'GET',
    path: '/notificationEndpoints/{endpointID}/labels',
    tags: ['NotificationEndpoints'],
    summary: 'List all labels for a notification endpoint',
    successDescription: 'A list of all labels for a notification endpoint',
  })
  .input(type({ endpointID: type('string') }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationEndpointsEndpointIDLabels = os
  .route({
    method: 'POST',
    path: '/notificationEndpoints/{endpointID}/labels',
    tags: ['NotificationEndpoints'],
    summary: 'Add a label to a notification endpoint',
    successStatus: 201,
    successDescription: 'The label was added to the notification endpoint',
  })
  .input(type({ endpointID: type('string'), 'labelID?': type('string') }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationEndpointsEndpointIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/notificationEndpoints/{endpointID}/labels/{labelID}',
    tags: ['NotificationEndpoints'],
    summary: 'Delete a label from a notification endpoint',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ endpointID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

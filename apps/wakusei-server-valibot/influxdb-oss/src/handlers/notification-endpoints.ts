import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      orgID: v.string(),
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
  .input(v.object({ endpointID: v.string() }))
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
  .input(v.object({ endpointID: v.string() }))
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
  .input(v.object({ endpointID: v.string() }))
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
    v.object({
      endpointID: v.string(),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      status: v.optional(v.picklist(['active', 'inactive'])),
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
  .input(v.object({ endpointID: v.string() }))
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
  .input(
    v.object({
      endpointID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
    }),
  )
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
  .input(v.object({ endpointID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      orgID: z.string(),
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
  .input(z.object({ endpointID: z.string() }))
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
  .input(z.object({ endpointID: z.string() }))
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
  .input(z.object({ endpointID: z.string() }))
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
    z.object({
      endpointID: z.string(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      status: z.enum(['active', 'inactive']).exactOptional(),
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
  .input(z.object({ endpointID: z.string() }))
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
    z.object({
      endpointID: z.string(),
      labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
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
  .input(z.object({ endpointID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

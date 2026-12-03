import { os } from '@orpc/server'
import * as z from 'zod'
import { BundleNotificationEntitySchema } from '../components'

export const getBundleNotifications = os
  .route({
    method: 'GET',
    path: '/bundle_notifications',
    tags: ['bundle_notifications'],
    summary: 'List Bundle Notifications',
    description: 'List Bundle Notifications',
    successDescription: 'A list of BundleNotifications objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      bundle_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BundleNotificationEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBundleNotifications = os
  .route({
    method: 'POST',
    path: '/bundle_notifications',
    tags: ['bundle_notifications'],
    summary: 'Create Bundle Notification',
    description: 'Create Bundle Notification',
    successStatus: 201,
    successDescription: 'The BundleNotifications object.',
  })
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBundleNotificationsId = os
  .route({
    method: 'GET',
    path: '/bundle_notifications/{id}',
    tags: ['bundle_notifications'],
    summary: 'Show Bundle Notification',
    description: 'Show Bundle Notification',
    successDescription: 'The BundleNotifications object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBundleNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/bundle_notifications/{id}',
    tags: ['bundle_notifications'],
    summary: 'Delete Bundle Notification',
    description: 'Delete Bundle Notification',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBundleNotificationsId = os
  .route({
    method: 'PATCH',
    path: '/bundle_notifications/{id}',
    tags: ['bundle_notifications'],
    summary: 'Update Bundle Notification',
    description: 'Update Bundle Notification',
    successDescription: 'The BundleNotifications object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

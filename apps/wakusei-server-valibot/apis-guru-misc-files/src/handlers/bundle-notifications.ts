import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      bundle_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(BundleNotificationEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

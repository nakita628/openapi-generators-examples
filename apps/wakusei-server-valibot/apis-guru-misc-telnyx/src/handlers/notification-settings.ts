import { os } from '@orpc/server'
import * as v from 'valibot'
import { NotificationSettingSchema, PaginationMetaSchema } from '../components'

export const getNotificationSettings = os
  .route({
    method: 'GET',
    path: '/notification_settings',
    tags: ['Notifications'],
    summary: 'List notification settings',
    description: 'List notification settings.',
    successDescription: 'Returns a list of notification settings.',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[notification_profile_id][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
      ),
      'filter[notification_channel][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
      ),
      'filter[notification_event_condition_id][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
      ),
      'filter[associated_record_type][eq]': v.optional(
        v.pipe(v.picklist(['account', 'phone_number']), v.metadata({ examples: ['phone_number'] })),
      ),
      'filter[status][eq]': v.optional(
        v.pipe(
          v.picklist([
            'enabled',
            'enable-received',
            'enable-pending',
            'enable-submtited',
            'delete-received',
            'delete-pending',
            'delete-submitted',
            'deleted',
          ]),
          v.metadata({ examples: ['enable-received'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(NotificationSettingSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationSettings = os
  .route({
    method: 'POST',
    path: '/notification_settings',
    tags: ['Notifications'],
    summary: 'Add a Notification Setting',
    description: 'Add a notification setting.',
    successDescription: 'A Notification Setting response',
  })
  .input(NotificationSettingSchema)
  .output(v.partial(v.object({ data: NotificationSettingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationSettingsId = os
  .route({
    method: 'GET',
    path: '/notification_settings/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification setting',
    description: 'Retrieve a notification setting.',
    successDescription: 'A Notification Setting response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: NotificationSettingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationSettingsId = os
  .route({
    method: 'DELETE',
    path: '/notification_settings/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification setting',
    description: 'Delete a notification setting.',
    successDescription: 'A Notification Setting response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: NotificationSettingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { NotificationChannelSchema, PaginationMetaSchema } from '../components'

export const getNotificationChannels = os
  .route({
    method: 'GET',
    path: '/notification_channels',
    tags: ['Notifications'],
    summary: 'List notification channels',
    description: 'List notification channels.',
    successDescription: 'Returns a list of notification channels.',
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
      'filter[channel_type_id][eq]': v.optional(
        v.pipe(
          v.picklist(['webhook', 'sms', 'email', 'voice']),
          v.metadata({ examples: ['webhook'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(NotificationChannelSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationChannels = os
  .route({
    method: 'POST',
    path: '/notification_channels',
    tags: ['Notifications'],
    summary: 'Create a notification channel',
    description: 'Create a notification channel.',
    successDescription: 'A Notification Channel response',
  })
  .input(NotificationChannelSchema)
  .output(v.partial(v.object({ data: NotificationChannelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationChannelsId = os
  .route({
    method: 'GET',
    path: '/notification_channels/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification channel',
    description: 'Retrieve a notification channel.',
    successDescription: 'A Notification Channel response',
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
  .output(v.partial(v.object({ data: NotificationChannelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationChannelsId = os
  .route({
    method: 'DELETE',
    path: '/notification_channels/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification channel',
    description: 'Delete a notification channel.',
    successDescription: 'A Notification Channel response',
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
  .output(v.partial(v.object({ data: NotificationChannelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationChannelsId = os
  .route({
    method: 'PATCH',
    path: '/notification_channels/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification channel',
    description: 'Update a notification channel.',
    successDescription: 'A Notification Channel response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      channel_destination: v.optional(
        v.pipe(
          v.string(),
          v.description('The destination associated with the channel type.'),
          v.metadata({ examples: ['+13125550000'] }),
        ),
      ),
      channel_type_id: v.optional(
        v.pipe(
          v.picklist(['sms', 'voice', 'email', 'webhook']),
          v.description('A Channel Type ID'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ISO 8601 formatted date indicating when the resource was created.'),
          v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
        ),
      ),
      notification_profile_id: v.optional(
        v.pipe(
          v.string(),
          v.description('A UUID reference to the associated Notification Profile.'),
          v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('ISO 8601 formatted date indicating when the resource was updated.'),
          v.metadata({ examples: ['2019-10-15T10:07:15.527Z'], readOnly: true }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: NotificationChannelSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

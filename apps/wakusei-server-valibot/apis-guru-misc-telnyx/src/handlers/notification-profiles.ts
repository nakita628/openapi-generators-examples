import { os } from '@orpc/server'
import * as v from 'valibot'
import { NotificationProfileSchema, PaginationMetaSchema } from '../components'

export const getNotificationProfiles = os
  .route({
    method: 'GET',
    path: '/notification_profiles',
    tags: ['Notifications'],
    summary: 'List all Notifications Profiles',
    description: 'Returns a list of your notifications profiles.',
    successDescription: 'Returns a list of notification profiles.',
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
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(NotificationProfileSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificationProfiles = os
  .route({
    method: 'POST',
    path: '/notification_profiles',
    tags: ['Notifications'],
    summary: 'Create a notification profile',
    description: 'Create a notification profile.',
    successDescription: 'A Notification Profile response',
  })
  .input(NotificationProfileSchema)
  .output(v.partial(v.object({ data: NotificationProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationProfilesId = os
  .route({
    method: 'GET',
    path: '/notification_profiles/{id}',
    tags: ['Notifications'],
    summary: 'Retrieve a notification profile',
    description: 'Retrieve a notification profile.',
    successDescription: 'A Notification Profile response',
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
  .output(v.partial(v.object({ data: NotificationProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationProfilesId = os
  .route({
    method: 'DELETE',
    path: '/notification_profiles/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification profile',
    description: 'Delete a notification profile.',
    successDescription: 'A Notification Profile response',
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
  .output(v.partial(v.object({ data: NotificationProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNotificationProfilesId = os
  .route({
    method: 'PATCH',
    path: '/notification_profiles/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification profile',
    description: 'Update a notification profile.',
    successDescription: 'A Notification Profile response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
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
      name: v.optional(v.pipe(v.string(), v.description('A human readable name.'))),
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
  .output(v.partial(v.object({ data: NotificationProfileSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

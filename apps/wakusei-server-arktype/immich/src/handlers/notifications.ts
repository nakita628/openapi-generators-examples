import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  NotificationDeleteAllDtoSchema,
  NotificationDtoSchema,
  NotificationLevelSchema,
  NotificationTypeSchema,
  NotificationUpdateAllDtoSchema,
} from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Retrieve notifications',
    description: 'Retrieve a list of notifications.',
  })
  .input(
    type({
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'level?': NotificationLevelSchema,
      'type?': NotificationTypeSchema,
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(NotificationDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotifications = os
  .route({
    method: 'PUT',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Update notifications',
    description:
      'Update a list of notifications. Allows to bulk-set the read status of notifications.',
    successStatus: 204,
  })
  .input(NotificationUpdateAllDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotifications = os
  .route({
    method: 'DELETE',
    path: '/notifications',
    tags: ['Notifications'],
    summary: 'Delete notifications',
    description: 'Delete a list of notifications at once.',
    successStatus: 204,
  })
  .input(NotificationDeleteAllDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Get a notification',
    description: 'Retrieve a specific notification identified by id.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(NotificationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNotificationsId = os
  .route({
    method: 'PUT',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Update a notification',
    description: 'Update a specific notification to set its read status.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'readAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Date when notification was read'),
    }),
  )
  .output(NotificationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/notifications/{id}',
    tags: ['Notifications'],
    summary: 'Delete a notification',
    description: 'Delete a specific notification.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

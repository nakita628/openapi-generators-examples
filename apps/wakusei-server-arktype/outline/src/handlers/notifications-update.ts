import { os } from '@orpc/server'
import { type } from 'arktype'
import { NotificationSchema, PolicySchema } from '../components'

export const postNotificationsUpdate = os
  .route({
    method: 'POST',
    path: '/notifications.update',
    tags: ['Notifications'],
    summary: 'Update a notification',
    description:
      'Update a single notification, for example to mark it as viewed or archived by setting the relevant timestamp.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the notification.'),
      'viewedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time the notification was viewed, or `null` to mark it unviewed.'),
      'archivedAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time the notification was archived, or `null` to unarchive it.'),
    }),
  )
  .output(type({ 'data?': NotificationSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

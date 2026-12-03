import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DataExportSchema,
  EventActionsSchema,
  EventRequestSchema,
  EventSchema,
  EventStatsSchema,
  EventTopPerUserSchema,
  EventVolumeSchema,
  NotificationRuleRequestSchema,
  NotificationRuleSchema,
  NotificationSchema,
  NotificationTransportRequestSchema,
  NotificationTransportSchema,
  NotificationTransportTestSchema,
  PaginatedEventListSchema,
  PaginatedNotificationListSchema,
  PaginatedNotificationRuleListSchema,
  PaginatedNotificationTransportListSchema,
  SeverityEnumSchema,
  TransportModeEnumSchema,
  TypeCreateSchema,
  UsedBySchema,
} from '../components'

export const getEventsEvents = os
  .route({
    method: 'GET',
    path: '/events/events/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
  })
  .input(
    v.object({
      action: v.optional(v.string()),
      actions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventActionsSchema),
        ),
      ),
      brand_name: v.optional(v.string()),
      client_ip: v.optional(v.string()),
      context_authorized_app: v.optional(v.string()),
      context_device: v.optional(v.string()),
      context_model_app: v.optional(v.string()),
      context_model_name: v.optional(v.string()),
      context_model_pk: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(PaginatedEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEvents = os
  .route({
    method: 'POST',
    path: '/events/events/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
    successStatus: 201,
  })
  .input(EventRequestSchema)
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsEventUuid = os
  .route({
    method: 'GET',
    path: '/events/events/{event_uuid}/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
  })
  .input(
    v.object({
      event_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsEventsEventUuid = os
  .route({
    method: 'PUT',
    path: '/events/events/{event_uuid}/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
  })
  .input(
    v.object({
      event_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user: v.optional(v.record(v.string(), v.any())),
      action: EventActionsSchema,
      app: v.pipe(v.string(), v.minCodePoints(1)),
      context: v.optional(v.record(v.string(), v.any())),
      client_ip: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      brand: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsEventsEventUuid = os
  .route({
    method: 'DELETE',
    path: '/events/events/{event_uuid}/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      event_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsEventsEventUuid = os
  .route({
    method: 'PATCH',
    path: '/events/events/{event_uuid}/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
  })
  .input(
    v.object({
      event_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user: v.optional(v.record(v.string(), v.any())),
      action: v.optional(EventActionsSchema),
      app: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      context: v.optional(v.record(v.string(), v.any())),
      client_ip: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      expires: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      brand: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsActions = os
  .route({
    method: 'GET',
    path: '/events/events/actions/',
    tags: ['events'],
    description: 'Get all actions',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventsExport = os
  .route({
    method: 'POST',
    path: '/events/events/export/',
    tags: ['events'],
    description:
      'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
    successStatus: 201,
  })
  .input(
    v.object({
      action: v.optional(v.string()),
      actions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventActionsSchema),
        ),
      ),
      brand_name: v.optional(v.string()),
      client_ip: v.optional(v.string()),
      context_authorized_app: v.optional(v.string()),
      context_device: v.optional(v.string()),
      context_model_app: v.optional(v.string()),
      context_model_name: v.optional(v.string()),
      context_model_pk: v.optional(v.string()),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsStats = os
  .route({
    method: 'GET',
    path: '/events/events/stats/',
    tags: ['events'],
    description: 'Get event stats for specified filters and count steps',
  })
  .input(
    v.object({
      action: v.optional(v.string()),
      actions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventActionsSchema),
        ),
      ),
      brand_name: v.optional(v.string()),
      client_ip: v.optional(v.string()),
      context_authorized_app: v.optional(v.string()),
      context_device: v.optional(v.string()),
      context_model_app: v.optional(v.string()),
      context_model_name: v.optional(v.string()),
      context_model_pk: v.optional(v.string()),
      count_steps: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
      ),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(EventStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsTopPerUser = os
  .route({
    method: 'GET',
    path: '/events/events/top_per_user/',
    tags: ['events'],
    description: 'Get the top_n events grouped by user count',
  })
  .input(
    v.object({
      action: v.optional(v.string()),
      actions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventActionsSchema),
        ),
      ),
      brand_name: v.optional(v.string()),
      client_ip: v.optional(v.string()),
      context_authorized_app: v.optional(v.string()),
      context_device: v.optional(v.string()),
      context_model_app: v.optional(v.string()),
      context_model_name: v.optional(v.string()),
      context_model_pk: v.optional(v.string()),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      top_n: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      ),
      username: v.optional(v.string()),
    }),
  )
  .output(v.array(EventTopPerUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsVolume = os
  .route({
    method: 'GET',
    path: '/events/events/volume/',
    tags: ['events'],
    description: 'Get event volume for specified filters and timeframe',
  })
  .input(
    v.object({
      action: v.optional(v.string()),
      actions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventActionsSchema),
        ),
      ),
      brand_name: v.optional(v.string()),
      client_ip: v.optional(v.string()),
      context_authorized_app: v.optional(v.string()),
      context_device: v.optional(v.string()),
      context_model_app: v.optional(v.string()),
      context_model_name: v.optional(v.string()),
      context_model_pk: v.optional(v.string()),
      history_days: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '7',
          ),
          v.metadata({ default: 7 }),
        ),
      ),
      ordering: v.optional(v.string()),
      search: v.optional(v.string()),
      username: v.optional(v.string()),
    }),
  )
  .output(v.array(EventVolumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsNotifications = os
  .route({
    method: 'GET',
    path: '/events/notifications/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    v.object({
      body: v.optional(v.string()),
      created: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      event: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      seen: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      severity: v.optional(SeverityEnumSchema),
      user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PaginatedNotificationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsNotificationsUuid = os
  .route({
    method: 'GET',
    path: '/events/notifications/{uuid}/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsNotificationsUuid = os
  .route({
    method: 'PUT',
    path: '/events/notifications/{uuid}/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      hyperlink: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      hyperlink_label: v.optional(v.nullable(v.string())),
      event: v.optional(EventRequestSchema),
      seen: v.optional(v.boolean()),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsNotificationsUuid = os
  .route({
    method: 'DELETE',
    path: '/events/notifications/{uuid}/',
    tags: ['events'],
    description: 'Notification Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsNotificationsUuid = os
  .route({
    method: 'PATCH',
    path: '/events/notifications/{uuid}/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      hyperlink: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      hyperlink_label: v.optional(v.nullable(v.string())),
      event: v.optional(EventRequestSchema),
      seen: v.optional(v.boolean()),
    }),
  )
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsNotificationsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/events/notifications/{uuid}/used_by/',
    tags: ['events'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsNotificationsMarkAllSeen = os
  .route({
    method: 'POST',
    path: '/events/notifications/mark_all_seen/',
    tags: ['events'],
    description: "Mark all the user's notifications as seen",
    successStatus: 204,
    successDescription: 'Marked tasks as read successfully.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsRules = os
  .route({
    method: 'GET',
    path: '/events/rules/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
  })
  .input(
    v.object({
      destination_group__name: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      severity: v.optional(
        v.pipe(
          SeverityEnumSchema,
          v.description('Controls which severity level the created notifications will have.\n\n'),
        ),
      ),
    }),
  )
  .output(PaginatedNotificationRuleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsRules = os
  .route({
    method: 'POST',
    path: '/events/rules/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
    successStatus: 201,
  })
  .input(NotificationRuleRequestSchema)
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsRulesPbmUuid = os
  .route({
    method: 'GET',
    path: '/events/rules/{pbm_uuid}/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsRulesPbmUuid = os
  .route({
    method: 'PUT',
    path: '/events/rules/{pbm_uuid}/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      transports: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
          ),
        ),
      ),
      severity: v.optional(
        v.pipe(
          SeverityEnumSchema,
          v.description('Controls which severity level the created notifications will have.'),
        ),
      ),
      destination_group: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
          ),
        ),
      ),
      destination_event_user: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
          ),
        ),
      ),
    }),
  )
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsRulesPbmUuid = os
  .route({
    method: 'DELETE',
    path: '/events/rules/{pbm_uuid}/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsRulesPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/events/rules/{pbm_uuid}/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      transports: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
          ),
        ),
      ),
      severity: v.optional(
        v.pipe(
          SeverityEnumSchema,
          v.description('Controls which severity level the created notifications will have.'),
        ),
      ),
      destination_group: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
          ),
        ),
      ),
      destination_event_user: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
          ),
        ),
      ),
    }),
  )
  .output(NotificationRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsRulesPbmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/events/rules/{pbm_uuid}/used_by/',
    tags: ['events'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransports = os
  .route({
    method: 'GET',
    path: '/events/transports/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    v.object({
      mode: v.optional(TransportModeEnumSchema),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      send_once: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      webhook_url: v.optional(v.string()),
    }),
  )
  .output(PaginatedNotificationTransportListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsTransports = os
  .route({
    method: 'POST',
    path: '/events/transports/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
    successStatus: 201,
  })
  .input(NotificationTransportRequestSchema)
  .output(NotificationTransportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransportsUuid = os
  .route({
    method: 'GET',
    path: '/events/transports/{uuid}/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(NotificationTransportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsTransportsUuid = os
  .route({
    method: 'PUT',
    path: '/events/transports/{uuid}/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      mode: v.optional(TransportModeEnumSchema),
      webhook_url: v.optional(v.pipe(v.string(), v.url())),
      webhook_ca: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
          ),
        ),
      ),
      webhook_mapping_body: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
          ),
        ),
      ),
      webhook_mapping_headers: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          ),
        ),
      ),
      email_subject_prefix: v.optional(v.string()),
      email_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      send_once: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Only send notification once, for example when sending a webhook into a chat channel.',
          ),
        ),
      ),
    }),
  )
  .output(NotificationTransportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsTransportsUuid = os
  .route({
    method: 'DELETE',
    path: '/events/transports/{uuid}/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsTransportsUuid = os
  .route({
    method: 'PATCH',
    path: '/events/transports/{uuid}/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      mode: v.optional(TransportModeEnumSchema),
      webhook_url: v.optional(v.pipe(v.string(), v.url())),
      webhook_ca: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
          ),
        ),
      ),
      webhook_mapping_body: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
          ),
        ),
      ),
      webhook_mapping_headers: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          ),
        ),
      ),
      email_subject_prefix: v.optional(v.string()),
      email_template: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      send_once: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Only send notification once, for example when sending a webhook into a chat channel.',
          ),
        ),
      ),
    }),
  )
  .output(NotificationTransportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsTransportsUuidTest = os
  .route({
    method: 'POST',
    path: '/events/transports/{uuid}/test/',
    tags: ['events'],
    description:
      'Send example notification using selected transport. Requires\nModify permissions.',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(NotificationTransportTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransportsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/events/transports/{uuid}/used_by/',
    tags: ['events'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

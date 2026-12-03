import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'action?': type('string'),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventActionsSchema).array(),
      ),
      'brand_name?': type('string'),
      'client_ip?': type('string'),
      'context_authorized_app?': type('string'),
      'context_device?': type('string'),
      'context_model_app?': type('string'),
      'context_model_name?': type('string'),
      'context_model_pk?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'username?': type('string'),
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
  .input(type({ event_uuid: type('string.uuid') }))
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
    type({
      event_uuid: type('string.uuid'),
      'user?': type({ '[string]': 'unknown' }),
      action: EventActionsSchema,
      app: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'context?': type({ '[string]': 'unknown' }),
      'client_ip?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'brand?': type({ '[string]': 'unknown' }),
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
  .input(type({ event_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsEventsEventUuid = os
  .route({
    method: 'PATCH',
    path: '/events/events/{event_uuid}/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
  })
  .input(
    type({
      event_uuid: type('string.uuid'),
      'user?': type({ '[string]': 'unknown' }),
      'action?': EventActionsSchema,
      'app?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'context?': type({ '[string]': 'unknown' }),
      'client_ip?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'expires?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'brand?': type({ '[string]': 'unknown' }),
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
  .output(type(TypeCreateSchema).array())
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
    type({
      'action?': type('string'),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventActionsSchema).array(),
      ),
      'brand_name?': type('string'),
      'client_ip?': type('string'),
      'context_authorized_app?': type('string'),
      'context_device?': type('string'),
      'context_model_app?': type('string'),
      'context_model_name?': type('string'),
      'context_model_pk?': type('string'),
      'ordering?': type('string'),
      'search?': type('string'),
      'username?': type('string'),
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
    type({
      'action?': type('string'),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventActionsSchema).array(),
      ),
      'brand_name?': type('string'),
      'client_ip?': type('string'),
      'context_authorized_app?': type('string'),
      'context_device?': type('string'),
      'context_model_app?': type('string'),
      'context_model_name?': type('string'),
      'context_model_pk?': type('string'),
      count_steps: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      ),
      'ordering?': type('string'),
      'search?': type('string'),
      'username?': type('string'),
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
    type({
      'action?': type('string'),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventActionsSchema).array(),
      ),
      'brand_name?': type('string'),
      'client_ip?': type('string'),
      'context_authorized_app?': type('string'),
      'context_device?': type('string'),
      'context_model_app?': type('string'),
      'context_model_name?': type('string'),
      'context_model_pk?': type('string'),
      'ordering?': type('string'),
      'search?': type('string'),
      'top_n?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'username?': type('string'),
    }),
  )
  .output(type(EventTopPerUserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsVolume = os
  .route({
    method: 'GET',
    path: '/events/events/volume/',
    tags: ['events'],
    description: 'Get event volume for specified filters and timeframe',
  })
  .input(
    type({
      'action?': type('string'),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventActionsSchema).array(),
      ),
      'brand_name?': type('string'),
      'client_ip?': type('string'),
      'context_authorized_app?': type('string'),
      'context_device?': type('string'),
      'context_model_app?': type('string'),
      'context_model_name?': type('string'),
      'context_model_pk?': type('string'),
      'history_days?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
      'username?': type('string'),
    }),
  )
  .output(type(EventVolumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsNotifications = os
  .route({
    method: 'GET',
    path: '/events/notifications/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    type({
      'body?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'event?': type('string.uuid'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'seen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'severity?': SeverityEnumSchema,
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'hyperlink?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'hyperlink_label?': type('string | null'),
      'event?': EventRequestSchema,
      'seen?': type('boolean'),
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
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsNotificationsUuid = os
  .route({
    method: 'PATCH',
    path: '/events/notifications/{uuid}/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'hyperlink?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'hyperlink_label?': type('string | null'),
      'event?': EventRequestSchema,
      'seen?': type('boolean'),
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
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
    type({
      'destination_group__name?': type('string'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'severity?': SeverityEnumSchema.describe(
        'Controls which severity level the created notifications will have.\n\n',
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
  .input(type({ pbm_uuid: type('string.uuid') }))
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
    type({
      pbm_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'transports?': type('string.uuid[]').describe(
        'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      ),
      'severity?': SeverityEnumSchema.describe(
        'Controls which severity level the created notifications will have.',
      ),
      'destination_group?': type('string.uuid | null').describe(
        "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
      ),
      'destination_event_user?': type('boolean').describe(
        'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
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
  .input(type({ pbm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsRulesPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/events/rules/{pbm_uuid}/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
  })
  .input(
    type({
      pbm_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'transports?': type('string.uuid[]').describe(
        'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      ),
      'severity?': SeverityEnumSchema.describe(
        'Controls which severity level the created notifications will have.',
      ),
      'destination_group?': type('string.uuid | null').describe(
        "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
      ),
      'destination_event_user?': type('boolean').describe(
        'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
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
  .input(type({ pbm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransports = os
  .route({
    method: 'GET',
    path: '/events/transports/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    type({
      'mode?': TransportModeEnumSchema,
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'send_once?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'webhook_url?': type('string'),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'mode?': TransportModeEnumSchema,
      'webhook_url?': type('string.url'),
      'webhook_ca?': type('string.uuid | null').describe(
        'When set, the selected certificate is used to validate the certificate of the webhook server.',
      ),
      'webhook_mapping_body?': type('string.uuid | null').describe(
        'Customize the body of the request. Mapping should return data that is JSON-serializable.',
      ),
      'webhook_mapping_headers?': type('string.uuid | null').describe(
        'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      ),
      'email_subject_prefix?': type('string'),
      'email_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'send_once?': type('boolean').describe(
        'Only send notification once, for example when sending a webhook into a chat channel.',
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
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsTransportsUuid = os
  .route({
    method: 'PATCH',
    path: '/events/transports/{uuid}/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'mode?': TransportModeEnumSchema,
      'webhook_url?': type('string.url'),
      'webhook_ca?': type('string.uuid | null').describe(
        'When set, the selected certificate is used to validate the certificate of the webhook server.',
      ),
      'webhook_mapping_body?': type('string.uuid | null').describe(
        'Customize the body of the request. Mapping should return data that is JSON-serializable.',
      ),
      'webhook_mapping_headers?': type('string.uuid | null').describe(
        'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      ),
      'email_subject_prefix?': type('string'),
      'email_template?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'send_once?': type('boolean').describe(
        'Only send notification once, for example when sending a webhook into a chat channel.',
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
  .input(type({ uuid: type('string.uuid') }))
  .output(NotificationTransportTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransportsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/events/transports/{uuid}/used_by/',
    tags: ['events'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

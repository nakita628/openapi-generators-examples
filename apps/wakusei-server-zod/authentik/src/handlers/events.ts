import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      action: z.string().exactOptional(),
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventActionsSchema),
        )
        .exactOptional(),
      brand_name: z.string().exactOptional(),
      client_ip: z.string().exactOptional(),
      context_authorized_app: z.string().exactOptional(),
      context_device: z.string().exactOptional(),
      context_model_app: z.string().exactOptional(),
      context_model_name: z.string().exactOptional(),
      context_model_pk: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      username: z.string().exactOptional(),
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
  .input(z.object({ event_uuid: z.uuid() }))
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
    z.object({
      event_uuid: z.uuid(),
      user: z.record(z.string(), z.any()).exactOptional(),
      action: EventActionsSchema,
      app: z.string().min(1),
      context: z.record(z.string(), z.any()).exactOptional(),
      client_ip: z.string().min(1).nullable().exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
      brand: z.record(z.string(), z.any()).exactOptional(),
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
  .input(z.object({ event_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsEventsEventUuid = os
  .route({
    method: 'PATCH',
    path: '/events/events/{event_uuid}/',
    tags: ['events'],
    description: 'Event Read-Only Viewset',
  })
  .input(
    z.object({
      event_uuid: z.uuid(),
      user: z.record(z.string(), z.any()).exactOptional(),
      action: EventActionsSchema.exactOptional(),
      app: z.string().min(1).exactOptional(),
      context: z.record(z.string(), z.any()).exactOptional(),
      client_ip: z.string().min(1).nullable().exactOptional(),
      expires: z.iso.datetime({ offset: true }).exactOptional(),
      brand: z.record(z.string(), z.any()).exactOptional(),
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
  .output(z.array(TypeCreateSchema))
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
    z.object({
      action: z.string().exactOptional(),
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventActionsSchema),
        )
        .exactOptional(),
      brand_name: z.string().exactOptional(),
      client_ip: z.string().exactOptional(),
      context_authorized_app: z.string().exactOptional(),
      context_device: z.string().exactOptional(),
      context_model_app: z.string().exactOptional(),
      context_model_name: z.string().exactOptional(),
      context_model_pk: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
      username: z.string().exactOptional(),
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
    z.object({
      action: z.string().exactOptional(),
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventActionsSchema),
        )
        .exactOptional(),
      brand_name: z.string().exactOptional(),
      client_ip: z.string().exactOptional(),
      context_authorized_app: z.string().exactOptional(),
      context_device: z.string().exactOptional(),
      context_model_app: z.string().exactOptional(),
      context_model_name: z.string().exactOptional(),
      context_model_pk: z.string().exactOptional(),
      count_steps: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(1)),
      ),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
      username: z.string().exactOptional(),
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
    z.object({
      action: z.string().exactOptional(),
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventActionsSchema),
        )
        .exactOptional(),
      brand_name: z.string().exactOptional(),
      client_ip: z.string().exactOptional(),
      context_authorized_app: z.string().exactOptional(),
      context_device: z.string().exactOptional(),
      context_model_app: z.string().exactOptional(),
      context_model_name: z.string().exactOptional(),
      context_model_pk: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
      top_n: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(15)
        .exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .output(z.array(EventTopPerUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventsVolume = os
  .route({
    method: 'GET',
    path: '/events/events/volume/',
    tags: ['events'],
    description: 'Get event volume for specified filters and timeframe',
  })
  .input(
    z.object({
      action: z.string().exactOptional(),
      actions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventActionsSchema),
        )
        .exactOptional(),
      brand_name: z.string().exactOptional(),
      client_ip: z.string().exactOptional(),
      context_authorized_app: z.string().exactOptional(),
      context_device: z.string().exactOptional(),
      context_model_app: z.string().exactOptional(),
      context_model_name: z.string().exactOptional(),
      context_model_pk: z.string().exactOptional(),
      history_days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(7)
        .exactOptional(),
      ordering: z.string().exactOptional(),
      search: z.string().exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .output(z.array(EventVolumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsNotifications = os
  .route({
    method: 'GET',
    path: '/events/notifications/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    z.object({
      body: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      event: z.uuid().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      seen: z.stringbool().exactOptional(),
      severity: SeverityEnumSchema.exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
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
    z.object({
      uuid: z.uuid(),
      hyperlink: z.string().max(4096).nullable().exactOptional(),
      hyperlink_label: z.string().nullable().exactOptional(),
      event: EventRequestSchema.exactOptional(),
      seen: z.boolean().exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsNotificationsUuid = os
  .route({
    method: 'PATCH',
    path: '/events/notifications/{uuid}/',
    tags: ['events'],
    description: 'Notification Viewset',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      hyperlink: z.string().max(4096).nullable().exactOptional(),
      hyperlink_label: z.string().nullable().exactOptional(),
      event: EventRequestSchema.exactOptional(),
      seen: z.boolean().exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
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
    z.object({
      destination_group__name: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      severity: SeverityEnumSchema.meta({
        description: 'Controls which severity level the created notifications will have.\n\n',
      }).exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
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
    z.object({
      pbm_uuid: z.uuid(),
      name: z.string().min(1),
      transports: z
        .array(z.uuid())
        .meta({
          description:
            'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
        })
        .exactOptional(),
      severity: SeverityEnumSchema.meta({
        description: 'Controls which severity level the created notifications will have.',
      }).exactOptional(),
      destination_group: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        })
        .exactOptional(),
      destination_event_user: z
        .boolean()
        .meta({
          description:
            'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
        })
        .exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsRulesPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/events/rules/{pbm_uuid}/',
    tags: ['events'],
    description: 'NotificationRule Viewset',
  })
  .input(
    z.object({
      pbm_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      transports: z
        .array(z.uuid())
        .meta({
          description:
            'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
        })
        .exactOptional(),
      severity: SeverityEnumSchema.meta({
        description: 'Controls which severity level the created notifications will have.',
      }).exactOptional(),
      destination_group: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        })
        .exactOptional(),
      destination_event_user: z
        .boolean()
        .meta({
          description:
            'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
        })
        .exactOptional(),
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
  .input(z.object({ pbm_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransports = os
  .route({
    method: 'GET',
    path: '/events/transports/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    z.object({
      mode: TransportModeEnumSchema.exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      send_once: z.stringbool().exactOptional(),
      webhook_url: z.string().exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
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
    z.object({
      uuid: z.uuid(),
      name: z.string().min(1),
      mode: TransportModeEnumSchema.exactOptional(),
      webhook_url: z.url().exactOptional(),
      webhook_ca: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        })
        .exactOptional(),
      webhook_mapping_body: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        })
        .exactOptional(),
      webhook_mapping_headers: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        })
        .exactOptional(),
      email_subject_prefix: z.string().exactOptional(),
      email_template: z.string().min(1).exactOptional(),
      send_once: z
        .boolean()
        .meta({
          description:
            'Only send notification once, for example when sending a webhook into a chat channel.',
        })
        .exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsTransportsUuid = os
  .route({
    method: 'PATCH',
    path: '/events/transports/{uuid}/',
    tags: ['events'],
    description: 'NotificationTransport Viewset',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      mode: TransportModeEnumSchema.exactOptional(),
      webhook_url: z.url().exactOptional(),
      webhook_ca: z
        .uuid()
        .nullable()
        .meta({
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        })
        .exactOptional(),
      webhook_mapping_body: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        })
        .exactOptional(),
      webhook_mapping_headers: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        })
        .exactOptional(),
      email_subject_prefix: z.string().exactOptional(),
      email_template: z.string().min(1).exactOptional(),
      send_once: z
        .boolean()
        .meta({
          description:
            'Only send notification once, for example when sending a webhook into a chat channel.',
        })
        .exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
  .output(NotificationTransportTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsTransportsUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/events/transports/{uuid}/used_by/',
    tags: ['events'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

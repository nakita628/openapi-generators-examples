import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEvents: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        actions: z.array(EventActionsSchema).exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEvents: t.procedure
    .input(EventRequestSchema)
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsEventUuid: t.procedure
    .input(z.object({ event_uuid: z.uuid() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventsEventUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventsEventUuid: t.procedure
    .input(z.object({ event_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsEventsEventUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsActions: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsEventsExport: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        actions: z.array(EventActionsSchema).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsStats: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        actions: z.array(EventActionsSchema).exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        count_steps: z.array(z.string().min(1)),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(EventStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsTopPerUser: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        actions: z.array(EventActionsSchema).exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        top_n: z.int().default(15).exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventTopPerUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsVolume: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        actions: z.array(EventActionsSchema).exactOptional(),
        brand_name: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        context_authorized_app: z.string().exactOptional(),
        context_device: z.string().exactOptional(),
        context_model_app: z.string().exactOptional(),
        context_model_name: z.string().exactOptional(),
        context_model_pk: z.string().exactOptional(),
        history_days: z.int().default(7).exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotifications: t.procedure
    .input(
      z.object({
        body: z.string().exactOptional(),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        event: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        seen: z.boolean().exactOptional(),
        severity: SeverityEnumSchema.exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedNotificationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsNotificationsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsNotificationsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEventsNotificationsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsNotificationsMarkAllSeen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsRules: t.procedure
    .input(
      z.object({
        destination_group__name: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        severity: SeverityEnumSchema.meta({
          description: 'Controls which severity level the created notifications will have.\n\n',
        }).exactOptional(),
      }),
    )
    .output(PaginatedNotificationRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsRules: t.procedure
    .input(NotificationRuleRequestSchema)
    .output(NotificationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(NotificationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsRulesPbmUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsRulesPbmUuid: t.procedure.input(z.object({ pbm_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEventsRulesPbmUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuidUsedBy: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransports: t.procedure
    .input(
      z.object({
        mode: TransportModeEnumSchema.exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        send_once: z.boolean().exactOptional(),
        webhook_url: z.string().exactOptional(),
      }),
    )
    .output(PaginatedNotificationTransportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransports: t.procedure
    .input(NotificationTransportRequestSchema)
    .output(NotificationTransportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(NotificationTransportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsTransportsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsTransportsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEventsTransportsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransportsUuidTest: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(NotificationTransportTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

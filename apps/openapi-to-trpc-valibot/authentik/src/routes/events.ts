import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEvents: t.procedure
    .input(
      v.partial(
        v.object({
          action: v.string(),
          actions: v.array(EventActionsSchema),
          brand_name: v.string(),
          client_ip: v.string(),
          context_authorized_app: v.string(),
          context_device: v.string(),
          context_model_app: v.string(),
          context_model_name: v.string(),
          context_model_pk: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          username: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventsEventUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventsEventUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsEventsEventUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsActions: t.procedure.output(v.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsEventsExport: t.procedure
    .input(
      v.partial(
        v.object({
          action: v.string(),
          actions: v.array(EventActionsSchema),
          brand_name: v.string(),
          client_ip: v.string(),
          context_authorized_app: v.string(),
          context_device: v.string(),
          context_model_app: v.string(),
          context_model_name: v.string(),
          context_model_pk: v.string(),
          ordering: v.string(),
          search: v.string(),
          username: v.string(),
        }),
      ),
    )
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsStats: t.procedure
    .input(
      v.object({
        action: v.optional(v.string()),
        actions: v.optional(v.array(EventActionsSchema)),
        brand_name: v.optional(v.string()),
        client_ip: v.optional(v.string()),
        context_authorized_app: v.optional(v.string()),
        context_device: v.optional(v.string()),
        context_model_app: v.optional(v.string()),
        context_model_name: v.optional(v.string()),
        context_model_pk: v.optional(v.string()),
        count_steps: v.array(v.pipe(v.string(), v.minCodePoints(1))),
        ordering: v.optional(v.string()),
        search: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(EventStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsTopPerUser: t.procedure
    .input(
      v.object({
        action: v.optional(v.string()),
        actions: v.optional(v.array(EventActionsSchema)),
        brand_name: v.optional(v.string()),
        client_ip: v.optional(v.string()),
        context_authorized_app: v.optional(v.string()),
        context_device: v.optional(v.string()),
        context_model_app: v.optional(v.string()),
        context_model_name: v.optional(v.string()),
        context_model_pk: v.optional(v.string()),
        ordering: v.optional(v.string()),
        search: v.optional(v.string()),
        top_n: v.optional(v.pipe(v.number(), v.integer()), 15),
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(EventTopPerUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsVolume: t.procedure
    .input(
      v.object({
        action: v.optional(v.string()),
        actions: v.optional(v.array(EventActionsSchema)),
        brand_name: v.optional(v.string()),
        client_ip: v.optional(v.string()),
        context_authorized_app: v.optional(v.string()),
        context_device: v.optional(v.string()),
        context_model_app: v.optional(v.string()),
        context_model_name: v.optional(v.string()),
        context_model_pk: v.optional(v.string()),
        history_days: v.optional(v.pipe(v.number(), v.integer()), 7),
        ordering: v.optional(v.string()),
        search: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(v.array(EventVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotifications: t.procedure
    .input(
      v.partial(
        v.object({
          body: v.string(),
          created: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          event: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          seen: v.boolean(),
          severity: SeverityEnumSchema,
          user: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedNotificationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuid: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsNotificationsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsNotificationsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsNotificationsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuidUsedBy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsNotificationsMarkAllSeen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsRules: t.procedure
    .input(
      v.partial(
        v.object({
          destination_group__name: v.string(),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          severity: v.pipe(
            SeverityEnumSchema,
            v.description('Controls which severity level the created notifications will have.\n\n'),
          ),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsRulesPbmUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsRulesPbmUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsRulesPbmUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuidUsedBy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransports: t.procedure
    .input(
      v.partial(
        v.object({
          mode: TransportModeEnumSchema,
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          send_once: v.boolean(),
          webhook_url: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsTransportsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsTransportsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsTransportsUuid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransportsUuidTest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuidUsedBy: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

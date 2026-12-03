import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.Array(EventActionsSchema)),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEvents: t.procedure
    .input(Schema.toStandardSchemaV1(EventRequestSchema))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsEventUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventsEventUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_uuid: Schema.String.check(Schema.isUUID()),
          user: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          action: EventActionsSchema,
          app: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          context: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          client_ip: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          brand: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventsEventUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsEventsEventUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_uuid: Schema.String.check(Schema.isUUID()),
          user: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          action: Schema.optionalKey(EventActionsSchema),
          app: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          context: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          client_ip: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          brand: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsActions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.Array(EventActionsSchema)),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.Array(EventActionsSchema)),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          count_steps: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsTopPerUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.Array(EventActionsSchema)),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          top_n: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventTopPerUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventsVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          actions: Schema.optionalKey(Schema.Array(EventActionsSchema)),
          brand_name: Schema.optionalKey(Schema.String),
          client_ip: Schema.optionalKey(Schema.String),
          context_authorized_app: Schema.optionalKey(Schema.String),
          context_device: Schema.optionalKey(Schema.String),
          context_model_app: Schema.optionalKey(Schema.String),
          context_model_name: Schema.optionalKey(Schema.String),
          context_model_pk: Schema.optionalKey(Schema.String),
          history_days: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(7)),
          ),
          ordering: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventVolumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          event: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          seen: Schema.optionalKey(Schema.Boolean),
          severity: Schema.optionalKey(SeverityEnumSchema),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedNotificationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsNotificationsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          hyperlink: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          hyperlink_label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          event: Schema.optionalKey(EventRequestSchema),
          seen: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsNotificationsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsNotificationsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          hyperlink: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ),
          ),
          hyperlink_label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          event: Schema.optionalKey(EventRequestSchema),
          seen: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsNotificationsUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsNotificationsMarkAllSeen: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destination_group__name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(
            SeverityEnumSchema.annotate({
              description: 'Controls which severity level the created notifications will have.\n\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedNotificationRuleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsRules: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsRulesPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
          severity: Schema.optionalKey(
            SeverityEnumSchema.annotate({
              description: 'Controls which severity level the created notifications will have.',
            }),
          ),
          destination_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
            }),
          ),
          destination_event_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsRulesPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsRulesPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          transports: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
            }),
          ),
          severity: Schema.optionalKey(
            SeverityEnumSchema.annotate({
              description: 'Controls which severity level the created notifications will have.',
            }),
          ),
          destination_group: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
            }),
          ),
          destination_event_user: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsRulesPbmUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(TransportModeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          send_once: Schema.optionalKey(Schema.Boolean),
          webhook_url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedNotificationTransportListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransports: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationTransportRequestSchema))
    .output(Schema.toStandardSchemaV1(NotificationTransportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(NotificationTransportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsTransportsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mode: Schema.optionalKey(TransportModeEnumSchema),
          webhook_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          webhook_ca: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, the selected certificate is used to validate the certificate of the webhook server.',
            }),
          ),
          webhook_mapping_body: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Customize the body of the request. Mapping should return data that is JSON-serializable.',
            }),
          ),
          webhook_mapping_headers: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
            }),
          ),
          email_subject_prefix: Schema.optionalKey(Schema.String),
          email_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          send_once: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Only send notification once, for example when sending a webhook into a chat channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationTransportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsTransportsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsTransportsUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          mode: Schema.optionalKey(TransportModeEnumSchema),
          webhook_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          webhook_ca: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'When set, the selected certificate is used to validate the certificate of the webhook server.',
            }),
          ),
          webhook_mapping_body: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Customize the body of the request. Mapping should return data that is JSON-serializable.',
            }),
          ),
          webhook_mapping_headers: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
            }),
          ),
          email_subject_prefix: Schema.optionalKey(Schema.String),
          email_template: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          send_once: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Only send notification once, for example when sending a webhook into a chat channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationTransportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsTransportsUuidTest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(NotificationTransportTestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsTransportsUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

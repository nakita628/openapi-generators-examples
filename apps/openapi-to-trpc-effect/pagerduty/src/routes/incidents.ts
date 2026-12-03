import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AcknowledgeLogEntrySchema,
  AlertSchema,
  AlertUpdateSchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  ChangeEventSchema,
  ConferenceBridgeSchema,
  CursorPaginationSchema,
  CustomFieldValueChangeLogEntrySchema,
  CustomFieldsEditableFieldOptionSchema,
  CustomFieldsEditableFieldSchema,
  CustomFieldsEditableFieldValueSchema,
  CustomFieldsFieldOptionSchema,
  CustomFieldsFieldSchema,
  CustomFieldsFieldValueSchema,
  CustomFieldsFieldWithOptionsSchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  EscalationPolicyReferenceSchema,
  ExhaustEscalationPathLogEntrySchema,
  FieldValueChangeLogEntrySchema,
  ImpactSchema,
  IncidentBodySchema,
  IncidentNoteSchema,
  IncidentReferenceSchema,
  IncidentReviewActionItemSchema,
  IncidentReviewListItemSchema,
  IncidentReviewMarkerSchema,
  IncidentReviewSchema,
  IncidentSchema,
  IncidentTypeCustomFieldWithOptionsSchema,
  IncidentTypeCustomFieldsSchema,
  IncidentTypeReferenceSchema,
  IncidentTypeSchema,
  NotificationSubscriberSchema,
  NotificationSubscriberWithContextSchema,
  NotificationSubscriptionWithContextSchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  PriorityReferenceSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RelatedIncidentMachineLearningRelationshipSchema,
  RelatedIncidentServiceDependencyRelationshipSchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  ResponderRequestSchema,
  ServiceReferenceSchema,
  SnoozeLogEntrySchema,
  StatusUpdateSchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
  UserReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          date_range: Schema.optionalKey(Schema.Literal('all')),
          incident_key: Schema.optionalKey(Schema.String),
          'service_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'team_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'user_ids[]': Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          'urgencies[]': Schema.optionalKey(Schema.Literals(['high', 'low'])),
          time_zone: Schema.optionalKey(Schema.String),
          'statuses[]': Schema.optionalKey(
            Schema.Literals(['triggered', 'acknowledged', 'resolved']),
          ),
          sort_by: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMaxLength(2), Schema.isUnique()),
          ),
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'acknowledgers',
              'agents',
              'assignees',
              'conference_bridge',
              'escalation_policies',
              'first_trigger_log_entries',
              'priorities',
              'services',
              'teams',
              'users',
            ]),
          ),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ incidents: Schema.Array(IncidentSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          incidents: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'The id of the incident to update.' }),
              type: Schema.Literals(['incident', 'incident_reference']).annotate({
                description: 'The incident type.',
              }),
              status: Schema.optionalKey(
                Schema.Literals(['resolved', 'acknowledged', 'triggered']).annotate({
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                }),
              ),
              resolution: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'The ID of the priority.' }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The user-provided short name of the priority.',
                      }),
                    ),
                    type: Schema.Literals(['priority', 'priority_reference']).annotate({
                      description: 'The type of the reference.',
                    }),
                  }),
                  Schema.String.annotate({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
                ]).annotate({
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                }),
              ),
              escalation_level: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Escalate the incident to this level in the escalation policy.',
                }),
              ),
              assignments: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({ assignee: Schema.optionalKey(UserReferenceSchema) }),
                ).annotate({ description: 'Assign the incident to these assignees.' }),
              ),
              incident_type: Schema.optionalKey(IncidentTypeReferenceSchema),
              escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
              urgency: Schema.optionalKey(
                Schema.Literals(['high', 'low']).annotate({
                  description: 'The urgency of the incident.',
                }),
              ),
              conference_bridge: Schema.optionalKey(ConferenceBridgeSchema),
            }),
          ).annotate({ description: 'An array of incidents, including the parameters to update.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ incidents: Schema.Array(IncidentSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident: Schema.Struct({
            type: Schema.Literal('incident'),
            title: Schema.String.annotate({
              description:
                'A succinct description of the nature, symptoms, cause, or effect of the incident.',
            }),
            service: ServiceReferenceSchema,
            priority: Schema.optionalKey(PriorityReferenceSchema),
            urgency: Schema.optionalKey(
              Schema.Literals(['high', 'low']).annotate({
                description: 'The urgency of the incident',
              }),
            ),
            body: Schema.optionalKey(IncidentBodySchema),
            incident_key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
              }),
            ),
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ assignee: Schema.optionalKey(UserReferenceSchema) }),
              ).annotate({
                description:
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
              }),
            ),
            incident_type: Schema.optionalKey(IncidentTypeReferenceSchema),
            escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
            conference_bridge: Schema.optionalKey(ConferenceBridgeSchema),
          }).annotate({ description: 'Details of the incident to be created.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'include[]': Schema.optionalKey(
            Schema.Literals([
              'acknowledgers',
              'agents',
              'assignees',
              'conference_bridge',
              'custom_fields',
              'escalation_policies',
              'first_trigger_log_entries',
              'priorities',
              'services',
              'teams',
              'users',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          incident: Schema.Struct({
            type: Schema.Literals(['incident', 'incident_reference']).annotate({
              description: 'The incident type.',
            }),
            status: Schema.optionalKey(
              Schema.Literals(['resolved', 'acknowledged', 'triggered']).annotate({
                description:
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'The ID of the priority.' }),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The user-provided short name of the priority.',
                    }),
                  ),
                  type: Schema.Literals(['priority', 'priority_reference']).annotate({
                    description: 'The type of the reference.',
                  }),
                }),
                Schema.String.annotate({
                  description:
                    'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                }),
              ]).annotate({
                description:
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              }),
            ),
            resolution: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'The new title of the incident.' }),
            ),
            escalation_level: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Escalate the incident to this level in the escalation policy.',
              }),
            ),
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ assignee: Schema.optionalKey(UserReferenceSchema) }),
              ).annotate({ description: 'Assign the incident to these assignees.' }),
            ),
            incident_type: Schema.optionalKey(IncidentTypeReferenceSchema),
            escalation_policy: Schema.optionalKey(EscalationPolicyReferenceSchema),
            urgency: Schema.optionalKey(
              Schema.Literals(['high', 'low']).annotate({
                description: 'The urgency of the incident.',
              }),
            ),
            conference_bridge: Schema.optionalKey(ConferenceBridgeSchema),
            service: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The ID of the service.' }),
                type: Schema.Literal('service_reference').annotate({
                  description: 'The type of the reference.',
                }),
              }).annotate({ description: 'Assign the incident to this service.' }),
            ),
          }).annotate({ description: 'The parameters of the incident to update.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          alert_key: Schema.optionalKey(Schema.String),
          'statuses[]': Schema.optionalKey(Schema.Literals(['triggered', 'resolved'])),
          sort_by: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              'resolved_at',
              'created_at:asc',
              'created_at:desc',
              'resolved_at:asc',
              'resolved_at:desc',
            ]),
          ),
          'include[]': Schema.optionalKey(
            Schema.Literals(['services', 'first_trigger_log_entries', 'incidents']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ alerts: Schema.Array(AlertSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          alerts: Schema.Array(AlertUpdateSchema).annotate({
            description: 'An array of alerts, including the parameters to update for each alert.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({ alerts: Schema.Array(AlertSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlertsAlertId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, alert_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ alert: AlertSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, alert_id: Schema.String, alert: AlertUpdateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ alert: AlertSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdBusinessServicesBusinessServiceIdImpacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          business_service_id: Schema.String,
          relation: Schema.Literals(['impacted', 'not_impacted']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relation: Schema.optionalKey(Schema.Literals(['impacted', 'not_impacted'])),
        }).annotate({ description: '' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdBusinessServicesImpacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CursorPaginationSchema
          const M1 = Schema.Struct({ services: Schema.optionalKey(Schema.Array(ImpactSchema)) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdCustomFieldsValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_fields: Schema.Array(CustomFieldsFieldValueSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdCustomFieldsValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          custom_fields: Schema.Array(CustomFieldsEditableFieldValueSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_fields: Schema.Array(CustomFieldsFieldValueSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdLogEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.String,
          time_zone: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          is_overview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'include[]': Schema.optionalKey(
            Schema.Literals(['incidents', 'services', 'channels', 'teams']),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({
            log_entries: Schema.Array(
              Schema.Union([
                AcknowledgeLogEntrySchema,
                AnnotateLogEntrySchema,
                AssignLogEntrySchema,
                DelegateLogEntrySchema,
                EscalateLogEntrySchema,
                ExhaustEscalationPathLogEntrySchema,
                NotifyLogEntrySchema,
                ReachAckLimitLogEntrySchema,
                ReachTriggerLimitLogEntrySchema,
                RepeatEscalationPathLogEntrySchema,
                ResolveLogEntrySchema,
                SnoozeLogEntrySchema,
                TriggerLogEntrySchema,
                UnacknowledgeLogEntrySchema,
                UrgencyChangeLogEntrySchema,
                FieldValueChangeLogEntrySchema,
                CustomFieldValueChangeLogEntrySchema,
              ]),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          source_incidents: Schema.Array(IncidentReferenceSchema).annotate({
            description:
              'The source incidents that will be merged into the target incident and resolved.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentReferenceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdNotes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ notes: Schema.Array(IncidentNoteSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          note: Schema.Struct({
            content: Schema.String.annotate({ description: 'The note content' }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ note: IncidentNoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdNotesNoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          note_id: Schema.String,
          note: Schema.Struct({
            content: Schema.String.annotate({ description: 'The note content' }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ note: IncidentNoteSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsIdNotesNoteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, note_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdOutlierIncident: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'additional_details[]': Schema.optionalKey(Schema.Literal('incident')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outlier_incident: Schema.optionalKey(
            Schema.Struct({
              incident: Schema.optionalKey(IncidentSchema),
              incident_template: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
                  cluster_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The cluster the Incident Template pattern belongs to',
                      readOnly: true,
                    }),
                  ),
                  mined_text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The Incident Template mined pattern text',
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            }).annotate({
              description:
                'Outlier Incident information calculated over the same Service as the given Incident.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdPastIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(999),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          past_incidents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                incident: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The globally unique identifier of the incident',
                      }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date/time the incident was first triggered',
                      }),
                    ),
                    self: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The URL at which the object is accessible',
                      }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The description of the nature, symptoms, cause, or effect of the incident',
                      }),
                    ),
                  }).annotate({ description: 'Incident model reference' }),
                ),
                score: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'The computed similarity score associated with the incident and parent incident ',
                  }),
                ),
              }),
            ).annotate({ description: 'Aggregate of past incidents' }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total number of Past Incidents if the total parameter was set in the request',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The maximum number of Incidents requested' }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedChangeEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          change_events: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = ChangeEventSchema
                const M1 = Schema.Struct({
                  correlation_reason: Schema.optionalKey(
                    Schema.Struct({
                      reason: Schema.optionalKey(
                        Schema.Literals(['most_recent', 'related_service', 'intelligent']).annotate(
                          {
                            description:
                              'The reason a change event was determined to be related to the given incident.',
                            readOnly: true,
                          },
                        ),
                      ),
                    }),
                  ),
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'additional_details[]': Schema.optionalKey(Schema.Literal('incident')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          related_incidents: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                incident: Schema.optionalKey(IncidentSchema),
                relationships: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'machine_learning_inferred',
                          'service_dependency',
                        ]).annotate({
                          description:
                            'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                        }),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Union([
                          RelatedIncidentMachineLearningRelationshipSchema,
                          RelatedIncidentServiceDependencyRelationshipSchema,
                        ]),
                      ),
                    }),
                  ).annotate({
                    description: 'A list of reasons for why the Incident is considered related.',
                  }),
                ),
              }),
            ).annotate({ description: 'A list of Related Incidents and their relationships.' }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdResponderRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          requester_id: Schema.String.annotate({ description: 'The user id of the requester.' }),
          message: Schema.String.annotate({
            description: 'The message sent with the responder request.',
          }),
          responder_request_targets: Schema.Unknown.annotate({
            description: 'The array of targets the responder request is sent to.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ responder_request: ResponderRequestSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdResponderRequestsCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          requester_id: Schema.String.annotate({ description: 'The user id of the requester.' }),
          responder_request_targets: Schema.Array(
            Schema.Struct({
              type: Schema.Literals(['user_reference', 'escalation_policy_reference']).annotate({
                description: 'The type of target (either a user or an escalation policy)',
              }),
              id: Schema.String.annotate({
                description: 'The id of the user or escalation policy',
              }),
            }),
          ).annotate({ description: 'The array of targets to cancel.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          responder_request_targets: Schema.Array(
            Schema.Struct({
              type: Schema.Literals(['user_reference', 'escalation_policy_reference']).annotate({
                description: 'The type of target (either a user or an escalation policy)',
              }),
              id: Schema.String.annotate({
                description: 'The id of the user or escalation policy',
              }),
              result: Schema.Literals(['cancelled', 'joined', 'declined', 'not_found']).annotate({
                description: 'The result of the cancellation attempt',
              }),
            }),
          ).annotate({ description: 'The array of targets with their cancellation results.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['started', 'in_review', 'completed'])),
          ),
          status_not: Schema.optionalKey(
            Schema.Array(Schema.Literals(['started', 'in_review', 'completed'])),
          ),
          status_not_empty: Schema.optionalKey(Schema.Boolean),
          created_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          has_open_action_items: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident_reviews: Schema.Array(IncidentReviewListItemSchema),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results per page requested.',
            }),
          ),
          more: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether more Post-Incident Reviews exist after this page.',
            }),
          ),
          next_cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviewsActionItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.Array(Schema.String)),
          assignee_not: Schema.optionalKey(Schema.Array(Schema.String)),
          assignee_not_empty: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Array(Schema.String)),
          status_not: Schema.optionalKey(Schema.Array(Schema.String)),
          status_not_empty: Schema.optionalKey(Schema.Boolean),
          created_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_items: Schema.Array(IncidentReviewActionItemSchema),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results per page requested.',
            }),
          ),
          more: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether more action items exist after this page.',
            }),
          ),
          next_cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_review: IncidentReviewSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The updated title of the Post-Incident Review.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['started', 'in_review', 'completed']).annotate({
              description: 'The updated status of the Post-Incident Review.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_review: IncidentReviewSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The title of the Post-Incident Review.' }),
          owner_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_review: IncidentReviewSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReviewActionItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_items: Schema.Array(IncidentReviewActionItemSchema),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results per page requested.',
            }),
          ),
          more: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether more action items exist after this page.',
            }),
          ),
          next_cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReviewMarkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The title of the marker.' }),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
            }),
          ),
          notes: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ marker: IncidentReviewMarkerSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdScribeTranscripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          format: Schema.Literals(['enhanced', 'raw']).pipe(
            Schema.withDecodingDefault(Effect.succeed('enhanced')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scribe_transcripts: Schema.Array(
            Schema.Struct({
              scribe_id: Schema.String.annotate({ description: 'The ID of the Scribe.' }),
              format: Schema.Literals(['enhanced', 'raw']).annotate({
                description: 'The transcript format that `download_url` corresponds to.',
              }),
              started_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'The time the Scribe started.' }),
              ),
              ended_at: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'The time the Scribe ended.' }),
              ),
              download_url: Schema.NullOr(Schema.String).annotate({
                description:
                  'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
              }),
            }),
          ).annotate({ description: 'The Scribe transcripts associated with the incident.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdSnooze: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          duration: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(604800),
          ).annotate({
            description:
              'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident: IncidentSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          message: Schema.String.annotate({
            description: 'The message to be posted as a status update.',
          }),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subject to be sent for the custom html email status update. Required if sending custom html email.',
            }),
          ),
          html_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The html content to be sent for the custom html email status update. Required if sending custom html email.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status_update: StatusUpdateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PaginationSchema
          const M1 = Schema.Struct({
            subscribers: Schema.optionalKey(Schema.Array(NotificationSubscriberWithContextSchema)),
          })
          const M2 = Schema.Struct({
            account_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the account belonging to the subscriber entity',
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          subscribers: Schema.Array(NotificationSubscriberSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptions: Schema.optionalKey(
            Schema.Array(NotificationSubscriptionWithContextSchema),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesUnsubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          subscribers: Schema.Array(NotificationSubscriberSchema).check(
            Schema.isMinLength(1),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_count: Schema.Number,
          unauthorized_count: Schema.Number,
          non_existent_count: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['enabled', 'disabled', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('enabled')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ incident_types: Schema.Array(IncidentTypeSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          incident_type: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
            }),
            display_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
            }),
            parent_type: Schema.String.annotate({
              description:
                'The parent type of the Incident Type. Either name or id of the parent type can be used.',
            }),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the Incident Type.' }),
            ),
          }).annotate({ description: 'Details of the incident type to be created.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_type: IncidentTypeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type_id_or_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_type: IncidentTypeSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          incident_type: Schema.Struct({
            display_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'The display name of the Incident Type.' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the Incident Type.' }),
            ),
          }).annotate({ description: 'Details of the incident type to be created.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ incident_type: IncidentTypeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literal('field_options')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.Array(IncidentTypeCustomFieldWithOptionsSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The name of the custom field.' }),
            display_name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The display name of the Incident Type.' }),
            data_type: Schema.String.annotate({
              description: 'The data type of the custom field.',
            }),
            field_type: Schema.Literals([
              'single_value',
              'single_value_fixed',
              'multi_value',
              'multi_value_fixed',
            ]).annotate({ description: 'The field type of the custom field.' }),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the custom field.' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the custom field is enabled.' }),
            ),
            default_value: Schema.optionalKey(
              Schema.String.annotate({ description: 'The default value of the custom field.' }),
            ),
            field_options: Schema.optionalKey(
              Schema.Array(CustomFieldsFieldOptionSchema).annotate({
                description:
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
              }),
            ),
          }).annotate({ description: 'Details of the custom field to be created.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ field: IncidentTypeCustomFieldsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literal('field_options')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ field: IncidentTypeCustomFieldWithOptionsSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_id: Schema.String,
          field: Schema.Struct({
            display_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'The display name of the Incident Type.' }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the Incident Type is enabled.' }),
            ),
            default_value: Schema.optionalKey(
              Schema.String.annotate({ description: 'The default value of the custom field.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'The description of the custom field.' }),
            ),
            field_options: Schema.optionalKey(
              Schema.Array(CustomFieldsFieldOptionSchema).annotate({
                description:
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
              }),
            ),
          }).annotate({ description: 'Details of the custom field to be updated.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ field: IncidentTypeCustomFieldWithOptionsSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type_id_or_name: Schema.String, field_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_options: Schema.Array(CustomFieldsFieldOptionSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_id: Schema.String,
          field_option: Schema.Struct({
            data: Schema.Struct({
              data_type: Schema.String.annotate({
                description: 'The data type of the Field Option for the Custom Field.',
              }),
              value: Schema.String.annotate({
                description: 'The value of the Field Option for the Custom Field.',
              }),
            }),
          }).annotate({ description: 'Details of the field option to be created.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_option_id: Schema.String,
          field_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_option_id: Schema.String,
          field_id: Schema.String,
          field_option: Schema.Struct({
            data: Schema.Struct({
              data_type: Schema.String.annotate({
                description: 'The data type of the Field Option on the Custom Field.',
              }),
              value: Schema.String.annotate({
                description: 'The value of the Field Option on the Custom Field.',
              }),
            }),
          }).annotate({
            description: 'Details of the field option on a custom field to be updated.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_option: CustomFieldsEditableFieldOptionSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id_or_name: Schema.String,
          field_option_id: Schema.String,
          field_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'include[]': Schema.optionalKey(Schema.Literal('field_options')) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.Array(CustomFieldsFieldWithOptionsSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsFieldWithOptionsSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsFieldWithOptionsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_id: Schema.String,
          'include[]': Schema.optionalKey(Schema.Literal('field_options')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsFieldWithOptionsSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field: CustomFieldsEditableFieldSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ field: CustomFieldsFieldSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ field_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_options: Schema.Array(CustomFieldsFieldOptionSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field_option: CustomFieldsFieldOptionSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ field_option: CustomFieldsFieldOptionSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_id: Schema.String,
          field_option_id: Schema.String,
          field_option: CustomFieldsEditableFieldOptionSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ field_option: CustomFieldsFieldOptionSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ field_id: Schema.String, field_option_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

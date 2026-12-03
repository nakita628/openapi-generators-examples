import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        date_range: v.optional(v.literal('all')),
        incident_key: v.optional(v.string()),
        'service_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'user_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'urgencies[]': v.optional(v.picklist(['high', 'low'])),
        time_zone: v.optional(v.string()),
        'statuses[]': v.optional(v.picklist(['triggered', 'acknowledged', 'resolved'])),
        sort_by: v.optional(
          v.pipe(
            v.array(v.string()),
            v.maxLength(2),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'include[]': v.optional(
          v.picklist([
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
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ incidents: v.array(IncidentSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidents: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        incidents: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('The id of the incident to update.')),
              type: v.pipe(
                v.picklist(['incident', 'incident_reference']),
                v.description('The incident type.'),
              ),
              status: v.optional(
                v.pipe(
                  v.picklist(['resolved', 'acknowledged', 'triggered']),
                  v.description(
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                  ),
                ),
              ),
              resolution: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                  ),
                ),
              ),
              title: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                  ),
                ),
              ),
              priority: v.optional(
                v.pipe(
                  v.union([
                    v.object({
                      id: v.pipe(v.string(), v.description('The ID of the priority.')),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('The user-provided short name of the priority.'),
                        ),
                      ),
                      type: v.pipe(
                        v.picklist(['priority', 'priority_reference']),
                        v.description('The type of the reference.'),
                      ),
                    }),
                    v.pipe(
                      v.string(),
                      v.description(
                        'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                      ),
                    ),
                  ]),
                  v.description(
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                  ),
                ),
              ),
              escalation_level: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Escalate the incident to this level in the escalation policy.'),
                ),
              ),
              assignments: v.optional(
                v.pipe(
                  v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                  v.description('Assign the incident to these assignees.'),
                ),
              ),
              incident_type: v.optional(IncidentTypeReferenceSchema),
              escalation_policy: v.optional(EscalationPolicyReferenceSchema),
              urgency: v.optional(
                v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident.')),
              ),
              conference_bridge: v.optional(ConferenceBridgeSchema),
            }),
          ),
          v.description('An array of incidents, including the parameters to update.'),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ incidents: v.array(IncidentSchema) })]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidents: t.procedure
    .input(
      v.object({
        incident: v.pipe(
          v.object({
            type: v.literal('incident'),
            title: v.pipe(
              v.string(),
              v.description(
                'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              ),
            ),
            service: ServiceReferenceSchema,
            priority: v.optional(PriorityReferenceSchema),
            urgency: v.optional(
              v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident')),
            ),
            body: v.optional(IncidentBodySchema),
            incident_key: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
                ),
              ),
            ),
            assignments: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                v.description(
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
                ),
              ),
            ),
            incident_type: v.optional(IncidentTypeReferenceSchema),
            escalation_policy: v.optional(EscalationPolicyReferenceSchema),
            conference_bridge: v.optional(ConferenceBridgeSchema),
          }),
          v.description('Details of the incident to be created.'),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        'include[]': v.optional(
          v.picklist([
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
    )
    .output(v.object({ incident: IncidentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        incident: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['incident', 'incident_reference']),
              v.description('The incident type.'),
            ),
            status: v.optional(
              v.pipe(
                v.picklist(['resolved', 'acknowledged', 'triggered']),
                v.description(
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                ),
              ),
            ),
            priority: v.optional(
              v.pipe(
                v.union([
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the priority.')),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The user-provided short name of the priority.'),
                      ),
                    ),
                    type: v.pipe(
                      v.picklist(['priority', 'priority_reference']),
                      v.description('The type of the reference.'),
                    ),
                  }),
                  v.pipe(
                    v.string(),
                    v.description(
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                    ),
                  ),
                ]),
                v.description(
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                ),
              ),
            ),
            resolution: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                ),
              ),
            ),
            title: v.optional(v.pipe(v.string(), v.description('The new title of the incident.'))),
            escalation_level: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Escalate the incident to this level in the escalation policy.'),
              ),
            ),
            assignments: v.optional(
              v.pipe(
                v.array(v.partial(v.object({ assignee: UserReferenceSchema }))),
                v.description('Assign the incident to these assignees.'),
              ),
            ),
            incident_type: v.optional(IncidentTypeReferenceSchema),
            escalation_policy: v.optional(EscalationPolicyReferenceSchema),
            urgency: v.optional(
              v.pipe(v.picklist(['high', 'low']), v.description('The urgency of the incident.')),
            ),
            conference_bridge: v.optional(ConferenceBridgeSchema),
            service: v.optional(
              v.pipe(
                v.object({
                  id: v.pipe(v.string(), v.description('The ID of the service.')),
                  type: v.pipe(
                    v.literal('service_reference'),
                    v.description('The type of the reference.'),
                  ),
                }),
                v.description('Assign the incident to this service.'),
              ),
            ),
          }),
          v.description('The parameters of the incident to update.'),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlerts: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        id: v.string(),
        alert_key: v.optional(v.string()),
        'statuses[]': v.optional(v.picklist(['triggered', 'resolved'])),
        sort_by: v.optional(
          v.picklist([
            'created_at',
            'resolved_at',
            'created_at:asc',
            'created_at:desc',
            'resolved_at:asc',
            'resolved_at:desc',
          ]),
        ),
        'include[]': v.optional(v.picklist(['services', 'first_trigger_log_entries', 'incidents'])),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ alerts: v.array(AlertSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlerts: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        id: v.string(),
        alerts: v.pipe(
          v.array(AlertUpdateSchema),
          v.description('An array of alerts, including the parameters to update for each alert.'),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ alerts: v.array(AlertSchema) })]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlertsAlertId: t.procedure
    .input(v.object({ id: v.string(), alert_id: v.string() }))
    .output(v.object({ alert: AlertSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlertsAlertId: t.procedure
    .input(v.object({ id: v.string(), alert_id: v.string(), alert: AlertUpdateSchema }))
    .output(v.object({ alert: AlertSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdBusinessServicesBusinessServiceIdImpacts: t.procedure
    .input(
      v.object({
        id: v.string(),
        business_service_id: v.string(),
        relation: v.picklist(['impacted', 'not_impacted']),
      }),
    )
    .output(
      v.pipe(
        v.partial(v.object({ relation: v.picklist(['impacted', 'not_impacted']) })),
        v.description(''),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdBusinessServicesImpacts: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdCustomFieldsValues: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ custom_fields: v.array(CustomFieldsFieldValueSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdCustomFieldsValues: t.procedure
    .input(
      v.object({ id: v.string(), custom_fields: v.array(CustomFieldsEditableFieldValueSchema) }),
    )
    .output(v.object({ custom_fields: v.array(CustomFieldsFieldValueSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdLogEntries: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        id: v.string(),
        time_zone: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        is_overview: v.optional(v.boolean(), false),
        'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.object({
          log_entries: v.array(
            v.union([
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
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdMerge: t.procedure
    .input(
      v.object({
        id: v.string(),
        source_incidents: v.pipe(
          v.array(IncidentReferenceSchema),
          v.description(
            'The source incidents that will be merged into the target incident and resolved.',
          ),
        ),
      }),
    )
    .output(v.object({ incident: IncidentReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdNotes: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ notes: v.array(IncidentNoteSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdNotes: t.procedure
    .input(
      v.object({
        id: v.string(),
        note: v.object({ content: v.pipe(v.string(), v.description('The note content')) }),
      }),
    )
    .output(v.object({ note: IncidentNoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdNotesNoteId: t.procedure
    .input(
      v.object({
        id: v.string(),
        note_id: v.string(),
        note: v.object({ content: v.pipe(v.string(), v.description('The note content')) }),
      }),
    )
    .output(v.object({ note: IncidentNoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsIdNotesNoteId: t.procedure
    .input(v.object({ id: v.string(), note_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdOutlierIncident: t.procedure
    .input(
      v.object({
        id: v.string(),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'additional_details[]': v.optional(v.literal('incident')),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            outlier_incident: v.pipe(
              v.partial(
                v.object({
                  incident: IncidentSchema,
                  incident_template: v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ readOnly: true })),
                      cluster_id: v.pipe(
                        v.string(),
                        v.description('The cluster the Incident Template pattern belongs to'),
                        v.metadata({ readOnly: true }),
                      ),
                      mined_text: v.pipe(
                        v.string(),
                        v.description('The Incident Template mined pattern text'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                }),
              ),
              v.description(
                'Outlier Incident information calculated over the same Service as the given Incident.',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdPastIncidents: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)), 5),
        total: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            past_incidents: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    incident: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The globally unique identifier of the incident'),
                          ),
                          created_at: v.pipe(
                            v.string(),
                            v.description('The date/time the incident was first triggered'),
                          ),
                          self: v.pipe(
                            v.string(),
                            v.description('The URL at which the object is accessible'),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the nature, symptoms, cause, or effect of the incident',
                            ),
                          ),
                        }),
                      ),
                      v.description('Incident model reference'),
                    ),
                    score: v.pipe(
                      v.number(),
                      v.description(
                        'The computed similarity score associated with the incident and parent incident ',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Aggregate of past incidents'),
            ),
            total: v.pipe(
              v.number(),
              v.description(
                'The total number of Past Incidents if the total parameter was set in the request',
              ),
            ),
            limit: v.pipe(v.number(), v.description('The maximum number of Incidents requested')),
          }),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedChangeEvents: t.procedure
    .input(v.object({ id: v.string(), limit: v.optional(v.pipe(v.number(), v.integer())) }))
    .output(
      v.partial(
        v.object({
          change_events: v.array(
            v.intersect([
              ChangeEventSchema,
              v.partial(
                v.object({
                  correlation_reason: v.partial(
                    v.object({
                      reason: v.pipe(
                        v.picklist(['most_recent', 'related_service', 'intelligent']),
                        v.description(
                          'The reason a change event was determined to be related to the given incident.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                  ),
                }),
              ),
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedIncidents: t.procedure
    .input(v.object({ id: v.string(), 'additional_details[]': v.optional(v.literal('incident')) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            related_incidents: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    incident: IncidentSchema,
                    relationships: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            type: v.pipe(
                              v.picklist(['machine_learning_inferred', 'service_dependency']),
                              v.description(
                                'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                              ),
                            ),
                            metadata: v.union([
                              RelatedIncidentMachineLearningRelationshipSchema,
                              RelatedIncidentServiceDependencyRelationshipSchema,
                            ]),
                          }),
                        ),
                      ),
                      v.description(
                        'A list of reasons for why the Incident is considered related.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('A list of Related Incidents and their relationships.'),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdResponderRequests: t.procedure
    .input(
      v.object({
        id: v.string(),
        requester_id: v.pipe(v.string(), v.description('The user id of the requester.')),
        message: v.pipe(v.string(), v.description('The message sent with the responder request.')),
        responder_request_targets: v.pipe(
          v.any(),
          v.description('The array of targets the responder request is sent to.'),
        ),
      }),
    )
    .output(v.object({ responder_request: ResponderRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdResponderRequestsCancel: t.procedure
    .input(
      v.object({
        id: v.string(),
        requester_id: v.pipe(v.string(), v.description('The user id of the requester.')),
        responder_request_targets: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist(['user_reference', 'escalation_policy_reference']),
                v.description('The type of target (either a user or an escalation policy)'),
              ),
              id: v.pipe(v.string(), v.description('The id of the user or escalation policy')),
            }),
          ),
          v.description('The array of targets to cancel.'),
        ),
      }),
    )
    .output(
      v.object({
        responder_request_targets: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist(['user_reference', 'escalation_policy_reference']),
                v.description('The type of target (either a user or an escalation policy)'),
              ),
              id: v.pipe(v.string(), v.description('The id of the user or escalation policy')),
              result: v.pipe(
                v.picklist(['cancelled', 'joined', 'declined', 'not_found']),
                v.description('The result of the cancellation attempt'),
              ),
            }),
          ),
          v.description('The array of targets with their cancellation results.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviews: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        cursor: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['started', 'in_review', 'completed']))),
        status_not: v.optional(v.array(v.picklist(['started', 'in_review', 'completed']))),
        status_not_empty: v.optional(v.boolean()),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        has_open_action_items: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        incident_reviews: v.array(IncidentReviewListItemSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results per page requested.'),
          ),
        ),
        more: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether more Post-Incident Reviews exist after this page.'),
          ),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviewsActionItems: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        cursor: v.optional(v.string()),
        assignee: v.optional(v.array(v.string())),
        assignee_not: v.optional(v.array(v.string())),
        assignee_not_empty: v.optional(v.boolean()),
        status: v.optional(v.array(v.string())),
        status_not: v.optional(v.array(v.string())),
        status_not_empty: v.optional(v.boolean()),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action_items: v.array(IncidentReviewActionItemSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results per page requested.'),
          ),
        ),
        more: v.optional(
          v.pipe(v.boolean(), v.description('Whether more action items exist after this page.')),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReview: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ incident_review: IncidentReviewSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdReview: t.procedure
    .input(
      v.object({
        id: v.string(),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The updated title of the Post-Incident Review.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['started', 'in_review', 'completed']),
            v.description('The updated status of the Post-Incident Review.'),
          ),
        ),
      }),
    )
    .output(v.object({ incident_review: IncidentReviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReview: t.procedure
    .input(
      v.object({
        id: v.string(),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the Post-Incident Review.'),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ incident_review: IncidentReviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReviewActionItems: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        action_items: v.array(IncidentReviewActionItemSchema),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results per page requested.'),
          ),
        ),
        more: v.optional(
          v.pipe(v.boolean(), v.description('Whether more action items exist after this page.')),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReviewMarkers: t.procedure
    .input(
      v.object({
        id: v.string(),
        title: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the marker.'),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
            ),
          ),
        ),
        notes: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          v.description(
            'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          ),
        ),
      }),
    )
    .output(v.object({ marker: IncidentReviewMarkerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdScribeTranscripts: t.procedure
    .input(
      v.object({ id: v.string(), format: v.optional(v.picklist(['enhanced', 'raw']), 'enhanced') }),
    )
    .output(
      v.object({
        scribe_transcripts: v.pipe(
          v.array(
            v.object({
              scribe_id: v.pipe(v.string(), v.description('The ID of the Scribe.')),
              format: v.pipe(
                v.picklist(['enhanced', 'raw']),
                v.description('The transcript format that `download_url` corresponds to.'),
              ),
              started_at: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The time the Scribe started.'),
                ),
              ),
              ended_at: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('The time the Scribe ended.'),
                ),
              ),
              download_url: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
                ),
              ),
            }),
          ),
          v.description('The Scribe transcripts associated with the incident.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdSnooze: t.procedure
    .input(
      v.object({
        id: v.string(),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(604800)),
          v.description(
            'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          ),
        ),
      }),
    )
    .output(v.object({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdates: t.procedure
    .input(
      v.object({
        id: v.string(),
        message: v.pipe(v.string(), v.description('The message to be posted as a status update.')),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
            ),
          ),
        ),
        html_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ status_update: StatusUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(v.object({ subscribers: v.array(NotificationSubscriberWithContextSchema) })),
        v.partial(
          v.object({
            account_id: v.pipe(
              v.string(),
              v.description('The ID of the account belonging to the subscriber entity'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesUnsubscribe: t.procedure
    .input(
      v.object({
        id: v.string(),
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        deleted_count: v.number(),
        unauthorized_count: v.number(),
        non_existent_count: v.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypes: t.procedure
    .input(v.object({ filter: v.optional(v.picklist(['enabled', 'disabled', 'all']), 'enabled') }))
    .output(v.object({ incident_types: v.array(IncidentTypeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypes: t.procedure
    .input(
      v.object({
        incident_type: v.pipe(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
              ),
            ),
            display_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
              ),
            ),
            parent_type: v.pipe(
              v.string(),
              v.description(
                'The parent type of the Incident Type. Either name or id of the parent type can be used.',
              ),
            ),
            enabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
                ),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the Incident Type.'),
              ),
            ),
          }),
          v.description('Details of the incident type to be created.'),
        ),
      }),
    )
    .output(v.object({ incident_type: IncidentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrName: t.procedure
    .input(v.object({ type_id_or_name: v.string() }))
    .output(v.object({ incident_type: IncidentTypeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrName: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        incident_type: v.pipe(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('The display name of the Incident Type.'),
              ),
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
                ),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the Incident Type.'),
              ),
            }),
          ),
          v.description('Details of the incident type to be created.'),
        ),
      }),
    )
    .output(v.object({ incident_type: IncidentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        'include[]': v.optional(v.literal('field_options')),
      }),
    )
    .output(v.object({ fields: v.array(IncidentTypeCustomFieldWithOptionsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        field: v.pipe(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The name of the custom field.'),
            ),
            display_name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The display name of the Incident Type.'),
            ),
            data_type: v.pipe(v.string(), v.description('The data type of the custom field.')),
            field_type: v.pipe(
              v.picklist([
                'single_value',
                'single_value_fixed',
                'multi_value',
                'multi_value_fixed',
              ]),
              v.description('The field type of the custom field.'),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the custom field.'),
              ),
            ),
            enabled: v.optional(
              v.pipe(v.boolean(), v.description('Whether the custom field is enabled.')),
            ),
            default_value: v.optional(
              v.pipe(v.string(), v.description('The default value of the custom field.')),
            ),
            field_options: v.optional(
              v.pipe(
                v.array(CustomFieldsFieldOptionSchema),
                v.description(
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
                ),
              ),
            ),
          }),
          v.description('Details of the custom field to be created.'),
        ),
      }),
    )
    .output(v.object({ field: IncidentTypeCustomFieldsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        field_id: v.string(),
        'include[]': v.optional(v.literal('field_options')),
      }),
    )
    .output(v.object({ field: IncidentTypeCustomFieldWithOptionsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        field_id: v.string(),
        field: v.pipe(
          v.partial(
            v.object({
              display_name: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('The display name of the Incident Type.'),
              ),
              enabled: v.pipe(v.boolean(), v.description('Whether the Incident Type is enabled.')),
              default_value: v.pipe(
                v.string(),
                v.description('The default value of the custom field.'),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('The description of the custom field.'),
              ),
              field_options: v.pipe(
                v.array(CustomFieldsFieldOptionSchema),
                v.description(
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
                ),
              ),
            }),
          ),
          v.description('Details of the custom field to be updated.'),
        ),
      }),
    )
    .output(v.object({ field: IncidentTypeCustomFieldWithOptionsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(v.object({ type_id_or_name: v.string(), field_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(v.object({ type_id_or_name: v.string(), field_id: v.string() }))
    .output(v.object({ field_options: v.array(CustomFieldsFieldOptionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        field_id: v.string(),
        field_option: v.pipe(
          v.object({
            data: v.object({
              data_type: v.pipe(
                v.string(),
                v.description('The data type of the Field Option for the Custom Field.'),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the Field Option for the Custom Field.'),
              ),
            }),
          }),
          v.description('Details of the field option to be created.'),
        ),
      }),
    )
    .output(v.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
    )
    .output(v.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      v.object({
        type_id_or_name: v.string(),
        field_option_id: v.string(),
        field_id: v.string(),
        field_option: v.pipe(
          v.object({
            data: v.object({
              data_type: v.pipe(
                v.string(),
                v.description('The data type of the Field Option on the Custom Field.'),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the Field Option on the Custom Field.'),
              ),
            }),
          }),
          v.description('Details of the field option on a custom field to be updated.'),
        ),
      }),
    )
    .output(v.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      v.object({ type_id_or_name: v.string(), field_option_id: v.string(), field_id: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFields: t.procedure
    .input(v.partial(v.object({ 'include[]': v.literal('field_options') })))
    .output(v.object({ fields: v.array(CustomFieldsFieldWithOptionsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFields: t.procedure
    .input(v.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .output(v.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.string(), 'include[]': v.optional(v.literal('field_options')) }))
    .output(v.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.string(), field: CustomFieldsEditableFieldSchema }))
    .output(v.object({ field: CustomFieldsFieldSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldId: t.procedure
    .input(v.object({ field_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(v.object({ field_id: v.string() }))
    .output(v.object({ field_options: v.array(CustomFieldsFieldOptionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(v.object({ field_id: v.string(), field_option: CustomFieldsFieldOptionSchema }))
    .output(v.object({ field_option: CustomFieldsFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      v.object({
        field_id: v.string(),
        field_option_id: v.string(),
        field_option: CustomFieldsEditableFieldOptionSchema,
      }),
    )
    .output(v.object({ field_option: CustomFieldsFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(v.object({ field_id: v.string(), field_option_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        date_range: z.literal('all').exactOptional(),
        incident_key: z.string().exactOptional(),
        'service_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'user_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'urgencies[]': z.enum(['high', 'low']).exactOptional(),
        time_zone: z.string().exactOptional(),
        'statuses[]': z.enum(['triggered', 'acknowledged', 'resolved']).exactOptional(),
        sort_by: z
          .array(z.string())
          .max(2)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'include[]': z
          .enum([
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
          ])
          .exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ incidents: z.array(IncidentSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidents: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        incidents: z
          .array(
            z.object({
              id: z.string().meta({ description: 'The id of the incident to update.' }),
              type: z
                .enum(['incident', 'incident_reference'])
                .meta({ description: 'The incident type.' }),
              status: z
                .enum(['resolved', 'acknowledged', 'triggered'])
                .meta({
                  description:
                    'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
                })
                .exactOptional(),
              resolution: z
                .string()
                .meta({
                  description:
                    "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
                })
                .exactOptional(),
              title: z
                .string()
                .meta({
                  description:
                    'A succinct description of the nature, symptoms, cause, or effect of the incident.',
                })
                .exactOptional(),
              priority: z
                .xor([
                  z.object({
                    id: z.string().meta({ description: 'The ID of the priority.' }),
                    name: z
                      .string()
                      .meta({ description: 'The user-provided short name of the priority.' })
                      .exactOptional(),
                    type: z
                      .enum(['priority', 'priority_reference'])
                      .meta({ description: 'The type of the reference.' }),
                  }),
                  z
                    .string()
                    .meta({
                      description:
                        'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                    }),
                ])
                .meta({
                  description:
                    'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
                })
                .exactOptional(),
              escalation_level: z
                .int()
                .meta({
                  description: 'Escalate the incident to this level in the escalation policy.',
                })
                .exactOptional(),
              assignments: z
                .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
                .meta({ description: 'Assign the incident to these assignees.' })
                .exactOptional(),
              incident_type: IncidentTypeReferenceSchema.exactOptional(),
              escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
              urgency: z
                .enum(['high', 'low'])
                .meta({ description: 'The urgency of the incident.' })
                .exactOptional(),
              conference_bridge: ConferenceBridgeSchema.exactOptional(),
            }),
          )
          .meta({ description: 'An array of incidents, including the parameters to update.' }),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ incidents: z.array(IncidentSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidents: t.procedure
    .input(
      z.object({
        incident: z
          .object({
            type: z.literal('incident'),
            title: z
              .string()
              .meta({
                description:
                  'A succinct description of the nature, symptoms, cause, or effect of the incident.',
              }),
            service: ServiceReferenceSchema,
            priority: PriorityReferenceSchema.exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency of the incident' })
              .exactOptional(),
            body: IncidentBodySchema.exactOptional(),
            incident_key: z
              .string()
              .meta({
                description:
                  'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
              })
              .exactOptional(),
            assignments: z
              .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
              .meta({
                description:
                  'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
              })
              .exactOptional(),
            incident_type: IncidentTypeReferenceSchema.exactOptional(),
            escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
            conference_bridge: ConferenceBridgeSchema.exactOptional(),
          })
          .meta({ description: 'Details of the incident to be created.' }),
      }),
    )
    .output(z.object({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum([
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
          ])
          .exactOptional(),
      }),
    )
    .output(z.object({ incident: IncidentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        incident: z
          .object({
            type: z
              .enum(['incident', 'incident_reference'])
              .meta({ description: 'The incident type.' }),
            status: z
              .enum(['resolved', 'acknowledged', 'triggered'])
              .meta({
                description:
                  'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
              })
              .exactOptional(),
            priority: z
              .xor([
                z.object({
                  id: z.string().meta({ description: 'The ID of the priority.' }),
                  name: z
                    .string()
                    .meta({ description: 'The user-provided short name of the priority.' })
                    .exactOptional(),
                  type: z
                    .enum(['priority', 'priority_reference'])
                    .meta({ description: 'The type of the reference.' }),
                }),
                z
                  .string()
                  .meta({
                    description:
                      'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
                  }),
              ])
              .meta({
                description:
                  'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
              })
              .exactOptional(),
            resolution: z
              .string()
              .meta({
                description:
                  "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The new title of the incident.' })
              .exactOptional(),
            escalation_level: z
              .int()
              .meta({
                description: 'Escalate the incident to this level in the escalation policy.',
              })
              .exactOptional(),
            assignments: z
              .array(z.object({ assignee: UserReferenceSchema.exactOptional() }))
              .meta({ description: 'Assign the incident to these assignees.' })
              .exactOptional(),
            incident_type: IncidentTypeReferenceSchema.exactOptional(),
            escalation_policy: EscalationPolicyReferenceSchema.exactOptional(),
            urgency: z
              .enum(['high', 'low'])
              .meta({ description: 'The urgency of the incident.' })
              .exactOptional(),
            conference_bridge: ConferenceBridgeSchema.exactOptional(),
            service: z
              .object({
                id: z.string().meta({ description: 'The ID of the service.' }),
                type: z
                  .literal('service_reference')
                  .meta({ description: 'The type of the reference.' }),
              })
              .meta({ description: 'Assign the incident to this service.' })
              .exactOptional(),
          })
          .meta({ description: 'The parameters of the incident to update.' }),
      }),
    )
    .output(z.object({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlerts: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
        alert_key: z.string().exactOptional(),
        'statuses[]': z.enum(['triggered', 'resolved']).exactOptional(),
        sort_by: z
          .enum([
            'created_at',
            'resolved_at',
            'created_at:asc',
            'created_at:desc',
            'resolved_at:asc',
            'resolved_at:desc',
          ])
          .exactOptional(),
        'include[]': z.enum(['services', 'first_trigger_log_entries', 'incidents']).exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ alerts: z.array(AlertSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlerts: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
        alerts: z
          .array(AlertUpdateSchema)
          .meta({
            description: 'An array of alerts, including the parameters to update for each alert.',
          }),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ alerts: z.array(AlertSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdAlertsAlertId: t.procedure
    .input(z.object({ id: z.string(), alert_id: z.string() }))
    .output(z.object({ alert: AlertSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdAlertsAlertId: t.procedure
    .input(z.object({ id: z.string(), alert_id: z.string(), alert: AlertUpdateSchema }))
    .output(z.object({ alert: AlertSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdBusinessServicesBusinessServiceIdImpacts: t.procedure
    .input(
      z.object({
        id: z.string(),
        business_service_id: z.string(),
        relation: z.enum(['impacted', 'not_impacted']),
      }),
    )
    .output(
      z
        .object({ relation: z.enum(['impacted', 'not_impacted']).exactOptional() })
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdBusinessServicesImpacts: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({ services: z.array(ImpactSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdCustomFieldsValues: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ custom_fields: z.array(CustomFieldsFieldValueSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdCustomFieldsValues: t.procedure
    .input(
      z.object({ id: z.string(), custom_fields: z.array(CustomFieldsEditableFieldValueSchema) }),
    )
    .output(z.object({ custom_fields: z.array(CustomFieldsFieldValueSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdLogEntries: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        is_overview: z.boolean().default(false).exactOptional(),
        'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          log_entries: z.array(
            z.xor([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdMerge: t.procedure
    .input(
      z.object({
        id: z.string(),
        source_incidents: z
          .array(IncidentReferenceSchema)
          .meta({
            description:
              'The source incidents that will be merged into the target incident and resolved.',
          }),
      }),
    )
    .output(z.object({ incident: IncidentReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdNotes: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ notes: z.array(IncidentNoteSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdNotes: t.procedure
    .input(
      z.object({
        id: z.string(),
        note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
      }),
    )
    .output(z.object({ note: IncidentNoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdNotesNoteId: t.procedure
    .input(
      z.object({
        id: z.string(),
        note_id: z.string(),
        note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
      }),
    )
    .output(z.object({ note: IncidentNoteSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsIdNotesNoteId: t.procedure
    .input(z.object({ id: z.string(), note_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdOutlierIncident: t.procedure
    .input(
      z.object({
        id: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        'additional_details[]': z.literal('incident').exactOptional(),
      }),
    )
    .output(
      z
        .object({
          outlier_incident: z
            .object({
              incident: IncidentSchema.exactOptional(),
              incident_template: z
                .object({
                  id: z.string().meta({ readOnly: true }).exactOptional(),
                  cluster_id: z
                    .string()
                    .meta({
                      description: 'The cluster the Incident Template pattern belongs to',
                      readOnly: true,
                    })
                    .exactOptional(),
                  mined_text: z
                    .string()
                    .meta({
                      description: 'The Incident Template mined pattern text',
                      readOnly: true,
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Outlier Incident information calculated over the same Service as the given Incident.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdPastIncidents: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().min(1).max(999).default(5).exactOptional(),
        total: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          past_incidents: z
            .array(
              z.object({
                incident: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'The globally unique identifier of the incident' })
                      .exactOptional(),
                    created_at: z
                      .string()
                      .meta({ description: 'The date/time the incident was first triggered' })
                      .exactOptional(),
                    self: z
                      .string()
                      .meta({ description: 'The URL at which the object is accessible' })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({
                        description:
                          'The description of the nature, symptoms, cause, or effect of the incident',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Incident model reference' })
                  .exactOptional(),
                score: z
                  .number()
                  .meta({
                    description:
                      'The computed similarity score associated with the incident and parent incident ',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Aggregate of past incidents' })
            .exactOptional(),
          total: z
            .number()
            .meta({
              description:
                'The total number of Past Incidents if the total parameter was set in the request',
            })
            .exactOptional(),
          limit: z
            .number()
            .meta({ description: 'The maximum number of Incidents requested' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedChangeEvents: t.procedure
    .input(z.object({ id: z.string(), limit: z.int().exactOptional() }))
    .output(
      z.object({
        change_events: z
          .array(
            z.intersection(
              ChangeEventSchema,
              z.object({
                correlation_reason: z
                  .object({
                    reason: z
                      .enum(['most_recent', 'related_service', 'intelligent'])
                      .meta({
                        description:
                          'The reason a change event was determined to be related to the given incident.',
                        readOnly: true,
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdRelatedIncidents: t.procedure
    .input(
      z.object({ id: z.string(), 'additional_details[]': z.literal('incident').exactOptional() }),
    )
    .output(
      z
        .object({
          related_incidents: z
            .array(
              z.object({
                incident: IncidentSchema.exactOptional(),
                relationships: z
                  .array(
                    z.object({
                      type: z
                        .enum(['machine_learning_inferred', 'service_dependency'])
                        .meta({
                          description:
                            'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
                        })
                        .exactOptional(),
                      metadata: z
                        .union([
                          RelatedIncidentMachineLearningRelationshipSchema,
                          RelatedIncidentServiceDependencyRelationshipSchema,
                        ])
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description: 'A list of reasons for why the Incident is considered related.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'A list of Related Incidents and their relationships.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdResponderRequests: t.procedure
    .input(
      z.object({
        id: z.string(),
        requester_id: z.string().meta({ description: 'The user id of the requester.' }),
        message: z.string().meta({ description: 'The message sent with the responder request.' }),
        responder_request_targets: z
          .any()
          .meta({ description: 'The array of targets the responder request is sent to.' }),
      }),
    )
    .output(z.object({ responder_request: ResponderRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdResponderRequestsCancel: t.procedure
    .input(
      z.object({
        id: z.string(),
        requester_id: z.string().meta({ description: 'The user id of the requester.' }),
        responder_request_targets: z
          .array(
            z.object({
              type: z
                .enum(['user_reference', 'escalation_policy_reference'])
                .meta({
                  description: 'The type of target (either a user or an escalation policy)',
                }),
              id: z.string().meta({ description: 'The id of the user or escalation policy' }),
            }),
          )
          .meta({ description: 'The array of targets to cancel.' }),
      }),
    )
    .output(
      z.object({
        responder_request_targets: z
          .array(
            z.object({
              type: z
                .enum(['user_reference', 'escalation_policy_reference'])
                .meta({
                  description: 'The type of target (either a user or an escalation policy)',
                }),
              id: z.string().meta({ description: 'The id of the user or escalation policy' }),
              result: z
                .enum(['cancelled', 'joined', 'declined', 'not_found'])
                .meta({ description: 'The result of the cancellation attempt' }),
            }),
          )
          .meta({ description: 'The array of targets with their cancellation results.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviews: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        cursor: z.string().exactOptional(),
        status: z.array(z.enum(['started', 'in_review', 'completed'])).exactOptional(),
        status_not: z.array(z.enum(['started', 'in_review', 'completed'])).exactOptional(),
        status_not_empty: z.boolean().exactOptional(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        created_until: z.iso.datetime({ offset: true }).exactOptional(),
        has_open_action_items: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        incident_reviews: z.array(IncidentReviewListItemSchema),
        limit: z
          .int()
          .meta({ description: 'The number of results per page requested.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({ description: 'Whether more Post-Incident Reviews exist after this page.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsReviewsActionItems: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        cursor: z.string().exactOptional(),
        assignee: z.array(z.string()).exactOptional(),
        assignee_not: z.array(z.string()).exactOptional(),
        assignee_not_empty: z.boolean().exactOptional(),
        status: z.array(z.string()).exactOptional(),
        status_not: z.array(z.string()).exactOptional(),
        status_not_empty: z.boolean().exactOptional(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        created_until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        action_items: z.array(IncidentReviewActionItemSchema),
        limit: z
          .int()
          .meta({ description: 'The number of results per page requested.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({ description: 'Whether more action items exist after this page.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReview: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ incident_review: IncidentReviewSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsIdReview: t.procedure
    .input(
      z.object({
        id: z.string(),
        title: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The updated title of the Post-Incident Review.' })
          .exactOptional(),
        status: z
          .enum(['started', 'in_review', 'completed'])
          .meta({ description: 'The updated status of the Post-Incident Review.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ incident_review: IncidentReviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReview: t.procedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().max(255).meta({ description: 'The title of the Post-Incident Review.' }),
        owner_user_id: z
          .string()
          .meta({
            description:
              'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ incident_review: IncidentReviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdReviewActionItems: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        action_items: z.array(IncidentReviewActionItemSchema),
        limit: z
          .int()
          .meta({ description: 'The number of results per page requested.' })
          .exactOptional(),
        more: z
          .boolean()
          .meta({ description: 'Whether more action items exist after this page.' })
          .exactOptional(),
        next_cursor: z
          .string()
          .nullable()
          .meta({
            description:
              'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdReviewMarkers: t.procedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().max(255).meta({ description: 'The title of the marker.' }),
        type: z
          .string()
          .meta({
            description:
              'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
          })
          .exactOptional(),
        notes: z
          .array(z.string().min(1))
          .min(1)
          .meta({
            description:
              'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
          }),
      }),
    )
    .output(z.object({ marker: IncidentReviewMarkerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdScribeTranscripts: t.procedure
    .input(
      z.object({
        id: z.string(),
        format: z.enum(['enhanced', 'raw']).default('enhanced').exactOptional(),
      }),
    )
    .output(
      z.object({
        scribe_transcripts: z
          .array(
            z.object({
              scribe_id: z.string().meta({ description: 'The ID of the Scribe.' }),
              format: z
                .enum(['enhanced', 'raw'])
                .meta({ description: 'The transcript format that `download_url` corresponds to.' }),
              started_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time the Scribe started.' })
                .exactOptional(),
              ended_at: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'The time the Scribe ended.' })
                .exactOptional(),
              download_url: z
                .string()
                .nullable()
                .meta({
                  description:
                    'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
                }),
            }),
          )
          .meta({ description: 'The Scribe transcripts associated with the incident.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdSnooze: t.procedure
    .input(
      z.object({
        id: z.string(),
        duration: z
          .int()
          .min(1)
          .max(604800)
          .meta({
            description:
              'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
          }),
      }),
    )
    .output(z.object({ incident: IncidentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdates: t.procedure
    .input(
      z.object({
        id: z.string(),
        message: z.string().meta({ description: 'The message to be posted as a status update.' }),
        subject: z
          .string()
          .meta({
            description:
              'The subject to be sent for the custom html email status update. Required if sending custom html email.',
          })
          .exactOptional(),
        html_message: z
          .string()
          .meta({
            description:
              'The html content to be sent for the custom html email status update. Required if sending custom html email.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ status_update: StatusUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.intersection(
        z.intersection(
          PaginationSchema,
          z.object({
            subscribers: z.array(NotificationSubscriberWithContextSchema).exactOptional(),
          }),
        ),
        z.object({
          account_id: z
            .string()
            .meta({ description: 'The ID of the account belonging to the subscriber entity' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesSubscribers: t.procedure
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsIdStatusUpdatesUnsubscribe: t.procedure
    .input(
      z.object({
        id: z.string(),
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        deleted_count: z.number(),
        unauthorized_count: z.number(),
        non_existent_count: z.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypes: t.procedure
    .input(
      z.object({
        filter: z.enum(['enabled', 'disabled', 'all']).default('enabled').exactOptional(),
      }),
    )
    .output(z.object({ incident_types: z.array(IncidentTypeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypes: t.procedure
    .input(
      z.object({
        incident_type: z
          .object({
            name: z
              .string()
              .max(50)
              .meta({
                description:
                  'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
              }),
            display_name: z
              .string()
              .max(50)
              .meta({
                description:
                  'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
              }),
            parent_type: z
              .string()
              .meta({
                description:
                  'The parent type of the Incident Type. Either name or id of the parent type can be used.',
              }),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the Incident Type.' })
              .exactOptional(),
          })
          .meta({ description: 'Details of the incident type to be created.' }),
      }),
    )
    .output(z.object({ incident_type: IncidentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrName: t.procedure
    .input(z.object({ type_id_or_name: z.string() }))
    .output(z.object({ incident_type: IncidentTypeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrName: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        incident_type: z
          .object({
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the Incident Type is enabled. Defaults to true if not provided.',
              })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the Incident Type.' })
              .exactOptional(),
          })
          .meta({ description: 'Details of the incident type to be created.' }),
      }),
    )
    .output(z.object({ incident_type: IncidentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        'include[]': z.literal('field_options').exactOptional(),
      }),
    )
    .output(z.object({ fields: z.array(IncidentTypeCustomFieldWithOptionsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFields: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        field: z
          .object({
            name: z.string().max(50).meta({ description: 'The name of the custom field.' }),
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' }),
            data_type: z.string().meta({ description: 'The data type of the custom field.' }),
            field_type: z
              .enum(['single_value', 'single_value_fixed', 'multi_value', 'multi_value_fixed'])
              .meta({ description: 'The field type of the custom field.' }),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the custom field.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the custom field is enabled.' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({ description: 'The default value of the custom field.' })
              .exactOptional(),
            field_options: z
              .array(CustomFieldsFieldOptionSchema)
              .meta({
                description:
                  'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details of the custom field to be created.' }),
      }),
    )
    .output(z.object({ field: IncidentTypeCustomFieldsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_id: z.string(),
        'include[]': z.literal('field_options').exactOptional(),
      }),
    )
    .output(z.object({ field: IncidentTypeCustomFieldWithOptionsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_id: z.string(),
        field: z
          .object({
            display_name: z
              .string()
              .max(50)
              .meta({ description: 'The display name of the Incident Type.' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the Incident Type is enabled.' })
              .exactOptional(),
            default_value: z
              .string()
              .meta({ description: 'The default value of the custom field.' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'The description of the custom field.' })
              .exactOptional(),
            field_options: z
              .array(CustomFieldsFieldOptionSchema)
              .meta({
                description:
                  'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details of the custom field to be updated.' }),
      }),
    )
    .output(z.object({ field: IncidentTypeCustomFieldWithOptionsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldId: t.procedure
    .input(z.object({ type_id_or_name: z.string(), field_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(z.object({ type_id_or_name: z.string(), field_id: z.string() }))
    .output(z.object({ field_options: z.array(CustomFieldsFieldOptionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_id: z.string(),
        field_option: z
          .object({
            data: z.object({
              data_type: z
                .string()
                .meta({ description: 'The data type of the Field Option for the Custom Field.' }),
              value: z
                .string()
                .meta({ description: 'The value of the Field Option for the Custom Field.' }),
            }),
          })
          .meta({ description: 'Details of the field option to be created.' }),
      }),
    )
    .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
    )
    .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      z.object({
        type_id_or_name: z.string(),
        field_option_id: z.string(),
        field_id: z.string(),
        field_option: z
          .object({
            data: z.object({
              data_type: z
                .string()
                .meta({ description: 'The data type of the Field Option on the Custom Field.' }),
              value: z
                .string()
                .meta({ description: 'The value of the Field Option on the Custom Field.' }),
            }),
          })
          .meta({ description: 'Details of the field option on a custom field to be updated.' }),
      }),
    )
    .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFields: t.procedure
    .input(z.object({ 'include[]': z.literal('field_options').exactOptional() }))
    .output(z.object({ fields: z.array(CustomFieldsFieldWithOptionsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFields: t.procedure
    .input(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .output(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldId: t.procedure
    .input(
      z.object({ field_id: z.string(), 'include[]': z.literal('field_options').exactOptional() }),
    )
    .output(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldId: t.procedure
    .input(z.object({ field_id: z.string(), field: CustomFieldsEditableFieldSchema }))
    .output(z.object({ field: CustomFieldsFieldSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldId: t.procedure
    .input(z.object({ field_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(z.object({ field_id: z.string() }))
    .output(z.object({ field_options: z.array(CustomFieldsFieldOptionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncidentsCustomFieldsFieldIdFieldOptions: t.procedure
    .input(z.object({ field_id: z.string(), field_option: CustomFieldsFieldOptionSchema }))
    .output(z.object({ field_option: CustomFieldsFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(
      z.object({
        field_id: z.string(),
        field_option_id: z.string(),
        field_option: CustomFieldsEditableFieldOptionSchema,
      }),
    )
    .output(z.object({ field_option: CustomFieldsFieldOptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId: t.procedure
    .input(z.object({ field_id: z.string(), field_option_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

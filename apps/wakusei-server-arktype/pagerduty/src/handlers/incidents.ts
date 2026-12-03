import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'List incidents',
    description:
      'List existing incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'A paginated array of incidents.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date_range?': type("'all'"),
      'incident_key?': type('string'),
      'service_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'urgencies[]?': type("'high' | 'low'"),
      'time_zone?': type('string'),
      'statuses[]?': type("'triggered' | 'acknowledged' | 'resolved'"),
      'sort_by?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]')
            .and(type('unknown[] <= 2'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'include[]?': type(
        "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
      ),
      'since?': type('string'),
      'until?': type('string'),
    }),
  )
  .output(type(PaginationSchema).and(type({ incidents: type(IncidentSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidents = os
  .route({
    method: 'POST',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'Create an Incident',
    description:
      'Create an incident synchronously without a corresponding event from a monitoring service.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
    successStatus: 201,
    successDescription: 'The incident object created.',
  })
  .input(
    type({
      incident: type({
        type: "'incident'",
        title: type('string').describe(
          'A succinct description of the nature, symptoms, cause, or effect of the incident.',
        ),
        service: ServiceReferenceSchema,
        'priority?': PriorityReferenceSchema,
        'urgency?': type("'high' | 'low'").describe('The urgency of the incident'),
        'body?': IncidentBodySchema,
        'incident_key?': type('string').describe(
          'A string which identifies the incident. Sending subsequent requests referencing the same service and with the same incident_key will result in those requests being rejected if an open incident matches that incident_key.',
        ),
        'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
          .array()
          .describe(
            'Assign the incident to these assignees. Cannot be specified if an escalation policy is given.',
          ),
        'incident_type?': IncidentTypeReferenceSchema,
        'escalation_policy?': EscalationPolicyReferenceSchema,
        'conference_bridge?': ConferenceBridgeSchema,
      }).describe('Details of the incident to be created.'),
    }),
  )
  .output(type({ incident: IncidentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidents = os
  .route({
    method: 'PUT',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'Manage incidents',
    description:
      'Acknowledge, resolve, escalate or reassign one or more incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 250 incidents may be updated at a time. If more than this number of incidents are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n\nThis API operation has operation specific rate limits. See the [Rate Limits](https://developer.pagerduty.com/docs/72d3b724589e3-rest-api-rate-limits) page for more information.\n',
    successDescription: 'All of the updates succeeded.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      incidents: type(
        type({
          id: type('string').describe('The id of the incident to update.'),
          type: type("'incident' | 'incident_reference'").describe('The incident type.'),
          'status?': type("'resolved' | 'acknowledged' | 'triggered'").describe(
            'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
          ),
          'resolution?': type('string').describe(
            "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
          ),
          'title?': type('string').describe(
            'A succinct description of the nature, symptoms, cause, or effect of the incident.',
          ),
          'priority?': type(
            type({
              id: type('string').describe('The ID of the priority.'),
              'name?': type('string').describe('The user-provided short name of the priority.'),
              type: type("'priority' | 'priority_reference'").describe(
                'The type of the reference.',
              ),
            }),
          )
            .or(
              type('string').describe(
                'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
              ),
            )
            .describe(
              'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
            ),
          'escalation_level?': type('number.integer').describe(
            'Escalate the incident to this level in the escalation policy.',
          ),
          'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
            .array()
            .describe('Assign the incident to these assignees.'),
          'incident_type?': IncidentTypeReferenceSchema,
          'escalation_policy?': EscalationPolicyReferenceSchema,
          'urgency?': type("'high' | 'low'").describe('The urgency of the incident.'),
          'conference_bridge?': ConferenceBridgeSchema,
        }),
      )
        .array()
        .describe('An array of incidents, including the parameters to update.'),
    }),
  )
  .output(type(PaginationSchema).and(type({ incidents: type(IncidentSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsId = os
  .route({
    method: 'GET',
    path: '/incidents/{id}',
    tags: ['Incidents'],
    summary: 'Get an incident',
    description:
      'Show detailed information about an incident. Accepts either an incident id, or an incident number.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'The incident requested.',
  })
  .input(
    type({
      id: type('string'),
      'include[]?': type(
        "'acknowledgers' | 'agents' | 'assignees' | 'conference_bridge' | 'custom_fields' | 'escalation_policies' | 'first_trigger_log_entries' | 'priorities' | 'services' | 'teams' | 'users'",
      ),
    }),
  )
  .output(type({ incident: IncidentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsId = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}',
    tags: ['Incidents'],
    summary: 'Update an incident',
    description:
      'Acknowledge, resolve, escalate or reassign an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The incident was updated.',
  })
  .input(
    type({
      id: type('string'),
      incident: type({
        type: type("'incident' | 'incident_reference'").describe('The incident type.'),
        'status?': type("'resolved' | 'acknowledged' | 'triggered'").describe(
          'The new status of the incident. If the incident is currently resolved, setting the status to "triggered" or "acknowledged" will reopen it. When reopening an incident to the "triggered" status, it will be assigned based on the assignees or escalation_policy fields in the request, otherwise it will be assigned to the current Escalation Policy. When reopening an incident to the "acknowledged" status, it will be assigned to the current user.',
        ),
        'priority?': type(
          type({
            id: type('string').describe('The ID of the priority.'),
            'name?': type('string').describe('The user-provided short name of the priority.'),
            type: type("'priority' | 'priority_reference'").describe('The type of the reference.'),
          }),
        )
          .or(
            type('string').describe(
              'A string matching the name of a priority. If provided, the highest priority with a matching name will be used.',
            ),
          )
          .describe(
            'The priority of the incident. Can be provided as a priority object or a string matching a priority name. If a string is provided, the highest priority with a matching name will be used.',
          ),
        'resolution?': type('string').describe(
          "The resolution for this incident. This field is used only when setting the incident status to resolved.\nThe value provided here is added to the incident’s 'Resolve' log entry as a note and will not be displayed directly in the UI.\n",
        ),
        'title?': type('string').describe('The new title of the incident.'),
        'escalation_level?': type('number.integer').describe(
          'Escalate the incident to this level in the escalation policy.',
        ),
        'assignments?': type(type({ 'assignee?': UserReferenceSchema }))
          .array()
          .describe('Assign the incident to these assignees.'),
        'incident_type?': IncidentTypeReferenceSchema,
        'escalation_policy?': EscalationPolicyReferenceSchema,
        'urgency?': type("'high' | 'low'").describe('The urgency of the incident.'),
        'conference_bridge?': ConferenceBridgeSchema,
        'service?': type({
          id: type('string').describe('The ID of the service.'),
          type: type("'service_reference'").describe('The type of the reference.'),
        }).describe('Assign the incident to this service.'),
      }).describe('The parameters of the incident to update.'),
    }),
  )
  .output(type({ incident: IncidentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdAlerts = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/alerts',
    tags: ['Incidents'],
    summary: 'List alerts for an incident',
    description:
      'List alerts for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: "A paginated array of the incident's alerts.",
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'alert_key?': type('string'),
      'statuses[]?': type("'triggered' | 'resolved'"),
      'sort_by?': type(
        "'created_at' | 'resolved_at' | 'created_at:asc' | 'created_at:desc' | 'resolved_at:asc' | 'resolved_at:desc'",
      ),
      'include[]?': type("'services' | 'first_trigger_log_entries' | 'incidents'"),
    }),
  )
  .output(type(PaginationSchema).and(type({ alerts: type(AlertSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdAlerts = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/alerts',
    tags: ['Incidents'],
    summary: 'Manage alerts',
    description:
      'Resolve multiple alerts or associate them with different incidents.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved. An alert represents a digital signal that was emitted to PagerDuty by the monitoring systems that detected or identified the issue.\n\nA maximum of 250 alerts may be updated at a time. If more than this number of alerts are given, the API will respond with status 413 (Request Entity Too Large).\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'All of the updates succeeded.',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      alerts: type(AlertUpdateSchema)
        .array()
        .describe('An array of alerts, including the parameters to update for each alert.'),
    }),
  )
  .output(type(PaginationSchema).and(type({ alerts: type(AlertSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/alerts/{alert_id}',
    tags: ['Incidents'],
    summary: 'Get an alert',
    description:
      'Show detailed information about an alert. Accepts an alert id.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'The alert requested.',
  })
  .input(type({ id: type('string'), alert_id: type('string') }))
  .output(type({ alert: AlertSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdAlertsAlertId = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/alerts/{alert_id}',
    tags: ['Incidents'],
    summary: 'Update an alert',
    description:
      'Resolve an alert or associate an alert with a new parent incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nWhen a service sends an event to PagerDuty, an alert and corresponding incident is triggered in PagerDuty.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The alert that was updated.',
  })
  .input(type({ id: type('string'), alert_id: type('string'), alert: AlertUpdateSchema }))
  .output(type({ alert: AlertSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdBusinessServicesBusinessServiceIdImpacts = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/business_services/{business_service_id}/impacts',
    tags: ['Incidents'],
    summary: "Manually change an Incident's Impact on a Business Service.",
    description:
      'Change Impact of an Incident on a Business Service.\nScoped OAuth requires: `incidents.write`\n',
  })
  .input(
    type({
      id: type('string'),
      business_service_id: type('string'),
      relation: type("'impacted' | 'not_impacted'"),
    }),
  )
  .output(type({ 'relation?': "'impacted' | 'not_impacted'" }).describe(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdBusinessServicesImpacts = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/business_services/impacts',
    tags: ['Incidents'],
    summary: 'List Business Services impacted by the given Incident',
    description:
      'Retrieve a list of Business Services that are being impacted by the given Incident.\nScoped OAuth requires: `incidents.read`\n',
  })
  .input(type({ id: type('string') }))
  .output(type(CursorPaginationSchema).and(type({ 'services?': type(ImpactSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdCustomFieldsValues = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/custom_fields/values',
    tags: ['Incidents'],
    summary: 'Get Custom Field Values',
    description:
      'Get custom field values for an incident.\n\n<!-- theme: warning -->\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'The list of custom field values.',
  })
  .input(type({ id: type('string') }))
  .output(type({ custom_fields: type(CustomFieldsFieldValueSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdCustomFieldsValues = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/custom_fields/values',
    tags: ['Incidents'],
    summary: 'Update Custom Field Values',
    description:
      'Set custom field values for an incident.\n\nScoped OAuth requires: `incidents.write`\n',
    successStatus: 201,
    successDescription: 'Custom field values were updated.',
  })
  .input(
    type({ id: type('string'), custom_fields: type(CustomFieldsEditableFieldValueSchema).array() }),
  )
  .output(type({ custom_fields: type(CustomFieldsFieldValueSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdLogEntries = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/log_entries',
    tags: ['Incidents'],
    summary: 'List log entries for an incident',
    description:
      'List log entries for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA Log Entry are a record of all events on your account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: "A paginated array of the incident's log entries.",
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'time_zone?': type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_overview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include[]?': type("'incidents' | 'services' | 'channels' | 'teams'"),
    }),
  )
  .output(
    type(PaginationSchema).and(
      type({
        log_entries: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema),
                                      ).or(AssignLogEntrySchema),
                                    ).or(DelegateLogEntrySchema),
                                  ).or(EscalateLogEntrySchema),
                                ).or(ExhaustEscalationPathLogEntrySchema),
                              ).or(NotifyLogEntrySchema),
                            ).or(ReachAckLimitLogEntrySchema),
                          ).or(ReachTriggerLimitLogEntrySchema),
                        ).or(RepeatEscalationPathLogEntrySchema),
                      ).or(ResolveLogEntrySchema),
                    ).or(SnoozeLogEntrySchema),
                  ).or(TriggerLogEntrySchema),
                ).or(UnacknowledgeLogEntrySchema),
              ).or(UrgencyChangeLogEntrySchema),
            ).or(FieldValueChangeLogEntrySchema),
          ).or(CustomFieldValueChangeLogEntrySchema),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdMerge = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/merge',
    tags: ['Incidents'],
    summary: 'Merge incidents',
    description:
      "Merge a list of source incidents into the target [incident](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#incidents).\n\nAfter the merge is performed the target incident will contain the source incidents' [alerts](https://developer.pagerduty.com/api-reference/a47605517c19a-api-concepts#alerts),\nand the source incidents will be resolved.\n\nOnly incidents that have alerts or incidents that were created manually in the UI can be merged.\n\nOpen incidents cannot be merged into a resolved incident. The target incident must be open.\n\nAn incident cannot have more than 1000 alerts. The server will return an error if merging the source incidents\nwill result in the target incident having more than 1000 alerts.\n\nScoped OAuth requires: `incidents.write`\n",
    successDescription:
      'The target incident, which now contains all the alerts from the source incident.',
  })
  .input(
    type({
      id: type('string'),
      source_incidents: type(IncidentReferenceSchema)
        .array()
        .describe(
          'The source incidents that will be merged into the target incident and resolved.',
        ),
    }),
  )
  .output(type({ incident: IncidentReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdNotes = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/notes',
    tags: ['Incidents'],
    summary: 'List notes for an incident',
    description:
      'List existing notes for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'An array of notes.',
  })
  .input(type({ id: type('string') }))
  .output(type({ notes: type(IncidentNoteSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdNotes = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/notes',
    tags: ['Incidents'],
    summary: 'Create a note on an incident',
    description:
      'Create a new note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nA maximum of 2000 notes can be added to an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The new note.',
  })
  .input(
    type({
      id: type('string'),
      note: type({ content: type('string').describe('The note content') }),
    }),
  )
  .output(type({ note: IncidentNoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdNotesNoteId = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/notes/{note_id}',
    tags: ['Incidents'],
    summary: 'Update a note on an incident',
    description:
      'Update an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The updated note.',
  })
  .input(
    type({
      id: type('string'),
      note_id: type('string'),
      note: type({ content: type('string').describe('The note content') }),
    }),
  )
  .output(type({ note: IncidentNoteSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentsIdNotesNoteId = os
  .route({
    method: 'DELETE',
    path: '/incidents/{id}/notes/{note_id}',
    tags: ['Incidents'],
    summary: 'Delete a note on an incident',
    description:
      'Delete an existing note for the specified incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successStatus: 204,
    successDescription: 'Note deleted successfully.',
  })
  .input(type({ id: type('string'), note_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdOutlierIncident = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/outlier_incident',
    tags: ['Incidents'],
    summary: 'Get Outlier Incident',
    description:
      'Gets Outlier Incident information for a given Incident on its Service.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#outlier-incident)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription:
      'Outlier Incident information calculated over the same Service as the given Incident.',
  })
  .input(
    type({
      id: type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'additional_details[]?': type("'incident'"),
    }),
  )
  .output(
    type({
      'outlier_incident?': type({
        'incident?': IncidentSchema,
        'incident_template?': type({
          'id?': 'string',
          'cluster_id?': type('string').describe(
            'The cluster the Incident Template pattern belongs to',
          ),
          'mined_text?': type('string').describe('The Incident Template mined pattern text'),
        }),
      }).describe(
        'Outlier Incident information calculated over the same Service as the given Incident.',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdPastIncidents = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/past_incidents',
    tags: ['Incidents'],
    summary: 'Get Past Incidents',
    description:
      'Past Incidents returns Incidents within the past 6 months that have similar metadata and were generated on the same Service as the parent Incident. By default, 5 Past Incidents are returned. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#past_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'past_incidents?': type(
        type({
          'incident?': type({
            'id?': type('string').describe('The globally unique identifier of the incident'),
            'created_at?': type('string').describe(
              'The date/time the incident was first triggered',
            ),
            'self?': type('string').describe('The URL at which the object is accessible'),
            'title?': type('string').describe(
              'The description of the nature, symptoms, cause, or effect of the incident',
            ),
          }).describe('Incident model reference'),
          'score?': type('number').describe(
            'The computed similarity score associated with the incident and parent incident ',
          ),
        }),
      )
        .array()
        .describe('Aggregate of past incidents'),
      'total?': type('number').describe(
        'The total number of Past Incidents if the total parameter was set in the request',
      ),
      'limit?': type('number').describe('The maximum number of Incidents requested'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdRelatedChangeEvents = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/related_change_events',
    tags: ['Change Events'],
    summary: 'List related Change Events for an Incident',
    description:
      'List related Change Events for an Incident, as well as the reason these changes are correlated with the incident.\n\nChange events represent service changes such as deploys, build completion, and configuration changes, providing information that is critical during incident triage or hypercare. For more information on change events, see [Change Events](https://support.pagerduty.com/docs/change-events).\n\nThe Change Correlation feature provides incident responders with recent change events that are most relevant to that incident. Change Correlation informs the responder why a particular change event was surfaced and correlated to an incident based on three key factors which include time, related service, or intelligence (machine learning).\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'The array of Change Events returned by the query.',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'change_events?': type(
        type(ChangeEventSchema).and(
          type({
            'correlation_reason?': type({
              'reason?': type("'most_recent' | 'related_service' | 'intelligent'").describe(
                'The reason a change event was determined to be related to the given incident.',
              ),
            }),
          }),
        ),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdRelatedIncidents = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/related_incidents',
    tags: ['Incidents'],
    summary: 'Get Related Incidents',
    description:
      'Returns the 20 most recent Related Incidents that are impacting other Responders and Services. Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#related_incidents)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'A list of Related Incidents and their relationships.',
  })
  .input(type({ id: type('string'), 'additional_details[]?': type("'incident'") }))
  .output(
    type({
      'related_incidents?': type(
        type({
          'incident?': IncidentSchema,
          'relationships?': type(
            type({
              'type?': type("'machine_learning_inferred' | 'service_dependency'").describe(
                'The type of relationship. A relationship outlines the reason why two Incidents are considered related.',
              ),
              'metadata?': type(RelatedIncidentMachineLearningRelationshipSchema).or(
                RelatedIncidentServiceDependencyRelationshipSchema,
              ),
            }),
          )
            .array()
            .describe('A list of reasons for why the Incident is considered related.'),
        }),
      )
        .array()
        .describe('A list of Related Incidents and their relationships.'),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdResponderRequests = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/responder_requests',
    tags: ['Incidents'],
    summary: 'Create a responder request for an incident',
    description:
      'Send a new responder request for the specified incident. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\nA user or an escalation policy can be requested. The responder targets will be notified via their high urgency notification rules, until the target user has either accepted or declined the request.\nPrevious responder requests for a given target can be cancelled (preventing them from further notifying or escalating), with the [Cancel Responder Requests](openapiv3.json/paths/~1incidents~1{id}~1responder_requests~1cancel/put) endpoint.\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The new responder request for the given incident.',
  })
  .input(
    type({
      id: type('string'),
      requester_id: type('string').describe('The user id of the requester.'),
      message: type('string').describe('The message sent with the responder request.'),
      responder_request_targets: type('unknown').describe(
        'The array of targets the responder request is sent to.',
      ),
    }),
  )
  .output(type({ responder_request: ResponderRequestSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdResponderRequestsCancel = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/responder_requests/cancel',
    tags: ['Incidents'],
    summary: 'Cancel responder requests for an incident',
    description:
      'Cancel pending responder requests for the specified incident.\n\nThis endpoint allows you to cancel responder requests for specified targets that are in a pending state. Only responders who have not yet joined or declined can be cancelled. This endpoint requires the account to have access to the [responder requests](https://support.pagerduty.com/main/docs/add-responders) feature.\n\n**Account Ability Requirement**: The account must have the `coordinated_responding` ability. Returns 402 Payment Required if the ability is missing. You can use the [List Abilities API](openapiv3.json/paths/~1abilities/get) to check account abilities.\n\n**State Constraints**: Only responders in the `pending` state can be cancelled. Responders who have already `joined` or `declined` are not affected (the result will indicate their current state).\n\n**User vs Escalation Policy Behavior**:\n- **Users**: Direct cancellation, updates state to `user_cancelled`, stops notifications\n- **Escalation Policies**: Stops the escalation process, updates state of all pending users from that escalation policy to `user_cancelled` and stops notifications\n\n**Result Values**:\n- `cancelled`: Successfully cancelled\n- `joined`: User already joined (not cancelled)\n- `declined`: User already declined (not cancelled)\n- `not_found`: Target not found or not part of any responder request\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The result of cancelling responder requests for the given incident.',
  })
  .input(
    type({
      id: type('string'),
      requester_id: type('string').describe('The user id of the requester.'),
      responder_request_targets: type(
        type({
          type: type("'user_reference' | 'escalation_policy_reference'").describe(
            'The type of target (either a user or an escalation policy)',
          ),
          id: type('string').describe('The id of the user or escalation policy'),
        }),
      )
        .array()
        .describe('The array of targets to cancel.'),
    }),
  )
  .output(
    type({
      responder_request_targets: type(
        type({
          type: type("'user_reference' | 'escalation_policy_reference'").describe(
            'The type of target (either a user or an escalation policy)',
          ),
          id: type('string').describe('The id of the user or escalation policy'),
          result: type("'cancelled' | 'joined' | 'declined' | 'not_found'").describe(
            'The result of the cancellation attempt',
          ),
        }),
      )
        .array()
        .describe('The array of targets with their cancellation results.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsReviews = os
  .route({
    method: 'GET',
    path: '/incidents/reviews',
    tags: ['Post-Incident Reviews'],
    summary: 'List Post-Incident Reviews',
    description:
      'List the Post-Incident Reviews on the account, newest first by creation time.\n\nOnly Post-Incident Reviews on Incidents the caller can see are returned. Each entry is a summary; fetch the Post-Incident Review by its Incident to get its sections.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
    successDescription: 'A page of Post-Incident Reviews on the account.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'cursor?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'started' | 'in_review' | 'completed'").array(),
      ),
      'status_not?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'started' | 'in_review' | 'completed'").array(),
      ),
      'status_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'has_open_action_items?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      incident_reviews: type(IncidentReviewListItemSchema).array(),
      'limit?': type('number.integer').describe('The number of results per page requested.'),
      'more?': type('boolean').describe(
        'Whether more Post-Incident Reviews exist after this page.',
      ),
      'next_cursor?': type('string | null').describe(
        'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsReviewsActionItems = os
  .route({
    method: 'GET',
    path: '/incidents/reviews/action_items',
    tags: ['Post-Incident Reviews'],
    summary: 'List action items across all Post-Incident Reviews',
    description:
      "List the action items across every Post-Incident Review on the account, oldest first by creation time.\n\nOnly action items on Post-Incident Reviews the caller can see are returned. Each action item's `incident_id` identifies the Post-Incident Review it belongs to.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n",
    successDescription: "A page of action items across the account's Post-Incident Reviews.",
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'cursor?': type('string'),
      'assignee?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'assignee_not?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'assignee_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status_not?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status_not_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(
    type({
      action_items: type(IncidentReviewActionItemSchema).array(),
      'limit?': type('number.integer').describe('The number of results per page requested.'),
      'more?': type('boolean').describe('Whether more action items exist after this page.'),
      'next_cursor?': type('string | null').describe(
        'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdReview = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/review',
    tags: ['Post-Incident Reviews'],
    summary: 'Get a Post-Incident Review',
    description:
      'Get the Post-Incident Review for the specified Incident.\n\nA Post-Incident Review is a structured, post-resolution record of what happened during an Incident. Each Incident has at most one Post-Incident Review.\n\nReturns `404` if the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nScoped OAuth requires: `incident_reviews.read`\n',
    successDescription: 'The Post-Incident Review for the specified Incident.',
  })
  .input(type({ id: type('string') }))
  .output(type({ incident_review: IncidentReviewSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdReview = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/review',
    tags: ['Post-Incident Reviews'],
    summary: 'Create a Post-Incident Review',
    description:
      "Create a Post-Incident Review for the specified Incident.\n\nAn Incident can have at most one Post-Incident Review, so this returns `400` if the Incident already has one. A caller that wants create-or-fetch behaviour should fall back to `GET` on failure.\n\nThe new Post-Incident Review follows the account's default template, which determines its sections.\n\nWhen called with a User API token, the caller owns the new Post-Incident Review. An account API key may name an owner with `owner_user_id`.\n\nReturns `400` if `owner_user_id` is not a User on the account, or if a User API token names someone other than the caller.\n\nScoped OAuth requires: `incident_reviews.write`\n",
    successStatus: 201,
    successDescription: 'The Post-Incident Review created.',
  })
  .input(
    type({
      id: type('string'),
      title: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title of the Post-Incident Review.'),
      'owner_user_id?': type('string').describe(
        'The ID of the User who should own the Post-Incident Review. Only for account API keys, whose Post-Incident Reviews would otherwise have no owner; with a User API token the caller is the owner, and naming anyone else is rejected with `400`. The User must belong to the account. Ignored unless the account has per-review permissions.\n',
      ),
    }),
  )
  .output(type({ incident_review: IncidentReviewSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsIdReview = os
  .route({
    method: 'PUT',
    path: '/incidents/{id}/review',
    tags: ['Post-Incident Reviews'],
    summary: 'Update a Post-Incident Review',
    description:
      'Update the Post-Incident Review for the specified Incident.\n\nThis is a partial update: an omitted field leaves the current value unchanged.\n\nMoving `status` to `completed` is rejected with `409` while any required section is still unfilled.\n\nOn accounts where completed Post-Incident Reviews are read-only, any other change to a `completed` Post-Incident Review is rejected with `409` until it is reopened by setting `status` to another value. Completing or reopening a Post-Incident Review requires permission to complete it, or the request is rejected with `403`.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
    successDescription: 'The Post-Incident Review updated.',
  })
  .input(
    type({
      id: type('string'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The updated title of the Post-Incident Review.'),
      'status?': type("'started' | 'in_review' | 'completed'").describe(
        'The updated status of the Post-Incident Review.',
      ),
    }),
  )
  .output(type({ incident_review: IncidentReviewSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdReviewActionItems = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/review/action_items',
    tags: ['Post-Incident Reviews'],
    summary: 'List action items for a Post-Incident Review',
    description:
      'List the action items on the Post-Incident Review for the specified Incident, oldest first by creation time.\n\nReturns an empty list for a Post-Incident Review that has no action items, and `404` when the Incident has no Post-Incident Review, or if the caller cannot see it.\n\nThis endpoint uses cursor pagination. Omit `cursor` for the first page, then pass the `next_cursor` from the previous response until it is `null`.\n\nScoped OAuth requires: `incident_reviews.read`\n',
    successDescription: 'An array of action items on the Post-Incident Review.',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      action_items: type(IncidentReviewActionItemSchema).array(),
      'limit?': type('number.integer').describe('The number of results per page requested.'),
      'more?': type('boolean').describe('Whether more action items exist after this page.'),
      'next_cursor?': type('string | null').describe(
        'The cursor to pass as `cursor` to fetch the next page, or `null` on the last page.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdReviewMarkers = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/review/markers',
    tags: ['Post-Incident Reviews'],
    summary: 'Add a marker to a Post-Incident Review timeline',
    description:
      'Add a marker to the timeline of the Post-Incident Review for the specified Incident.\n\nA marker highlights a point of interest on the timeline. Each entry in `notes` is added as its own event attached to the new marker.\n\nReturns `404` when the Incident has no Post-Incident Review, or if the caller cannot see it, and `409` when the Post-Incident Review is `completed` and must be reopened first.\n\n`409` is also returned if the Post-Incident Review is locked, or if it uses a format this version of the API cannot edit.\n\nScoped OAuth requires: `incident_reviews.write`\n',
    successStatus: 201,
    successDescription: 'The marker created.',
  })
  .input(
    type({
      id: type('string'),
      title: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title of the marker.'),
      'type?': type('string').describe(
        'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
      ),
      notes: type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe(
          'One or more notes to attach to the marker as supporting evidence. Each note becomes its own event on the marker.',
        ),
    }),
  )
  .output(type({ marker: IncidentReviewMarkerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdScribeTranscripts = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/scribe_transcripts',
    tags: ['Incidents'],
    summary: 'Get Scribe transcripts for an incident',
    description:
      'Get download links for the Scribe transcripts of the specified incident. Only Scribes that have completed are returned; a Scribe that is still in progress does not appear in the response.\n\nEach entry contains a presigned `download_url` for a single transcript format, selected with the `format` query parameter (`enhanced` by default, or `raw`). \n\nThe `download_url` is time-limited and expires after one hour, so request a new one if it has expired. `download_url` is `null` when the transcript is not available for the requested format.\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'The completed Scribe transcripts for the specified incident.',
  })
  .input(type({ id: type('string'), 'format?': type("'enhanced' | 'raw'") }))
  .output(
    type({
      scribe_transcripts: type(
        type({
          scribe_id: type('string').describe('The ID of the Scribe.'),
          format: type("'enhanced' | 'raw'").describe(
            'The transcript format that `download_url` corresponds to.',
          ),
          'started_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time the Scribe started.'),
          'ended_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('The time the Scribe ended.'),
          download_url: type('string | null').describe(
            'A presigned URL to download the transcript. Expires after one hour. `null` if the transcript is not available.',
          ),
        }),
      )
        .array()
        .describe('The Scribe transcripts associated with the incident.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdSnooze = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/snooze',
    tags: ['Incidents'],
    summary: 'Snooze an incident',
    description:
      'Snooze an incident.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successStatus: 201,
    successDescription: 'The incident that was successfully snoozed.',
  })
  .input(
    type({
      id: type('string'),
      duration: type('number.integer >= 1 & number.integer <= 604800').describe(
        'The number of seconds to snooze the incident for. After this number of seconds has elapsed, the incident will return to the "triggered" state.',
      ),
    }),
  )
  .output(type({ incident: IncidentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdStatusUpdates = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/status_updates',
    tags: ['Incidents'],
    summary: 'Create a status update on an incident',
    description:
      'Create a new status update for the specified incident. Optionally pass `subject` and `html_message` properties in the request body to override the email notification that gets sent.\n\nAn incident represents a problem or an issue that needs to be addressed and resolved.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidents)\n\nScoped OAuth requires: `incidents.write`\n',
    successDescription: 'The new status update for the specified incident.',
  })
  .input(
    type({
      id: type('string'),
      message: type('string').describe('The message to be posted as a status update.'),
      'subject?': type('string').describe(
        'The subject to be sent for the custom html email status update. Required if sending custom html email.',
      ),
      'html_message?': type('string').describe(
        'The html content to be sent for the custom html email status update. Required if sending custom html email.',
      ),
    }),
  )
  .output(type({ status_update: StatusUpdateSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsIdStatusUpdatesSubscribers = os
  .route({
    method: 'GET',
    path: '/incidents/{id}/status_updates/subscribers',
    tags: ['Incidents'],
    summary: 'List Notification Subscribers',
    description:
      'Retrieve a list of Notification Subscribers on the Incident.\n\n<!-- theme: warning -->\n> Users must be added through `POST /incident/{id}/status_updates/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
  })
  .input(type({ id: type('string') }))
  .output(
    type(
      type(PaginationSchema).and(
        type({ 'subscribers?': type(NotificationSubscriberWithContextSchema).array() }),
      ),
    ).and(
      type({
        'account_id?': type('string').describe(
          'The ID of the account belonging to the subscriber entity',
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdStatusUpdatesSubscribers = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/status_updates/subscribers',
    tags: ['Incidents'],
    summary: 'Add Notification Subscribers',
    description:
      'Subscribe the given entities to Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    type({
      id: type('string'),
      subscribers: type(type(NotificationSubscriberSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsIdStatusUpdatesUnsubscribe = os
  .route({
    method: 'POST',
    path: '/incidents/{id}/status_updates/unsubscribe',
    tags: ['Incidents'],
    summary: 'Remove Notification Subscriber',
    description:
      'Unsubscribes the matching Subscribers from Incident Status Update Notifications.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    type({
      id: type('string'),
      subscribers: type(type(NotificationSubscriberSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(
    type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsTypes = os
  .route({
    method: 'GET',
    path: '/incidents/types',
    tags: ['Incident Types'],
    summary: 'List incident types',
    description:
      'List the available incident types\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\nThese can be filtered by enabled or disabled types.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.read`\n',
    successDescription:
      'An array of all types for the account. The default incident type will automatically return on this list.',
  })
  .input(type({ 'filter?': type("'enabled' | 'disabled' | 'all'") }))
  .output(type({ incident_types: type(IncidentTypeSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsTypes = os
  .route({
    method: 'POST',
    path: '/incidents/types',
    tags: ['Incident Types'],
    summary: 'Create an Incident Type',
    description:
      'Create a new incident type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incidentType)\n\nScoped OAuth requires: `incident_types.write`\n',
    successStatus: 201,
    successDescription: 'The incident type object created.',
  })
  .input(
    type({
      incident_type: type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The name of the Incident Type. Usage of the suffix `_default` is prohibited. This cannot be changed once the incident type has been created.',
          ),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The display name of the Incident Type. Usage of the prefix `PD`, `PagerDuty`, `Default` is prohibited.',
          ),
        parent_type: type('string').describe(
          'The parent type of the Incident Type. Either name or id of the parent type can be used.',
        ),
        'enabled?': type('boolean').describe(
          'Whether the Incident Type is enabled. Defaults to true if not provided.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the Incident Type.'),
      }).describe('Details of the incident type to be created.'),
    }),
  )
  .output(type({ incident_type: IncidentTypeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsTypesTypeIdOrName = os
  .route({
    method: 'GET',
    path: '/incidents/types/{type_id_or_name}',
    tags: ['Incident Types'],
    summary: 'Get an Incident Type',
    description:
      'Get detailed information about a single incident type. Accepts either an incident type id, or an incident type name.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.read`\n',
    successDescription: 'The incident type requested.',
  })
  .input(type({ type_id_or_name: type('string') }))
  .output(type({ incident_type: IncidentTypeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsTypesTypeIdOrName = os
  .route({
    method: 'PUT',
    path: '/incidents/types/{type_id_or_name}',
    tags: ['Incident Types'],
    summary: 'Update an Incident Type',
    description:
      'Update an Incident Type.\n\nIncident Types are a feature which will allow customers to categorize incidents, such as a security incident, a major incident, or a fraud incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#incident)\n\nScoped OAuth requires: `incident_types.write`\n',
    successDescription: 'The incident type object updated.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      incident_type: type({
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The display name of the Incident Type.'),
        'enabled?': type('boolean').describe(
          'Whether the Incident Type is enabled. Defaults to true if not provided.',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the Incident Type.'),
      }).describe('Details of the incident type to be created.'),
    }),
  )
  .output(type({ incident_type: IncidentTypeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsTypesTypeIdOrNameCustomFields = os
  .route({
    method: 'GET',
    path: '/incidents/types/{type_id_or_name}/custom_fields',
    tags: ['Incident Types'],
    summary: 'List Incident Type Custom Fields',
    description:
      'List the custom fields for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription:
      'The custom fields for the incident type requested. Passing in include[]=field_options will return the field options for the custom field.',
  })
  .input(type({ type_id_or_name: type('string'), 'include[]?': type("'field_options'") }))
  .output(type({ fields: type(IncidentTypeCustomFieldWithOptionsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsTypesTypeIdOrNameCustomFields = os
  .route({
    method: 'POST',
    path: '/incidents/types/{type_id_or_name}/custom_fields',
    tags: ['Incident Types'],
    summary: 'Create a Custom Field for an Incident Type',
    description:
      'Create a Custom Field for an Incident Type\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 201,
    successDescription: 'The custom field object created.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field: type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the custom field.'),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The display name of the Incident Type.'),
        data_type: type('string').describe('The data type of the custom field.'),
        field_type: type(
          "'single_value' | 'single_value_fixed' | 'multi_value' | 'multi_value_fixed'",
        ).describe('The field type of the custom field.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the custom field.'),
        'enabled?': type('boolean').describe('Whether the custom field is enabled.'),
        'default_value?': type('string').describe('The default value of the custom field.'),
        'field_options?': type(CustomFieldsFieldOptionSchema)
          .array()
          .describe(
            'The options for the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When creating a fixed-value custom field, this property is required, as the field must be created with at least one field option.',
          ),
      }).describe('Details of the custom field to be created.'),
    }),
  )
  .output(type({ field: IncidentTypeCustomFieldsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsTypesTypeIdOrNameCustomFieldsFieldId = os
  .route({
    method: 'GET',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}',
    tags: ['Incident Types'],
    summary: 'Get an Incident Type Custom Field',
    description:
      'Get a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'The incident type custom field requested.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field_id: type('string'),
      'include[]?': type("'field_options'"),
    }),
  )
  .output(type({ field: IncidentTypeCustomFieldWithOptionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsTypesTypeIdOrNameCustomFieldsFieldId = os
  .route({
    method: 'PUT',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}',
    tags: ['Incident Types'],
    summary: 'Update a Custom Field for an Incident Type',
    description:
      'Update a custom field for an incident type. Field Options can also be updated within the same call.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successDescription: 'The updated custom field object.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field_id: type('string'),
      field: type({
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The display name of the Incident Type.'),
        'enabled?': type('boolean').describe('Whether the Incident Type is enabled.'),
        'default_value?': type('string').describe('The default value of the custom field.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the custom field.'),
        'field_options?': type(CustomFieldsFieldOptionSchema)
          .array()
          .describe(
            'List of options to upsert on the custom field. Can only be applied to fields with a `field_type` of `single_value_fixed` or `multi_value_fixed`. When an `id` property is included, this will update the value of the specified field option. Without an `id` property, that field option will be added to the field. Any existing field options not included in the upsert list will be deleted (unless the current default value refers to a field option to be deleted).',
          ),
      }).describe('Details of the custom field to be updated.'),
    }),
  )
  .output(type({ field: IncidentTypeCustomFieldWithOptionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldId = os
  .route({
    method: 'DELETE',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}',
    tags: ['Incident Types'],
    summary: 'Delete a Custom Field for an Incident Type',
    description:
      'Delete a custom field for an incident type.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 204,
    successDescription: 'The field was deleted successfully.',
  })
  .input(type({ type_id_or_name: type('string'), field_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions = os
  .route({
    method: 'GET',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options',
    tags: ['Incident Types'],
    summary: 'List Field Options on a Custom Field',
    description:
      'List field options for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'The field option for the custom field requested.',
  })
  .input(type({ type_id_or_name: type('string'), field_id: type('string') }))
  .output(type({ field_options: type(CustomFieldsFieldOptionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptions = os
  .route({
    method: 'POST',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options',
    tags: ['Incident Types'],
    summary: 'Create a Field Option for a Custom Field',
    description:
      'Create a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 201,
    successDescription: 'The field option for the custom field created.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field_id: type('string'),
      field_option: type({
        data: type({
          data_type: type('string').describe(
            'The data type of the Field Option for the Custom Field.',
          ),
          value: type('string').describe('The value of the Field Option for the Custom Field.'),
        }),
      }).describe('Details of the field option to be created.'),
    }),
  )
  .output(type({ field_option: CustomFieldsEditableFieldOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'GET',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Incident Types'],
    summary: 'Get a Field Option on a Custom Field',
    description:
      'Get a field option on a custom field\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.read`\n',
    successDescription: 'The field option of the custom field requested.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field_option_id: type('string'),
      field_id: type('string'),
    }),
  )
  .output(type({ field_option: CustomFieldsEditableFieldOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'PUT',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Incident Types'],
    summary: 'Update a Field Option for a Custom Field',
    description:
      'Update a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successDescription: 'The field option for the custom field updated.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field_option_id: type('string'),
      field_id: type('string'),
      field_option: type({
        data: type({
          data_type: type('string').describe(
            'The data type of the Field Option on the Custom Field.',
          ),
          value: type('string').describe('The value of the Field Option on the Custom Field.'),
        }),
      }).describe('Details of the field option on a custom field to be updated.'),
    }),
  )
  .output(type({ field_option: CustomFieldsEditableFieldOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'DELETE',
    path: '/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Incident Types'],
    summary: 'Delete a Field Option for a Custom Field',
    description:
      'Delete a field option for a custom field.\n\nCustom Fields (CF) are a feature which will allow customers to extend Incidents with their own custom data,\nto provide additional context and support features such as customized filtering, search and analytics.\nCustom Fields can be applied to different incident types.\n\nScoped OAuth requires: `custom_fields.write`\n',
    successStatus: 204,
    successDescription: 'The field option was deleted successfully.',
  })
  .input(
    type({
      type_id_or_name: type('string'),
      field_option_id: type('string'),
      field_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsCustomFields = os
  .route({
    method: 'GET',
    path: '/incidents/custom_fields',
    tags: ['Incident Custom Fields'],
    summary: 'List Fields',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/get)\n\nList Custom Fields on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
    deprecated: true,
    successDescription: 'A list of fields.',
  })
  .input(type({ 'include[]?': type("'field_options'") }))
  .output(type({ fields: type(CustomFieldsFieldWithOptionsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsCustomFields = os
  .route({
    method: 'POST',
    path: '/incidents/custom_fields',
    tags: ['Incident Custom Fields'],
    summary: 'Create a Field',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields/post)\n\nCreates a new Custom Field on the Base Incident Type, along with the Field Options if provided. \\\nAn account may have up to 10 Fields.\n\nScoped OAuth requires: `custom_fields.write`\n',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The field object created, along with the Field Options if provided.',
  })
  .input(type({ field: CustomFieldsFieldWithOptionsSchema }))
  .output(type({ field: CustomFieldsFieldWithOptionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsCustomFieldsFieldId = os
  .route({
    method: 'GET',
    path: '/incidents/custom_fields/{field_id}',
    tags: ['Incident Custom Fields'],
    summary: 'Get a Field',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/get)\n\nShow detailed information about a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
    deprecated: true,
    successDescription: 'The field requested.',
  })
  .input(type({ field_id: type('string'), 'include[]?': type("'field_options'") }))
  .output(type({ field: CustomFieldsFieldWithOptionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsCustomFieldsFieldId = os
  .route({
    method: 'PUT',
    path: '/incidents/custom_fields/{field_id}',
    tags: ['Incident Custom Fields'],
    summary: 'Update a Field',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/put)\n\nUpdate a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
    deprecated: true,
    successDescription: 'The field object updated.',
  })
  .input(type({ field_id: type('string'), field: CustomFieldsEditableFieldSchema }))
  .output(type({ field: CustomFieldsFieldSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentsCustomFieldsFieldId = os
  .route({
    method: 'DELETE',
    path: '/incidents/custom_fields/{field_id}',
    tags: ['Incident Custom Fields'],
    summary: 'Delete a Field',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}/delete)\n\nDelete a Custom Field from the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The field was deleted successfully.',
  })
  .input(type({ field_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIncidentsCustomFieldsFieldIdFieldOptions = os
  .route({
    method: 'GET',
    path: '/incidents/custom_fields/{field_id}/field_options',
    tags: ['Incident Custom Fields'],
    summary: 'List Field Options',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/get)\n\nList all enabled Field Options for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.read`\n',
    deprecated: true,
    successDescription: 'A list of field options.',
  })
  .input(type({ field_id: type('string') }))
  .output(type({ field_options: type(CustomFieldsFieldOptionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIncidentsCustomFieldsFieldIdFieldOptions = os
  .route({
    method: 'POST',
    path: '/incidents/custom_fields/{field_id}/field_options',
    tags: ['Incident Custom Fields'],
    summary: 'Create a Field Option',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options/post)\n\nCreate a new Field Option for a Custom Field on the Base Incident Type. Field Options may only be created for Fields that have `field_options`. A Field may have no more than 10 enabled options.\n\nScoped OAuth requires: `custom_fields.write`\n',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The field option created.',
  })
  .input(type({ field_id: type('string'), field_option: CustomFieldsFieldOptionSchema }))
  .output(type({ field_option: CustomFieldsFieldOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'PUT',
    path: '/incidents/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Incident Custom Fields'],
    summary: 'Update a Field Option',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/put)\n\nUpdate a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
    deprecated: true,
    successDescription: 'The field option object updated.',
  })
  .input(
    type({
      field_id: type('string'),
      field_option_id: type('string'),
      field_option: CustomFieldsEditableFieldOptionSchema,
    }),
  )
  .output(type({ field_option: CustomFieldsFieldOptionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionId = os
  .route({
    method: 'DELETE',
    path: '/incidents/custom_fields/{field_id}/field_options/{field_option_id}',
    tags: ['Incident Custom Fields'],
    summary: 'Delete a Field Option',
    description:
      '\n<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated and only works for fields on the Base Incident Type. \\\n> For more flexibility, we recommend using the Incident Types endpoint: \\\n> [/incidents/types/{type_id_or_name}/custom_fields/{field_id}/field_options/{field_option_id}](openapiv3.json/paths/~1incidents~1types~1{type_id_or_name}~1custom_fields~1{field_id}~1field_options~1{field_option_id}/delete)\n\nDelete a Field Option for a Custom Field on the Base Incident Type.\n\nScoped OAuth requires: `custom_fields.write`\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The field option was deleted successfully.',
  })
  .input(type({ field_id: type('string'), field_option_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

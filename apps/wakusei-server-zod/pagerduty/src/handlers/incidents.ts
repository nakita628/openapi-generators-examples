import { os } from '@orpc/server'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      date_range: z.literal('all').exactOptional(),
      incident_key: z.string().exactOptional(),
      'service_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'user_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'urgencies[]': z.enum(['high', 'low']).exactOptional(),
      time_zone: z.string().exactOptional(),
      'statuses[]': z.enum(['triggered', 'acknowledged', 'resolved']).exactOptional(),
      sort_by: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string())
              .max(2)
              .refine((val) => new Set(val).size === val.length),
          ),
        )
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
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
          title: z.string().meta({ description: 'The new title of the incident.' }).exactOptional(),
          escalation_level: z
            .int()
            .meta({ description: 'Escalate the incident to this level in the escalation policy.' })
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
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      alerts: z
        .array(AlertUpdateSchema)
        .meta({
          description: 'An array of alerts, including the parameters to update for each alert.',
        }),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ alerts: z.array(AlertSchema) })))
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
  .input(z.object({ id: z.string(), alert_id: z.string() }))
  .output(z.object({ alert: AlertSchema }))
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
  .input(z.object({ id: z.string(), alert_id: z.string(), alert: AlertUpdateSchema }))
  .output(z.object({ alert: AlertSchema }))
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
  .input(z.object({ id: z.string() }))
  .output(
    z.intersection(
      CursorPaginationSchema,
      z.object({ services: z.array(ImpactSchema).exactOptional() }),
    ),
  )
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ custom_fields: z.array(CustomFieldsFieldValueSchema) }))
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
  .input(z.object({ id: z.string(), custom_fields: z.array(CustomFieldsEditableFieldValueSchema) }))
  .output(z.object({ custom_fields: z.array(CustomFieldsFieldValueSchema) }))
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
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      time_zone: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      is_overview: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ notes: z.array(IncidentNoteSchema) }))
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
    z.object({
      id: z.string(),
      note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
    }),
  )
  .output(z.object({ note: IncidentNoteSchema }))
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
    z.object({
      id: z.string(),
      note_id: z.string(),
      note: z.object({ content: z.string().meta({ description: 'The note content' }) }),
    }),
  )
  .output(z.object({ note: IncidentNoteSchema }))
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
  .input(z.object({ id: z.string(), note_id: z.string() }))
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
                  .meta({ description: 'The Incident Template mined pattern text', readOnly: true })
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
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .default(5)
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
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
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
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
    z.object({
      id: z.string(),
      requester_id: z.string().meta({ description: 'The user id of the requester.' }),
      responder_request_targets: z
        .array(
          z.object({
            type: z
              .enum(['user_reference', 'escalation_policy_reference'])
              .meta({ description: 'The type of target (either a user or an escalation policy)' }),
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
              .meta({ description: 'The type of target (either a user or an escalation policy)' }),
            id: z.string().meta({ description: 'The id of the user or escalation policy' }),
            result: z
              .enum(['cancelled', 'joined', 'declined', 'not_found'])
              .meta({ description: 'The result of the cancellation attempt' }),
          }),
        )
        .meta({ description: 'The array of targets with their cancellation results.' }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['started', 'in_review', 'completed'])),
        )
        .exactOptional(),
      status_not: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['started', 'in_review', 'completed'])),
        )
        .exactOptional(),
      status_not_empty: z.stringbool().exactOptional(),
      created_since: z.iso.datetime({ offset: true }).exactOptional(),
      created_until: z.iso.datetime({ offset: true }).exactOptional(),
      has_open_action_items: z.stringbool().exactOptional(),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      assignee: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      assignee_not: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      assignee_not_empty: z.stringbool().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status_not: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status_not_empty: z.stringbool().exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ incident_review: IncidentReviewSchema }))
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
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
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
    z.object({
      id: z.string(),
      title: z.string().max(255).meta({ description: 'The title of the marker.' }),
      type: z
        .string()
        .meta({
          description: 'The name of an existing marker type. Defaults to `Key Moment` if omitted.',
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
  .input(z.object({ id: z.string() }))
  .output(
    z.intersection(
      z.intersection(
        PaginationSchema,
        z.object({ subscribers: z.array(NotificationSubscriberWithContextSchema).exactOptional() }),
      ),
      z.object({
        account_id: z
          .string()
          .meta({ description: 'The ID of the account belonging to the subscriber entity' })
          .exactOptional(),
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
    z.object({
      id: z.string(),
      subscribers: z
        .array(NotificationSubscriberSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    }),
  )
  .output(
    z.object({ subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional() }),
  )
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
  .input(
    z.object({ filter: z.enum(['enabled', 'disabled', 'all']).default('enabled').exactOptional() }),
  )
  .output(z.object({ incident_types: z.array(IncidentTypeSchema) }))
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
  .input(z.object({ type_id_or_name: z.string() }))
  .output(z.object({ incident_type: IncidentTypeSchema }))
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
  .input(
    z.object({
      type_id_or_name: z.string(),
      'include[]': z.literal('field_options').exactOptional(),
    }),
  )
  .output(z.object({ fields: z.array(IncidentTypeCustomFieldWithOptionsSchema) }))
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
    z.object({
      type_id_or_name: z.string(),
      field_id: z.string(),
      'include[]': z.literal('field_options').exactOptional(),
    }),
  )
  .output(z.object({ field: IncidentTypeCustomFieldWithOptionsSchema }))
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
  .input(z.object({ type_id_or_name: z.string(), field_id: z.string() }))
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
  .input(z.object({ type_id_or_name: z.string(), field_id: z.string() }))
  .output(z.object({ field_options: z.array(CustomFieldsFieldOptionSchema) }))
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
    z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
  )
  .output(z.object({ field_option: CustomFieldsEditableFieldOptionSchema }))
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
    z.object({ type_id_or_name: z.string(), field_option_id: z.string(), field_id: z.string() }),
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
  .input(z.object({ 'include[]': z.literal('field_options').exactOptional() }))
  .output(z.object({ fields: z.array(CustomFieldsFieldWithOptionsSchema) }))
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
  .input(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
  .output(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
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
  .input(
    z.object({ field_id: z.string(), 'include[]': z.literal('field_options').exactOptional() }),
  )
  .output(z.object({ field: CustomFieldsFieldWithOptionsSchema }))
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
  .input(z.object({ field_id: z.string(), field: CustomFieldsEditableFieldSchema }))
  .output(z.object({ field: CustomFieldsFieldSchema }))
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
  .input(z.object({ field_id: z.string() }))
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
  .input(z.object({ field_id: z.string() }))
  .output(z.object({ field_options: z.array(CustomFieldsFieldOptionSchema) }))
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
  .input(z.object({ field_id: z.string(), field_option: CustomFieldsFieldOptionSchema }))
  .output(z.object({ field_option: CustomFieldsFieldOptionSchema }))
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
    z.object({
      field_id: z.string(),
      field_option_id: z.string(),
      field_option: CustomFieldsEditableFieldOptionSchema,
    }),
  )
  .output(z.object({ field_option: CustomFieldsFieldOptionSchema }))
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
  .input(z.object({ field_id: z.string(), field_option_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

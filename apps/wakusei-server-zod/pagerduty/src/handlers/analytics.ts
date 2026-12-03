import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnalyticsIncidentMetricsEscalationPolicySchema,
  AnalyticsIncidentMetricsSchema,
  AnalyticsModelSchema,
  AnalyticsPdAdvanceUsageFilterSchema,
  AnalyticsRawIncidentResponsesSchema,
  AnalyticsRawIncidentSchema,
  AnalyticsRawResponderIncidentsSchema,
  AnalyticsRawUserSchema,
  AnalyticsResponderFilterSchema,
  AnalyticsResponderMetricsSchema,
  AnalyticsUserFilterSchema,
  AnalyticsUserMetricsSchema,
} from '../components'

export const postAnalyticsMetricsIncidentsAll = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/all',
    tags: ['Analytics'],
    summary: 'Get aggregated incident data',
    description:
      'Provides aggregated enriched metrics for incidents.\n\nThe provided metrics are aggregated by day, week, month using the aggregate_unit parameter, or for the entire period if no aggregate_unit is provided.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({
        data: z
          .array(
            z.object({
              mean_assignment_count: z
                .int()
                .meta({
                  description:
                    'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                })
                .exactOptional(),
              mean_engaged_seconds: z
                .int()
                .meta({
                  description:
                    'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                })
                .exactOptional(),
              mean_engaged_user_count: z
                .int()
                .meta({
                  description:
                    'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                })
                .exactOptional(),
              mean_seconds_to_engage: z
                .int()
                .meta({
                  description:
                    'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                })
                .exactOptional(),
              mean_seconds_to_first_ack: z
                .int()
                .meta({
                  description:
                    'Mean time between the start of an incident, and the first responder to acknowledge.',
                })
                .exactOptional(),
              mean_seconds_to_mobilize: z
                .int()
                .meta({
                  description:
                    'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                })
                .exactOptional(),
              mean_seconds_to_resolve: z
                .int()
                .meta({
                  description:
                    'Mean time from when an incident was triggered until it was resolved.',
                })
                .exactOptional(),
              mean_user_defined_engaged_seconds: z
                .int()
                .meta({
                  description:
                    'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                })
                .exactOptional(),
              p50_seconds_to_first_ack: z
                .int()
                .meta({
                  description:
                    'Median time between the start of an incident, and the first responder to acknowledge.',
                })
                .exactOptional(),
              p50_seconds_to_resolve: z
                .int()
                .meta({
                  description:
                    'Median time from when an incident was triggered until it was resolved.',
                })
                .exactOptional(),
              p75_seconds_to_first_ack: z
                .int()
                .meta({
                  description:
                    '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                })
                .exactOptional(),
              p75_seconds_to_resolve: z
                .int()
                .meta({
                  description:
                    '75th percentile for the time when an incident was triggered until it was resolved.',
                })
                .exactOptional(),
              p90_seconds_to_first_ack: z
                .int()
                .meta({
                  description:
                    '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                })
                .exactOptional(),
              p90_seconds_to_resolve: z
                .int()
                .meta({
                  description:
                    '90th percentile for the time when an incident was triggered until it was resolved.',
                })
                .exactOptional(),
              p95_seconds_to_first_ack: z
                .int()
                .meta({
                  description:
                    '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                })
                .exactOptional(),
              p95_seconds_to_resolve: z
                .int()
                .meta({
                  description:
                    '95th percentile for the time when an incident was triggered until it was resolved.',
                })
                .exactOptional(),
              range_start: z
                .string()
                .meta({
                  description:
                    'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                })
                .exactOptional(),
              service_id: z
                .string()
                .meta({
                  description:
                    'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                })
                .exactOptional(),
              service_name: z
                .string()
                .meta({
                  description:
                    'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                })
                .exactOptional(),
              team_id: z
                .string()
                .meta({
                  description:
                    'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                })
                .exactOptional(),
              team_name: z
                .string()
                .meta({
                  description:
                    'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                })
                .exactOptional(),
              total_business_hour_interruptions: z
                .int()
                .meta({
                  description:
                    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                })
                .exactOptional(),
              total_engaged_seconds: z
                .int()
                .meta({
                  description:
                    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                })
                .exactOptional(),
              total_escalation_count: z
                .int()
                .meta({
                  description:
                    'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                })
                .exactOptional(),
              total_incident_count: z
                .int()
                .meta({ description: 'The total number of incidents that were created.' })
                .exactOptional(),
              total_incidents_acknowledged: z
                .int()
                .meta({
                  description:
                    'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                })
                .exactOptional(),
              total_incidents_auto_resolved: z
                .any()
                .meta({
                  description:
                    'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
                })
                .exactOptional(),
              total_incidents_manual_escalated: z
                .int()
                .meta({ description: 'The total count of incidents that were manually escalated.' })
                .exactOptional(),
              total_incidents_reassigned: z
                .int()
                .meta({ description: 'The total count of incidents that were reassigned.' })
                .exactOptional(),
              total_incidents_timeout_escalated: z
                .int()
                .meta({
                  description: 'The total count of incidents that were escalated due to timeouts.',
                })
                .exactOptional(),
              total_interruptions: z
                .int()
                .meta({ description: 'Total number of unique interruptions.' })
                .exactOptional(),
              total_notifications: z
                .int()
                .meta({
                  description:
                    'The total count of incident notifications sent via email, SMS, phone call and push.',
                })
                .exactOptional(),
              total_off_hour_interruptions: z
                .int()
                .meta({
                  description:
                    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                })
                .exactOptional(),
              total_sleep_hour_interruptions: z
                .int()
                .meta({
                  description:
                    'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                })
                .exactOptional(),
              total_snoozed_seconds: z
                .int()
                .meta({ description: 'Total number of seconds incidents were snoozed.' })
                .exactOptional(),
              total_user_defined_engaged_seconds: z
                .int()
                .meta({
                  description:
                    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                })
                .exactOptional(),
              up_time_pct: z
                .number()
                .meta({
                  description:
                    'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsIncidentsEscalationPolicies = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/escalation_policies',
    tags: ['Analytics'],
    summary: 'Get aggregated escalation policy data',
    description:
      'Provides aggregated metrics for incidents aggregated into units of time by escalation policy.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription:
      'Only returns data for escalation policies that match the filters and have data.',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsIncidentMetricsEscalationPolicySchema).exactOptional() }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsIncidentsEscalationPoliciesAll = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/escalation_policies/all',
    tags: ['Analytics'],
    summary: 'Get aggregated metrics for all escalation policies',
    description:
      'Provides aggregated metrics across all escalation policies.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#escalation-policy-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription:
      'Only returns data for escalation policies that match the filters and have data.',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsIncidentMetricsEscalationPolicySchema).exactOptional() }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsIncidentsServices = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/services',
    tags: ['Analytics'],
    summary: 'Get aggregated service data',
    description:
      "Provides aggregated metrics for incidents aggregated into units of time by service.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\nData can be aggregated by day, week or month in addition to by service, or provided just as a collection of aggregates for each service in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
    successDescription: 'Only returns data for services that match the filters and have data.',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsIncidentsServicesAll = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/services/all',
    tags: ['Analytics'],
    summary: 'Get aggregated metrics for all services',
    description:
      'Provides aggregated metrics across all services.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#services-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription: 'Only returns data for services that match the filters and have data.',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsIncidentsTeams = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/teams',
    tags: ['Analytics'],
    summary: 'Get aggregated team data',
    description:
      "Provides aggregated metrics for incidents aggregated into units of time by team.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\nData can be aggregated by day, week or month in addition to by team, or provided just as a collection of aggregates for each team in the dataset for the entire period.  If a unit is provided, each row in the returned dataset will include a 'range_start' timestamp.\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n",
    successDescription: 'Only returns data for teams that match the filters and have data.',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsIncidentsTeamsAll = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/incidents/teams/all',
    tags: ['Analytics'],
    summary: 'Get aggregated metrics for all teams',
    description:
      'Provides aggregated metrics across all teams.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#teams-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription: 'Only returns data for teams that match the filters and have data.',
  })
  .input(AnalyticsModelSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsIncidentMetricsSchema).exactOptional() }),
      AnalyticsModelSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsPdAdvanceUsageFeatures = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/pd_advance_usage/features',
    tags: ['Analytics'],
    summary: 'Get aggregated PD Advance usage data',
    description:
      'Provides aggregated metrics for the usage of PD Advance.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
  })
  .input(AnalyticsPdAdvanceUsageFilterSchema)
  .output(
    z.intersection(
      z.object({
        data: z
          .array(
            z.object({
              feature_id: z
                .string()
                .meta({ description: 'Which feature of PD Advance was used.' })
                .exactOptional(),
              total_credits_used: z
                .int()
                .meta({ description: 'How many credits were used by this feature.' })
                .exactOptional(),
              total_use_count: z
                .int()
                .meta({ description: 'How many times this feature was used.' })
                .exactOptional(),
              total_proactive_credits_used: z
                .int()
                .meta({
                  description:
                    'How many of the credits used were initiated by PD Advance rather than a user.',
                })
                .exactOptional(),
              total_proactive_use_count: z
                .int()
                .meta({
                  description:
                    'How many times this feature was initiated by PD Advance rather than a user.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
      AnalyticsPdAdvanceUsageFilterSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsRespondersAll = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/responders/all',
    tags: ['Analytics'],
    summary: 'Get aggregated metrics for all responders',
    description:
      'Provides aggregated incident metrics for all selected responders.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription: 'Only returns data for responders that match the filters and have data.',
  })
  .input(AnalyticsResponderFilterSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsResponderMetricsSchema).exactOptional() }),
      AnalyticsResponderFilterSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsRespondersTeams = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/responders/teams',
    tags: ['Analytics'],
    summary: 'Get responder data aggregated by team',
    description:
      'Provides incident metrics aggregated by responder.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#responders-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription:
      'Only returns data for responders and teams that match the filters and have data.',
  })
  .input(AnalyticsResponderFilterSchema)
  .output(
    z.intersection(
      z.object({ data: z.array(AnalyticsResponderMetricsSchema).exactOptional() }),
      AnalyticsResponderFilterSchema,
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsMetricsUsersAll = os
  .route({
    method: 'POST',
    path: '/analytics/metrics/users/all',
    tags: ['Analytics'],
    summary: 'Get aggregated metrics for all users',
    description:
      'Provides aggregated metrics across all users within their account. This endpoint provides summary statistics about user activity and performance.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
    successDescription: 'Returns user metrics aggregated across the account',
  })
  .input(AnalyticsUserFilterSchema)
  .output(
    z.object({
      data: z.array(AnalyticsUserMetricsSchema).exactOptional(),
      filters: z
        .object({
          created_at_start: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The start of the date range used for filtering' })
            .exactOptional(),
          created_at_end: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The end of the date range used for filtering' })
            .exactOptional(),
          team_ids: z
            .array(z.string())
            .meta({ description: 'The team IDs used for filtering' })
            .exactOptional(),
        })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone used for the results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsRawIncidents = os
  .route({
    method: 'POST',
    path: '/analytics/raw/incidents',
    tags: ['Analytics'],
    summary: 'Get raw data - multiple incidents',
    description:
      'Provides enriched incident data and metrics for multiple incidents.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> A `team_ids` or `service_ids` filter is required for [user-level API keys](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or keys generated through an OAuth flow. Account-level API keys do not have this requirement.\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
  })
  .input(
    z.object({
      filters: z
        .object({
          created_at_start: z
            .string()
            .meta({
              description:
                'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
              examples: ['2023-05-01T00:00:00-04:00'],
            })
            .exactOptional(),
          created_at_end: z
            .string()
            .meta({
              description:
                'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
              examples: ['2023-06-01T00:00:00-04:00'],
            })
            .exactOptional(),
          updated_after: z
            .string()
            .meta({
              description:
                'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
            })
            .exactOptional(),
          urgency: z
            .string()
            .meta({
              description:
                'Filters the result, showing only the incidents where urgency matches the filter value.',
              examples: ['high'],
            })
            .exactOptional(),
          major: z
            .boolean()
            .meta({
              description:
                'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
              examples: [true],
            })
            .exactOptional(),
          team_ids: z
            .array(z.string())
            .meta({
              description:
                'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
              examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
            })
            .exactOptional(),
          service_ids: z
            .array(z.string())
            .meta({
              description:
                'An array of service IDs. Only results related to these services will be returned.',
              examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
            })
            .exactOptional(),
          priority_ids: z
            .array(z.string())
            .meta({
              description: 'The priority_ids filter applied to the results.',
              examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
            })
            .exactOptional(),
          priority_names: z
            .array(z.string())
            .meta({
              description: 'The priority_names filter applied to the results.',
              examples: [['P1', 'P2', 'P3']],
            })
            .exactOptional(),
          incident_type_ids: z
            .array(z.string())
            .meta({
              description:
                'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
              examples: [['PIJ90N7', 'PKL73Z2']],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Filters the result, only show incidents that match the conditions passed in the filter.',
        })
        .exactOptional(),
      starting_after: z
        .string()
        .meta({
          description: 'A cursor to indicate the reference point that the results should follow',
        })
        .exactOptional(),
      ending_before: z
        .string()
        .meta({
          description: 'A cursor to indicate the reference point that the results should precede',
        })
        .exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
        })
        .exactOptional(),
      order_by: z
        .enum(['created_at', 'seconds_to_resolve'])
        .meta({
          description: "The column to use for ordering the results. Defaults to 'created_at'.",
        })
        .exactOptional(),
      limit: z
        .int()
        .positive()
        .max(1000)
        .meta({
          description:
            'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
          examples: [20],
        })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      first: z
        .string()
        .meta({ description: 'Cursor to identify the first object in the response.' }),
      last: z.string().meta({ description: 'Cursor to identify the last object in the response.' }),
      limit: z.int().meta({ description: 'Number of results to include in the batch.' }),
      more: z
        .boolean()
        .meta({
          description: 'Indicates if there are more resources available than were returned.',
        }),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            'The order in which the results were sorted;  asc for ascending, desc for descending.',
        }),
      order_by: z
        .enum(['created_at', 'seconds_to_resolve', 'updated_at'])
        .meta({ description: 'The column that was used for ordering the results.' }),
      filters: z
        .object({
          created_at_start: z
            .string()
            .meta({
              description:
                'The lower boundary for the created_at range filter applied to the results.',
            })
            .exactOptional(),
          created_at_end: z
            .string()
            .meta({
              description:
                'The upper boundary for the created_at range filter applied to the results.',
            })
            .exactOptional(),
          urgency: z
            .enum(['high', 'low'])
            .meta({ description: 'The urgency filter applied to the results.' })
            .exactOptional(),
          major: z
            .boolean()
            .meta({
              description:
                'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
            })
            .exactOptional(),
          team_ids: z
            .array(z.string())
            .meta({ description: 'The team_ids filter applied to the results.' })
            .exactOptional(),
          service_ids: z
            .array(z.string())
            .meta({ description: 'The service_ids filter applied to the results.' })
            .exactOptional(),
          priority_ids: z
            .array(z.string())
            .max(5)
            .meta({ description: 'The priority_ids filter applied to the results.' })
            .exactOptional(),
          priority_names: z
            .array(z.string())
            .max(5)
            .meta({ description: 'The priority_names filter applied to the results.' })
            .exactOptional(),
          incident_type_ids: z
            .array(z.string())
            .meta({ description: 'The incident_type_ids filter applied to the results.' })
            .exactOptional(),
        })
        .meta({ description: 'A collection of filters that were applied to the results.' })
        .exactOptional(),
      time_zone: z.string().meta({ description: 'The time zone that the results are in.' }),
      data: z.array(AnalyticsRawIncidentSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsRawIncidentsId = os
  .route({
    method: 'GET',
    path: '/analytics/raw/incidents/{id}',
    tags: ['Analytics'],
    summary: 'Get raw data - single incident',
    description:
      'Provides enriched incident data and metrics for a single incident.\n\nExample metrics include Seconds to Resolve, Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.read`\n',
  })
  .input(z.object({ id: z.string() }))
  .output(AnalyticsRawIncidentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsRawIncidentsIdResponses = os
  .route({
    method: 'GET',
    path: '/analytics/raw/incidents/{id}/responses',
    tags: ['Analytics'],
    summary: 'Get raw responses from a single incident',
    description:
      'Provides enriched responder data for a single incident.\n\nExample metrics include Time to Respond, Responder Type, and Response Status. See metric definitions below.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\nScoped OAuth requires: `analytics.read`\n',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .int()
        .positive()
        .max(1000)
        .meta({
          description:
            'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
          examples: [20],
        })
        .exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        })
        .exactOptional(),
      order_by: z
        .literal('requested_at')
        .meta({ description: 'The column to use for ordering the results.' })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      incident_id: z
        .string()
        .meta({ description: 'The Incident ID passed into the request.' })
        .exactOptional(),
      limit: z
        .int()
        .meta({ description: 'Number of results to include in the batch.' })
        .exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            'The order in which the results were sorted; asc for ascending, desc for descending.',
        })
        .exactOptional(),
      order_by: z
        .literal('requested_at')
        .meta({ description: 'The column that was used for ordering the results.' })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone that the results are in.' })
        .exactOptional(),
      responses: z.array(AnalyticsRawIncidentResponsesSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsRawRespondersResponderIdIncidents = os
  .route({
    method: 'POST',
    path: '/analytics/raw/responders/{responder_id}/incidents',
    tags: ['Analytics'],
    summary: 'Get raw incidents for a single responder_id',
    description:
      'Provides enriched incident data and metrics for a specific responder.\n\nExample metrics include Mean Seconds to Resolve, Mean Seconds to Engage, Snoozed Seconds, and Sleep Hour Interruptions. Metric definitions can be found in our [Knowledge Base](https://support.pagerduty.com/docs/insights#incidents-list).\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
  })
  .input(
    z.object({
      responder_id: z.string(),
      filters: z
        .object({
          created_at_start: z
            .string()
            .meta({
              description:
                'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
              examples: ['2023-05-01T00:00:00-04:00'],
            })
            .exactOptional(),
          created_at_end: z
            .string()
            .meta({
              description:
                'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
              examples: ['2023-06-01T00:00:00-04:00'],
            })
            .exactOptional(),
          urgency: z
            .string()
            .meta({
              description:
                'Filters the result, showing only the incidents where urgency matches the filter value.',
              examples: ['high'],
            })
            .exactOptional(),
          major: z
            .boolean()
            .meta({
              description:
                'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
              examples: [true],
            })
            .exactOptional(),
          team_ids: z
            .array(z.string())
            .meta({
              description:
                'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
              examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']],
            })
            .exactOptional(),
          service_ids: z
            .array(z.string())
            .meta({
              description:
                'An array of service IDs. Only results related to these services will be returned.',
              examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']],
            })
            .exactOptional(),
          priority_ids: z
            .array(z.string())
            .meta({
              description: 'The priority_ids filter applied to the results.',
              examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']],
            })
            .exactOptional(),
          priority_names: z
            .array(z.string())
            .meta({
              description: 'The priority_names filter applied to the results.',
              examples: [['P1', 'P2', 'P3']],
            })
            .exactOptional(),
          incident_type_ids: z
            .array(z.string())
            .meta({
              description:
                'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
              examples: [['PIJ90N7', 'PKL73Z2']],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Filters the result, only show incidents that match the conditions passed in the filter.',
        })
        .exactOptional(),
      starting_after: z
        .string()
        .meta({
          description: 'A cursor to indicate the reference point that the results should follow',
        })
        .exactOptional(),
      ending_before: z
        .string()
        .meta({
          description: 'A cursor to indicate the reference point that the results should precede',
        })
        .exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
        })
        .exactOptional(),
      order_by: z
        .literal('incident_created_at')
        .meta({
          description:
            'The column to use for ordering the results. Defaults to `incident_created_at`.',
        })
        .exactOptional(),
      limit: z
        .int()
        .positive()
        .max(1000)
        .meta({
          description:
            'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
          examples: [20],
        })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone to use for the results.', examples: ['Etc/UTC'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      first: z
        .string()
        .meta({ description: 'Cursor to identify the first object in the response.' })
        .exactOptional(),
      last: z
        .string()
        .meta({ description: 'Cursor to identify the last object in the response.' })
        .exactOptional(),
      responder_id: z
        .string()
        .meta({ description: 'The Responder ID passed into the request.' })
        .exactOptional(),
      limit: z
        .int()
        .meta({ description: 'Number of results to include in the batch.' })
        .exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            'The order in which the results were sorted; asc for ascending, desc for descending.',
        })
        .exactOptional(),
      order_by: z
        .literal('incident_created_at')
        .meta({ description: 'The column that was used for ordering the results.' })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone that the results are in.' })
        .exactOptional(),
      filters: z
        .object({
          created_at_start: z
            .string()
            .meta({
              description:
                'The lower boundary for the created_at range filter applied to the results.',
            })
            .exactOptional(),
          created_at_end: z
            .string()
            .meta({
              description:
                'The upper boundary for the created_at range filter applied to the results.',
            })
            .exactOptional(),
          urgency: z
            .enum(['high', 'low'])
            .meta({ description: 'The urgency filter applied to the results.' })
            .exactOptional(),
          major: z
            .boolean()
            .meta({
              description:
                'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
            })
            .exactOptional(),
          team_ids: z
            .array(z.string())
            .meta({ description: 'The team_ids filter applied to the results.' })
            .exactOptional(),
          service_ids: z
            .array(z.string())
            .meta({ description: 'The service_ids filter applied to the results.' })
            .exactOptional(),
          priority_ids: z
            .array(z.string())
            .max(5)
            .meta({ description: 'The priority_ids filter applied to the results.' })
            .exactOptional(),
          priority_names: z
            .array(z.string())
            .max(5)
            .meta({ description: 'The priority_names filter applied to the results.' })
            .exactOptional(),
          incident_type_ids: z
            .array(z.string())
            .meta({ description: 'The incident_type_ids filter applied to the results.' })
            .exactOptional(),
        })
        .meta({ description: 'A collection of filters that were applied to the results.' })
        .exactOptional(),
      data: z.array(AnalyticsRawResponderIncidentsSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsRawUsers = os
  .route({
    method: 'POST',
    path: '/analytics/raw/users',
    tags: ['Analytics'],
    summary: 'Get raw user analytics data',
    description:
      'Allows users to retrieve a raw list of user analytics data within their account. This endpoint provides detailed data about user activity and account configuration.\n\n<!-- theme: info -->\n> **Note:** Data availability reflects [pipeline processing cycles](https://support.pagerduty.com/main/docs/insights#:~:text=Data%20Update%20Schedule) and is generally within 24 hours under normal conditions.\n\nScoped OAuth requires: `analytics.write`\n',
  })
  .input(AnalyticsUserFilterSchema)
  .output(
    z.object({
      first: z
        .string()
        .meta({ description: 'Cursor to identify the first object in the response.' })
        .exactOptional(),
      last: z
        .string()
        .meta({ description: 'Cursor to identify the last object in the response.' })
        .exactOptional(),
      limit: z
        .int()
        .meta({ description: 'Number of results to include in the batch.' })
        .exactOptional(),
      more: z
        .boolean()
        .meta({
          description: 'Indicates if there are more resources available than were returned.',
        })
        .exactOptional(),
      order: z
        .enum(['asc', 'desc'])
        .meta({
          description:
            'The order in which the results were sorted; asc for ascending, desc for descending.',
        })
        .exactOptional(),
      order_by: z
        .string()
        .default('name')
        .meta({ description: 'The column that was used for ordering the results.' })
        .exactOptional(),
      filters: z
        .object({
          created_at_start: z
            .string()
            .meta({
              description:
                'The lower boundary for the created_at range filter applied to the results.',
            })
            .exactOptional(),
          created_at_end: z
            .string()
            .meta({
              description:
                'The upper boundary for the created_at range filter applied to the results.',
            })
            .exactOptional(),
          team_ids: z
            .array(z.string())
            .meta({ description: 'The team_ids filter applied to the results.' })
            .exactOptional(),
          roles: z
            .array(z.string())
            .meta({ description: 'The roles filter applied to the results.' })
            .exactOptional(),
        })
        .meta({ description: 'A collection of filters that were applied to the results.' })
        .exactOptional(),
      time_zone: z
        .string()
        .meta({ description: 'The time zone that the results are in.' })
        .exactOptional(),
      data: z.array(AnalyticsRawUserSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

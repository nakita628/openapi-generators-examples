import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                mean_assignment_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean count of instances where responders were assigned an incident (including through reassignment or escalation) or accepted a responder request.',
                  ),
                ),
                mean_engaged_seconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean engaged time across all responders.\nEngaged time is measured from the time a user engages with an incident (by\nacknowledging or accepting a responder request) until the incident is resolved.\nThis may include periods in which the incidents were snoozed.',
                  ),
                ),
                mean_engaged_user_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean number of users who engaged with an incident. *Engaged* is defined as\nacknowledging an incident or accepting a responder request in it.',
                  ),
                ),
                mean_seconds_to_engage: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'A measure of *people response time*. This metric measures the time from\nthe first user engagement (acknowledge or responder accept) to the last.\nThis metric is only used for incidents with **multiple responders**;\nfor incidents with one or no engaged users, this value is null.',
                  ),
                ),
                mean_seconds_to_first_ack: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean time between the start of an incident, and the first responder to acknowledge.',
                  ),
                ),
                mean_seconds_to_mobilize: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean time between the start of an incident, and the last additional responder\nto acknowledge. For incidents with one or no engaged users, this value is null.',
                  ),
                ),
                mean_seconds_to_resolve: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean time from when an incident was triggered until it was resolved.',
                  ),
                ),
                mean_user_defined_engaged_seconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Mean engaged time across all responders. Engaged time is measured from the time \na user engages with an incident (by acknowledging or accepting a responder request) \nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                  ),
                ),
                p50_seconds_to_first_ack: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Median time between the start of an incident, and the first responder to acknowledge.',
                  ),
                ),
                p50_seconds_to_resolve: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Median time from when an incident was triggered until it was resolved.',
                  ),
                ),
                p75_seconds_to_first_ack: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    '75th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                  ),
                ),
                p75_seconds_to_resolve: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    '75th percentile for the time when an incident was triggered until it was resolved.',
                  ),
                ),
                p90_seconds_to_first_ack: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    '90th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                  ),
                ),
                p90_seconds_to_resolve: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    '90th percentile for the time when an incident was triggered until it was resolved.',
                  ),
                ),
                p95_seconds_to_first_ack: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    '95th percentile for the time between the start of an incident, and the first responder to acknowledge.',
                  ),
                ),
                p95_seconds_to_resolve: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    '95th percentile for the time when an incident was triggered until it was resolved.',
                  ),
                ),
                range_start: v.pipe(
                  v.string(),
                  v.description(
                    'Start of the date range for which the metrics were calculated. Only included when an aggregate unit is specified in the request.',
                  ),
                ),
                service_id: v.pipe(
                  v.string(),
                  v.description(
                    'ID of the service. Only included when aggregating by service. Not included when aggregating by all.',
                  ),
                ),
                service_name: v.pipe(
                  v.string(),
                  v.description(
                    'Name of the service. Only included when aggregating by service. Not included when aggregating by all.',
                  ),
                ),
                team_id: v.pipe(
                  v.string(),
                  v.description(
                    'ID of the team to which the incident was assigned. Not included when aggregating by all.',
                  ),
                ),
                team_name: v.pipe(
                  v.string(),
                  v.description(
                    'Name of the team to which the incident was assigned. Not included when aggregating by all.',
                  ),
                ),
                total_business_hour_interruptions: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total number of unique interruptions during business hours; 8am-6pm Mon-Fri, based on the user’s time zone.',
                  ),
                ),
                total_engaged_seconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.',
                  ),
                ),
                total_escalation_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total count of instances where an incident is escalated between responders\nassigned to an escalation policy.',
                  ),
                ),
                total_incident_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total number of incidents that were created.'),
                ),
                total_incidents_acknowledged: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The total count of assigned incidents acknowledged. \nOnly explicit incident acknowledgment counts; reassign, resolve, and escalation actions do not imply acknowledgement.',
                  ),
                ),
                total_incidents_auto_resolved: v.pipe(
                  v.any(),
                  v.description(
                    'The total count of incidents that were resolved automatically. \nThis count includes incidents resolved via an integration and those that were [auto-resolved in PagerDuty](https://support.pagerduty.com/docs/configurable-service-settings#auto-resolution).',
                  ),
                ),
                total_incidents_manual_escalated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total count of incidents that were manually escalated.'),
                ),
                total_incidents_reassigned: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total count of incidents that were reassigned.'),
                ),
                total_incidents_timeout_escalated: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The total count of incidents that were escalated due to timeouts.',
                  ),
                ),
                total_interruptions: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of unique interruptions.'),
                ),
                total_notifications: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The total count of incident notifications sent via email, SMS, phone call and push.',
                  ),
                ),
                total_off_hour_interruptions: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total number of unique interruptions during off hours; 6pm-10pm Mon-Fri and all day Sat-Sun, based on the user’s time zone.',
                  ),
                ),
                total_sleep_hour_interruptions: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total number of unique interruptions during sleep hours.\nSleep hours: 10pm-8am every day, based on the user’s time zone.',
                  ),
                ),
                total_snoozed_seconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of seconds incidents were snoozed.'),
                ),
                total_user_defined_engaged_seconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total engaged time across all responders. Engaged time is measured from\nthe time a user engages with an incident (by acknowledging or accepting a responder request)\nuntil the incident is resolved. This may include periods in which the incidents were snoozed.\nThis metric uses the edited incident response effort values that \n[users have defined](https://support.pagerduty.com/docs/edit-incidents#edit-incident-duration),\nif they exist.',
                  ),
                ),
                up_time_pct: v.pipe(
                  v.number(),
                  v.description(
                    'The percentage of time in the defined date range that the service was not interrupted\nby a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents).\nOnly included when aggregating by team, escalation policy, service, or all services.',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsEscalationPolicySchema) })),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsEscalationPolicySchema) })),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsIncidentMetricsSchema) })),
      AnalyticsModelSchema,
    ]),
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
    v.intersect([
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                feature_id: v.pipe(
                  v.string(),
                  v.description('Which feature of PD Advance was used.'),
                ),
                total_credits_used: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('How many credits were used by this feature.'),
                ),
                total_use_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('How many times this feature was used.'),
                ),
                total_proactive_credits_used: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'How many of the credits used were initiated by PD Advance rather than a user.',
                  ),
                ),
                total_proactive_use_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'How many times this feature was initiated by PD Advance rather than a user.',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
      AnalyticsPdAdvanceUsageFilterSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsResponderMetricsSchema) })),
      AnalyticsResponderFilterSchema,
    ]),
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
    v.intersect([
      v.partial(v.object({ data: v.array(AnalyticsResponderMetricsSchema) })),
      AnalyticsResponderFilterSchema,
    ]),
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
    v.partial(
      v.object({
        data: v.array(AnalyticsUserMetricsSchema),
        filters: v.partial(
          v.object({
            created_at_start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The start of the date range used for filtering'),
            ),
            created_at_end: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The end of the date range used for filtering'),
            ),
            team_ids: v.pipe(v.array(v.string()), v.description('The team IDs used for filtering')),
          }),
        ),
        time_zone: v.pipe(v.string(), v.description('The time zone used for the results')),
      }),
    ),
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
    v.partial(
      v.object({
        filters: v.pipe(
          v.partial(
            v.object({
              created_at_start: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only the incidents where the creation timestamp is greater than or equal to the filter value.',
                ),
                v.metadata({ examples: ['2023-05-01T00:00:00-04:00'] }),
              ),
              created_at_end: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                ),
                v.metadata({ examples: ['2023-06-01T00:00:00-04:00'] }),
              ),
              updated_after: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only incidents where the updated_at value is greater than the filter value.',
                ),
              ),
              urgency: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only the incidents where urgency matches the filter value.',
                ),
                v.metadata({ examples: ['high'] }),
              ),
              major: v.pipe(
                v.boolean(),
                v.description(
                  'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                ),
                v.metadata({ examples: [true] }),
              ),
              team_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                ),
                v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
              ),
              service_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of service IDs. Only results related to these services will be returned.',
                ),
                v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
              ),
              priority_ids: v.pipe(
                v.array(v.string()),
                v.description('The priority_ids filter applied to the results.'),
                v.metadata({ examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']] }),
              ),
              priority_names: v.pipe(
                v.array(v.string()),
                v.description('The priority_names filter applied to the results.'),
                v.metadata({ examples: [['P1', 'P2', 'P3']] }),
              ),
              incident_type_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                ),
                v.metadata({ examples: [['PIJ90N7', 'PKL73Z2']] }),
              ),
            }),
          ),
          v.description(
            'Filters the result, only show incidents that match the conditions passed in the filter.',
          ),
        ),
        starting_after: v.pipe(
          v.string(),
          v.description('A cursor to indicate the reference point that the results should follow'),
        ),
        ending_before: v.pipe(
          v.string(),
          v.description('A cursor to indicate the reference point that the results should precede'),
        ),
        order: v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            "The order the results;  asc for ascending, desc for descending. Defaults to 'desc'.",
          ),
        ),
        order_by: v.pipe(
          v.picklist(['created_at', 'seconds_to_resolve']),
          v.description("The column to use for ordering the results. Defaults to 'created_at'."),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
          v.description(
            'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
          ),
          v.metadata({ examples: [20] }),
        ),
        time_zone: v.pipe(
          v.string(),
          v.description('The time zone to use for the results.'),
          v.metadata({ examples: ['Etc/UTC'] }),
        ),
      }),
    ),
  )
  .output(
    v.object({
      first: v.pipe(
        v.string(),
        v.description('Cursor to identify the first object in the response.'),
      ),
      last: v.pipe(
        v.string(),
        v.description('Cursor to identify the last object in the response.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results to include in the batch.'),
      ),
      more: v.pipe(
        v.boolean(),
        v.description('Indicates if there are more resources available than were returned.'),
      ),
      order: v.pipe(
        v.picklist(['asc', 'desc']),
        v.description(
          'The order in which the results were sorted;  asc for ascending, desc for descending.',
        ),
      ),
      order_by: v.pipe(
        v.picklist(['created_at', 'seconds_to_resolve', 'updated_at']),
        v.description('The column that was used for ordering the results.'),
      ),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              created_at_start: v.pipe(
                v.string(),
                v.description(
                  'The lower boundary for the created_at range filter applied to the results.',
                ),
              ),
              created_at_end: v.pipe(
                v.string(),
                v.description(
                  'The upper boundary for the created_at range filter applied to the results.',
                ),
              ),
              urgency: v.pipe(
                v.picklist(['high', 'low']),
                v.description('The urgency filter applied to the results.'),
              ),
              major: v.pipe(
                v.boolean(),
                v.description(
                  'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                ),
              ),
              team_ids: v.pipe(
                v.array(v.string()),
                v.description('The team_ids filter applied to the results.'),
              ),
              service_ids: v.pipe(
                v.array(v.string()),
                v.description('The service_ids filter applied to the results.'),
              ),
              priority_ids: v.pipe(
                v.pipe(v.array(v.string()), v.maxLength(5)),
                v.description('The priority_ids filter applied to the results.'),
              ),
              priority_names: v.pipe(
                v.pipe(v.array(v.string()), v.maxLength(5)),
                v.description('The priority_names filter applied to the results.'),
              ),
              incident_type_ids: v.pipe(
                v.array(v.string()),
                v.description('The incident_type_ids filter applied to the results.'),
              ),
            }),
          ),
          v.description('A collection of filters that were applied to the results.'),
        ),
      ),
      time_zone: v.pipe(v.string(), v.description('The time zone that the results are in.')),
      data: v.array(AnalyticsRawIncidentSchema),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
          v.description(
            'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.literal('requested_at'),
          v.description('The column to use for ordering the results.'),
        ),
      ),
      time_zone: v.optional(
        v.pipe(
          v.string(),
          v.description('The time zone to use for the results.'),
          v.metadata({ examples: ['Etc/UTC'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        incident_id: v.pipe(v.string(), v.description('The Incident ID passed into the request.')),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of results to include in the batch.'),
        ),
        order: v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            'The order in which the results were sorted; asc for ascending, desc for descending.',
          ),
        ),
        order_by: v.pipe(
          v.literal('requested_at'),
          v.description('The column that was used for ordering the results.'),
        ),
        time_zone: v.pipe(v.string(), v.description('The time zone that the results are in.')),
        responses: v.array(AnalyticsRawIncidentResponsesSchema),
      }),
    ),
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
    v.object({
      responder_id: v.string(),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              created_at_start: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only the incidents where the creation timestamp is greater than the filter value.',
                ),
                v.metadata({ examples: ['2023-05-01T00:00:00-04:00'] }),
              ),
              created_at_end: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only the incidents where the creation timestamp is less than the filter value.',
                ),
                v.metadata({ examples: ['2023-06-01T00:00:00-04:00'] }),
              ),
              urgency: v.pipe(
                v.string(),
                v.description(
                  'Filters the result, showing only the incidents where urgency matches the filter value.',
                ),
                v.metadata({ examples: ['high'] }),
              ),
              major: v.pipe(
                v.boolean(),
                v.description(
                  'An incident is classified as a [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) if it has one of the two highest priorities, or if multiple responders are added and acknowledge the incident.',
                ),
                v.metadata({ examples: [true] }),
              ),
              team_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of team IDs. Only incidents that are assigned to a member of these teams will be returned. Account must have the teams ability to use this parameter.',
                ),
                v.metadata({ examples: [['P373JQQ', 'PAECHJV', 'P7SYGW6']] }),
              ),
              service_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array of service IDs. Only results related to these services will be returned.',
                ),
                v.metadata({ examples: [['PC8O0L3', 'PX01HJD', 'P5FK83M']] }),
              ),
              priority_ids: v.pipe(
                v.array(v.string()),
                v.description('The priority_ids filter applied to the results.'),
                v.metadata({ examples: [['PITMC5Y', 'PEHBBT8', 'PB8QADI']] }),
              ),
              priority_names: v.pipe(
                v.array(v.string()),
                v.description('The priority_names filter applied to the results.'),
                v.metadata({ examples: [['P1', 'P2', 'P3']] }),
              ),
              incident_type_ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'Filter incidents by specific incident type IDs. Only incidents matching the given IDs will be returned.',
                ),
                v.metadata({ examples: [['PIJ90N7', 'PKL73Z2']] }),
              ),
            }),
          ),
          v.description(
            'Filters the result, only show incidents that match the conditions passed in the filter.',
          ),
        ),
      ),
      starting_after: v.optional(
        v.pipe(
          v.string(),
          v.description('A cursor to indicate the reference point that the results should follow'),
        ),
      ),
      ending_before: v.optional(
        v.pipe(
          v.string(),
          v.description('A cursor to indicate the reference point that the results should precede'),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            'The order in which to display the results; asc for ascending, desc for descending. Defaults to `desc`.',
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.literal('incident_created_at'),
          v.description(
            'The column to use for ordering the results. Defaults to `incident_created_at`.',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000)),
          v.description(
            'Number of results to include in each batch.\nLimits between 1 to 1000 are accepted.',
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      time_zone: v.optional(
        v.pipe(
          v.string(),
          v.description('The time zone to use for the results.'),
          v.metadata({ examples: ['Etc/UTC'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        first: v.pipe(
          v.string(),
          v.description('Cursor to identify the first object in the response.'),
        ),
        last: v.pipe(
          v.string(),
          v.description('Cursor to identify the last object in the response.'),
        ),
        responder_id: v.pipe(
          v.string(),
          v.description('The Responder ID passed into the request.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of results to include in the batch.'),
        ),
        order: v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            'The order in which the results were sorted; asc for ascending, desc for descending.',
          ),
        ),
        order_by: v.pipe(
          v.literal('incident_created_at'),
          v.description('The column that was used for ordering the results.'),
        ),
        time_zone: v.pipe(v.string(), v.description('The time zone that the results are in.')),
        filters: v.pipe(
          v.partial(
            v.object({
              created_at_start: v.pipe(
                v.string(),
                v.description(
                  'The lower boundary for the created_at range filter applied to the results.',
                ),
              ),
              created_at_end: v.pipe(
                v.string(),
                v.description(
                  'The upper boundary for the created_at range filter applied to the results.',
                ),
              ),
              urgency: v.pipe(
                v.picklist(['high', 'low']),
                v.description('The urgency filter applied to the results.'),
              ),
              major: v.pipe(
                v.boolean(),
                v.description(
                  'The [major incident](https://support.pagerduty.com/docs/operational-reviews#major-incidents) filter applied to the results.',
                ),
              ),
              team_ids: v.pipe(
                v.array(v.string()),
                v.description('The team_ids filter applied to the results.'),
              ),
              service_ids: v.pipe(
                v.array(v.string()),
                v.description('The service_ids filter applied to the results.'),
              ),
              priority_ids: v.pipe(
                v.pipe(v.array(v.string()), v.maxLength(5)),
                v.description('The priority_ids filter applied to the results.'),
              ),
              priority_names: v.pipe(
                v.pipe(v.array(v.string()), v.maxLength(5)),
                v.description('The priority_names filter applied to the results.'),
              ),
              incident_type_ids: v.pipe(
                v.array(v.string()),
                v.description('The incident_type_ids filter applied to the results.'),
              ),
            }),
          ),
          v.description('A collection of filters that were applied to the results.'),
        ),
        data: v.array(AnalyticsRawResponderIncidentsSchema),
      }),
    ),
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
    v.object({
      first: v.optional(
        v.pipe(v.string(), v.description('Cursor to identify the first object in the response.')),
      ),
      last: v.optional(
        v.pipe(v.string(), v.description('Cursor to identify the last object in the response.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of results to include in the batch.'),
        ),
      ),
      more: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if there are more resources available than were returned.'),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.picklist(['asc', 'desc']),
          v.description(
            'The order in which the results were sorted; asc for ascending, desc for descending.',
          ),
        ),
      ),
      order_by: v.pipe(
        v.optional(v.string(), 'name'),
        v.description('The column that was used for ordering the results.'),
      ),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              created_at_start: v.pipe(
                v.string(),
                v.description(
                  'The lower boundary for the created_at range filter applied to the results.',
                ),
              ),
              created_at_end: v.pipe(
                v.string(),
                v.description(
                  'The upper boundary for the created_at range filter applied to the results.',
                ),
              ),
              team_ids: v.pipe(
                v.array(v.string()),
                v.description('The team_ids filter applied to the results.'),
              ),
              roles: v.pipe(
                v.array(v.string()),
                v.description('The roles filter applied to the results.'),
              ),
            }),
          ),
          v.description('A collection of filters that were applied to the results.'),
        ),
      ),
      time_zone: v.optional(
        v.pipe(v.string(), v.description('The time zone that the results are in.')),
      ),
      data: v.optional(v.array(AnalyticsRawUserSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

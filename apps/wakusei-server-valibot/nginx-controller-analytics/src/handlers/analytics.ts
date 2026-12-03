import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AlertRuleSchema,
  AlertRuleStatusSchema,
  AlertSchema,
  CurrentStatusSchema,
  DesiredStateSchema,
  DimensionDescriptionRecordSchema,
  EventQueryResultSchema,
  EventSchema,
  ForwarderListResponseSchema,
  ForwarderSchema,
  ListDimensionsDescriptionsResponseSchema,
  ListMetricsDescriptionsResponseSchema,
  MetricDescriptionRecordSchema,
  MetricQueryResultSchema,
  ResourceMetaSchema,
  TimeSchema,
} from '../components'

export const getAnalyticsAlertsRules = os
  .route({
    method: 'GET',
    path: '/analytics/alerts/rules',
    tags: ['Alerts'],
    summary: 'List all Alert Rules',
    description: 'Returns a list of all the Alert Rule resources.',
    successDescription: 'Successfully retrieved a list of all the Alert Rule resources.',
  })
  .output(v.array(AlertRuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsAlertsRules = os
  .route({
    method: 'POST',
    path: '/analytics/alerts/rules',
    tags: ['Alerts'],
    summary: 'Create an Alert Rule',
    description: 'Creates a new Alert Rule resource.',
    successStatus: 201,
    successDescription: 'Successfully created the specified Alert Rule resource.',
  })
  .input(AlertRuleSchema)
  .output(AlertRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsAlertsRulesAlertRuleName = os
  .route({
    method: 'GET',
    path: '/analytics/alerts/rules/{alertRuleName}',
    tags: ['Alerts'],
    summary: 'Get an Alert Rule',
    description: 'Returns information for the specified Alert Rule.',
    successDescription: 'Successfully returned the requested Alert Rule resource.',
  })
  .input(v.object({ alertRuleName: v.string() }))
  .output(AlertRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnalyticsAlertsRulesAlertRuleName = os
  .route({
    method: 'PUT',
    path: '/analytics/alerts/rules/{alertRuleName}',
    tags: ['Alerts'],
    summary: 'Upsert an Alert Rule',
    description: 'Creates a new Alert Rule or updates an existing Alert Rule resource.',
    successDescription: 'Successfully updated the specified Alert Rule resource.',
  })
  .input(
    v.object({
      alertRuleName: v.string(),
      metadata: ResourceMetaSchema,
      userEmail: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email of the user who created the Alert Rule.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      metric: v.pipe(
        v.string(),
        v.description('A valid metric from the catalog.'),
        v.metadata({ examples: ['upstream.network.latency.max'] }),
      ),
      aggregation: v.optional(
        v.pipe(
          v.string(),
          v.description('Aggregation of the metric over the configured period of time.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
          ),
          v.metadata({
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('dev', 'prod')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          }),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
          ),
          v.metadata({ examples: ['app,environment'] }),
        ),
      ),
      threshold: v.pipe(
        v.number(),
        v.description('Threshold to which the metric value will be compared to.'),
      ),
      operator: v.pipe(
        v.picklist(['ge', 'le']),
        v.description(
          'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
        ),
      ),
      period: v.pipe(
        v.string(),
        v.description(
          'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
        ),
        v.metadata({ examples: ['1h'] }),
      ),
      notificationType: v.optional(
        v.pipe(
          v.literal('email'),
          v.description(
            'Defines how notifications about triggered Alerts will be delivered to the user.',
          ),
        ),
      ),
      emailAddresses: v.optional(
        v.pipe(
          v.array(
            v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      mute: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
          ),
        ),
      ),
      status: v.optional(AlertRuleStatusSchema),
    }),
  )
  .output(AlertRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnalyticsAlertsRulesAlertRuleName = os
  .route({
    method: 'DELETE',
    path: '/analytics/alerts/rules/{alertRuleName}',
    tags: ['Alerts'],
    summary: 'Delete an Alert Rule',
    description: 'Deletes the specified Alert Rule resource.',
    successStatus: 204,
    successDescription: 'Successfully deleted the specified Alert Rule resource.',
  })
  .input(v.object({ alertRuleName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsAlertsRulesAlertRuleNameAlerts = os
  .route({
    method: 'GET',
    path: '/analytics/alerts/rules/{alertRuleName}/alerts',
    tags: ['Alerts'],
    summary: 'Get ongoing Alerts',
    description: 'Returns information about Alerts for the specified Alert Rule.',
    successDescription: 'Successfully returned the requested Alerts.',
  })
  .input(v.object({ alertRuleName: v.string() }))
  .output(v.array(AlertSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/analytics/alerts/rules/{alertRuleName}/alerts/{alertId}',
    tags: ['Alerts'],
    summary: 'Get Alert',
    description: 'Returns information about the requested Alert for the specified Alert Rule.',
    successDescription: 'Successfully returned the requested Alert.',
  })
  .input(
    v.object({
      alertRuleName: v.string(),
      alertId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsCatalogsMetrics = os
  .route({
    method: 'GET',
    path: '/analytics/catalogs/metrics',
    tags: ['Catalogs'],
    summary: 'List the Metrics Catalog',
    description:
      'Lists all of the Metric resources in the Catalog.\n\nThe Metrics Catalog contains the definitions for all of the available NGINX and NGINX Controller Agent metrics.\nYou can use the Catalogs API to find information about the available Metrics, then use those Metrics to refine your Analytics data queries.\n',
    successDescription: 'Successfully returned the Metrics Catalog list.',
  })
  .output(ListMetricsDescriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsCatalogsMetricsMetricName = os
  .route({
    method: 'GET',
    path: '/analytics/catalogs/metrics/{metricName}',
    tags: ['Catalogs'],
    summary: 'Get a Metric Description',
    description: 'Gets the description of the specified Metric.\n',
    successDescription: 'Successfully returned the requested Metric resource.',
  })
  .input(v.object({ metricName: v.string() }))
  .output(MetricDescriptionRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsCatalogsDimensions = os
  .route({
    method: 'GET',
    path: '/analytics/catalogs/dimensions',
    tags: ['Catalogs'],
    summary: 'List the Dimensions Catalog',
    description:
      'Lists all of the Dimension resources in the Catalog.\n\nDimensions provide a means of refining the data returned by metrics and events queries.\nYou can use the List Dimensions Catalog endpoint to find out what Dimensions are available.\nThen, use the Get a Dimension endpoint to find out more about a specific dimension.\n',
    successDescription: 'Successfully returned the requested Dimension resource.',
  })
  .output(ListDimensionsDescriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsCatalogsDimensionsDimensionName = os
  .route({
    method: 'GET',
    path: '/analytics/catalogs/dimensions/{dimensionName}',
    tags: ['Catalogs'],
    summary: 'Get a Dimension Description',
    description: 'Gets the description of the specified Dimension resource.\n',
    successDescription: 'Successfully returned the requested Dimension resource.',
  })
  .input(v.object({ dimensionName: v.string() }))
  .output(DimensionDescriptionRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsEvents = os
  .route({
    method: 'GET',
    path: '/analytics/events',
    tags: ['Events'],
    summary: 'Get Events',
    description: 'Returns a list of system Events.',
    successDescription: 'Successfully returned the requested Events.',
  })
  .input(
    v.object({
      startTime: v.optional(TimeSchema),
      endTime: v.optional(TimeSchema),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
          }),
        ),
      ),
      orderBy: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['name ASC,timestamp DESC'] })),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      pageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1573653786'] }))),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
      ),
      includeTotal: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(EventQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsEventsId = os
  .route({
    method: 'GET',
    path: '/analytics/events/{id}',
    tags: ['Events'],
    summary: 'Get an Event',
    description: 'Returns the specified Event.',
    successDescription: 'Successfully retrieved the requested Event.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] })),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsForwarders = os
  .route({
    method: 'GET',
    path: '/analytics/forwarders',
    tags: ['Forwarders'],
    summary: 'Get a list of Forwarders.',
    description: 'Returns a list of all Forwarder resources.',
    successDescription: 'Successfully retrieved a list of all Forwarder resources.',
  })
  .output(ForwarderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnalyticsForwarders = os
  .route({
    method: 'POST',
    path: '/analytics/forwarders',
    tags: ['Forwarders'],
    summary: 'Create a Forwarder',
    description: 'Creates a new Forwarder resource.',
    successStatus: 202,
    successDescription:
      'The request to create a Forwarder resource succeeded. The resource will be created when the configuration is complete.',
  })
  .input(ForwarderSchema)
  .output(ForwarderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsForwardersForwarderName = os
  .route({
    method: 'GET',
    path: '/analytics/forwarders/{forwarderName}',
    tags: ['Forwarders'],
    summary: 'Get a Forwarder',
    description: 'Gets information about an existing Forwarder resource.',
    successDescription: 'Successfully retrieved the requested Forwarder resource.',
  })
  .input(v.object({ forwarderName: v.string() }))
  .output(ForwarderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnalyticsForwardersForwarderName = os
  .route({
    method: 'PUT',
    path: '/analytics/forwarders/{forwarderName}',
    tags: ['Forwarders'],
    summary: 'Create or update a Forwarder',
    description: 'Creates new or updates an existing Forwarder resource.',
    successStatus: 202,
    successDescription: 'Successfully initialized the update process of a Forwarder resource.',
  })
  .input(
    v.object({
      forwarderName: v.string(),
      metadata: ResourceMetaSchema,
      desiredState: DesiredStateSchema,
      currentStatus: v.optional(CurrentStatusSchema),
    }),
  )
  .output(ForwarderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnalyticsForwardersForwarderName = os
  .route({
    method: 'DELETE',
    path: '/analytics/forwarders/{forwarderName}',
    tags: ['Forwarders'],
    summary: 'Delete a Forwarder',
    description: 'Deletes a Forwarder resource.',
    successStatus: 202,
    successDescription:
      'The request to delete a Forwarder resource succeeded. The resource is marked for deletion.',
  })
  .input(v.object({ forwarderName: v.string() }))
  .output(ForwarderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyticsMetrics = os
  .route({
    method: 'GET',
    path: '/analytics/metrics',
    tags: ['Metrics'],
    summary: 'Get Metrics',
    description:
      'Returns system Metrics data based on the query parameters provided.\n\nSupports filtering based on name and/or timestamp; aggregation over a configurable time span; and grouping by dimension.\n',
    successDescription: 'Successfully returned the requested Metrics data.',
  })
  .input(
    v.object({
      names: v.pipe(
        v.string(),
        v.metadata({
          examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
        }),
      ),
      startTime: v.optional(TimeSchema),
      endTime: v.optional(TimeSchema),
      resolution: v.optional(v.pipe(v.string(), v.metadata({ examples: ['30s'] }))),
      filter: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          }),
        ),
      ),
      groupBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
      seriesLimit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [25] }),
        ),
      ),
      orderSeriesBy: v.optional(
        v.pipe(v.optional(v.string(), 'SUM DESC'), v.metadata({ examples: ['MAX DESC'] })),
      ),
      dimensions: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
    }),
  )
  .output(MetricQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

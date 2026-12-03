import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(AlertRuleSchema).array())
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
  .input(type({ alertRuleName: type('string') }))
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
    type({
      alertRuleName: type('string'),
      metadata: ResourceMetaSchema,
      'userEmail?': type('string.email').describe('Email of the user who created the Alert Rule.'),
      metric: type('string').describe('A valid metric from the catalog.'),
      'aggregation?': type('string').describe(
        'Aggregation of the metric over the configured period of time.',
      ),
      'filter?': type('string').describe(
        "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
      ),
      'groupBy?': type('string').describe(
        'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
      ),
      threshold: type('number').describe(
        'Threshold to which the metric value will be compared to.',
      ),
      operator: type("'ge' | 'le'").describe(
        'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
      ),
      period: type('string').describe(
        'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
      ),
      'notificationType?': type("'email'").describe(
        'Defines how notifications about triggered Alerts will be delivered to the user.',
      ),
      'emailAddresses?': type('string.email[]')
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      'mute?': type('boolean').describe(
        'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
      ),
      'status?': AlertRuleStatusSchema,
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
  .input(type({ alertRuleName: type('string') }))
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
  .input(type({ alertRuleName: type('string') }))
  .output(type(AlertSchema).array())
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
  .input(type({ alertRuleName: type('string'), alertId: type('string.uuid') }))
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
  .input(type({ metricName: type('string') }))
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
  .input(type({ dimensionName: type('string') }))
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
    type({
      'startTime?': TimeSchema,
      'endTime?': TimeSchema,
      'filter?': type('string'),
      'orderBy?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeTotal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: type('string') }))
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
  .input(type({ forwarderName: type('string') }))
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
    type({
      forwarderName: type('string'),
      metadata: ResourceMetaSchema,
      desiredState: DesiredStateSchema,
      'currentStatus?': CurrentStatusSchema,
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
  .input(type({ forwarderName: type('string') }))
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
    type({
      names: type('string'),
      'startTime?': TimeSchema,
      'endTime?': TimeSchema,
      'resolution?': type('string'),
      'filter?': type('string'),
      'groupBy?': type('string'),
      'seriesLimit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderSeriesBy?': type('string'),
      'dimensions?': type('string'),
    }),
  )
  .output(MetricQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

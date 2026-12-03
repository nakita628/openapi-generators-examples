import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AggregationTypeNameSchema,
  AggregationTypeValuesSchema,
  CreateFleetMetricResponseSchema,
  DescribeFleetMetricResponseSchema,
  TagSchema,
} from '../components'

export const getFleetMetricMetricName = os
  .route({
    method: 'GET',
    path: '/fleet-metric/{metricName}',
    description:
      '<p>Gets information about the specified fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeFleetMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeFleetMetricResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFleetMetricMetricName = os
  .route({
    method: 'PUT',
    path: '/fleet-metric/{metricName}',
    description:
      '<p>Creates a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateFleetMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      aggregationType: type({
        'name?': type(AggregationTypeNameSchema).and(
          type('unknown').describe('The name of the aggregation type.'),
        ),
        'values?': type(AggregationTypeValuesSchema).and(
          type('unknown').describe('A list of the values of aggregation types.'),
        ),
      }).describe('The type of aggregation queries.'),
      period: type('number.integer >= 60 & number.integer <= 86400').describe(
        'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      ),
      aggregationField: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The field to aggregate.'),
      'description?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The fleet metric description.'),
      'queryVersion?': type('string').describe('The query version.'),
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      'unit?': type
        .enumerated(
          'Seconds',
          'Microseconds',
          'Milliseconds',
          'Bytes',
          'Kilobytes',
          'Megabytes',
          'Gigabytes',
          'Terabytes',
          'Bits',
          'Kilobits',
          'Megabits',
          'Gigabits',
          'Terabits',
          'Percent',
          'Count',
          'Bytes/Second',
          'Kilobytes/Second',
          'Megabytes/Second',
          'Gigabytes/Second',
          'Terabytes/Second',
          'Bits/Second',
          'Kilobits/Second',
          'Megabits/Second',
          'Gigabits/Second',
          'Terabits/Second',
          'Count/Second',
          'None',
        )
        .describe(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata, which can be used to manage the fleet metric.'),
    }),
  )
  .output(CreateFleetMetricResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFleetMetricMetricName = os
  .route({
    method: 'DELETE',
    path: '/fleet-metric/{metricName}',
    description:
      '<p>Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn\'t exist.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteFleetMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFleetMetricMetricName = os
  .route({
    method: 'PATCH',
    path: '/fleet-metric/{metricName}',
    description:
      '<p>Updates the data for a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateFleetMetric</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'queryString?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      'aggregationType?': type({
        'name?': type(AggregationTypeNameSchema).and(
          type('unknown').describe('The name of the aggregation type.'),
        ),
        'values?': type(AggregationTypeValuesSchema).and(
          type('unknown').describe('A list of the values of aggregation types.'),
        ),
      }).describe('The type of aggregation queries.'),
      'period?': type('number.integer >= 60 & number.integer <= 86400').describe(
        'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      ),
      'aggregationField?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The field to aggregate.'),
      'description?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the fleet metric.'),
      'queryVersion?': type('string').describe('The version of the query.'),
      indexName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      'unit?': type
        .enumerated(
          'Seconds',
          'Microseconds',
          'Milliseconds',
          'Bytes',
          'Kilobytes',
          'Megabytes',
          'Gigabytes',
          'Terabytes',
          'Bits',
          'Kilobits',
          'Megabits',
          'Gigabits',
          'Terabits',
          'Percent',
          'Count',
          'Bytes/Second',
          'Kilobytes/Second',
          'Megabytes/Second',
          'Gigabytes/Second',
          'Terabytes/Second',
          'Bits/Second',
          'Kilobits/Second',
          'Megabits/Second',
          'Gigabits/Second',
          'Terabits/Second',
          'Count/Second',
          'None',
        )
        .describe(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        ),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the fleet metric record in the registry.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

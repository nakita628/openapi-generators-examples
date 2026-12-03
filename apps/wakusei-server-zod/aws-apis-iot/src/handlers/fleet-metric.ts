import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      metricName: z
        .string()
        .regex(/[a-zA-Z0-9_\-\.]+/)
        .min(1)
        .max(128),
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
    z.object({
      metricName: z
        .string()
        .regex(/[a-zA-Z0-9_\-\.]+/)
        .min(1)
        .max(128),
      queryString: z.string().min(1).meta({ description: 'The search query string.' }),
      aggregationType: z
        .object({
          name: z
            .intersection(
              AggregationTypeNameSchema,
              z.any().meta({ description: 'The name of the aggregation type.' }),
            )
            .exactOptional(),
          values: z
            .intersection(
              AggregationTypeValuesSchema,
              z.any().meta({ description: 'A list of the values of aggregation types.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The type of aggregation queries.' }),
      period: z
        .int()
        .min(60)
        .max(86400)
        .meta({
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        }),
      aggregationField: z.string().min(1).meta({ description: 'The field to aggregate.' }),
      description: z
        .string()
        .regex(/[\p{Graph}\x20]*/u)
        .max(1024)
        .meta({ description: 'The fleet metric description.' })
        .exactOptional(),
      queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the index to search.' })
        .exactOptional(),
      unit: z
        .enum([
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
        ])
        .meta({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
        })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({ description: 'Metadata, which can be used to manage the fleet metric.' })
        .exactOptional(),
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
    z.object({
      metricName: z
        .string()
        .regex(/[a-zA-Z0-9_\-\.]+/)
        .min(1)
        .max(128),
      expectedVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      metricName: z
        .string()
        .regex(/[a-zA-Z0-9_\-\.]+/)
        .min(1)
        .max(128),
      queryString: z
        .string()
        .min(1)
        .meta({ description: 'The search query string.' })
        .exactOptional(),
      aggregationType: z
        .object({
          name: z
            .intersection(
              AggregationTypeNameSchema,
              z.any().meta({ description: 'The name of the aggregation type.' }),
            )
            .exactOptional(),
          values: z
            .intersection(
              AggregationTypeValuesSchema,
              z.any().meta({ description: 'A list of the values of aggregation types.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The type of aggregation queries.' })
        .exactOptional(),
      period: z
        .int()
        .min(60)
        .max(86400)
        .meta({
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        })
        .exactOptional(),
      aggregationField: z
        .string()
        .min(1)
        .meta({ description: 'The field to aggregate.' })
        .exactOptional(),
      description: z
        .string()
        .regex(/[\p{Graph}\x20]*/u)
        .max(1024)
        .meta({ description: 'The description of the fleet metric.' })
        .exactOptional(),
      queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
      indexName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The name of the index to search.' }),
      unit: z
        .enum([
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
        ])
        .meta({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        })
        .exactOptional(),
      expectedVersion: z
        .int()
        .meta({ description: 'The expected version of the fleet metric record in the registry.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

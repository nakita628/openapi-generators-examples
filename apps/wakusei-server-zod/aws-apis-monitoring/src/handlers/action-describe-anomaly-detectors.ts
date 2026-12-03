import { os } from '@orpc/server'
import * as z from 'zod'
import { AnomalyDetectorTypeSchema, DimensionSchema } from '../components'

export const getActionDescribeAnomalyDetectors = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAnomalyDetectors',
    description:
      'Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      Namespace: z
        .string()
        .regex(/[^:].*/)
        .min(1)
        .max(255)
        .exactOptional(),
      MetricName: z.string().min(1).max(255).exactOptional(),
      Dimensions: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(DimensionSchema).max(30),
        )
        .exactOptional(),
      AnomalyDetectorTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AnomalyDetectorTypeSchema).max(2),
        )
        .exactOptional(),
      Action: z.literal('DescribeAnomalyDetectors'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAnomalyDetectors = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAnomalyDetectors',
    description:
      'Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAnomalyDetectors'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

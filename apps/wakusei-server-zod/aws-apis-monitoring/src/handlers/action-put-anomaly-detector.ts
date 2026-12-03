import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnomalyDetectorExcludedTimeRangesSchema,
  AnomalyDetectorMetricStatSchema,
  AnomalyDetectorMetricTimezoneSchema,
  DimensionSchema,
  DimensionsSchema,
  MetricDataQueriesSchema,
  MetricNameSchema,
  NamespaceSchema,
} from '../components'

export const getActionPutAnomalyDetector = os
  .route({
    method: 'GET',
    path: '/#Action=PutAnomalyDetector',
    description:
      '<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html">CloudWatch Anomaly Detection</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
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
      Stat: z
        .string()
        .regex(
          /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
        )
        .max(50)
        .exactOptional(),
      Configuration: z
        .object({
          ExcludedTimeRanges: z
            .intersection(
              AnomalyDetectorExcludedTimeRangesSchema,
              z
                .any()
                .meta({
                  description:
                    "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
                }),
            )
            .exactOptional(),
          MetricTimezone: z
            .intersection(
              AnomalyDetectorMetricTimezoneSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
        })
        .exactOptional(),
      SingleMetricAnomalyDetector: z
        .object({
          Namespace: z
            .intersection(
              NamespaceSchema,
              z
                .any()
                .meta({
                  description:
                    'The namespace of the metric to create the anomaly detection model for.',
                }),
            )
            .exactOptional(),
          MetricName: z
            .intersection(
              MetricNameSchema,
              z
                .any()
                .meta({
                  description: 'The name of the metric to create the anomaly detection model for.',
                }),
            )
            .exactOptional(),
          Dimensions: z
            .intersection(
              DimensionsSchema,
              z
                .any()
                .meta({
                  description: 'The metric dimensions to create the anomaly detection model for.',
                }),
            )
            .exactOptional(),
          Stat: z
            .intersection(
              AnomalyDetectorMetricStatSchema,
              z
                .any()
                .meta({
                  description: 'The statistic to use for the metric and anomaly detection model.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
        })
        .exactOptional(),
      MetricMathAnomalyDetector: z
        .object({
          MetricDataQueries: z
            .intersection(
              MetricDataQueriesSchema,
              z
                .any()
                .meta({
                  description:
                    'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
        })
        .exactOptional(),
      Action: z.literal('PutAnomalyDetector'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/#Action=PutAnomalyDetector',
    description:
      '<p>Creates an anomaly detection model for a CloudWatch metric. You can use the model to display a band of expected normal values when the metric is graphed.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html">CloudWatch Anomaly Detection</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('PutAnomalyDetector'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

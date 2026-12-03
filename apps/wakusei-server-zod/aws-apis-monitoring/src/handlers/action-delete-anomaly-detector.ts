import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnomalyDetectorMetricStatSchema,
  DimensionSchema,
  DimensionsSchema,
  MetricDataQueriesSchema,
  MetricNameSchema,
  NamespaceSchema,
} from '../components'

export const getActionDeleteAnomalyDetector = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAnomalyDetector',
    description:
      ' Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Anomaly_Detection_Alarm.html#Delete_Anomaly_Detection_Model">Deleting an anomaly detection model</a> in the <i>CloudWatch User Guide</i>. ',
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
      Action: z.literal('DeleteAnomalyDetector'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAnomalyDetector',
    description:
      ' Deletes the specified anomaly detection model from your account. For more information about how to delete an anomaly detection model, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Anomaly_Detection_Alarm.html#Delete_Anomaly_Detection_Model">Deleting an anomaly detection model</a> in the <i>CloudWatch User Guide</i>. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteAnomalyDetector'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Namespace: v.optional(
        v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      MetricName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      Dimensions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DimensionSchema),
          v.maxLength(30),
        ),
      ),
      Stat: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
          ),
          v.maxCodePoints(50),
        ),
      ),
      SingleMetricAnomalyDetector: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Namespace: v.intersect([
                NamespaceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The namespace of the metric to create the anomaly detection model for.',
                  ),
                ),
              ]),
              MetricName: v.intersect([
                MetricNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the metric to create the anomaly detection model for.',
                  ),
                ),
              ]),
              Dimensions: v.intersect([
                DimensionsSchema,
                v.pipe(
                  v.any(),
                  v.description('The metric dimensions to create the anomaly detection model for.'),
                ),
              ]),
              Stat: v.intersect([
                AnomalyDetectorMetricStatSchema,
                v.pipe(
                  v.any(),
                  v.description('The statistic to use for the metric and anomaly detection model.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
          ),
        ),
      ),
      MetricMathAnomalyDetector: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MetricDataQueries: v.intersect([
                MetricDataQueriesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
          ),
        ),
      ),
      Action: v.literal('DeleteAnomalyDetector'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('DeleteAnomalyDetector'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

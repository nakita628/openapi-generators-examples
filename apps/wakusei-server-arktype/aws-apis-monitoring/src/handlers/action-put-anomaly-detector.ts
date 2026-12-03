import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Namespace?': type('string')
        .and(/[^:].*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MetricName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Dimensions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(DimensionSchema).array()).and(type('unknown[] <= 30')),
      ),
      'Stat?': type('string')
        .and(
          /(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\d{1,2}(\.\d{0,10})?|100)|[ou]\d+(\.\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\(((((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?:((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%|((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%:(((\d{1,2})(\.\d{0,10})?|100(\.0{0,10})?)%)?)\)|(TM|TC|TS|WM|PR)\(((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)):((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?|((\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))?:(\d+(\.\d{0,10})?|(\d+(\.\d{0,10})?[Ee][+-]?\d+)))\)/,
        )
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'Configuration?': type({
        'ExcludedTimeRanges?': type(AnomalyDetectorExcludedTimeRangesSchema).and(
          type('unknown').describe(
            "An array of time ranges to exclude from use when the anomaly detection model is trained. Use this to make sure that events that could cause unusual values for the metric, such as deployments, aren't used when CloudWatch creates the model.",
          ),
        ),
        'MetricTimezone?': type(AnomalyDetectorMetricTimezoneSchema).and(
          type('unknown').describe(
            '<p>The time zone to use for the metric. This is useful to enable the model to automatically account for daylight savings time changes if the metric is sensitive to such time changes.</p> <p>To specify a time zone, use the name of the time zone as specified in the standard tz database. For more information, see <a href="https://en.wikipedia.org/wiki/Tz_database">tz database</a>.</p>',
          ),
        ),
      }).describe(
        'The configuration specifies details about how the anomaly detection model is to be trained, including time ranges to exclude from use for training the model and the time zone to use for the metric.',
      ),
      'SingleMetricAnomalyDetector?': type({
        'Namespace?': type(NamespaceSchema).and(
          type('unknown').describe(
            'The namespace of the metric to create the anomaly detection model for.',
          ),
        ),
        'MetricName?': type(MetricNameSchema).and(
          type('unknown').describe(
            'The name of the metric to create the anomaly detection model for.',
          ),
        ),
        'Dimensions?': type(DimensionsSchema).and(
          type('unknown').describe(
            'The metric dimensions to create the anomaly detection model for.',
          ),
        ),
        'Stat?': type(AnomalyDetectorMetricStatSchema).and(
          type('unknown').describe(
            'The statistic to use for the metric and anomaly detection model.',
          ),
        ),
      }).describe(
        'Designates the CloudWatch metric and statistic that provides the time series the anomaly detector uses as input.',
      ),
      'MetricMathAnomalyDetector?': type({
        'MetricDataQueries?': type(MetricDataQueriesSchema).and(
          type('unknown').describe(
            'An array of metric data query structures that enables you to create an anomaly detector based on the result of a metric math expression. Each item in <code>MetricDataQueries</code> gets a metric or performs a math expression. One item in <code>MetricDataQueries</code> is the expression that provides the time series that the anomaly detector uses as input. Designate the expression by setting <code>ReturnData</code> to <code>true</code> for this object in the array. For all other expressions and metrics, set <code>ReturnData</code> to <code>false</code>. The designated expression must return a single time series.',
          ),
        ),
      }).describe(
        'Indicates the CloudWatch math expression that provides the time series the anomaly detector uses as input. The designated math expression must return a single time series.',
      ),
      Action: type("'PutAnomalyDetector'"),
      Version: type("'2010-08-01'"),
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
  .input(type({ Action: type("'PutAnomalyDetector'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActivateAnomalyDetectorResponseSchema,
  AppFlowConfigSchema,
  ArnSchema,
  AthenaSourceConfigSchema,
  AutoDetectionS3SourceConfigSchema,
  BackTestAnomalyDetectorResponseSchema,
  BooleanSchema,
  CloudWatchConfigSchema,
  ColumnNameSchema,
  CreateAlertResponseSchema,
  CreateAnomalyDetectorResponseSchema,
  CreateMetricSetResponseSchema,
  DateTimeFormatSchema,
  DeactivateAnomalyDetectorResponseSchema,
  DeleteAlertResponseSchema,
  DeleteAnomalyDetectorResponseSchema,
  DescribeAlertResponseSchema,
  DescribeAnomalyDetectionExecutionsResponseSchema,
  DescribeAnomalyDetectorResponseSchema,
  DescribeMetricSetResponseSchema,
  DetectMetricSetConfigResponseSchema,
  DimensionFilterListSchema,
  FileFormatDescriptorSchema,
  FrequencySchema,
  GetAnomalyGroupResponseSchema,
  GetDataQualityMetricsResponseSchema,
  GetFeedbackResponseSchema,
  GetSampleDataResponseSchema,
  HistoricalDataPathListSchema,
  LambdaConfigurationSchema,
  ListAlertsResponseSchema,
  ListAnomalyDetectorsResponseSchema,
  ListAnomalyGroupRelatedMetricsResponseSchema,
  ListAnomalyGroupSummariesResponseSchema,
  ListAnomalyGroupTimeSeriesResponseSchema,
  ListMetricSetsResponseSchema,
  ListTagsForResourceResponseSchema,
  MetricNameListSchema,
  MetricSchema,
  MetricSetDimensionFilterSchema,
  PutFeedbackResponseSchema,
  RDSSourceConfigSchema,
  RedshiftSourceConfigSchema,
  S3SourceConfigSchema,
  SNSConfigurationSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TemplatedPathListSchema,
  TimeSeriesIdSchema,
  UUIDSchema,
  UntagResourceResponseSchema,
  UpdateAlertResponseSchema,
  UpdateAnomalyDetectorResponseSchema,
  UpdateMetricSetResponseSchema,
} from './components'

export const contract = {
  postActivateAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/ActivateAnomalyDetector',
      description: 'Activates an anomaly detector.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the anomaly detector.'),
      }),
    )
    .output(ActivateAnomalyDetectorResponseSchema),
  postBackTestAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/BackTestAnomalyDetector',
      description: 'Runs a backtest for anomaly detection for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      }),
    )
    .output(BackTestAnomalyDetectorResponseSchema),
  postCreateAlert: oc
    .route({
      method: 'POST',
      path: '/CreateAlert',
      description: 'Creates an alert for an anomaly detector.',
      successDescription: 'Success',
    })
    .input(
      type({
        AlertName: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the alert.'),
        'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
          'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        ),
        'AlertDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the alert.'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to which the alert is attached.'),
        Action: type({
          'SNSConfiguration?': type(SNSConfigurationSchema).and(
            type('unknown').describe('A configuration for an Amazon SNS channel.'),
          ),
          'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
            type('unknown').describe('A configuration for an AWS Lambda channel.'),
          ),
        }).describe(
          'A configuration that specifies the action to perform when anomalies are detected.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
        ),
        'AlertFilters?': type({
          'MetricList?': type(MetricNameListSchema).and(
            type('unknown').describe('The list of measures that you want to get alerts for.'),
          ),
          'DimensionFilterList?': type(DimensionFilterListSchema).and(
            type('unknown').describe(
              'The list of DimensionFilter objects that are used for dimension-based filtering.',
            ),
          ),
        }).describe('The configuration of the alert filters.'),
      }),
    )
    .output(CreateAlertResponseSchema),
  postCreateAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/CreateAnomalyDetector',
      description: 'Creates an anomaly detector.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorName: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the detector.'),
        'AnomalyDetectorDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the detector.'),
        AnomalyDetectorConfig: type({
          'AnomalyDetectorFrequency?': type(FrequencySchema).and(
            type('unknown').describe(
              'The frequency at which the detector analyzes its source data.',
            ),
          ),
        }).describe("Contains information about a detector's configuration."),
        'KmsKeyArn?': type('string')
          .and(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the KMS key to use to encrypt your data.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
        ),
      }),
    )
    .output(CreateAnomalyDetectorResponseSchema),
  postCreateMetricSet: oc
    .route({
      method: 'POST',
      path: '/CreateMetricSet',
      description: 'Creates a dataset.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the anomaly detector that will use the dataset.'),
        MetricSetName: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the dataset.'),
        'MetricSetDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the dataset you are creating.'),
        MetricList: type(type(MetricSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('A list of metrics that the dataset will contain.'),
        'Offset?': type('number.integer >= 0 & number.integer <= 432000').describe(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
        'TimestampColumn?': type({
          'ColumnName?': type(ColumnNameSchema).and(
            type('unknown').describe('The name of the timestamp column.'),
          ),
          'ColumnFormat?': type(DateTimeFormatSchema).and(
            type('unknown').describe('The format of the timestamp column.'),
          ),
        }).describe(
          'Contains information about the column used to track time in a source data file.',
        ),
        'DimensionList?': type(type(ColumnNameSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('A list of the fields you want to treat as dimensions.'),
        'MetricSetFrequency?': type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'").describe(
          'The frequency with which the source data will be analyzed for anomalies.',
        ),
        MetricSource: type({
          'S3SourceConfig?': S3SourceConfigSchema,
          'AppFlowConfig?': type(AppFlowConfigSchema).and(
            type('unknown').describe('Details about an AppFlow datasource.'),
          ),
          'CloudWatchConfig?': type(CloudWatchConfigSchema).and(
            type('unknown').describe('Details about an Amazon CloudWatch monitoring datasource.'),
          ),
          'RDSSourceConfig?': type(RDSSourceConfigSchema).and(
            type('unknown').describe(
              'Details about an Amazon Relational Database Service (RDS) datasource.',
            ),
          ),
          'RedshiftSourceConfig?': type(RedshiftSourceConfigSchema).and(
            type('unknown').describe('Details about an Amazon Redshift database datasource.'),
          ),
          'AthenaSourceConfig?': type(AthenaSourceConfigSchema).and(
            type('unknown').describe('Details about an Amazon Athena datasource.'),
          ),
        }).describe('Contains information about source data used to generate metrics.'),
        'Timezone?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The time zone in which your source data was recorded.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
        ),
        'DimensionFilterList?': type(MetricSetDimensionFilterSchema)
          .array()
          .describe('A list of filters that specify which data is kept for anomaly detection.'),
      }),
    )
    .output(CreateMetricSetResponseSchema),
  postDeactivateAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/DeactivateAnomalyDetector',
      description: 'Deactivates an anomaly detector.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      }),
    )
    .output(DeactivateAnomalyDetectorResponseSchema),
  postDeleteAlert: oc
    .route({
      method: 'POST',
      path: '/DeleteAlert',
      description: 'Deletes an alert.',
      successDescription: 'Success',
    })
    .input(
      type({
        AlertArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the alert to delete.'),
      }),
    )
    .output(DeleteAlertResponseSchema),
  postDeleteAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/DeleteAnomalyDetector',
      description:
        'Deletes a detector. Deleting an anomaly detector will delete all of its corresponding resources including any configured datasets and alerts.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to delete.'),
      }),
    )
    .output(DeleteAnomalyDetectorResponseSchema),
  postDescribeAlert: oc
    .route({
      method: 'POST',
      path: '/DescribeAlert',
      description:
        '<p>Describes an alert.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        AlertArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the alert to describe.'),
      }),
    )
    .output(DescribeAlertResponseSchema),
  postDescribeAnomalyDetectionExecutions: oc
    .route({
      method: 'POST',
      path: '/DescribeAnomalyDetectionExecutions',
      description: 'Returns information about the status of the specified anomaly detection jobs.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        'Timestamp?': type('string')
          .and(
            /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
          )
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The timestamp of the anomaly detection job.'),
      }),
    )
    .output(DescribeAnomalyDetectionExecutionsResponseSchema),
  postDescribeAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/DescribeAnomalyDetector',
      description:
        '<p>Describes a detector.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to describe.'),
      }),
    )
    .output(DescribeAnomalyDetectorResponseSchema),
  postDescribeMetricSet: oc
    .route({
      method: 'POST',
      path: '/DescribeMetricSet',
      description:
        '<p>Describes a dataset.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        MetricSetArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the dataset.'),
      }),
    )
    .output(DescribeMetricSetResponseSchema),
  postDetectMetricSetConfig: oc
    .route({
      method: 'POST',
      path: '/DetectMetricSetConfig',
      description: "Detects an Amazon S3 dataset's file format, interval, and offset.",
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('An anomaly detector ARN.'),
        AutoDetectionMetricSource: type({
          'S3SourceConfig?': type(AutoDetectionS3SourceConfigSchema).and(
            type('unknown').describe("The source's source config."),
          ),
        }).describe('An auto detection metric source.'),
      }),
    )
    .output(DetectMetricSetConfigResponseSchema),
  postGetAnomalyGroup: oc
    .route({
      method: 'POST',
      path: '/GetAnomalyGroup',
      description: 'Returns details about a group of anomalous metrics.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyGroupId: type('string')
          .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The ID of the anomaly group.'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      }),
    )
    .output(GetAnomalyGroupResponseSchema),
  postGetDataQualityMetrics: oc
    .route({
      method: 'POST',
      path: '/GetDataQualityMetrics',
      description: 'Returns details about the requested data quality metrics.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          ),
        'MetricSetArn?': type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
      }),
    )
    .output(GetDataQualityMetricsResponseSchema),
  postGetFeedback: oc
    .route({
      method: 'POST',
      path: '/GetFeedback',
      description: 'Get feedback for an anomaly group.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        AnomalyGroupTimeSeriesFeedback: type({
          'AnomalyGroupId?': type(UUIDSchema).and(
            type('unknown').describe('The ID of the anomaly group.'),
          ),
          'TimeSeriesId?': type(TimeSeriesIdSchema).and(
            type('unknown').describe('The ID of the metric.'),
          ),
        }).describe('An anomalous metric in an anomaly group.'),
      }),
    )
    .output(GetFeedbackResponseSchema),
  postGetSampleData: oc
    .route({
      method: 'POST',
      path: '/GetSampleData',
      description: 'Returns a selection of sample records from an Amazon S3 datasource.',
      successDescription: 'Success',
    })
    .input(
      type({
        'S3SourceConfig?': type({
          'RoleArn?': type(ArnSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
          ),
          'TemplatedPathList?': type(TemplatedPathListSchema).and(
            type('unknown').describe('An array of strings containing the list of templated paths.'),
          ),
          'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
            type('unknown').describe(
              'An array of strings containing the historical set of data paths.',
            ),
          ),
          'FileFormatDescriptor?': FileFormatDescriptorSchema,
        }).describe('Contains information about the source configuration in Amazon S3.'),
      }),
    )
    .output(GetSampleDataResponseSchema),
  postListAlerts: oc
    .route({
      method: 'POST',
      path: '/ListAlerts',
      description:
        '<p>Lists the alerts attached to a detector.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'AnomalyDetectorArn?': type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The ARN of the alert's detector."),
      }),
    )
    .output(ListAlertsResponseSchema),
  postListAnomalyDetectors: oc
    .route({
      method: 'POST',
      path: '/ListAnomalyDetectors',
      description:
        '<p>Lists the detectors in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      successDescription: 'Success',
    })
    .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
    .output(ListAnomalyDetectorsResponseSchema),
  postListAnomalyGroupRelatedMetrics: oc
    .route({
      method: 'POST',
      path: '/ListAnomalyGroupRelatedMetrics',
      description:
        'Returns a list of measures that are potential causes or effects of an anomaly group.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        AnomalyGroupId: type('string')
          .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The ID of the anomaly group.'),
        'RelationshipTypeFilter?': type(
          "'CAUSE_OF_INPUT_ANOMALY_GROUP' | 'EFFECT_OF_INPUT_ANOMALY_GROUP'",
        ).describe(
          'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        ),
      }),
    )
    .output(ListAnomalyGroupRelatedMetricsResponseSchema),
  postListAnomalyGroupSummaries: oc
    .route({
      method: 'POST',
      path: '/ListAnomalyGroupSummaries',
      description: 'Returns a list of anomaly groups.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        SensitivityThreshold: type('number.integer >= 0 & number.integer <= 100').describe(
          'The minimum severity score for inclusion in the output.',
        ),
      }),
    )
    .output(ListAnomalyGroupSummariesResponseSchema),
  postListAnomalyGroupTimeSeries: oc
    .route({
      method: 'POST',
      path: '/ListAnomalyGroupTimeSeries',
      description: 'Gets a list of anomalous metrics for a measure in an anomaly group.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        AnomalyGroupId: type('string')
          .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The ID of the anomaly group.'),
        MetricName: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the measure field.'),
      }),
    )
    .output(ListAnomalyGroupTimeSeriesResponseSchema),
  postListMetricSets: oc
    .route({
      method: 'POST',
      path: '/ListMetricSets',
      description:
        '<p>Lists the datasets in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'AnomalyDetectorArn?': type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the anomaly detector containing the metrics sets to list.'),
      }),
    )
    .output(ListMetricSetsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        'Gets a list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> for a detector, dataset, or alert.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Adds <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to a detector, dataset, or alert.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        tags: type({ '[string]': TagValueSchema }).describe(
          'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postPutFeedback: oc
    .route({
      method: 'POST',
      path: '/PutFeedback',
      description: 'Add feedback for an anomalous metric.',
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        AnomalyGroupTimeSeriesFeedback: type({
          'AnomalyGroupId?': type(UUIDSchema).and(
            type('unknown').describe('The ID of the anomaly group.'),
          ),
          'TimeSeriesId?': type(TimeSeriesIdSchema).and(
            type('unknown').describe('The ID of the metric.'),
          ),
          'IsAnomaly?': type(BooleanSchema).and(
            type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
          ),
        }).describe('Feedback for an anomalous metric.'),
      }),
    )
    .output(PutFeedbackResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        'Removes <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> from a detector, dataset, or alert.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateAlert: oc
    .route({
      method: 'POST',
      path: '/UpdateAlert',
      description: 'Make changes to an existing alert.',
      successDescription: 'Success',
    })
    .input(
      type({
        AlertArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the alert to update.'),
        'AlertDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A description of the alert.'),
        'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
          'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        ),
        'Action?': type({
          'SNSConfiguration?': type(SNSConfigurationSchema).and(
            type('unknown').describe('A configuration for an Amazon SNS channel.'),
          ),
          'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
            type('unknown').describe('A configuration for an AWS Lambda channel.'),
          ),
        }).describe(
          'A configuration that specifies the action to perform when anomalies are detected.',
        ),
        'AlertFilters?': type({
          'MetricList?': type(MetricNameListSchema).and(
            type('unknown').describe('The list of measures that you want to get alerts for.'),
          ),
          'DimensionFilterList?': type(DimensionFilterListSchema).and(
            type('unknown').describe(
              'The list of DimensionFilter objects that are used for dimension-based filtering.',
            ),
          ),
        }).describe('The configuration of the alert filters.'),
      }),
    )
    .output(UpdateAlertResponseSchema),
  postUpdateAnomalyDetector: oc
    .route({
      method: 'POST',
      path: '/UpdateAnomalyDetector',
      description:
        "Updates a detector. After activation, you can only change a detector's ingestion delay and description.",
      successDescription: 'Success',
    })
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to update.'),
        'KmsKeyArn?': type('string')
          .and(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
        'AnomalyDetectorDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The updated detector description.'),
        'AnomalyDetectorConfig?': type({
          'AnomalyDetectorFrequency?': type(FrequencySchema).and(
            type('unknown').describe(
              'The frequency at which the detector analyzes its source data.',
            ),
          ),
        }).describe("Contains information about a detector's configuration."),
      }),
    )
    .output(UpdateAnomalyDetectorResponseSchema),
  postUpdateMetricSet: oc
    .route({
      method: 'POST',
      path: '/UpdateMetricSet',
      description: 'Updates a dataset.',
      successDescription: 'Success',
    })
    .input(
      type({
        MetricSetArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the dataset to update.'),
        'MetricSetDescription?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The dataset's description."),
        'MetricList?': type(type(MetricSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The metric list.'),
        'Offset?': type('number.integer >= 0 & number.integer <= 432000').describe(
          'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        ),
        'TimestampColumn?': type({
          'ColumnName?': type(ColumnNameSchema).and(
            type('unknown').describe('The name of the timestamp column.'),
          ),
          'ColumnFormat?': type(DateTimeFormatSchema).and(
            type('unknown').describe('The format of the timestamp column.'),
          ),
        }).describe(
          'Contains information about the column used to track time in a source data file.',
        ),
        'DimensionList?': type(type(ColumnNameSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The dimension list.'),
        'MetricSetFrequency?': type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'").describe(
          "The dataset's interval.",
        ),
        'MetricSource?': type({
          'S3SourceConfig?': S3SourceConfigSchema,
          'AppFlowConfig?': type(AppFlowConfigSchema).and(
            type('unknown').describe('Details about an AppFlow datasource.'),
          ),
          'CloudWatchConfig?': type(CloudWatchConfigSchema).and(
            type('unknown').describe('Details about an Amazon CloudWatch monitoring datasource.'),
          ),
          'RDSSourceConfig?': type(RDSSourceConfigSchema).and(
            type('unknown').describe(
              'Details about an Amazon Relational Database Service (RDS) datasource.',
            ),
          ),
          'RedshiftSourceConfig?': type(RedshiftSourceConfigSchema).and(
            type('unknown').describe('Details about an Amazon Redshift database datasource.'),
          ),
          'AthenaSourceConfig?': type(AthenaSourceConfigSchema).and(
            type('unknown').describe('Details about an Amazon Athena datasource.'),
          ),
        }).describe('Contains information about source data used to generate metrics.'),
        'DimensionFilterList?': type(MetricSetDimensionFilterSchema)
          .array()
          .describe(
            'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
          ),
      }),
    )
    .output(UpdateMetricSetResponseSchema),
}

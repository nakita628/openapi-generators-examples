import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the anomaly detector.'),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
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
      v.object({
        AlertName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the alert.'),
        ),
        AlertSensitivityThreshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
          ),
        ),
        AlertDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
            v.description('A description of the alert.'),
          ),
        ),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the detector to which the alert is attached.'),
        ),
        Action: v.pipe(
          v.partial(
            v.object({
              SNSConfiguration: v.intersect([
                SNSConfigurationSchema,
                v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
              ]),
              LambdaConfiguration: v.intersect([
                LambdaConfigurationSchema,
                v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
              ]),
            }),
          ),
          v.description(
            'A configuration that specifies the action to perform when anomalies are detected.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
            ),
          ),
        ),
        AlertFilters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MetricList: v.intersect([
                  MetricNameListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The list of measures that you want to get alerts for.'),
                  ),
                ]),
                DimensionFilterList: v.intersect([
                  DimensionFilterListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of DimensionFilter objects that are used for dimension-based filtering.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of the alert filters.'),
          ),
        ),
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
      v.object({
        AnomalyDetectorName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the detector.'),
        ),
        AnomalyDetectorDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('A description of the detector.'),
          ),
        ),
        AnomalyDetectorConfig: v.pipe(
          v.partial(
            v.object({
              AnomalyDetectorFrequency: v.intersect([
                FrequencySchema,
                v.pipe(
                  v.any(),
                  v.description('The frequency at which the detector analyzes its source data.'),
                ),
              ]),
            }),
          ),
          v.description("Contains information about a detector's configuration."),
        ),
        KmsKeyArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description('The ARN of the KMS key to use to encrypt your data.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
            ),
          ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the anomaly detector that will use the dataset.'),
        ),
        MetricSetName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          v.description('The name of the dataset.'),
        ),
        MetricSetDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('A description of the dataset you are creating.'),
          ),
        ),
        MetricList: v.pipe(
          v.pipe(v.array(MetricSchema), v.minLength(1)),
          v.description('A list of metrics that the dataset will contain.'),
        ),
        Offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(432000)),
            v.description(
              'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
            ),
          ),
        ),
        TimestampColumn: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ColumnName: v.intersect([
                  ColumnNameSchema,
                  v.pipe(v.any(), v.description('The name of the timestamp column.')),
                ]),
                ColumnFormat: v.intersect([
                  DateTimeFormatSchema,
                  v.pipe(v.any(), v.description('The format of the timestamp column.')),
                ]),
              }),
            ),
            v.description(
              'Contains information about the column used to track time in a source data file.',
            ),
          ),
        ),
        DimensionList: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnNameSchema), v.minLength(1)),
            v.description('A list of the fields you want to treat as dimensions.'),
          ),
        ),
        MetricSetFrequency: v.optional(
          v.pipe(
            v.picklist(['P1D', 'PT1H', 'PT10M', 'PT5M']),
            v.description(
              'The frequency with which the source data will be analyzed for anomalies.',
            ),
          ),
        ),
        MetricSource: v.pipe(
          v.partial(
            v.object({
              S3SourceConfig: S3SourceConfigSchema,
              AppFlowConfig: v.intersect([
                AppFlowConfigSchema,
                v.pipe(v.any(), v.description('Details about an AppFlow datasource.')),
              ]),
              CloudWatchConfig: v.intersect([
                CloudWatchConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Details about an Amazon CloudWatch monitoring datasource.'),
                ),
              ]),
              RDSSourceConfig: v.intersect([
                RDSSourceConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Details about an Amazon Relational Database Service (RDS) datasource.',
                  ),
                ),
              ]),
              RedshiftSourceConfig: v.intersect([
                RedshiftSourceConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Details about an Amazon Redshift database datasource.'),
                ),
              ]),
              AthenaSourceConfig: v.intersect([
                AthenaSourceConfigSchema,
                v.pipe(v.any(), v.description('Details about an Amazon Athena datasource.')),
              ]),
            }),
          ),
          v.description('Contains information about source data used to generate metrics.'),
        ),
        Timezone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(60)),
            v.description('The time zone in which your source data was recorded.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
            ),
          ),
        ),
        DimensionFilterList: v.optional(
          v.pipe(
            v.array(MetricSetDimensionFilterSchema),
            v.description(
              'A list of filters that specify which data is kept for anomaly detection.',
            ),
          ),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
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
      v.object({
        AlertArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the alert to delete.'),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the detector to delete.'),
        ),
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
      v.object({
        AlertArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the alert to describe.'),
        ),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        Timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
              ),
              v.maxCodePoints(60),
            ),
            v.description('The timestamp of the anomaly detection job.'),
          ),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the detector to describe.'),
        ),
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
      v.object({
        MetricSetArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the dataset.'),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('An anomaly detector ARN.'),
        ),
        AutoDetectionMetricSource: v.pipe(
          v.partial(
            v.object({
              S3SourceConfig: v.intersect([
                AutoDetectionS3SourceConfigSchema,
                v.pipe(v.any(), v.description("The source's source config.")),
              ]),
            }),
          ),
          v.description('An auto detection metric source.'),
        ),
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
      v.object({
        AnomalyGroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            v.maxCodePoints(63),
          ),
          v.description('The ID of the anomaly group.'),
        ),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description(
            'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          ),
        ),
        MetricSetArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
            v.description('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
          ),
        ),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        AnomalyGroupTimeSeriesFeedback: v.pipe(
          v.partial(
            v.object({
              AnomalyGroupId: v.intersect([
                UUIDSchema,
                v.pipe(v.any(), v.description('The ID of the anomaly group.')),
              ]),
              TimeSeriesId: v.intersect([
                TimeSeriesIdSchema,
                v.pipe(v.any(), v.description('The ID of the metric.')),
              ]),
            }),
          ),
          v.description('An anomalous metric in an anomaly group.'),
        ),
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
      v.partial(
        v.object({
          S3SourceConfig: v.pipe(
            v.partial(
              v.object({
                RoleArn: v.intersect([
                  ArnSchema,
                  v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the role.')),
                ]),
                TemplatedPathList: v.intersect([
                  TemplatedPathListSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of strings containing the list of templated paths.'),
                  ),
                ]),
                HistoricalDataPathList: v.intersect([
                  HistoricalDataPathListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of strings containing the historical set of data paths.',
                    ),
                  ),
                ]),
                FileFormatDescriptor: FileFormatDescriptorSchema,
              }),
            ),
            v.description('Contains information about the source configuration in Amazon S3.'),
          ),
        }),
      ),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
            v.description("The ARN of the alert's detector."),
          ),
        ),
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
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        AnomalyGroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            v.maxCodePoints(63),
          ),
          v.description('The ID of the anomaly group.'),
        ),
        RelationshipTypeFilter: v.optional(
          v.pipe(
            v.picklist(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP']),
            v.description(
              'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
            ),
          ),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        SensitivityThreshold: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('The minimum severity score for inclusion in the output.'),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        AnomalyGroupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            v.maxCodePoints(63),
          ),
          v.description('The ID of the anomaly group.'),
        ),
        MetricName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/), v.maxCodePoints(256)),
          v.description('The name of the measure field.'),
        ),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
            v.description('The ARN of the anomaly detector containing the metrics sets to list.'),
          ),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/),
          v.maxCodePoints(256),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/),
          v.maxCodePoints(256),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
          ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        AnomalyGroupTimeSeriesFeedback: v.pipe(
          v.partial(
            v.object({
              AnomalyGroupId: v.intersect([
                UUIDSchema,
                v.pipe(v.any(), v.description('The ID of the anomaly group.')),
              ]),
              TimeSeriesId: v.intersect([
                TimeSeriesIdSchema,
                v.pipe(v.any(), v.description('The ID of the metric.')),
              ]),
              IsAnomaly: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Feedback on whether the metric is a legitimate anomaly.'),
                ),
              ]),
            }),
          ),
          v.description('Feedback for an anomalous metric.'),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/),
          v.maxCodePoints(256),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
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
      v.object({
        AlertArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the alert to update.'),
        ),
        AlertDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.maxCodePoints(256)),
            v.description('A description of the alert.'),
          ),
        ),
        AlertSensitivityThreshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description('An integer from 0 to 100 specifying the alert sensitivity threshold.'),
          ),
        ),
        Action: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SNSConfiguration: v.intersect([
                  SNSConfigurationSchema,
                  v.pipe(v.any(), v.description('A configuration for an Amazon SNS channel.')),
                ]),
                LambdaConfiguration: v.intersect([
                  LambdaConfigurationSchema,
                  v.pipe(v.any(), v.description('A configuration for an AWS Lambda channel.')),
                ]),
              }),
            ),
            v.description(
              'A configuration that specifies the action to perform when anomalies are detected.',
            ),
          ),
        ),
        AlertFilters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MetricList: v.intersect([
                  MetricNameListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The list of measures that you want to get alerts for.'),
                  ),
                ]),
                DimensionFilterList: v.intersect([
                  DimensionFilterListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of DimensionFilter objects that are used for dimension-based filtering.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of the alert filters.'),
          ),
        ),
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
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the detector to update.'),
        ),
        KmsKeyArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
          ),
        ),
        AnomalyDetectorDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The updated detector description.'),
          ),
        ),
        AnomalyDetectorConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AnomalyDetectorFrequency: v.intersect([
                  FrequencySchema,
                  v.pipe(
                    v.any(),
                    v.description('The frequency at which the detector analyzes its source data.'),
                  ),
                ]),
              }),
            ),
            v.description("Contains information about a detector's configuration."),
          ),
        ),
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
      v.object({
        MetricSetArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the dataset to update.'),
        ),
        MetricSetDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description("The dataset's description."),
          ),
        ),
        MetricList: v.optional(
          v.pipe(v.pipe(v.array(MetricSchema), v.minLength(1)), v.description('The metric list.')),
        ),
        Offset: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(432000)),
            v.description(
              'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
            ),
          ),
        ),
        TimestampColumn: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ColumnName: v.intersect([
                  ColumnNameSchema,
                  v.pipe(v.any(), v.description('The name of the timestamp column.')),
                ]),
                ColumnFormat: v.intersect([
                  DateTimeFormatSchema,
                  v.pipe(v.any(), v.description('The format of the timestamp column.')),
                ]),
              }),
            ),
            v.description(
              'Contains information about the column used to track time in a source data file.',
            ),
          ),
        ),
        DimensionList: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnNameSchema), v.minLength(1)),
            v.description('The dimension list.'),
          ),
        ),
        MetricSetFrequency: v.optional(
          v.pipe(
            v.picklist(['P1D', 'PT1H', 'PT10M', 'PT5M']),
            v.description("The dataset's interval."),
          ),
        ),
        MetricSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3SourceConfig: S3SourceConfigSchema,
                AppFlowConfig: v.intersect([
                  AppFlowConfigSchema,
                  v.pipe(v.any(), v.description('Details about an AppFlow datasource.')),
                ]),
                CloudWatchConfig: v.intersect([
                  CloudWatchConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description('Details about an Amazon CloudWatch monitoring datasource.'),
                  ),
                ]),
                RDSSourceConfig: v.intersect([
                  RDSSourceConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Details about an Amazon Relational Database Service (RDS) datasource.',
                    ),
                  ),
                ]),
                RedshiftSourceConfig: v.intersect([
                  RedshiftSourceConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description('Details about an Amazon Redshift database datasource.'),
                  ),
                ]),
                AthenaSourceConfig: v.intersect([
                  AthenaSourceConfigSchema,
                  v.pipe(v.any(), v.description('Details about an Amazon Athena datasource.')),
                ]),
              }),
            ),
            v.description('Contains information about source data used to generate metrics.'),
          ),
        ),
        DimensionFilterList: v.optional(
          v.pipe(
            v.array(MetricSetDimensionFilterSchema),
            v.description(
              'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateMetricSetResponseSchema),
}

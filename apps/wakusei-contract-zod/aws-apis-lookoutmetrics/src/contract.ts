import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the anomaly detector.' }),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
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
      z.object({
        AlertName: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the alert.' }),
        AlertSensitivityThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
          })
          .exactOptional(),
        AlertDescription: z
          .string()
          .regex(/.*\S.*/)
          .max(256)
          .meta({ description: 'A description of the alert.' })
          .exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the detector to which the alert is attached.' }),
        Action: z
          .object({
            SNSConfiguration: z
              .intersection(
                SNSConfigurationSchema,
                z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
              )
              .exactOptional(),
            LambdaConfiguration: z
              .intersection(
                LambdaConfigurationSchema,
                z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration that specifies the action to perform when anomalies are detected.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
          })
          .exactOptional(),
        AlertFilters: z
          .object({
            MetricList: z
              .intersection(
                MetricNameListSchema,
                z
                  .any()
                  .meta({ description: 'The list of measures that you want to get alerts for.' }),
              )
              .exactOptional(),
            DimensionFilterList: z
              .intersection(
                DimensionFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of DimensionFilter objects that are used for dimension-based filtering.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration of the alert filters.' })
          .exactOptional(),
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
      z.object({
        AnomalyDetectorName: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the detector.' }),
        AnomalyDetectorDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: 'A description of the detector.' })
          .exactOptional(),
        AnomalyDetectorConfig: z
          .object({
            AnomalyDetectorFrequency: z
              .intersection(
                FrequencySchema,
                z
                  .any()
                  .meta({
                    description: 'The frequency at which the detector analyzes its source data.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: "Contains information about a detector's configuration." }),
        KmsKeyArn: z
          .string()
          .regex(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          )
          .min(20)
          .max(2048)
          .meta({ description: 'The ARN of the KMS key to use to encrypt your data.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
          })
          .exactOptional(),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the anomaly detector that will use the dataset.' }),
        MetricSetName: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the dataset.' }),
        MetricSetDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: 'A description of the dataset you are creating.' })
          .exactOptional(),
        MetricList: z
          .array(MetricSchema)
          .min(1)
          .meta({ description: 'A list of metrics that the dataset will contain.' }),
        Offset: z
          .int()
          .min(0)
          .max(432000)
          .meta({
            description:
              'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
          })
          .exactOptional(),
        TimestampColumn: z
          .object({
            ColumnName: z
              .intersection(
                ColumnNameSchema,
                z.any().meta({ description: 'The name of the timestamp column.' }),
              )
              .exactOptional(),
            ColumnFormat: z
              .intersection(
                DateTimeFormatSchema,
                z.any().meta({ description: 'The format of the timestamp column.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information about the column used to track time in a source data file.',
          })
          .exactOptional(),
        DimensionList: z
          .array(ColumnNameSchema)
          .min(1)
          .meta({ description: 'A list of the fields you want to treat as dimensions.' })
          .exactOptional(),
        MetricSetFrequency: z
          .enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])
          .meta({
            description: 'The frequency with which the source data will be analyzed for anomalies.',
          })
          .exactOptional(),
        MetricSource: z
          .object({
            S3SourceConfig: S3SourceConfigSchema.exactOptional(),
            AppFlowConfig: z
              .intersection(
                AppFlowConfigSchema,
                z.any().meta({ description: 'Details about an AppFlow datasource.' }),
              )
              .exactOptional(),
            CloudWatchConfig: z
              .intersection(
                CloudWatchConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Details about an Amazon CloudWatch monitoring datasource.',
                  }),
              )
              .exactOptional(),
            RDSSourceConfig: z
              .intersection(
                RDSSourceConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Details about an Amazon Relational Database Service (RDS) datasource.',
                  }),
              )
              .exactOptional(),
            RedshiftSourceConfig: z
              .intersection(
                RedshiftSourceConfigSchema,
                z
                  .any()
                  .meta({ description: 'Details about an Amazon Redshift database datasource.' }),
              )
              .exactOptional(),
            AthenaSourceConfig: z
              .intersection(
                AthenaSourceConfigSchema,
                z.any().meta({ description: 'Details about an Amazon Athena datasource.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about source data used to generate metrics.',
          }),
        Timezone: z
          .string()
          .regex(/.*\S.*/)
          .max(60)
          .meta({ description: 'The time zone in which your source data was recorded.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
          })
          .exactOptional(),
        DimensionFilterList: z
          .array(MetricSetDimensionFilterSchema)
          .meta({
            description: 'A list of filters that specify which data is kept for anomaly detection.',
          })
          .exactOptional(),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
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
      z.object({
        AlertArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the alert to delete.' }),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the detector to delete.' }),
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
      z.object({
        AlertArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the alert to describe.' }),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        Timestamp: z
          .string()
          .regex(
            /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
          )
          .max(60)
          .meta({ description: 'The timestamp of the anomaly detection job.' })
          .exactOptional(),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the detector to describe.' }),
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
      z.object({
        MetricSetArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the dataset.' }),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'An anomaly detector ARN.' }),
        AutoDetectionMetricSource: z
          .object({
            S3SourceConfig: z
              .intersection(
                AutoDetectionS3SourceConfigSchema,
                z.any().meta({ description: "The source's source config." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An auto detection metric source.' }),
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
      z.object({
        AnomalyGroupId: z
          .string()
          .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .max(63)
          .meta({ description: 'The ID of the anomaly group.' }),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          }),
        MetricSetArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({
            description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
          })
          .exactOptional(),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupTimeSeriesFeedback: z
          .object({
            AnomalyGroupId: z
              .intersection(
                UUIDSchema,
                z.any().meta({ description: 'The ID of the anomaly group.' }),
              )
              .exactOptional(),
            TimeSeriesId: z
              .intersection(
                TimeSeriesIdSchema,
                z.any().meta({ description: 'The ID of the metric.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An anomalous metric in an anomaly group.' }),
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
      z.object({
        S3SourceConfig: z
          .object({
            RoleArn: z
              .intersection(
                ArnSchema,
                z.any().meta({ description: 'The Amazon Resource Name (ARN) of the role.' }),
              )
              .exactOptional(),
            TemplatedPathList: z
              .intersection(
                TemplatedPathListSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of strings containing the list of templated paths.',
                  }),
              )
              .exactOptional(),
            HistoricalDataPathList: z
              .intersection(
                HistoricalDataPathListSchema,
                z
                  .any()
                  .meta({
                    description: 'An array of strings containing the historical set of data paths.',
                  }),
              )
              .exactOptional(),
            FileFormatDescriptor: FileFormatDescriptorSchema.exactOptional(),
          })
          .meta({
            description: 'Contains information about the source configuration in Amazon S3.',
          })
          .exactOptional(),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: "The ARN of the alert's detector." })
          .exactOptional(),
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
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupId: z
          .string()
          .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .max(63)
          .meta({ description: 'The ID of the anomaly group.' }),
        RelationshipTypeFilter: z
          .enum(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP'])
          .meta({
            description:
              'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
          })
          .exactOptional(),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        SensitivityThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'The minimum severity score for inclusion in the output.' }),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupId: z
          .string()
          .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .max(63)
          .meta({ description: 'The ID of the anomaly group.' }),
        MetricName: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .max(256)
          .meta({ description: 'The name of the measure field.' }),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({
            description: 'The ARN of the anomaly detector containing the metrics sets to list.',
          })
          .exactOptional(),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
          }),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupTimeSeriesFeedback: z
          .object({
            AnomalyGroupId: z
              .intersection(
                UUIDSchema,
                z.any().meta({ description: 'The ID of the anomaly group.' }),
              )
              .exactOptional(),
            TimeSeriesId: z
              .intersection(
                TimeSeriesIdSchema,
                z.any().meta({ description: 'The ID of the metric.' }),
              )
              .exactOptional(),
            IsAnomaly: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Feedback for an anomalous metric.' }),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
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
      z.object({
        AlertArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the alert to update.' }),
        AlertDescription: z
          .string()
          .regex(/.*\S.*/)
          .max(256)
          .meta({ description: 'A description of the alert.' })
          .exactOptional(),
        AlertSensitivityThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
          })
          .exactOptional(),
        Action: z
          .object({
            SNSConfiguration: z
              .intersection(
                SNSConfigurationSchema,
                z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
              )
              .exactOptional(),
            LambdaConfiguration: z
              .intersection(
                LambdaConfigurationSchema,
                z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration that specifies the action to perform when anomalies are detected.',
          })
          .exactOptional(),
        AlertFilters: z
          .object({
            MetricList: z
              .intersection(
                MetricNameListSchema,
                z
                  .any()
                  .meta({ description: 'The list of measures that you want to get alerts for.' }),
              )
              .exactOptional(),
            DimensionFilterList: z
              .intersection(
                DimensionFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of DimensionFilter objects that are used for dimension-based filtering.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration of the alert filters.' })
          .exactOptional(),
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the detector to update.' }),
        KmsKeyArn: z
          .string()
          .regex(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          )
          .min(20)
          .max(2048)
          .meta({ description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.' })
          .exactOptional(),
        AnomalyDetectorDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: 'The updated detector description.' })
          .exactOptional(),
        AnomalyDetectorConfig: z
          .object({
            AnomalyDetectorFrequency: z
              .intersection(
                FrequencySchema,
                z
                  .any()
                  .meta({
                    description: 'The frequency at which the detector analyzes its source data.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: "Contains information about a detector's configuration." })
          .exactOptional(),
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
      z.object({
        MetricSetArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the dataset to update.' }),
        MetricSetDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: "The dataset's description." })
          .exactOptional(),
        MetricList: z
          .array(MetricSchema)
          .min(1)
          .meta({ description: 'The metric list.' })
          .exactOptional(),
        Offset: z
          .int()
          .min(0)
          .max(432000)
          .meta({
            description:
              'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
          })
          .exactOptional(),
        TimestampColumn: z
          .object({
            ColumnName: z
              .intersection(
                ColumnNameSchema,
                z.any().meta({ description: 'The name of the timestamp column.' }),
              )
              .exactOptional(),
            ColumnFormat: z
              .intersection(
                DateTimeFormatSchema,
                z.any().meta({ description: 'The format of the timestamp column.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information about the column used to track time in a source data file.',
          })
          .exactOptional(),
        DimensionList: z
          .array(ColumnNameSchema)
          .min(1)
          .meta({ description: 'The dimension list.' })
          .exactOptional(),
        MetricSetFrequency: z
          .enum(['P1D', 'PT1H', 'PT10M', 'PT5M'])
          .meta({ description: "The dataset's interval." })
          .exactOptional(),
        MetricSource: z
          .object({
            S3SourceConfig: S3SourceConfigSchema.exactOptional(),
            AppFlowConfig: z
              .intersection(
                AppFlowConfigSchema,
                z.any().meta({ description: 'Details about an AppFlow datasource.' }),
              )
              .exactOptional(),
            CloudWatchConfig: z
              .intersection(
                CloudWatchConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Details about an Amazon CloudWatch monitoring datasource.',
                  }),
              )
              .exactOptional(),
            RDSSourceConfig: z
              .intersection(
                RDSSourceConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Details about an Amazon Relational Database Service (RDS) datasource.',
                  }),
              )
              .exactOptional(),
            RedshiftSourceConfig: z
              .intersection(
                RedshiftSourceConfigSchema,
                z
                  .any()
                  .meta({ description: 'Details about an Amazon Redshift database datasource.' }),
              )
              .exactOptional(),
            AthenaSourceConfig: z
              .intersection(
                AthenaSourceConfigSchema,
                z.any().meta({ description: 'Details about an Amazon Athena datasource.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about source data used to generate metrics.' })
          .exactOptional(),
        DimensionFilterList: z
          .array(MetricSetDimensionFilterSchema)
          .meta({
            description:
              'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMetricSetResponseSchema),
}

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AppFlowConfigSchema,
  AthenaSourceConfigSchema,
  CloudWatchConfigSchema,
  ColumnNameSchema,
  CreateMetricSetResponseSchema,
  DateTimeFormatSchema,
  MetricSchema,
  MetricSetDimensionFilterSchema,
  RDSSourceConfigSchema,
  RedshiftSourceConfigSchema,
  S3SourceConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const CreateMetricSetRouter = t.router({
  postCreateMetricSet: t.procedure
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
    .output(CreateMetricSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

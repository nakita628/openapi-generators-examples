import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetResourceMetricsResponseSchema,
  ISOTimestampSchema,
  IntegerSchema,
  MetricQueryListSchema,
  PeriodAlignmentSchema,
  RequestStringSchema,
  ServiceTypeSchema,
} from '../components'

export const postXAmzTargetPerformanceInsightsv20180227GetResourceMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetrics',
    description:
      '<p>Retrieve Performance Insights metrics for a set of data sources over a time period. You can provide specific dimension groups and dimensions, and provide aggregation and filtering criteria for each group.</p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServiceType: z.intersection(
        ServiceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services service for which Performance Insights returns metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
          }),
      ),
      Identifier: z.intersection(
        RequestStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An immutable identifier for a data source that is unique for an Amazon Web Services Region. Performance Insights gathers metrics from this data source. In the console, the identifier is shown as <i>ResourceID</i>. When you call <code>DescribeDBInstances</code>, the identifier is returned as <code>DbiResourceId</code>.</p> <p>To use a DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VW2X</code>.</p>',
          }),
      ),
      MetricQueries: z.intersection(
        MetricQueryListSchema,
        z
          .any()
          .meta({
            description:
              'An array of one or more queries to perform. Each query must specify a Performance Insights metric, and can optionally specify aggregation and filtering criteria.',
          }),
      ),
      StartTime: z.intersection(
        ISOTimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The date and time specifying the beginning of the requested time series query range. You can't specify a <code>StartTime</code> that is earlier than 7 days ago. By default, Performance Insights has 7 days of retention, but you can extend this range up to 2 years. The value specified is <i>inclusive</i>. Thus, the command returns data points equal to or greater than <code>StartTime</code>.</p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>.</p>",
          }),
      ),
      EndTime: z.intersection(
        ISOTimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time specifying the end of the requested time series query range. The value specified is <i>exclusive</i>. Thus, the command returns data points less than (but not equal to) <code>EndTime</code>.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
          }),
      ),
      PeriodInSeconds: z
        .intersection(
          IntegerSchema,
          z
            .any()
            .meta({
              description:
                "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are:</p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights will choose a value for you, with a goal of returning roughly 100-200 data points in the response.</p>",
            }),
        )
        .exactOptional(),
      PeriodAlignment: z
        .intersection(
          PeriodAlignmentSchema,
          z
            .any()
            .meta({
              description:
                'The returned timestamp which is the start or end time of the time periods. The default value is <code>END_TIME</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetResourceMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

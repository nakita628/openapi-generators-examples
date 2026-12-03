import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdditionalMetricsListSchema,
  DescribeDimensionKeysResponseSchema,
  DimensionGroupSchema,
  ISOTimestampSchema,
  IntegerSchema,
  MetricQueryFilterMapSchema,
  RequestStringSchema,
  ServiceTypeSchema,
} from '../components'

export const postXAmzTargetPerformanceInsightsv20180227DescribeDimensionKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PerformanceInsightsv20180227.DescribeDimensionKeys',
    description:
      '<p>For a specific time period, retrieve the top <code>N</code> dimension keys for a metric. </p> <note> <p>Each response element returns a maximum of 500 bytes. For larger elements, such as SQL statements, only the first 500 bytes are returned.</p> </note>',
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
              '<p>The Amazon Web Services service for which Performance Insights will return metrics. Valid values are as follows:</p> <ul> <li> <p> <code>RDS</code> </p> </li> <li> <p> <code>DOCDB</code> </p> </li> </ul>',
          }),
      ),
      Identifier: z.intersection(
        RequestStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An immutable, Amazon Web Services Region-unique identifier for a data source. Performance Insights gathers metrics from this data source.</p> <p>To use an Amazon RDS instance as a data source, you specify its <code>DbiResourceId</code> value. For example, specify <code>db-FAIHNTYBKTGAUSUZQYPDS2GW4A</code>. </p>',
          }),
      ),
      StartTime: z.intersection(
        ISOTimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time specifying the beginning of the requested time series data. You must specify a <code>StartTime</code> within the past 7 days. The value specified is <i>inclusive</i>, which means that data points equal to or greater than <code>StartTime</code> are returned. </p> <p>The value for <code>StartTime</code> must be earlier than the value for <code>EndTime</code>. </p>',
          }),
      ),
      EndTime: z.intersection(
        ISOTimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time specifying the end of the requested time series data. The value specified is <i>exclusive</i>, which means that data points less than (but not equal to) <code>EndTime</code> are returned.</p> <p>The value for <code>EndTime</code> must be later than the value for <code>StartTime</code>.</p>',
          }),
      ),
      Metric: z.intersection(
        RequestStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a Performance Insights metric to be measured.</p> <p>Valid values for <code>Metric</code> are:</p> <ul> <li> <p> <code>db.load.avg</code> - A scaled representation of the number of active sessions for the database engine. </p> </li> <li> <p> <code>db.sampledload.avg</code> - The raw number of active sessions for the database engine. </p> </li> </ul> <p>If the number of active sessions is less than an internal Performance Insights threshold, <code>db.load.avg</code> and <code>db.sampledload.avg</code> are the same value. If the number of active sessions is greater than the internal threshold, Performance Insights samples the active sessions, with <code>db.load.avg</code> showing the scaled values, <code>db.sampledload.avg</code> showing the raw values, and <code>db.sampledload.avg</code> less than <code>db.load.avg</code>. For most use cases, you can query <code>db.load.avg</code> only. </p>',
          }),
      ),
      PeriodInSeconds: z
        .intersection(
          IntegerSchema,
          z
            .any()
            .meta({
              description:
                "<p>The granularity, in seconds, of the data points returned from Performance Insights. A period can be as short as one second, or as long as one day (86400 seconds). Valid values are: </p> <ul> <li> <p> <code>1</code> (one second)</p> </li> <li> <p> <code>60</code> (one minute)</p> </li> <li> <p> <code>300</code> (five minutes)</p> </li> <li> <p> <code>3600</code> (one hour)</p> </li> <li> <p> <code>86400</code> (twenty-four hours)</p> </li> </ul> <p>If you don't specify <code>PeriodInSeconds</code>, then Performance Insights chooses a value for you, with a goal of returning roughly 100-200 data points in the response. </p>",
            }),
        )
        .exactOptional(),
      GroupBy: z.intersection(
        DimensionGroupSchema,
        z
          .any()
          .meta({
            description:
              'A specification for how to aggregate the data points from a query result. You must specify a valid dimension group. Performance Insights returns all dimensions within this group, unless you provide the names of specific dimensions within this group. You can also request that Performance Insights return a limited number of values for a dimension. ',
          }),
      ),
      AdditionalMetrics: z
        .intersection(
          AdditionalMetricsListSchema,
          z
            .any()
            .meta({
              description:
                'Additional metrics for the top <code>N</code> dimension keys. If the specified dimension group in the <code>GroupBy</code> parameter is <code>db.sql_tokenized</code>, you can specify per-SQL metrics to get the values for the top <code>N</code> SQL digests. The response syntax is as follows: <code>"AdditionalMetrics" : { "<i>string</i>" : "<i>string</i>" }</code>. ',
            }),
        )
        .exactOptional(),
      PartitionBy: z
        .intersection(
          DimensionGroupSchema,
          z
            .any()
            .meta({
              description:
                'For each dimension specified in <code>GroupBy</code>, specify a secondary dimension to further subdivide the partition keys in the response. ',
            }),
        )
        .exactOptional(),
      Filter: z
        .intersection(
          MetricQueryFilterMapSchema,
          z
            .any()
            .meta({
              description:
                '<p>One or more filters to apply in the request. Restrictions:</p> <ul> <li> <p>Any number of filters by the same dimension, as specified in the <code>GroupBy</code> or <code>Partition</code> parameters.</p> </li> <li> <p>A single filter for any other dimension in this dimension group.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeDimensionKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

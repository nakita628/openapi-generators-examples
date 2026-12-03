import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescendingSchema,
  DescribeLogStreamsResponseSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  OrderBySchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeLogStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeLogStreams',
    description:
      '<p>Lists the log streams for the specified log group. You can list all the log streams or filter the results by prefix. You can also control how the results are ordered.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p> <p>This operation has a limit of five transactions per second, after which transactions are throttled.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      logGroupName: z
        .intersection(
          LogGroupNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
            }),
        )
        .exactOptional(),
      logGroupIdentifier: z
        .intersection(
          LogGroupIdentifierSchema,
          z
            .any()
            .meta({
              description:
                '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
            }),
        )
        .exactOptional(),
      logStreamNamePrefix: z
        .intersection(
          LogStreamNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
            }),
        )
        .exactOptional(),
      orderBy: z
        .intersection(
          OrderBySchema,
          z
            .any()
            .meta({
              description:
                '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
            }),
        )
        .exactOptional(),
      descending: z
        .intersection(
          DescendingSchema,
          z
            .any()
            .meta({
              description:
                'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeLogStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

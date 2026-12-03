import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetLogEventsResponseSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  StartFromHeadSchema,
  TimestampSchema,
  UnmaskSchema,
} from '../components'

export const postXAmzTargetLogs20140328GetLogEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.GetLogEvents',
    description:
      '<p>Lists log events from the specified log stream. You can list all of the log events or filter using a time range.</p> <p>By default, this operation returns as many log events as can fit in a response size of 1MB (up to 10,000 log events). You can get additional log events by specifying one of the tokens in a subsequent call. This operation can return empty results while there are more log events available through the token.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p> <p>You can specify the log group to search by using either <code>logGroupIdentifier</code> or <code>logGroupName</code>. You must include one of these two parameters, but you can\'t include both. </p>',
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
                '<p>Specify either the name or ARN of the log group to view events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
            }),
        )
        .exactOptional(),
      logStreamName: z.intersection(
        LogStreamNameSchema,
        z.any().meta({ description: 'The name of the log stream.' }),
      ),
      startTime: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to this time or later than this time are included. Events with a timestamp earlier than this time are not included.',
            }),
        )
        .exactOptional(),
      endTime: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp equal to or later than this time are not included.',
            }),
        )
        .exactOptional(),
      startFromHead: z
        .intersection(
          StartFromHeadSchema,
          z
            .any()
            .meta({
              description:
                '<p>If the value is true, the earliest log events are returned first. If the value is false, the latest log events are returned first. The default value is false.</p> <p>If you are using a previous <code>nextForwardToken</code> value as the <code>nextToken</code> in this operation, you must specify <code>true</code> for <code>startFromHead</code>.</p>',
            }),
        )
        .exactOptional(),
      unmask: z
        .intersection(
          UnmaskSchema,
          z
            .any()
            .meta({
              description:
                '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetLogEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

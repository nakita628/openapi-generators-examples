import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescendingSchema,
  DescribeLogStreamsResponseSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  OrderBySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeLogStreamsRouter = t.router({
  postXAmzTargetLogs20140328DescribeLogStreams: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.string(),
          nextToken: v.string(),
          logGroupName: v.intersect([
            LogGroupNameSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The name of the log group.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              ),
            ),
          ]),
          logGroupIdentifier: v.intersect([
            LogGroupIdentifierSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specify either the name or ARN of the log group to view. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              ),
            ),
          ]),
          logStreamNamePrefix: v.intersect([
            LogStreamNameSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The prefix to match.</p> <p>If <code>orderBy</code> is <code>LastEventTime</code>, you cannot specify this parameter.</p>',
              ),
            ),
          ]),
          orderBy: v.intersect([
            OrderBySchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>If the value is <code>LogStreamName</code>, the results are ordered by log stream name. If the value is <code>LastEventTime</code>, the results are ordered by the event time. The default value is <code>LogStreamName</code>.</p> <p>If you order the results by event time, you cannot specify the <code>logStreamNamePrefix</code> parameter.</p> <p> <code>lastEventTimestamp</code> represents the time of the most recent log event in the log stream in CloudWatch Logs. This number is expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. <code>lastEventTimestamp</code> updates on an eventual consistency basis. It typically updates in less than an hour from ingestion, but in rare situations might take longer.</p>',
              ),
            ),
          ]),
          descending: v.intersect([
            DescendingSchema,
            v.pipe(
              v.any(),
              v.description(
                'If the value is true, results are returned in descending order. If the value is to false, results are returned in ascending order. The default value is false.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeLogStreamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

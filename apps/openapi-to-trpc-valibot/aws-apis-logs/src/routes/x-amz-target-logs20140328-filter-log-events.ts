import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterLogEventsResponseSchema,
  FilterPatternSchema,
  InputLogStreamNamesSchema,
  InterleavedSchema,
  LogGroupIdentifierSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  TimestampSchema,
  UnmaskSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328FilterLogEventsRouter = t.router({
  postXAmzTargetLogs20140328FilterLogEvents: t.procedure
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
                '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              ),
            ),
          ]),
          logGroupIdentifier: v.intersect([
            LogGroupIdentifierSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              ),
            ),
          ]),
          logStreamNames: v.intersect([
            InputLogStreamNamesSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
              ),
            ),
          ]),
          logStreamNamePrefix: v.intersect([
            LogStreamNameSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
              ),
            ),
          ]),
          startTime: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
              ),
            ),
          ]),
          endTime: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
              ),
            ),
          ]),
          filterPattern: v.intersect([
            FilterPatternSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
              ),
            ),
          ]),
          interleaved: v.intersect([
            InterleavedSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          unmask: v.intersect([
            UnmaskSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specify <code>true</code> to display the log event fields with all sensitive data unmasked and visible. The default is <code>false</code>.</p> <p>To use this operation with this parameter, you must be signed into an account with the <code>logs:Unmask</code> permission.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(FilterLogEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
                  '<p>The name of the log group to search.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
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
                  '<p>Specify either the name or ARN of the log group to view log events from. If the log group is in a source account and you are using a monitoring account, you must use the log group ARN.</p> <note> <p> You must include either <code>logGroupIdentifier</code> or <code>logGroupName</code>, but not both. </p> </note>',
              }),
          )
          .exactOptional(),
        logStreamNames: z
          .intersection(
            InputLogStreamNamesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters the results to only logs from the log streams in this list.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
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
                  '<p>Filters the results to include only events from log streams that have names starting with this prefix.</p> <p>If you specify a value for both <code>logStreamNamePrefix</code> and <code>logStreamNames</code>, but the value for <code>logStreamNamePrefix</code> does not match any log stream names specified in <code>logStreamNames</code>, the action returns an <code>InvalidParameterException</code> error.</p>',
              }),
          )
          .exactOptional(),
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'The start of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp before this time are not returned.',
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
                  'The end of the time range, expressed as the number of milliseconds after <code>Jan 1, 1970 00:00:00 UTC</code>. Events with a timestamp later than this time are not returned.',
              }),
          )
          .exactOptional(),
        filterPattern: z
          .intersection(
            FilterPatternSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The filter pattern to use. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html">Filter and Pattern Syntax</a>.</p> <p>If not provided, all the events are matched.</p>',
              }),
          )
          .exactOptional(),
        interleaved: z
          .intersection(
            InterleavedSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If the value is true, the operation attempts to provide responses that contain events from multiple log streams within the log group, interleaved in a single response. If the value is false, all the matched log events in the first log stream are searched first, then those in the next log stream, and so on.</p> <p> <b>Important</b> As of June 17, 2019, this parameter is ignored and the value is assumed to be true. The response from this operation always interleaves events from multiple log streams within a log group.</p>Starting on June 17, 2019, this parameter will be ignored and the value will be assumed to be true. The response from this operation will always interleave events from multiple log streams within a log group.',
                deprecated: true,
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
    .output(FilterLogEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetLogEventsRouter = t.router({
  postXAmzTargetLogs20140328GetLogEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

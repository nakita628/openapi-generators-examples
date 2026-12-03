import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  VerifiedAccessLogS3DestinationOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceLoggingConfigurationRouter = t.router({
  getActionModifyVerifiedAccessInstanceLoggingConfiguration: t.procedure
    .input(
      v.object({
        VerifiedAccessInstanceId: v.string(),
        AccessLogs: v.pipe(
          v.partial(
            v.object({
              S3: v.intersect([
                VerifiedAccessLogS3DestinationOptionsSchema,
                v.pipe(v.any(), v.description('Sends Verified Access logs to Amazon S3.')),
              ]),
              CloudWatchLogs: v.intersect([
                VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
                v.pipe(v.any(), v.description('Sends Verified Access logs to CloudWatch Logs.')),
              ]),
              KinesisDataFirehose: v.intersect([
                VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
                v.pipe(v.any(), v.description('Sends Verified Access logs to Kinesis.')),
              ]),
            }),
          ),
          v.description('Describes the destinations for Verified Access logs.'),
        ),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstanceLoggingConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

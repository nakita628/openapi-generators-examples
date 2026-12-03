import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  VerifiedAccessLogS3DestinationOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceLoggingConfigurationRouter = t.router({
  getActionModifyVerifiedAccessInstanceLoggingConfiguration: t.procedure
    .input(
      z.object({
        VerifiedAccessInstanceId: z.string(),
        AccessLogs: z
          .object({
            S3: z
              .intersection(
                VerifiedAccessLogS3DestinationOptionsSchema,
                z.any().meta({ description: 'Sends Verified Access logs to Amazon S3.' }),
              )
              .exactOptional(),
            CloudWatchLogs: z
              .intersection(
                VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
                z.any().meta({ description: 'Sends Verified Access logs to CloudWatch Logs.' }),
              )
              .exactOptional(),
            KinesisDataFirehose: z
              .intersection(
                VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
                z.any().meta({ description: 'Sends Verified Access logs to Kinesis.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the destinations for Verified Access logs.' }),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstanceLoggingConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

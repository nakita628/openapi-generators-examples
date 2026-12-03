import { os } from '@orpc/server'
import * as z from 'zod'
import {
  VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  VerifiedAccessLogS3DestinationOptionsSchema,
} from '../components'

export const getActionModifyVerifiedAccessInstanceLoggingConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    description:
      'Modifies the logging configuration for the specified Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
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
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessInstanceLoggingConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    description:
      'Modifies the logging configuration for the specified Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

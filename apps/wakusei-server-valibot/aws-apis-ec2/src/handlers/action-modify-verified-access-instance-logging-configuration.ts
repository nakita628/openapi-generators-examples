import { os } from '@orpc/server'
import * as v from 'valibot'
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
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

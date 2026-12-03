import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      VerifiedAccessInstanceId: type('string'),
      AccessLogs: type({
        'S3?': type(VerifiedAccessLogS3DestinationOptionsSchema).and(
          type('unknown').describe('Sends Verified Access logs to Amazon S3.'),
        ),
        'CloudWatchLogs?': type(VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema).and(
          type('unknown').describe('Sends Verified Access logs to CloudWatch Logs.'),
        ),
        'KinesisDataFirehose?': type(
          VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
        ).and(type('unknown').describe('Sends Verified Access logs to Kinesis.')),
      }).describe('Describes the destinations for Verified Access logs.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      Action: type("'ModifyVerifiedAccessInstanceLoggingConfiguration'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'ModifyVerifiedAccessInstanceLoggingConfiguration'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

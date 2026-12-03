import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AmazonResourceNameSchema,
  DescribeLoggingOptionsResponseSchema,
  DetectorDebugOptionsSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
} from '../components'

export const getLogging = os
  .route({
    method: 'GET',
    path: '/logging',
    description: 'Retrieves the current settings of the AWS IoT Events logging options.',
    successDescription: 'Success',
  })
  .output(DescribeLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogging = os
  .route({
    method: 'PUT',
    path: '/logging',
    description:
      '<p>Sets or updates the AWS IoT Events logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. If you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      loggingOptions: v.pipe(
        v.partial(
          v.object({
            roleArn: v.intersect([
              AmazonResourceNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                ),
              ),
            ]),
            level: v.intersect([
              LoggingLevelSchema,
              v.pipe(v.any(), v.description('The logging level.')),
            ]),
            enabled: v.intersect([
              LoggingEnabledSchema,
              v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
            ]),
            detectorDebugOptions: v.intersect([
              DetectorDebugOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The values of the AWS IoT Events logging options.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

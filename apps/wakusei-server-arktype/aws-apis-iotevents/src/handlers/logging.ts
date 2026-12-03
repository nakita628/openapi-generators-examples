import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      loggingOptions: type({
        'roleArn?': type(AmazonResourceNameSchema).and(
          type('unknown').describe(
            'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
          ),
        ),
        'level?': type(LoggingLevelSchema).and(type('unknown').describe('The logging level.')),
        'enabled?': type(LoggingEnabledSchema).and(
          type('unknown').describe('If TRUE, logging is enabled for AWS IoT Events.'),
        ),
        'detectorDebugOptions?': type(DetectorDebugOptionsSchema).and(
          type('unknown').describe(
            'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
          ),
        ),
      }).describe('The values of the AWS IoT Events logging options.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

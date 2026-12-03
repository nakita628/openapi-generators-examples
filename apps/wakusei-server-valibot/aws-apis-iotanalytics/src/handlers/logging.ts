import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeLoggingOptionsResponseSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  RoleArnSchema,
} from '../components'

export const getLogging = os
  .route({
    method: 'GET',
    path: '/logging',
    description: 'Retrieves the current settings of the IoT Analytics logging options.',
    successDescription: 'Success',
  })
  .output(DescribeLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogging = os
  .route({
    method: 'PUT',
    path: '/logging',
    description:
      '<p>Sets or updates the IoT Analytics logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. Also, if you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      loggingOptions: v.pipe(
        v.partial(
          v.object({
            roleArn: v.intersect([
              RoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the role that grants permission to IoT Analytics to perform logging.',
                ),
              ),
            ]),
            level: v.intersect([
              LoggingLevelSchema,
              v.pipe(
                v.any(),
                v.description('The logging level. Currently, only ERROR is supported.'),
              ),
            ]),
            enabled: v.intersect([
              LoggingEnabledSchema,
              v.pipe(v.any(), v.description('If true, logging is enabled for IoT Analytics.')),
            ]),
          }),
        ),
        v.description('Information about logging options.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

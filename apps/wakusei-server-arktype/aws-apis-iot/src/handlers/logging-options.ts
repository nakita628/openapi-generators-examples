import { os } from '@orpc/server'
import { type } from 'arktype'
import { AwsArnSchema, GetLoggingOptionsResponseSchema, LogLevelSchema } from '../components'

export const getLoggingOptions = os
  .route({
    method: 'GET',
    path: '/loggingOptions',
    description:
      '<p>Gets the logging options.</p> <p>NOTE: use of this command is not recommended. Use <code>GetV2LoggingOptions</code> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetLoggingOptions</a> action.</p>',
    successDescription: 'Success',
  })
  .output(GetLoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLoggingOptions = os
  .route({
    method: 'POST',
    path: '/loggingOptions',
    description:
      '<p>Sets the logging options.</p> <p>NOTE: use of this command is not recommended. Use <code>SetV2LoggingOptions</code> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetLoggingOptions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      loggingOptionsPayload: type({
        'roleArn?': type(AwsArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that grants access.'),
        ),
        'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The log level.')),
      }).describe('Describes the logging options payload.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

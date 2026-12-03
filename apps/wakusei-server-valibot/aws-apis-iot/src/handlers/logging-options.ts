import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      loggingOptionsPayload: v.pipe(
        v.partial(
          v.object({
            roleArn: v.intersect([
              AwsArnSchema,
              v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
            ]),
            logLevel: v.intersect([
              LogLevelSchema,
              v.pipe(v.any(), v.description('The log level.')),
            ]),
          }),
        ),
        v.description('Describes the logging options payload.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

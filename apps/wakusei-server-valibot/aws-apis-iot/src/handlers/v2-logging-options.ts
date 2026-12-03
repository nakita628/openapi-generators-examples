import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetV2LoggingOptionsResponseSchema } from '../components'

export const getV2LoggingOptions = os
  .route({
    method: 'GET',
    path: '/v2LoggingOptions',
    description:
      '<p>Gets the fine grained logging options.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetV2LoggingOptions</a> action.</p>',
    successDescription: 'Success',
  })
  .output(GetV2LoggingOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2LoggingOptions = os
  .route({
    method: 'POST',
    path: '/v2LoggingOptions',
    description:
      '<p>Sets the logging options for the V2 logging service.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingOptions</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        roleArn: v.pipe(
          v.string(),
          v.description('The ARN of the role that allows IoT to write to Cloudwatch logs.'),
        ),
        defaultLogLevel: v.pipe(
          v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
          v.description('The default logging level.'),
        ),
        disableAllLogs: v.pipe(
          v.boolean(),
          v.description('If true all logs are disabled. The default is false.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

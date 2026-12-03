import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      roleArn: z
        .string()
        .meta({ description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.' })
        .exactOptional(),
      defaultLogLevel: z
        .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
        .meta({ description: 'The default logging level.' })
        .exactOptional(),
      disableAllLogs: z
        .boolean()
        .meta({ description: 'If true all logs are disabled. The default is false.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

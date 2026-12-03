import { os } from '@orpc/server'
import { GetAlarmsRequestSchema, GetAlarmsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetAlarms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetAlarms',
    description:
      '<p>Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
    successDescription: 'Success',
  })
  .input(GetAlarmsRequestSchema)
  .output(GetAlarmsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

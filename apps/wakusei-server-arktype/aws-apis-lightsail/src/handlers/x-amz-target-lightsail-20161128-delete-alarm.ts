import { os } from '@orpc/server'
import { DeleteAlarmRequestSchema, DeleteAlarmResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteAlarm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteAlarm',
    description:
      '<p>Deletes an alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteAlarmRequestSchema)
  .output(DeleteAlarmResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

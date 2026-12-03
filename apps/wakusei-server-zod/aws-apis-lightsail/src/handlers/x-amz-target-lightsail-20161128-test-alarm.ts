import { os } from '@orpc/server'
import { TestAlarmRequestSchema, TestAlarmResultSchema } from '../components'

export const postXAmzTargetLightsail20161128TestAlarm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.TestAlarm',
    description:
      '<p>Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (<code>Email</code> and/or <code>SMS</code>) configured for the alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
    successDescription: 'Success',
  })
  .input(TestAlarmRequestSchema)
  .output(TestAlarmResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

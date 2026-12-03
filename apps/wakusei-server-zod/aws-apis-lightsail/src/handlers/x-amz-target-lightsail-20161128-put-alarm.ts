import { os } from '@orpc/server'
import { PutAlarmRequestSchema, PutAlarmResultSchema } from '../components'

export const postXAmzTargetLightsail20161128PutAlarm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.PutAlarm',
    description:
      '<p>Creates or updates an alarm, and associates it with the specified metric.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p> <p>When this action creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm. The alarm is then evaluated with the updated configuration.</p>',
    successDescription: 'Success',
  })
  .input(PutAlarmRequestSchema)
  .output(PutAlarmResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

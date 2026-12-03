import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionPutNotificationConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=PutNotificationConfiguration',
    description:
      '<p>Configures an Auto Scaling group to send notifications when specified events take place. Subscribers to the specified topic can have messages delivered to an endpoint such as a web server or an email address.</p> <p>This configuration overwrites any existing configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html">Getting Amazon SNS notifications when your Auto Scaling group scales</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of SNS topics, which is 10 per Auto Scaling group, the call fails.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      TopicARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      NotificationTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(XmlStringMaxLen255Schema),
      ),
      Action: v.literal('PutNotificationConfiguration'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=PutNotificationConfiguration',
    description:
      '<p>Configures an Auto Scaling group to send notifications when specified events take place. Subscribers to the specified topic can have messages delivered to an endpoint such as a web server or an email address.</p> <p>This configuration overwrites any existing configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html">Getting Amazon SNS notifications when your Auto Scaling group scales</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of SNS topics, which is 10 per Auto Scaling group, the call fails.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('PutNotificationConfiguration'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

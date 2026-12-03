import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CloudWatchDestinationSchema,
  EnabledSchema,
  EventDestinationNameSchema,
  EventTypesSchema,
  KinesisFirehoseDestinationSchema,
  SNSDestinationSchema,
} from '../components'

export const getActionUpdateConfigurationSetEventDestination = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateConfigurationSetEventDestination',
    description:
      '<p>Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationSetName: type('string'),
      EventDestination: type({
        Name: type(EventDestinationNameSchema).and(
          type('unknown').describe(
            '<p>The name of the event destination. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        'Enabled?': type(EnabledSchema).and(
          type('unknown').describe(
            'Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to <code>true</code> to enable publishing to this destination; set to <code>false</code> to prevent publishing to this destination. The default value is <code>false</code>.',
          ),
        ),
        MatchingEventTypes: type(EventTypesSchema).and(
          type('unknown').describe(
            'The type of email sending events to publish to the event destination.',
          ),
        ),
        'KinesisFirehoseDestination?': type(KinesisFirehoseDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.',
          ),
        ),
        'CloudWatchDestination?': type(CloudWatchDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.',
          ),
        ),
        'SNSDestination?': type(SNSDestinationSchema).and(
          type('unknown').describe(
            'An object that contains the topic ARN associated with an Amazon Simple Notification Service (Amazon SNS) event destination.',
          ),
        ),
      }).describe(
        '<p>Contains information about the event destination that the specified email sending events will be published to.</p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: type("'UpdateConfigurationSetEventDestination'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateConfigurationSetEventDestination = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateConfigurationSetEventDestination',
    description:
      '<p>Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/monitor-sending-activity.html">Monitoring Your Amazon SES Sending Activity</a> in the <i>Amazon SES Developer Guide.</i> </p> <note> <p>When you create or update an event destination, you must provide one, and only one, destination. The destination can be Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS).</p> </note> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'UpdateConfigurationSetEventDestination'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

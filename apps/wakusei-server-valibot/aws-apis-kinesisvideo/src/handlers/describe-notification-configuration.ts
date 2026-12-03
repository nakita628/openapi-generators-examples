import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeNotificationConfigurationOutputSchema } from '../components'

export const postDescribeNotificationConfiguration = os
  .route({
    method: 'POST',
    path: '/describeNotificationConfiguration',
    description:
      'Gets the <code>NotificationConfiguration</code> for a given Kinesis video stream.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        StreamName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
        StreamARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
          ),
        ),
      }),
    ),
  )
  .output(DescribeNotificationConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

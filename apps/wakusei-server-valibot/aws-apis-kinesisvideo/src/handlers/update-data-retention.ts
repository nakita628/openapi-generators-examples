import { os } from '@orpc/server'
import * as v from 'valibot'
import { UpdateDataRetentionOutputSchema } from '../components'

export const postUpdateDataRetention = os
  .route({
    method: 'POST',
    path: '/updateDataRetention',
    description:
      "<p> Increases or decreases the stream's data retention period by the value that you specify. To indicate whether you want to increase or decrease the data retention period, specify the <code>Operation</code> parameter in the request body. In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p> <note> <p>The retention period that you specify replaces the current value.</p> </note> <p>This operation requires permission for the <code>KinesisVideo:UpdateDataRetention</code> action.</p> <p>Changing the data retention period affects the data in the stream as follows:</p> <ul> <li> <p>If the data retention period is increased, existing data is retained for the new retention period. For example, if the data retention period is increased from one hour to seven hours, all existing data is retained for seven hours.</p> </li> <li> <p>If the data retention period is decreased, existing data is retained for the new retention period. For example, if the data retention period is decreased from seven hours to one hour, all existing data is retained for one hour, and any data older than one hour is deleted immediately.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StreamName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the stream whose retention period you want to change.'),
        ),
      ),
      StreamARN: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
          ),
        ),
      ),
      CurrentVersion: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
        ),
      ),
      Operation: v.pipe(
        v.picklist(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION']),
        v.description('Indicates whether you want to increase or decrease the retention period.'),
      ),
      DataRetentionChangeInHours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
        ),
      ),
    }),
  )
  .output(UpdateDataRetentionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

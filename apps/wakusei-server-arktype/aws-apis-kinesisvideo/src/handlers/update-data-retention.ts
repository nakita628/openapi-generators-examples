import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'StreamName?': type('string')
        .and(/[a-zA-Z0-9_.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the stream whose retention period you want to change.'),
      'StreamARN?': type('string')
        .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
        ),
      CurrentVersion: type('string')
        .and(/[a-zA-Z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
        ),
      Operation: type("'INCREASE_DATA_RETENTION' | 'DECREASE_DATA_RETENTION'").describe(
        'Indicates whether you want to increase or decrease the retention period.',
      ),
      DataRetentionChangeInHours: type('number.integer >= 1').describe(
        'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
      ),
    }),
  )
  .output(UpdateDataRetentionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

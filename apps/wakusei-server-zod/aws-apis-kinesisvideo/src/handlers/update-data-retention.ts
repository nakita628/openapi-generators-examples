import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      StreamName: z
        .string()
        .regex(/[a-zA-Z0-9_.-]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The name of the stream whose retention period you want to change.' })
        .exactOptional(),
      StreamARN: z
        .string()
        .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
        })
        .exactOptional(),
      CurrentVersion: z
        .string()
        .regex(/[a-zA-Z0-9]+/)
        .min(1)
        .max(64)
        .meta({
          description:
            'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
        }),
      Operation: z
        .enum(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION'])
        .meta({
          description: 'Indicates whether you want to increase or decrease the retention period.',
        }),
      DataRetentionChangeInHours: z
        .int()
        .min(1)
        .meta({
          description:
            'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
        }),
    }),
  )
  .output(UpdateDataRetentionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

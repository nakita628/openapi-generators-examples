import { os } from '@orpc/server'
import { type } from 'arktype'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

export const postTelemetryRecords = os
  .route({
    method: 'POST',
    path: '/TelemetryRecords',
    description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
    successDescription: 'Success',
  })
  .input(
    type({
      TelemetryRecords: type(TelemetryRecordSchema).array().describe('<p/>'),
      'EC2InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('<p/>'),
      'Hostname?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('<p/>'),
      'ResourceARN?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('<p/>'),
    }),
  )
  .output(PutTelemetryRecordsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

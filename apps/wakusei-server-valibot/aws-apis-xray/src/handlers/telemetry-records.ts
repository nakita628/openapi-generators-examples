import { os } from '@orpc/server'
import * as v from 'valibot'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

export const postTelemetryRecords = os
  .route({
    method: 'POST',
    path: '/TelemetryRecords',
    description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TelemetryRecords: v.pipe(v.array(TelemetryRecordSchema), v.description('<p/>')),
      EC2InstanceId: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(20)), v.description('<p/>')),
      ),
      Hostname: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('<p/>'))),
      ResourceARN: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('<p/>')),
      ),
    }),
  )
  .output(PutTelemetryRecordsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

export const postTelemetryRecords = os
  .route({
    method: 'POST',
    path: '/TelemetryRecords',
    description: 'Used by the Amazon Web Services X-Ray daemon to upload telemetry.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TelemetryRecords: z.array(TelemetryRecordSchema).meta({ description: '<p/>' }),
      EC2InstanceId: z.string().max(20).meta({ description: '<p/>' }).exactOptional(),
      Hostname: z.string().max(255).meta({ description: '<p/>' }).exactOptional(),
      ResourceARN: z.string().max(500).meta({ description: '<p/>' }).exactOptional(),
    }),
  )
  .output(PutTelemetryRecordsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

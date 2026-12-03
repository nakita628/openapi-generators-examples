import { os } from '@orpc/server'
import {
  ExportTableToPointInTimeInputSchema,
  ExportTableToPointInTimeOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810ExportTableToPointInTime = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ExportTableToPointInTime',
    description:
      'Exports table data to an S3 bucket. The table must have point in time recovery enabled, and you can export data from any time within the point in time recovery window.',
    successDescription: 'Success',
  })
  .input(ExportTableToPointInTimeInputSchema)
  .output(ExportTableToPointInTimeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

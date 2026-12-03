import { os } from '@orpc/server'
import { ImportTableInputSchema, ImportTableOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ImportTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ImportTable',
    description: ' Imports table data from an S3 bucket. ',
    successDescription: 'Success',
  })
  .input(ImportTableInputSchema)
  .output(ImportTableOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { DescribeImportInputSchema, DescribeImportOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810DescribeImport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeImport',
    description: ' Represents the properties of the import. ',
    successDescription: 'Success',
  })
  .input(DescribeImportInputSchema)
  .output(DescribeImportOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

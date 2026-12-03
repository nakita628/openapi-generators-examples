import { os } from '@orpc/server'
import { DescribeExportInputSchema, DescribeExportOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810DescribeExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeExport',
    description: 'Describes an existing table export.',
    successDescription: 'Success',
  })
  .input(DescribeExportInputSchema)
  .output(DescribeExportOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

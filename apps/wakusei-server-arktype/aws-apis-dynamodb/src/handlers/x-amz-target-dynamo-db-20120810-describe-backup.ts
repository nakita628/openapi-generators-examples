import { os } from '@orpc/server'
import { DescribeBackupInputSchema, DescribeBackupOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810DescribeBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
    description:
      '<p>Describes an existing backup of a table.</p> <p>You can call <code>DescribeBackup</code> at a maximum rate of 10 times per second.</p>',
    successDescription: 'Success',
  })
  .input(DescribeBackupInputSchema)
  .output(DescribeBackupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

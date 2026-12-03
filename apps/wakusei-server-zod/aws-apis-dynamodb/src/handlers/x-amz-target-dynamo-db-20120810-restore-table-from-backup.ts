import { os } from '@orpc/server'
import {
  RestoreTableFromBackupInputSchema,
  RestoreTableFromBackupOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810RestoreTableFromBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
    description:
      '<p>Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. </p> <p>You can call <code>RestoreTableFromBackup</code> at a maximum rate of 10 times per second.</p> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(RestoreTableFromBackupInputSchema)
  .output(RestoreTableFromBackupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

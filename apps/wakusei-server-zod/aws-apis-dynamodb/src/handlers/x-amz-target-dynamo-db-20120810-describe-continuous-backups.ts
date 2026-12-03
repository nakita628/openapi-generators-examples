import { os } from '@orpc/server'
import {
  DescribeContinuousBackupsInputSchema,
  DescribeContinuousBackupsOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810DescribeContinuousBackups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
    description:
      '<p>Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> After continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p> <p>You can call <code>DescribeContinuousBackups</code> at a maximum rate of 10 times per second.</p>',
    successDescription: 'Success',
  })
  .input(DescribeContinuousBackupsInputSchema)
  .output(DescribeContinuousBackupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

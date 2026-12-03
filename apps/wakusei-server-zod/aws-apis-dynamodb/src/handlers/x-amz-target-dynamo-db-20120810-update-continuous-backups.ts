import { os } from '@orpc/server'
import {
  UpdateContinuousBackupsInputSchema,
  UpdateContinuousBackupsOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810UpdateContinuousBackups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
    description:
      '<p> <code>UpdateContinuousBackups</code> enables or disables point in time recovery for the specified table. A successful <code>UpdateContinuousBackups</code> call returns the current <code>ContinuousBackupsDescription</code>. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> Once continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p>',
    successDescription: 'Success',
  })
  .input(UpdateContinuousBackupsInputSchema)
  .output(UpdateContinuousBackupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

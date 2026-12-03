import { os } from '@orpc/server'
import { RollbackApplicationRequestSchema, RollbackApplicationResponseSchema } from '../components'

export const postXAmzTargetKinesisAnalytics20180523RollbackApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication',
    description:
      '<p>Reverts the application to the previous running version. You can roll back an application if you suspect it is stuck in a transient status. </p> <p>You can roll back an application only if it is in the <code>UPDATING</code> or <code>AUTOSCALING</code> status.</p> <p>When you rollback an application, it loads state data from the last successful snapshot. If the application has no snapshots, Kinesis Data Analytics rejects the rollback request.</p> <p>This action is not supported for Kinesis Data Analytics for SQL applications.</p>',
    successDescription: 'Success',
  })
  .input(RollbackApplicationRequestSchema)
  .output(RollbackApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

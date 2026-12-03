import { os } from '@orpc/server'
import {
  CreateMaintenanceWindowRequestSchema,
  CreateMaintenanceWindowResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMCreateMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CreateMaintenanceWindow',
    description:
      '<p>Creates a new maintenance window.</p> <note> <p>The value you specify for <code>Duration</code> determines the specific end time for the maintenance window based on the time it begins. No maintenance window tasks are permitted to start after the resulting endtime minus the number of hours you specify for <code>Cutoff</code>. For example, if the maintenance window starts at 3 PM, the duration is three hours, and the value you specify for <code>Cutoff</code> is one hour, no maintenance window tasks can start after 5 PM.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateMaintenanceWindowRequestSchema)
  .output(CreateMaintenanceWindowResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

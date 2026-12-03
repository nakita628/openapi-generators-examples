import { os } from '@orpc/server'
import { StartMaintenanceRequestSchema, StartMaintenanceResponseSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101StartMaintenance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
    description:
      '<p> Manually starts server maintenance. This command can be useful if an earlier maintenance attempt failed, and the underlying cause of maintenance failure has been resolved. The server is in an <code>UNDER_MAINTENANCE</code> state while maintenance is in progress. </p> <p> Maintenance can only be started on servers in <code>HEALTHY</code> and <code>UNHEALTHY</code> states. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(StartMaintenanceRequestSchema)
  .output(StartMaintenanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

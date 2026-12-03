import { os } from '@orpc/server'
import {
  StartOnDemandReplicationRunRequestSchema,
  StartOnDemandReplicationRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.StartOnDemandReplicationRun',
    description:
      '<p>Starts an on-demand replication run for the specified replication job. This replication run starts immediately. This replication run is in addition to the ones already scheduled.</p> <p>There is a limit on the number of on-demand replications runs that you can request in a 24-hour period.</p>',
    successDescription: 'Success',
  })
  .input(StartOnDemandReplicationRunRequestSchema)
  .output(StartOnDemandReplicationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

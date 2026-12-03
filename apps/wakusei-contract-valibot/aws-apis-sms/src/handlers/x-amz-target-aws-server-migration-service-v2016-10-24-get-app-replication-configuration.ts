import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration =
  os.postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

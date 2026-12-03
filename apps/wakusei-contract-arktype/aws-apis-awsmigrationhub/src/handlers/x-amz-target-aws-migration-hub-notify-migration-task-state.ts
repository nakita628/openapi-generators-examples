import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSMigrationHubNotifyMigrationTaskState =
  os.postXAmzTargetAWSMigrationHubNotifyMigrationTaskState.handler(async ({ input }) => { throw new Error('Not implemented') })

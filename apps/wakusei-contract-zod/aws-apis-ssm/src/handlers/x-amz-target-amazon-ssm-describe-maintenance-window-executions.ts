import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions =
  os.postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })

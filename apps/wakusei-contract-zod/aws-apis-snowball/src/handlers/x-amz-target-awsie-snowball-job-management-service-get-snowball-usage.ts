import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage =
  os.postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

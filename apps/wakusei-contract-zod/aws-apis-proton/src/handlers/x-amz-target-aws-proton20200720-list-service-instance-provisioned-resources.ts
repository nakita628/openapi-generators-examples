import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources =
  os.postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

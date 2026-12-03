import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes =
  os.postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

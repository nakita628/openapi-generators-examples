import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders =
  os.postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

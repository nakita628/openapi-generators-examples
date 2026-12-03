import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition =
  os.postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

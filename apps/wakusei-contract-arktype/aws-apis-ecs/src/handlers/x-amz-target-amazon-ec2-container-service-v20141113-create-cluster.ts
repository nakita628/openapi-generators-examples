import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCluster =
  os.postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCluster.handler(async ({ input }) => { throw new Error('Not implemented') })

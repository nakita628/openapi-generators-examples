import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource =
  os.postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource.handler(async ({ input }) => { throw new Error('Not implemented') })

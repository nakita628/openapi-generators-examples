import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration =
  os.postXAmzTargetAmazonEC2ContainerRegistryV20150921PutReplicationConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

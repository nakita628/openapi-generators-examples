import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamilies =
  os.postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamilies.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

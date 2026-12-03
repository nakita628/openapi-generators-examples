import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations =
  os.postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

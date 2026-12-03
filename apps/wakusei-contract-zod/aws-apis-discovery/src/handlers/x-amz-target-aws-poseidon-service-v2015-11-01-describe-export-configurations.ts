import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations =
  os.postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )

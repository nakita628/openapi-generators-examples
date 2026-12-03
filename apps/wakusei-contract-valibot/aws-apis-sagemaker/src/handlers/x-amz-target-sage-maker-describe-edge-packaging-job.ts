import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDescribeEdgePackagingJob =
  os.postXAmzTargetSageMakerDescribeEdgePackagingJob.handler(async ({ input }) => { throw new Error('Not implemented') })

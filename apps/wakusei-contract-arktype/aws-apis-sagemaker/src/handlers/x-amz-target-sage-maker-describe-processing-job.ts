import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDescribeProcessingJob =
  os.postXAmzTargetSageMakerDescribeProcessingJob.handler(async ({ input }) => { throw new Error('Not implemented') })

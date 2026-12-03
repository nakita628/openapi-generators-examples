import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerBatchDescribeModelPackage =
  os.postXAmzTargetSageMakerBatchDescribeModelPackage.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets =
  os.postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets.handler(async ({ input }) => { throw new Error('Not implemented') })

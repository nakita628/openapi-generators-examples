import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSStepFunctionsDescribeActivity =
  os.postXAmzTargetAWSStepFunctionsDescribeActivity.handler(async ({ input }) => { throw new Error('Not implemented') })

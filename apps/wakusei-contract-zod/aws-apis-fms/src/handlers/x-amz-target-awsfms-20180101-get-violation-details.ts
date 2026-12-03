import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSFMS20180101GetViolationDetails =
  os.postXAmzTargetAWSFMS20180101GetViolationDetails.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSEventsDeleteRule = os.postXAmzTargetAWSEventsDeleteRule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

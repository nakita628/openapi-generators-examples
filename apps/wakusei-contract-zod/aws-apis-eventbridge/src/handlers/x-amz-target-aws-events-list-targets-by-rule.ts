import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSEventsListTargetsByRule =
  os.postXAmzTargetAWSEventsListTargetsByRule.handler(async ({ input }) => { throw new Error('Not implemented') })

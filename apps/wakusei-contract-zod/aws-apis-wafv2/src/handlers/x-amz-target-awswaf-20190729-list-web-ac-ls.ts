import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729ListWebACLs =
  os.postXAmzTargetAWSWAF20190729ListWebACLs.handler(async ({ input }) => { throw new Error('Not implemented') })

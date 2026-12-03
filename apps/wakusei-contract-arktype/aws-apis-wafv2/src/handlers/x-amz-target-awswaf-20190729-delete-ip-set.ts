import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729DeleteIPSet =
  os.postXAmzTargetAWSWAF20190729DeleteIPSet.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729GetRegexPatternSet =
  os.postXAmzTargetAWSWAF20190729GetRegexPatternSet.handler(async ({ input }) => { throw new Error('Not implemented') })

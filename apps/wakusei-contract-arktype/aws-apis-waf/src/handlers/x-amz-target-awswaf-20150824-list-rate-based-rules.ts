import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20150824ListRateBasedRules =
  os.postXAmzTargetAWSWAF20150824ListRateBasedRules.handler(async ({ input }) => { throw new Error('Not implemented') })

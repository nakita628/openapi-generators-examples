import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729ListAPIKeys =
  os.postXAmzTargetAWSWAF20190729ListAPIKeys.handler(async ({ input }) => { throw new Error('Not implemented') })

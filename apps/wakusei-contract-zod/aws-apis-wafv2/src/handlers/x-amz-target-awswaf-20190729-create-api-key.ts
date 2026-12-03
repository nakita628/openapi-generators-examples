import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729CreateAPIKey =
  os.postXAmzTargetAWSWAF20190729CreateAPIKey.handler(async ({ input }) => { throw new Error('Not implemented') })

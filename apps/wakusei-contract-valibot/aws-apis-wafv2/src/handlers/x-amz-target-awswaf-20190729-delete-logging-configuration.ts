import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729DeleteLoggingConfiguration =
  os.postXAmzTargetAWSWAF20190729DeleteLoggingConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })

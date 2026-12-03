import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20150824GetLoggingConfiguration =
  os.postXAmzTargetAWSWAF20150824GetLoggingConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
